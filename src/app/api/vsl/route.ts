import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// The video is stored outside Hostinger's deployment-managed directories.
const VIDEO_PATH =
  "/home/u478404015/domains/apexmarketingagency.in/vsl-storage/apex-intro-vsl.mp4";

export async function GET(request: NextRequest) {
  let fileSize: number;

  try {
    const file = await stat(VIDEO_PATH);
    if (!file.isFile()) return new Response("Video not found", { status: 404 });
    fileSize = file.size;
  } catch {
    return new Response("Video file not found. Check the Hostinger upload path.", {
      status: 404,
    });
  }

  const range = request.headers.get("range");
  const headers = new Headers({
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=3600",
    "X-Content-Type-Options": "nosniff",
  });

  if (!range) {
    headers.set("Content-Length", String(fileSize));
    return new Response(Readable.toWeb(createReadStream(VIDEO_PATH)) as ReadableStream, {
      status: 200,
      headers,
    });
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  if (!match) {
    headers.set("Content-Range", `bytes */${fileSize}`);
    return new Response(null, { status: 416, headers });
  }

  let start: number;
  let end: number;
  if (match[1] === "") {
    const suffixLength = Number(match[2]);
    if (!Number.isSafeInteger(suffixLength) || suffixLength <= 0) {
      headers.set("Content-Range", `bytes */${fileSize}`);
      return new Response(null, { status: 416, headers });
    }
    start = Math.max(fileSize - suffixLength, 0);
    end = fileSize - 1;
  } else {
    start = Number(match[1]);
    end = match[2] === "" ? fileSize - 1 : Number(match[2]);
  }

  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start < 0 ||
    start >= fileSize ||
    end < start
  ) {
    headers.set("Content-Range", `bytes */${fileSize}`);
    return new Response(null, { status: 416, headers });
  }

  end = Math.min(end, fileSize - 1);
  headers.set("Content-Range", `bytes ${start}-${end}/${fileSize}`);
  headers.set("Content-Length", String(end - start + 1));

  return new Response(
    Readable.toWeb(createReadStream(VIDEO_PATH, { start, end })) as ReadableStream,
    { status: 206, headers },
  );
}


import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { Readable } from "node:stream";
import path from "node:path";
import type { NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const HLS_DIRECTORY =
  "/home/u478404015/domains/apexmarketingagency.in/vsl-storage/hls/Apex-VSL-HLS";

const MIME_TYPES: Record<string, string> = {
  ".m3u8": "application/vnd.apple.mpegurl",
  ".ts": "video/mp2t",
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: segments } = await context.params;

    if (
      !segments.length ||
      segments.some(
        (segment) =>
          !/^[a-zA-Z0-9_-]+\.(?:m3u8|ts)$/.test(segment)
      )
    ) {
      return new Response("Invalid file path", { status: 400 });
    }

    const filePath = path.join(HLS_DIRECTORY, ...segments);
    const resolvedPath = path.resolve(filePath);

    if (!resolvedPath.startsWith(path.resolve(HLS_DIRECTORY) + path.sep)) {
      return new Response("Invalid file path", { status: 400 });
    }

    const file = await stat(resolvedPath);

    if (!file.isFile()) {
      return new Response("File not found", { status: 404 });
    }

    const extension = path.extname(resolvedPath);

    return new Response(
      Readable.toWeb(createReadStream(resolvedPath)) as ReadableStream,
      {
        status: 200,
        headers: {
          "Content-Type": MIME_TYPES[extension],
          "Content-Length": String(file.size),
          "Cache-Control": "public, max-age=86400",
          "X-Content-Type-Options": "nosniff",
        },
      }
    );
  } catch {
    return new Response("HLS file not found", { status: 404 });
  }
}

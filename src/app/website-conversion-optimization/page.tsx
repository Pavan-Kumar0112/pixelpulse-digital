import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Eye,
  FileText,
  Layout,
  MessageCircle,
  MousePointerClick,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Website Conversion Optimization Services | Apex Marketing Agency",
  description:
    "Turn more website visitors into enquiries with clear messaging, better page layouts, stronger calls to action and simpler contact forms. Website conversion optimization by Apex Marketing Agency.",
  alternates: {
    canonical: "https://apexmarketingagency.in/website-conversion-optimization/",
  },
  openGraph: {
    title: "Website Conversion Optimization Services | Apex Marketing Agency",
    description:
      "Make it easier for website visitors to understand your business, trust your offer and contact you.",
    url: "https://apexmarketingagency.in/website-conversion-optimization/",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink =
  "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20improve%20my%20website%20conversions.";

const faqs = [
  {
    question: "What is website conversion optimization?",
    answer:
      "Website conversion optimization means improving the parts of your website that help visitors take the next step. That could be calling your business, sending an enquiry, booking an appointment or making a purchase.",
  },
  {
    question: "Why is my website getting visitors but no enquiries?",
    answer:
      "There can be several reasons. Visitors may not understand what you offer, may struggle to find your contact details, may not feel confident enough to enquire, or may find the page difficult to use. The website needs to be reviewed before deciding what to change.",
  },
  {
    question: "Do I need a new website to get more enquiries?",
    answer:
      "Not always. Sometimes the existing website can be improved by changing the page content, layout, calls to action or enquiry process. If the website has bigger usability or technical problems, a redesign may be worth considering. I will explain what appears necessary before recommending major changes.",
  },
  {
    question: "What parts of a website can be improved?",
    answer:
      "The work may include page headings, service descriptions, buttons, contact forms, mobile layout, navigation, trust information and the pages visitors reach from advertisements or search results. The changes depend on what is getting in the way of enquiries.",
  },
  {
    question: "Can website conversion optimization guarantee more leads?",
    answer:
      "No. Improvements can make it easier for visitors to contact you, but the number of enquiries also depends on your traffic, offer, pricing, audience and competition. I focus on identifying and improving issues that may be stopping visitors from taking action.",
  },
  {
    question: "Is website conversion optimization the same as SEO?",
    answer:
      "No. SEO helps people find your website through unpaid search results. Conversion optimization focuses on what happens after people arrive. Both can work together: SEO brings relevant visitors, while a clear and useful website gives them a reason and an easy way to contact you.",
  },
  {
    question: "How do you know what needs to be changed?",
    answer:
      "I review the website from a potential customer's point of view, look at the pages and steps involved in making an enquiry, and use available website or analytics information where possible. Any recommendations are based on what the review shows, not a fixed list of changes for every business.",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#d9a52e]">
      {children}
    </p>
  );
}

function PrimaryLink({
  href = "/#contact",
  children,
}: {
  href?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5"
    >
      {children}
      <ArrowUpRight
        size={16}
        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default function WebsiteConversionOptimizationPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#080808]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a
            href="/"
            className="flex items-center gap-3"
            aria-label="Apex Marketing Agency home"
          >
            <Image
              src="/apex-logo.webp"
              alt="Apex Marketing Agency"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover ring-1 ring-[#d9a52e]/50"
            />
            <span className="text-sm font-extrabold uppercase tracking-[.16em]">
              APEX<span className="text-[#e4b642]">.</span>
              <span className="mt-0.5 block text-[8px] font-medium tracking-[.27em] text-white/50">
                MARKETING AGENCY
              </span>
            </span>
          </a>
          <nav
            className="hidden items-center gap-7 md:flex"
            aria-label="Main navigation"
          >
            <a
              href="/"
              className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]"
            >
              Home
            </a>
            <a
              href="/#services"
              className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]"
            >
              Services
            </a>
            <a
              href="/#projects"
              className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]"
            >
              Work
            </a>
            <a
              href="/#faq"
              className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]"
            >
              FAQs
            </a>
            <a
              href="/#contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#d9a52e] px-5 py-3 text-[10px] font-black uppercase tracking-[.12em] text-black transition hover:bg-[#f4c75d]"
            >
              Let&apos;s Talk <ArrowUpRight size={14} />
            </a>
          </nav>
          <a
            href="/#contact"
            className="rounded-full bg-[#d9a52e] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-black md:hidden"
          >
            Let&apos;s Talk
          </a>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden pb-20 pt-32 sm:min-h-[760px] sm:pt-36">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-[#b77d16]/10 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-[#d9a52e]/[.08] blur-[140px]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9bd54]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e9bd54] shadow-[0_0_12px_#e9bd54]" />
              Website Conversion Optimization
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              Turn More Website Visitors Into{" "}
              <span className="text-gradient">Real Enquiries.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              Getting people to visit your website is only one part of the job.
              I help improve what they see, understand and do next, so it is
              easier for interested visitors to contact your business.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryLink>Improve My Website</PrimaryLink>
              <a
                href="#conversion-services"
                className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"
              >
                Explore the Service <ArrowRight size={15} />
              </a>
            </div>
            <p className="mt-6 text-xs text-white/35">
              The aim is simple: make the next step clearer and easier for your
              potential customers.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative overflow-hidden rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">
                    A visitor lands on your website
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    What happens next?
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d9a52e]/10 text-[#e9bd54]">
                  <MousePointerClick size={20} />
                </div>
              </div>

              <div className="my-6 rounded-2xl border border-white/10 bg-black/40 p-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="h-2 w-2 rounded-full bg-[#e9bd54]" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="h-2 w-2 rounded-full bg-white/20" />
                  <span className="ml-2 text-[9px] text-white/35">
                    Your business website
                  </span>
                </div>
                <div className="py-5">
                  <div className="h-2 w-2/3 rounded-full bg-white/70" />
                  <div className="mt-3 h-2 w-full rounded-full bg-white/15" />
                  <div className="mt-2 h-2 w-4/5 rounded-full bg-white/15" />
                  <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#d9a52e]/30 bg-[#d9a52e]/[.08] p-3">
                    <div>
                      <p className="text-[10px] font-bold text-white">
                        Clear next step
                      </p>
                      <p className="mt-1 text-[9px] text-white/40">
                        Make it easy to get in touch
                      </p>
                    </div>
                    <span className="rounded-full bg-[#d9a52e] px-3 py-2 text-[8px] font-black uppercase tracking-wider text-black">
                      Enquire
                    </span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: Eye, label: "Understand" },
                  { icon: ShieldCheck, label: "Trust" },
                  { icon: MessageCircle, label: "Enquire" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="rounded-xl border border-white/10 bg-white/[.035] px-2 py-3 text-center"
                    >
                      <Icon
                        size={17}
                        className="mx-auto mb-2 text-[#e9bd54]"
                      />
                      <p className="text-[9px] font-bold text-white/65">
                        {item.label}
                      </p>
                    </div>
                  );
                })}
              </div>
              <p className="mt-5 text-center text-[9px] leading-5 text-white/30">
                Illustrative example of a clearer website enquiry journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY */}
      <section className="relative overflow-hidden bg-white py-16 text-[#111111] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Work grounded in real marketing experience</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              A Website Should Do More Than Just Look Good
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60">
              I have spent more than 2,920 hours working on digital marketing
              for businesses across different industries. One thing matters
              throughout that work: when someone reaches a business website,
              they should quickly understand what is offered and how to take
              the next step. I work directly on that journey, instead of
              making changes just to make a page look different.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6">
              <Clock3 className="mb-5 text-[#b7831d]" size={25} />
              <p className="text-4xl font-black tracking-tight">2,920+</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">
                Hours of marketing work
              </p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6">
              <Target className="mb-5 text-[#b7831d]" size={25} />
              <p className="text-xl font-black tracking-tight">Direct</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">
                Communication and involvement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE DETAILS */}
      <section
        id="conversion-services"
        className="bg-[#0b0b0b] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What I can improve</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Website Conversion Optimization Services
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/50">
              I look at the parts of your website that influence whether a
              visitor understands your offer, feels confident and gets in
              touch.
            </p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]">
                <Layout size={22} />
              </div>
              <h3 className="text-xl font-extrabold">
                Improve Important Website Pages
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Make your key pages easier to follow, with clear information
                about what you offer and why a visitor should consider your
                business.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {[
                  "Make page headings clear and relevant",
                  "Explain services in simple, useful language",
                  "Arrange information in an order visitors can follow",
                  "Make important details easier to find",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#d9a52e]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]">
                <MousePointerClick size={22} />
              </div>
              <h3 className="text-xl font-extrabold">
                Make It Easier to Contact You
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Help interested visitors take action without having to search
                around or work through an unnecessarily complicated process.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {[
                  "Make calls to action clear and easy to notice",
                  "Improve contact and enquiry forms",
                  "Make phone and WhatsApp contact easy to find",
                  "Remove unnecessary steps where possible",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#d9a52e]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]">
                <Smartphone size={22} />
              </div>
              <h3 className="text-xl font-extrabold">
                Improve the Mobile Experience
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Check how the website works on phones, where visitors need to
                read, scroll, tap buttons and send enquiries.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {[
                  "Check text size and page spacing",
                  "Make buttons comfortable to tap",
                  "Review how forms work on smaller screens",
                  "Make key information easy to reach",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#d9a52e]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]">
                <ShieldCheck size={22} />
              </div>
              <h3 className="text-xl font-extrabold">
                Build Confidence Before the Enquiry
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/55">
                Give visitors the information they need to decide whether your
                business is right for them.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {[
                  "Show relevant work, examples or experience",
                  "Make service areas and contact details clear",
                  "Answer common questions before visitors ask",
                  "Present genuine reviews and business information",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#d9a52e]"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 4. THE PROBLEM */}
      <section className="bg-white py-24 text-[#111111]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Find what is getting in the way</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Why Is My Website Not Generating Leads?
            </h2>
            <p className="mt-5 text-sm leading-7 text-black/60">
              A website can receive visitors and still miss enquiries. Often,
              the problem is not one big issue. It may be a few small things
              that make visitors unsure about what to do next.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              {
                icon: Search,
                title: "Visitors cannot find the answer",
                copy: "The page does not quickly explain what the business offers or who it helps.",
              },
              {
                icon: Eye,
                title: "The next step is unclear",
                copy: "Contact buttons or enquiry options are difficult to notice or understand.",
              },
              {
                icon: ShieldCheck,
                title: "There is not enough confidence",
                copy: "Visitors cannot easily find useful details that help them assess the business.",
              },
              {
                icon: Smartphone,
                title: "The page is difficult to use",
                copy: "Reading, navigating or sending an enquiry feels harder than it should, especially on mobile.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"
                >
                  <Icon size={23} className="mb-5 text-[#b7831d]" />
                  <h3 className="text-base font-extrabold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-black/55">
                    {item.copy}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. HOW TO IMPROVE */}
      <section className="bg-[#111111] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>Make each visit count</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              How to Improve Website Conversion Rates
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/50">
              The changes should help visitors move naturally from
              understanding your business to feeling ready to contact you.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                n: "01",
                icon: FileText,
                title: "Explain your offer clearly",
                copy: "Tell visitors what you do, who you help and what makes your service relevant to their needs.",
              },
              {
                n: "02",
                icon: Users,
                title: "Answer their concerns",
                copy: "Include the useful details people need before they feel comfortable making an enquiry.",
              },
              {
                n: "03",
                icon: MessageCircle,
                title: "Make the next step simple",
                copy: "Give visitors a clear way to call, message, book or send their details without confusion.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.n}
                  className="rounded-2xl border border-white/10 bg-white/[.035] p-7"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-[#d9a52e]/70">
                      {item.n}
                    </span>
                    <Icon size={23} className="text-[#e9bd54]" />
                  </div>
                  <h3 className="mt-7 text-lg font-extrabold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/50">
                    {item.copy}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. LANDING PAGES */}
      <section className="bg-white py-24 text-[#111111]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Focus on the page that matters</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Landing Page Optimization for More Enquiries
            </h2>
            <p className="mt-5 text-sm leading-7 text-black/60">
              If you are running Google or Meta Ads, visitors should land on a
              page that matches the advertisement. Sending everyone to a
              general homepage can make it harder for them to find the exact
              service they were looking for.
            </p>
            <p className="mt-4 text-sm leading-7 text-black/60">
              I can review the page used for a campaign and help make its
              message, information and contact option more relevant to the
              people arriving there.
            </p>
            <div className="mt-7">
              <PrimaryLink>Review My Landing Page</PrimaryLink>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-black/10 bg-[#faf9f6] p-5 shadow-[0_20px_70px_rgba(0,0,0,.08)] sm:p-7">
              <div className="rounded-2xl border border-black/10 bg-white p-5 sm:p-7">
                <p className="text-[9px] font-extrabold uppercase tracking-[.2em] text-[#b7831d]">
                  Example landing page layout
                </p>
                <div className="mt-5 rounded-xl bg-[#111111] p-5 text-white">
                  <div className="h-2 w-1/3 rounded-full bg-[#d9a52e]" />
                  <div className="mt-5 h-3 w-4/5 rounded-full bg-white/80" />
                  <div className="mt-2 h-3 w-2/3 rounded-full bg-white/35" />
                  <div className="mt-5 h-2 w-full rounded-full bg-white/15" />
                  <div className="mt-2 h-2 w-5/6 rounded-full bg-white/15" />
                  <div className="mt-6 inline-flex rounded-full bg-[#d9a52e] px-5 py-3 text-[9px] font-black uppercase tracking-wider text-black">
                    Clear enquiry action
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-black/10 p-4">
                    <div className="h-2 w-2/3 rounded-full bg-black/20" />
                    <div className="mt-3 h-2 w-full rounded-full bg-black/10" />
                    <div className="mt-2 h-2 w-4/5 rounded-full bg-black/10" />
                  </div>
                  <div className="rounded-xl border border-black/10 p-4">
                    <div className="h-2 w-2/3 rounded-full bg-black/20" />
                    <div className="mt-3 h-2 w-full rounded-full bg-black/10" />
                    <div className="mt-2 h-2 w-4/5 rounded-full bg-black/10" />
                  </div>
                </div>
              </div>
              <p className="mt-4 text-center text-[9px] leading-5 text-black/35">
                Illustrative layout only. The right page structure depends on
                the service and campaign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROCESS */}
      <section className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What happens next</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              How Website Conversion Optimization Works
            </h2>
            <p className="mt-5 text-sm leading-7 text-white/50">
              I start by understanding your business and reviewing the website,
              then focus on the changes that have a clear purpose.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                n: "01",
                title: "Understand your business",
                copy: "I learn what you offer, who your customers are and what action you want visitors to take.",
              },
              {
                n: "02",
                title: "Review the website",
                copy: "I look at important pages, contact options and the steps a visitor takes before enquiring.",
              },
              {
                n: "03",
                title: "Make focused changes",
                copy: "I work on the page content, layout and enquiry process based on what needs attention.",
              },
              {
                n: "04",
                title: "Check and improve",
                copy: "Where tracking is available, I review the information and identify what may need further work.",
              },
            ].map((step) => (
              <article
                key={step.n}
                className="rounded-2xl border border-white/10 bg-white/[.035] p-6"
              >
                <span className="text-3xl font-black text-[#d9a52e]/70">
                  {step.n}
                </span>
                <h3 className="mt-6 text-lg font-extrabold">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-white/50">
                  {step.copy}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-[#111111] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <SectionLabel>Before you get started</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
              Website Conversion Optimization FAQs
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50">
              Straight answers about improving your website and getting more
              enquiries from the visitors you already have.
            </p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-6"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-extrabold sm:text-base">
                  {faq.question}
                  <span className="text-xl font-normal text-[#d9a52e] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-white/55">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080808] py-20">
        <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#d9a52e]/10 blur-[110px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <SectionLabel>Start with a conversation</SectionLabel>
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
            Want Your Website to Bring in More Enquiries?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">
            Share your website and tell me what you want visitors to do. I can
            review the current experience and discuss where improvements may
            help.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryLink>Let&apos;s Talk</PrimaryLink>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"
            >
              <MessageCircle size={16} /> WhatsApp 8618605595
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[.07] bg-black py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="flex items-center gap-3">
            <Image
              src="/apex-logo.webp"
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-xs font-extrabold uppercase tracking-[.16em]">
              APEX<span className="text-[#d9a52e]">.</span>
              <span className="mt-1 block text-[8px] font-medium tracking-[.24em] text-white/40">
                MARKETING AGENCY
              </span>
            </span>
          </a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[.13em] text-white/45">
            <a href="/" className="hover:text-[#e9bd54]">
              Home
            </a>
            <a href="/#services" className="hover:text-[#e9bd54]">
              Services
            </a>
            <a href="/#contact" className="hover:text-[#e9bd54]">
              Contact
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#e9bd54]"
            >
              WhatsApp
            </a>
          </div>
          <p className="text-[10px] text-white/35">
            © {new Date().getFullYear()} Apex Marketing Agency. All rights
            reserved.
          </p>
        </div>
      </footer>

      <a
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Apex Marketing Agency on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#f1c65b]/40 bg-[#d9a52e] text-black shadow-[0_8px_30px_rgba(217,165,46,.25)] transition hover:-translate-y-1"
      >
        <MessageCircle size={23} />
      </a>
    </main>
  );
}

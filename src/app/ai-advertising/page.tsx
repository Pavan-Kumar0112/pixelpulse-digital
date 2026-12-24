import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, MessageCircle, Target,
  Monitor, Search, Users, BarChart3, ShieldCheck, Lightbulb,
  MousePointerClick, Layers3, Globe2,
} from "lucide-react";

export const metadata: Metadata = {
  title: "AI Advertising and ChatGPT Ads | Apex Marketing Agency",
  description:
    "Explore AI advertising for businesses. Apex Marketing Agency helps businesses understand advertising opportunities on AI platforms such as ChatGPT, where available and eligible.",
  alternates: { canonical: "https://apexmarketingagency.in/ai-advertising" },
  openGraph: {
    title: "AI Advertising and ChatGPT Ads | Apex Marketing Agency",
    description:
      "Understand advertising opportunities on AI platforms such as ChatGPT and plan an approach suited to your business.",
    url: "https://apexmarketingagency.in/ai-advertising",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink =
  "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20discuss%20AI%20advertising%20for%20my%20business.";

const faqs = [
  {
    question: "What is AI advertising?",
    answer:
      "AI advertising means placing paid advertisements on platforms that use artificial intelligence to answer questions, assist users or provide recommendations. It is different from using AI tools to create ad images, videos or copy.",
  },
  {
    question: "What are ChatGPT Ads?",
    answer:
      "ChatGPT Ads refers to paid advertising placements within or around the ChatGPT experience, where the platform makes those placements available. The format, eligibility, regions and campaign options depend on the platform's current advertising programme.",
  },
  {
    question: "Can my business advertise on ChatGPT?",
    answer:
      "That depends on the advertising programme's current availability, eligible locations, business category and account requirements. I can help assess the available options, but I will not promise access or placement where the platform has not made it available.",
  },
  {
    question: "Are AI ads the same as Google Ads?",
    answer:
      "No. Google Search Ads can reach people searching on Google. Ads on AI platforms may appear in a different context, such as when people are asking questions or exploring information. Each platform has its own formats, rules and audience.",
  },
  {
    question: "Can AI advertising guarantee that ChatGPT recommends my business?",
    answer:
      "No. Paid advertising is not a way to buy an organic recommendation or guarantee that ChatGPT will recommend your business in an answer. Ad placements, when available, are separate from organic responses.",
  },
  {
    question: "Does AI advertising mean creating ads using AI?",
    answer:
      "Not in the context of this service. This page is about advertising on AI platforms, such as ChatGPT, where paid placements are available. Using AI to write ad copy or create images is a separate activity.",
  },
  {
    question: "How much does AI advertising cost?",
    answer:
      "Costs depend on the platform's advertising model, eligibility, campaign format and available budget options. Any platform spend is separate from a service or management fee. I will explain the costs that can be confirmed before you commit.",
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
      <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  );
}

export default function AIAdvertisingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#080808]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="Apex Marketing Agency home">
            <Image src="/apex-logo.webp" alt="Apex Marketing Agency" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-1 ring-[#d9a52e]/50" />
            <span className="text-sm font-extrabold uppercase tracking-[.16em]">APEX<span className="text-[#e4b642]">.</span><span className="mt-0.5 block text-[8px] font-medium tracking-[.27em] text-white/50">MARKETING AGENCY</span></span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <a href="/" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Home</a>
            <a href="/#services" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Services</a>
            <a href="/#projects" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Work</a>
            <a href="/#faq" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">FAQs</a>
            <a href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#d9a52e] px-5 py-3 text-[10px] font-black uppercase tracking-[.12em] text-black transition hover:bg-[#f4c75d]">Let&apos;s Talk <ArrowUpRight size={14} /></a>
          </nav>
          <a href="/#contact" className="rounded-full bg-[#d9a52e] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-black md:hidden">Let&apos;s Talk</a>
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
              AI Platform Advertising · ChatGPT Ads
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              AI Advertising to Help Your Business Reach <span className="text-gradient">New Audiences.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              People are beginning to use AI platforms to ask questions, compare options and explore services. I help businesses understand paid advertising opportunities on platforms such as ChatGPT and plan for them where access is available.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryLink>Discuss AI Advertising</PrimaryLink>
              <a href="#how-it-works" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">How It Works <ArrowRight size={15} /></a>
            </div>
            <p className="mt-6 max-w-xl text-xs leading-6 text-white/35">
              Platform access, ad formats and advertiser eligibility can change. Campaigns are only proposed where the platform currently permits them.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">A changing ad landscape</p><p className="mt-1 text-sm font-semibold text-white">People are asking AI</p></div>
                <div className="flex gap-2 text-[#e9bd54]"><MessageCircle size={19} /><Globe2 size={19} /></div>
              </div>
              <div className="my-6 rounded-xl border border-white/10 bg-black/40 p-5">
                <div className="mb-5 flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10"><MessageCircle size={17} className="text-[#e9bd54]" /></div><div><p className="text-xs font-bold">An example question</p><p className="text-[9px] text-white/35">Illustrative scenario</p></div></div>
                <div className="rounded-xl bg-white/[.06] p-4 text-sm leading-6 text-white/80">“What should I look for when choosing a service provider for my business?”</div>
                <div className="my-5 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.18em] text-[#e9bd54]"><span className="h-px flex-1 bg-[#d9a52e]/30" />Advertising opportunity<span className="h-px flex-1 bg-[#d9a52e]/30" /></div>
                <div className="rounded-xl border border-[#d9a52e]/30 bg-[#d9a52e]/[.07] p-4">
                  <div className="mb-2 flex items-center justify-between"><span className="text-[9px] font-extrabold uppercase tracking-wider text-[#e9bd54]">Sponsored placement concept</span><span className="rounded bg-white/10 px-2 py-1 text-[8px] text-white/45">Illustration</span></div>
                  <p className="text-sm font-bold leading-5 text-white">A relevant business message, shown in an available advertising placement.</p>
                  <p className="mt-2 text-[10px] leading-5 text-white/45">Actual appearance and placement depend on the platform and its advertising programme.</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><Target size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold">Relevant audience</p><p className="mt-1 text-[9px] leading-4 text-white/40">Understand who the platform can reach.</p></div>
                <div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><ShieldCheck size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold">Platform rules</p><p className="mt-1 text-[9px] leading-4 text-white/40">Check availability and eligibility first.</p></div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-[9px] leading-5 text-white/35">Illustrative concept only. This is not a screenshot of a live ChatGPT ad or a promise of placement.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY */}
      <section className="relative overflow-hidden bg-white py-16 text-[#111111] sm:py-20">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#d9a52e]/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Experience before experimentation</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Understand the Platform Before Spending on Ads</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
              I have spent over 2,920 hours working on digital marketing for businesses across different industries. New advertising platforms can create opportunities, but they also come with new rules and limitations. I focus on understanding what is actually available, whether it suits your business and what a sensible next step looks like before recommending a campaign.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Lightbulb className="mb-5 text-[#b7831d]" size={25} /><p className="text-3xl font-black tracking-tight">2,920+</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Hours of marketing work</p></div>
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><ShieldCheck className="mb-5 text-[#b7831d]" size={25} /><p className="text-xl font-black tracking-tight">Clear first</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Availability and eligibility checks</p></div>
          </div>
        </div>
      </section>

      {/* 3. WHAT SERVICE MEANS */}
      <section id="ai-advertising-services" className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What this service covers</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">ChatGPT Advertising for Businesses</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">This service is about paid advertising on AI platforms, not simply using AI to make conventional ads. The work begins by checking which advertising options are genuinely open to your business.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Search size={22} /></div>
              <h3 className="text-xl font-extrabold">Check Available AI Ad Platforms</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">Review advertising programmes on AI platforms such as ChatGPT and check whether your business, location and category meet their current requirements.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">{["Review current advertising availability and formats","Check advertiser and location eligibility","Understand platform rules and restrictions","Identify whether the opportunity fits your business"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Layers3 size={22} /></div>
              <h3 className="text-xl font-extrabold">Plan Your Advertising Approach</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">If a suitable advertising option is available, plan how your business should present its offer and what action an interested person should be able to take.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">{["Clarify the product or service you want to promote","Prepare a clear message for the intended audience","Choose a suitable landing page or enquiry route","Review available reporting and campaign controls"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      {/* 4. HOW AI PLATFORM ADS WORK */}
      <section id="how-it-works" className="relative overflow-hidden bg-white py-24 text-[#111111]">
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#d9a52e]/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Know what you are buying</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">How Does Advertising on AI Platforms Work?</h2>
            <p className="mt-5 text-sm leading-7 text-black/60">AI platforms decide where and how advertising can appear. The exact experience depends on the platform. Where paid placements are offered, advertisers must follow that platform&apos;s eligibility rules, content policies and campaign setup process.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: Users, title: "People use the platform", copy: "Users ask questions, explore topics and look for information or options." },
              { icon: Monitor, title: "The platform offers ad placements", copy: "Where its advertising programme allows, the platform may show clearly identified paid placements." },
              { icon: Target, title: "Advertisers meet the rules", copy: "Businesses must qualify and follow the available targeting, content and campaign requirements." },
              { icon: MousePointerClick, title: "Interested people take action", copy: "A placement may lead to a website or another destination supported by the ad format." },
            ].map((item) => { const Icon = item.icon; return <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Icon size={23} className="mb-5 text-[#b7831d]" /><h3 className="text-base font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{item.copy}</p></article>; })}
          </div>
        </div>
      </section>

      {/* 5. REACH AUDIENCES */}
      <section className="bg-[#111111] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Is it right for your business?</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Can Businesses Reach Customers Using AI Platforms?</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">The first step is not to assume every business can advertise on every AI platform. It is to understand where your potential customers spend time, what the platform allows and whether the available ad format supports your goal.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <article className="rounded-2xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-6"><Target size={23} className="mb-5 text-[#e9bd54]" /><h3 className="text-base font-extrabold">Check audience relevance</h3><p className="mt-3 text-sm leading-6 text-white/50">Consider whether people using the platform are likely to need your product or service.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-6"><ShieldCheck size={23} className="mb-5 text-[#e9bd54]" /><h3 className="text-base font-extrabold">Confirm eligibility</h3><p className="mt-3 text-sm leading-6 text-white/50">Check country, business category, account and content requirements before planning spend.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-6"><Lightbulb size={23} className="mb-5 text-[#e9bd54]" /><h3 className="text-base font-extrabold">Make the message useful</h3><p className="mt-3 text-sm leading-6 text-white/50">Explain what you offer and why it may be relevant without making unsupported claims.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-6"><BarChart3 size={23} className="mb-5 text-[#e9bd54]" /><h3 className="text-base font-extrabold">Measure what is available</h3><p className="mt-3 text-sm leading-6 text-white/50">Use the reporting and tracking tools the platform provides to assess campaign activity.</p></article>
          </div>
        </div>
      </section>

      {/* 6. AI ADS VS GOOGLE ADS */}
      <section className="bg-white py-24 text-[#111111]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionLabel>Different ways to reach people</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">AI Advertising vs Google Ads</h2>
            <p className="mt-5 text-sm leading-7 text-black/55">Both can be paid advertising options, but they appear in different user experiences.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/30 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#b7831d]"><MessageCircle size={22} /></div><h3 className="text-xl font-extrabold">AI Platform Advertising</h3><p className="mt-4 text-sm leading-7 text-black/60">Where available, paid placements may appear within an AI platform experience as people ask questions or explore topics. Formats and eligibility are controlled by that platform.</p></article>
            <article className="rounded-3xl border border-black/10 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[.05] text-[#b7831d]"><Search size={22} /></div><h3 className="text-xl font-extrabold">Google Search Ads</h3><p className="mt-4 text-sm leading-7 text-black/60">Paid search ads can appear when people search Google for relevant terms. Advertisers manage campaigns through Google Ads, subject to its policies and auction system.</p></article>
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-6 text-black/45">Neither option guarantees a sale, a lead or an organic recommendation. The right mix depends on your customers and business goals.</p>
        </div>
      </section>

      {/* 7. IMPORTANT DISTINCTION */}
      <section className="bg-[#0b0b0b] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <div className="rounded-3xl border border-[#d9a52e]/25 bg-gradient-to-br from-[#17140e] to-[#101010] p-8 sm:p-11">
            <SectionLabel>An important difference</SectionLabel>
            <h2 className="text-2xl font-black tracking-tight sm:text-3xl">AI Advertising Is Not the Same as AI-Generated Ads</h2>
            <div className="mt-7 grid gap-8 sm:grid-cols-2">
              <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-[#e9bd54]">This service</p><h3 className="mt-3 text-lg font-extrabold">Advertising on AI platforms</h3><p className="mt-3 text-sm leading-7 text-white/55">Paid placements on platforms such as ChatGPT, when the platform makes them available to eligible advertisers.</p></div>
              <div><p className="text-xs font-extrabold uppercase tracking-[.16em] text-white/40">A different activity</p><h3 className="mt-3 text-lg font-extrabold">Creating ads using AI tools</h3><p className="mt-3 text-sm leading-7 text-white/55">Using AI software to help write copy, create images or edit videos for regular advertising campaigns.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-[#111111] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center"><SectionLabel>Before you get started</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">AI Advertising FAQs</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50">Clear answers about ChatGPT Ads, availability and what this service actually covers.</p></div>
          <div className="space-y-3">
            {faqs.map((faq, index) => <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-6" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-extrabold sm:text-base">{faq.question}<span className="text-xl font-normal text-[#d9a52e] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-white/55">{faq.answer}</p></details>)}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080808] py-20">
        <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#d9a52e]/10 blur-[110px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <SectionLabel>Start with a conversation</SectionLabel>
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Want to Explore AI Advertising for Your Business?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">Tell me about your business and the customers you want to reach. I can help you understand the available options and whether AI platform advertising is worth exploring.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryLink>Let&apos;s Talk</PrimaryLink>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"><MessageCircle size={16} /> WhatsApp 8618605595</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/[.07] bg-black py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="flex items-center gap-3"><Image src="/apex-logo.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" /><span className="text-xs font-extrabold uppercase tracking-[.16em]">APEX<span className="text-[#d9a52e]">.</span><span className="mt-1 block text-[8px] font-medium tracking-[.24em] text-white/40">MARKETING AGENCY</span></span></a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[.13em] text-white/45"><a href="/" className="hover:text-[#e9bd54]">Home</a><a href="/#services" className="hover:text-[#e9bd54]">Services</a><a href="/#contact" className="hover:text-[#e9bd54]">Contact</a><a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-[#e9bd54]">WhatsApp</a></div>
          <p className="text-[10px] text-white/35">© {new Date().getFullYear()} Apex Marketing Agency. All rights reserved.</p>
        </div>
      </footer>
      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with Apex Marketing Agency on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#f1c65b]/40 bg-[#d9a52e] text-black shadow-[0_8px_30px_rgba(217,165,46,.25)] transition hover:-translate-y-1"><MessageCircle size={23} /></a>
    </main>
  );
}

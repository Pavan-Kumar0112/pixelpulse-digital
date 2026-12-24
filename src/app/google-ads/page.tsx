import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, Clock3, Globe,
  MapPin, MessageCircle, MousePointerClick, Search, Target, Wallet,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Google Ads Management Services | Apex Marketing Agency",
  description: "Reach people searching for your products or services with Google Ads. Get help with campaign setup, targeting, ad copy and performance tracking from Apex Marketing Agency.",
  alternates: { canonical: "https://apexmarketingagency.in/google-ads" },
  openGraph: {
    title: "Google Ads Management Services | Apex Marketing Agency",
    description: "Google Ads campaign management to help your business reach people actively searching for what you offer.",
    url: "https://apexmarketingagency.in/google-ads",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink = "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20discuss%20Google%20Ads%20for%20my%20business.";

const faqs = [
  { question: "What are Google Ads and how do they work?", answer: "Google Ads lets businesses pay to show advertisements across Google services, including search results. You choose the searches and locations you want to reach, set a budget, and pay according to the campaign and bidding settings. Your ad's position and whether it appears depend on the auction, relevance, competition and other factors." },
  { question: "How much does it cost to run Google Ads?", answer: "There is no single fixed price. Your advertising cost depends on your services, target locations, competition and how many people click your ads. The amount paid to Google for advertising is separate from any campaign management charges. I will explain the expected costs before work begins." },
  { question: "How much should a small business spend on Google Ads?", answer: "The right starting budget depends on your industry, location, customer value and the searches you want to target. A budget should be large enough to gather useful information without putting pressure on your business. I can help you decide on a sensible starting point after understanding your goals and market." },
  { question: "How long does it take for Google Ads to generate leads?", answer: "Your ads may start receiving impressions and clicks soon after approval, but that does not guarantee enquiries or sales. It takes time to understand which searches, ads and pages are bringing useful results. The timeline depends on your offer, competition, budget and website or landing page." },
  { question: "Can you guarantee leads or sales from Google Ads?", answer: "No. Advertising can bring your business in front of people searching for what you offer, but nobody can honestly guarantee a fixed number of leads or sales. Results also depend on your pricing, offer, location, website and how enquiries are handled." },
  { question: "Do I need a website to run Google Ads?", answer: "Many Google Search campaigns send visitors to a website or a dedicated landing page so they can learn more and contact you. The right destination depends on what you advertise. Before starting, I can review your current website and explain whether it is ready to receive paid traffic." },
  { question: "Is Google Ads better than SEO?", answer: "They serve different purposes. Google Ads can put your business in paid placements while a campaign is running. SEO focuses on improving your presence in unpaid search results and usually takes longer. The right approach depends on your goals, budget and timeline. They can also be used together." },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#d9a52e]">{children}</p>;
}

function PrimaryLink({ href = "/#contact", children }: { href?: string; children: ReactNode }) {
  return <a href={href} className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5">{children}<ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a>;
}

export default function GoogleAdsPage() {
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
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9bd54]"><span className="h-1.5 w-1.5 rounded-full bg-[#e9bd54] shadow-[0_0_12px_#e9bd54]" />Google Search Ads · Campaign Management</div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">Google Ads Management Services to Reach <span className="text-gradient">More Customers.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">When someone searches Google for a service you provide, your business can appear in a paid ad placement. I help plan, set up and manage Google Ads campaigns so you can reach people already looking for what your business offers.</p>
            <div className="mt-9 flex flex-wrap gap-4"><PrimaryLink>Let&apos;s Talk About Google Ads</PrimaryLink><a href="#google-ads-services" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">Explore Google Ads <ArrowRight size={15} /></a></div>
            <p className="mt-6 text-xs text-white/35">Your ad spend is your budget. Campaign management is planned separately and explained before work begins.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center gap-3 border-b border-white/10 pb-5"><div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d9a52e]/10 text-[#e9bd54]"><Search size={20} /></div><div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">A customer&apos;s search</p><p className="mt-1 text-sm font-semibold text-white">Looking for a service like yours</p></div></div>
              <div className="my-6 rounded-xl border border-white/10 bg-black/40 p-4"><p className="text-[9px] uppercase tracking-[.16em] text-white/35">Example Google search</p><div className="mt-3 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[.04] px-3 py-3 text-sm text-white/75"><Search size={15} className="shrink-0 text-[#d9a52e]" /><span>service + your city</span></div></div>
              <div className="rounded-xl border border-[#d9a52e]/30 bg-[#d9a52e]/[.07] p-4"><div className="flex items-center justify-between"><span className="rounded border border-[#e9bd54]/50 px-2 py-1 text-[9px] font-bold uppercase tracking-[.12em] text-[#e9bd54]">Sponsored</span><span className="text-[9px] text-white/35">Example ad placement</span></div><p className="mt-4 text-base font-bold text-[#8ab4f8]">Your Business Name</p><p className="mt-1 text-[10px] text-[#81c995]">yourbusiness.com</p><p className="mt-3 text-xs leading-5 text-white/65">A clear message about the service you provide, with a useful next step for potential customers.</p></div>
              <div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><Target size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold text-white">Relevant searches</p><p className="mt-1 text-[9px] leading-4 text-white/40">Choose what people search for.</p></div><div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><MapPin size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold text-white">Target locations</p><p className="mt-1 text-[9px] leading-4 text-white/40">Focus on the areas you serve.</p></div></div>
              <p className="mt-5 border-t border-white/10 pt-4 text-[9px] leading-5 text-white/35">Illustrative search ad. Actual ad formats and positions vary according to Google&apos;s auction and campaign settings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY: immediately after hero */}
      <section className="relative overflow-hidden bg-white py-16 text-[#111111] sm:py-20">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#d9a52e]/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7"><SectionLabel>Experience you can speak to directly</SectionLabel><h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Google Ads Managed With Your Business in Mind</h2><p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">I have spent over 2,920 hours working on digital marketing for businesses across different industries, including landscaping, real estate, restaurants, education, interiors and fitness. At Apex, you deal directly with me. I take the time to understand what you offer, who you want to reach and what a useful enquiry looks like for your business.</p></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5"><div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Clock3 className="mb-5 text-[#b7831d]" size={25} /><p className="text-4xl font-black tracking-tight">2,920+</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Hours of marketing work</p></div><div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Target className="mb-5 text-[#b7831d]" size={25} /><p className="text-xl font-black tracking-tight">Direct</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Communication and involvement</p></div></div>
        </div>
      </section>

      {/* 3. SERVICE DETAILS */}
      <section id="google-ads-services" className="bg-[#0b0b0b] py-24"><div className="mx-auto max-w-7xl px-6"><div className="mx-auto mb-14 max-w-3xl text-center"><SectionLabel>What I can work on</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Google Ads Services for Small Businesses</h2><p className="mt-5 text-sm leading-7 text-white/50">A campaign needs more than an ad. The searches you target, the message people see and the page they land on all matter.</p></div>
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7 sm:p-9"><div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Search size={22} /></div><h3 className="text-xl font-extrabold">Google Search Ads for Businesses</h3><p className="mt-4 text-sm leading-7 text-white/55">Search ads can show your business to people looking for products or services like yours. I focus on choosing relevant searches and writing clear ads that explain what you offer.</p><ul className="mt-6 space-y-3 text-sm text-white/75">{["Research searches related to your products or services","Choose keywords and suitable match settings","Write ad headlines and descriptions","Set locations and other campaign targeting"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul></article>
          <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9"><div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><BarChart3 size={22} /></div><h3 className="text-xl font-extrabold">Google Ads Campaign Management</h3><p className="mt-4 text-sm leading-7 text-white/55">Once a campaign is running, it needs to be checked and improved. I review how it is performing and make changes based on the information available, rather than leaving it unattended.</p><ul className="mt-6 space-y-3 text-sm text-white/75">{["Review clicks, search terms and campaign activity","Identify irrelevant searches and add exclusions where needed","Review budget use and campaign settings","Check which ads and pages are bringing useful enquiries"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul></article>
        </div></div></section>

      {/* 4. BENEFITS */}
      <section className="relative overflow-hidden bg-white py-24 text-[#111111]"><div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#d9a52e]/10 blur-[100px]" /><div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12"><div className="lg:col-span-5"><SectionLabel>Why it matters</SectionLabel><h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">How Google Ads Help You Get More Leads</h2><p className="mt-5 text-sm leading-7 text-black/60">Google Ads can put your business in front of people at the moment they search for something you offer. The goal is to make that visibility relevant and give interested people a clear next step.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">{[{icon:Search,title:"Reach people searching",copy:"Show ads for searches connected to the services or products you provide."},{icon:MapPin,title:"Focus on your service area",copy:"Set location targeting around the places your business can realistically serve."},{icon:MousePointerClick,title:"Bring visitors to the right page",copy:"Send people to a page that explains the advertised service and how to contact you."},{icon:BarChart3,title:"See what is happening",copy:"Review campaign activity and enquiry data to understand what may need changing."}].map((item) => { const Icon = item.icon; return <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Icon size={23} className="mb-5 text-[#b7831d]" /><h3 className="text-base font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{item.copy}</p></article>; })}</div>
      </div></section>

      {/* 5. BUDGET */}
      <section className="bg-[#111111] py-20"><div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12"><div className="lg:col-span-5"><SectionLabel>Know where the money goes</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Much Does Google Ads Management Cost?</h2><p className="mt-5 text-sm leading-7 text-white/55">There are two separate costs to plan for: the advertising budget paid to Google and the fee for managing the campaign. Both should be clear before the campaign starts.</p></div>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7"><article className="rounded-2xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7"><Wallet size={25} className="mb-5 text-[#e9bd54]" /><h3 className="text-lg font-extrabold">Google Ads budget</h3><p className="mt-3 text-sm leading-7 text-white/55">The amount set aside for Google to show your ads. It depends on your market, target locations, competition and goals.</p></article><article className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-7"><Target size={25} className="mb-5 text-[#e9bd54]" /><h3 className="text-lg font-extrabold">Campaign management</h3><p className="mt-3 text-sm leading-7 text-white/55">The fee for planning, setting up, checking and improving your campaigns. The scope and charges are discussed with you beforehand.</p></article></div>
      </div></section>

      {/* 6. PROCESS */}
      <section className="bg-[#0b0b0b] py-24"><div className="mx-auto max-w-7xl px-6"><div className="mx-auto mb-14 max-w-3xl text-center"><SectionLabel>What happens next</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Google Ads Campaign Management Works</h2><p className="mt-5 text-sm leading-7 text-white/50">The campaign starts with your business, your customers and the locations you want to reach.</p></div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[{n:"01",title:"Understand your business",copy:"I learn about your services, customers, service areas and the enquiries you want."},{n:"02",title:"Plan the campaign",copy:"I review relevant searches, competition, budget and the page visitors will reach."},{n:"03",title:"Set up your ads",copy:"I prepare the campaign, targeting, ad messages and agreed tracking where available."},{n:"04",title:"Review and improve",copy:"I check the campaign, explain what the data shows and make suitable adjustments."}].map((step) => <article key={step.n} className="rounded-2xl border border-white/10 bg-white/[.035] p-6"><span className="text-3xl font-black text-[#d9a52e]/70">{step.n}</span><h3 className="mt-6 text-lg font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-white/50">{step.copy}</p></article>)}</div>
      </div></section>

      {/* 7. ADS VS SEO */}
      <section className="bg-white py-24 text-[#111111]"><div className="mx-auto max-w-7xl px-6"><div className="mx-auto mb-12 max-w-3xl text-center"><SectionLabel>Choosing the right approach</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Google Ads vs SEO: What Is the Difference?</h2><p className="mt-5 text-sm leading-7 text-black/55">Both can help people discover your business on Google, but they work in different ways.</p></div>
        <div className="grid gap-5 lg:grid-cols-2"><article className="rounded-3xl border border-[#d9a52e]/30 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#b7831d]"><Search size={22} /></div><h3 className="text-xl font-extrabold">Google Ads</h3><p className="mt-4 text-sm leading-7 text-black/60">You pay for advertising placements. Your ads can begin appearing after the campaign is approved and eligible to run. Visibility depends on your budget, targeting, competition and the ad auction.</p></article><article className="rounded-3xl border border-black/10 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[.05] text-[#b7831d]"><Globe size={22} /></div><h3 className="text-xl font-extrabold">SEO</h3><p className="mt-4 text-sm leading-7 text-black/60">You work on your website and Google Business Profile to improve unpaid search visibility. It generally takes longer to build, but you are not paying Google for each click from an organic result.</p></article></div>
        <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-6 text-black/45">The right choice depends on your goals, budget and timeline. Some businesses use both approaches.</p>
      </div></section>

      {/* 8. FAQ */}
      <section className="bg-[#111111] py-24"><div className="mx-auto max-w-5xl px-6"><div className="mb-12 text-center"><SectionLabel>Before you get started</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Google Ads Management FAQs</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50">Straight answers about budgets, campaign management and what to expect from Google Ads.</p></div>
        <div className="space-y-3">{faqs.map((faq,index) => <details key={faq.question} className="group rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-6" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-extrabold sm:text-base">{faq.question}<span className="text-xl font-normal text-[#d9a52e] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-white/55">{faq.answer}</p></details>)}</div>
      </div></section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080808] py-20"><div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#d9a52e]/10 blur-[110px]" /><div className="relative mx-auto max-w-4xl px-6 text-center"><SectionLabel>Start with a conversation</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-5xl">Want to Reach People Searching for Your Services?</h2><p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">Tell me what your business offers, where you want to reach customers and what you want your ads to achieve. I can help you understand whether Google Ads is a suitable option.</p><div className="mt-8 flex flex-wrap justify-center gap-4"><PrimaryLink>Let&apos;s Talk</PrimaryLink><a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"><MessageCircle size={16} /> WhatsApp 8618605595</a></div></div></section>

      <footer className="border-t border-white/[.07] bg-black py-9"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between"><a href="/" className="flex items-center gap-3"><Image src="/apex-logo.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" /><span className="text-xs font-extrabold uppercase tracking-[.16em]">APEX<span className="text-[#d9a52e]">.</span><span className="mt-1 block text-[8px] font-medium tracking-[.24em] text-white/40">MARKETING AGENCY</span></span></a><div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[.13em] text-white/45"><a href="/" className="hover:text-[#e9bd54]">Home</a><a href="/#services" className="hover:text-[#e9bd54]">Services</a><a href="/#contact" className="hover:text-[#e9bd54]">Contact</a><a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-[#e9bd54]">WhatsApp</a></div><p className="text-[10px] text-white/35">© {new Date().getFullYear()} Apex Marketing Agency. All rights reserved.</p></div></footer>

      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with Apex Marketing Agency on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#f1c65b]/40 bg-[#d9a52e] text-black shadow-[0_8px_30px_rgba(217,165,46,.25)] transition hover:-translate-y-1"><MessageCircle size={23} /></a>
    </main>
  );
}

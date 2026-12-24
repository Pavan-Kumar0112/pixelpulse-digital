import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, CheckCircle2, Clock3, Filter, Globe2,
  MessageCircle, MousePointerClick, Search, Target, Users, ClipboardList,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Lead Generation Services for Businesses | Apex Marketing Agency",
  description:
    "Reach potential customers and get more relevant enquiries with Google Ads, Meta Ads, SEO and clear enquiry paths. Lead generation services by Apex Marketing Agency.",
  alternates: {
    canonical: "https://apexmarketingagency.in/lead-generation/",
  },
  openGraph: {
    title: "Lead Generation Services for Businesses | Apex Marketing Agency",
    description:
      "Reach potential customers and make it easier for them to enquire about your business.",
    url: "https://apexmarketingagency.in/lead-generation/",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink =
  "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20discuss%20lead%20generation%20for%20my%20business.";

const faqs = [
  {
    q: "What are lead generation services?",
    a: "Lead generation is the process of attracting people who may need your product or service and giving them a way to contact your business. This can happen through search engines, online advertisements, social media and other suitable channels.",
  },
  {
    q: "How can I generate leads for my business?",
    a: "The right approach depends on what you sell, who your customers are and how they usually search for a business like yours. Options may include Google Ads, Meta Ads, SEO and a clear website enquiry process. The aim is to reach people who are more likely to need what you offer.",
  },
  {
    q: "Which is better for lead generation, Google Ads or Meta Ads?",
    a: "Neither is automatically better for every business. Google Ads can reach people actively searching for a product or service. Meta Ads can introduce your business to relevant audiences while they browse. The best choice depends on your customers, offer and budget.",
  },
  {
    q: "How much does lead generation cost?",
    a: "The cost depends on the platform, competition, audience, location, offer and campaign setup. Advertising spend is separate from the cost of managing the marketing work. We can discuss a sensible starting budget after understanding your business.",
  },
  {
    q: "Can you guarantee a fixed number of leads?",
    a: "No. Lead numbers and quality depend on demand, competition, budget, pricing and the offer itself. I can plan, manage and improve the marketing activity, but I will not promise a fixed number of leads or sales.",
  },
  {
    q: "Will I receive the enquiries directly?",
    a: "The enquiry route can be set up around the way you handle customers, such as a website form, phone call or WhatsApp message. We should agree on the preferred route before a campaign starts and make sure it is working.",
  },
  {
    q: "How do you know whether the leads are useful?",
    a: "Where tracking and feedback are available, I review more than just clicks. We can look at enquiries received, the services people ask about and whether those enquiries match the customers you want to reach.",
  },
];

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-[10px] font-extrabold uppercase tracking-[.24em] text-[#d9a52e]">
      {children}
    </p>
  );
}

function PrimaryLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="/#contact"
      className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#c18a20] via-[#f1c65b] to-[#d39a28] px-7 py-4 text-xs font-black uppercase tracking-[.12em] text-black shadow-[0_10px_35px_rgba(217,165,46,.18)] transition hover:-translate-y-0.5"
    >
      {children}
      <ArrowUpRight size={16} />
    </a>
  );
}

export default function LeadGenerationPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#080808]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="Apex Marketing Agency home">
            <Image src="/apex-logo.webp" alt="Apex Marketing Agency" width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-1 ring-[#d9a52e]/50" />
            <span className="text-sm font-extrabold uppercase tracking-[.16em]">
              APEX<span className="text-[#e4b642]">.</span>
              <span className="mt-0.5 block text-[8px] font-medium tracking-[.27em] text-white/50">MARKETING AGENCY</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <a href="/" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition-colors duration-200 hover:text-[#f2c65c]">Home</a>
            <a href="/#services" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition-colors duration-200 hover:text-[#f2c65c]">Services</a>
            <a href="/#projects" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition-colors duration-200 hover:text-[#f2c65c]">Work</a>
            <a href="/#faq" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition-colors duration-200 hover:text-[#f2c65c]">FAQs</a>
            <a href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#d9a52e] px-5 py-3 text-[10px] font-black uppercase tracking-[.12em] text-black transition hover:bg-[#f4c75d]">Let&apos;s Talk <ArrowUpRight size={14} /></a>
          </nav>
          <a href="/#contact" className="rounded-full bg-[#d9a52e] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-black md:hidden">Let&apos;s Talk</a>
        </div>
      </header>

      {/* 1. HERO */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden pb-20 pt-32 sm:min-h-[760px] sm:pt-36">
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(#d9a52e 0.7px, transparent 0.7px)", backgroundSize: "28px 28px" }} />
        <div className="absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-[#b77d16]/10 blur-[130px]" />
        <div className="absolute -right-24 bottom-0 h-[440px] w-[440px] rounded-full bg-[#d9a52e]/[.08] blur-[140px]" />
        <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#e9bd54]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#e9bd54]" /> Lead Generation Services
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] sm:text-5xl md:text-6xl xl:text-[68px]">
              Get Your Business in Front of <span className="text-[#e9bd54]">More Potential Customers.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              Your business needs more than views and clicks. I help you reach people who may need what you offer and give them a clear way to enquire, call or message you.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryLink>Get More Enquiries</PrimaryLink>
              <a href="#lead-services" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">Explore the Service <ArrowRight size={15} /></a>
            </div>
            <p className="mt-6 text-xs text-white/35">The focus is on relevant enquiries, not just increasing numbers on a screen.</p>
          </div>
          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative overflow-hidden rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">From attention to enquiry</p><p className="mt-1 text-sm font-semibold">A simple customer journey</p></div>
                <Target size={22} className="text-[#e9bd54]" />
              </div>
              <div className="my-6 space-y-3">
                {[
                  { icon: Users, title: "Potential customer", copy: "Someone who may need your service" },
                  { icon: Search, title: "Finds your business", copy: "Through search, ads or social media" },
                  { icon: MessageCircle, title: "Makes an enquiry", copy: "Calls, messages or sends a form" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return <div key={item.title}>
                    <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/35 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#d9a52e]/10 text-[#e9bd54]"><Icon size={19} /></div>
                      <div><p className="text-xs font-bold">{item.title}</p><p className="mt-1 text-[10px] text-white/40">{item.copy}</p></div>
                      <CheckCircle2 size={17} className="ml-auto text-[#d9a52e]" />
                    </div>
                    {i !== 2 && <div className="ml-9 h-3 border-l border-dashed border-[#d9a52e]/40" />}
                  </div>;
                })}
              </div>
              <p className="text-center text-[9px] leading-5 text-white/30">An illustrative journey. Actual results depend on your market, offer and campaign.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY */}
      <section className="bg-white py-16 text-[#111] sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Experience across different businesses</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Getting Attention Is Not Enough. It Has to Lead Somewhere.</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60">
              I have spent more than 2,920 hours working on digital marketing for businesses across different industries. That work has taught me to look beyond clicks and views. The important questions are: are the right people seeing the business, are they interested in the offer, and can they easily get in touch?
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Clock3 className="mb-5 text-[#b7831d]" size={25} /><p className="text-4xl font-black">2,920+</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Hours of marketing work</p></div>
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Target className="mb-5 text-[#b7831d]" size={25} /><p className="text-xl font-black">Relevant</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">People and enquiries matter</p></div>
          </div>
        </div>
      </section>

      {/* 3. CHANNELS */}
      <section id="lead-services" className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>Ways to reach potential customers</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Lead Generation Services for Businesses</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">Different customers look for businesses in different places. I help choose and manage suitable channels based on your business and the people you want to reach.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { icon: Search, title: "Google Ads for Leads", copy: "Reach people searching on Google for products or services like yours. Campaigns can focus on calls, website enquiries or other actions that make sense for your business.", href: "/google-ads/", link: "Explore Google Ads" },
              { icon: Users, title: "Facebook and Instagram Ads", copy: "Introduce your business to suitable audiences on Facebook and Instagram, encourage interest and make it easy for people to send an enquiry.", href: "/meta-ads/", link: "Explore Meta Ads" },
              { icon: Globe2, title: "SEO for More Enquiries", copy: "Improve your visibility in unpaid Google search results and help people looking for your services discover your business. SEO takes time and does not guarantee a particular position.", href: "/seo-services/", link: "Explore SEO Services" },
              { icon: MousePointerClick, title: "Website Enquiry Improvements", copy: "Make it easier for visitors to understand your services and contact you through clear page content, calls to action and enquiry options.", href: "/website-conversion-optimization/", link: "Explore Website Optimization" },
            ].map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-3xl border border-white/10 bg-[#111] p-7 sm:p-9">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Icon size={22} /></div>
                <h3 className="text-xl font-extrabold">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/55">{item.copy}</p>
                <a href={item.href} className="mt-6 inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#e9bd54] hover:text-white">{item.link} <ArrowUpRight size={14} /></a>
              </article>;
            })}
          </div>
        </div>
      </section>

      {/* 4. ONLINE LEAD GENERATION */}
      <section className="bg-white py-24 text-[#111]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Reach people where they look</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Online Lead Generation for Businesses</h2>
            <p className="mt-5 text-sm leading-7 text-black/60">Your customers may search Google when they need a service, or discover a business while browsing social media. Your marketing should meet them in the places that make sense for your offer.</p>
            <p className="mt-4 text-sm leading-7 text-black/60">I look at your business, audience, location and budget before deciding which channels are worth using. There is no need to be everywhere if your customers are not there.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: Search, title: "People searching", copy: "Reach people looking for a service or solution on Google." },
              { icon: Users, title: "People browsing", copy: "Introduce your business to relevant audiences on social platforms." },
              { icon: Globe2, title: "People comparing", copy: "Help visitors understand what you offer and why it may suit them." },
              { icon: MessageCircle, title: "People ready to enquire", copy: "Give interested visitors a clear way to call, message or submit details." },
            ].map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Icon size={23} className="mb-5 text-[#b7831d]" /><h3 className="text-base font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{item.copy}</p></article>;
            })}
          </div>
        </div>
      </section>

      {/* 5. LEAD QUALITY */}
      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center"><SectionLabel>Focus on the right people</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">How to Generate Leads for Your Business</h2><p className="mt-5 text-sm leading-7 text-white/50">More enquiries are not automatically better. The goal is to reach people who match the customers your business can actually help.</p></div>
          <div className="grid gap-5 md:grid-cols-3">
            {[
              { n: "01", icon: Target, title: "Choose the right audience", copy: "Define the people, locations and needs that are relevant to your products or services." },
              { n: "02", icon: ClipboardList, title: "Make the offer clear", copy: "Explain what you provide, who it is for and what someone should do if they are interested." },
              { n: "03", icon: Filter, title: "Review the enquiries", copy: "Look at the type of enquiries coming in and use that feedback to improve targeting and campaigns." },
            ].map((item) => {
              const Icon = item.icon;
              return <article key={item.n} className="rounded-2xl border border-white/10 bg-white/[.035] p-7"><div className="flex items-center justify-between"><span className="text-3xl font-black text-[#d9a52e]/70">{item.n}</span><Icon size={23} className="text-[#e9bd54]" /></div><h3 className="mt-7 text-lg font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-7 text-white/50">{item.copy}</p></article>;
            })}
          </div>
        </div>
      </section>

      {/* 6. LOCAL LEAD GENERATION */}
      <section className="bg-white py-24 text-[#111]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Reach customers in your service area</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Lead Generation Strategies for Local Businesses</h2>
            <p className="mt-5 text-sm leading-7 text-black/60">If your business serves a particular city or area, reaching people outside that service area may waste time and advertising budget. Campaigns can be planned around the locations you actually serve.</p>
            <p className="mt-4 text-sm leading-7 text-black/60">Depending on your business, this may involve local search, location-based advertising, a well-organised Google Business Profile and pages that clearly explain where you work.</p>
          </div>
          <div className="lg:col-span-6">
            <div className="rounded-[28px] border border-black/10 bg-[#faf9f6] p-7 shadow-[0_20px_70px_rgba(0,0,0,.08)]">
              <div className="flex items-center gap-3 border-b border-black/10 pb-5"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#d9a52e]/15 text-[#a87516]"><Globe2 size={22} /></div><div><p className="text-sm font-extrabold">Define your service area</p><p className="mt-1 text-[10px] text-black/45">Example planning checklist</p></div></div>
              <div className="mt-6 space-y-4">
                {["Areas where you currently serve customers", "Locations you can realistically travel to", "Services you want to attract enquiries for", "Customers and enquiries you want to prioritise"].map((item) => <div key={item} className="flex items-start gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-[#b7831d]" /><p className="text-sm leading-6 text-black/65">{item}</p></div>)}
              </div>
              <p className="mt-6 border-t border-black/10 pt-5 text-[10px] leading-5 text-black/40">The right location settings depend on the business and the customers it wants to reach.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. PROCESS */}
      <section className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center"><SectionLabel>From planning to enquiries</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Lead Generation Campaigns Work</h2><p className="mt-5 text-sm leading-7 text-white/50">The work starts with understanding your business, not choosing an advertising platform at random.</p></div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand your business", copy: "I learn about your services, customers, locations and the enquiries you want." },
              { n: "02", title: "Choose suitable channels", copy: "We decide whether Google Ads, Meta Ads, SEO or a combination makes sense." },
              { n: "03", title: "Set up the enquiry route", copy: "Make sure people have a clear way to call, message or submit an enquiry." },
              { n: "04", title: "Review and improve", copy: "Use available campaign and enquiry information to identify what should be improved." },
            ].map((step) => <article key={step.n} className="rounded-2xl border border-white/10 bg-white/[.035] p-6"><span className="text-3xl font-black text-[#d9a52e]/70">{step.n}</span><h3 className="mt-6 text-lg font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-white/50">{step.copy}</p></article>)}
          </div>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-[#111] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center"><SectionLabel>Before you get started</SectionLabel><h2 className="text-3xl font-black tracking-tight sm:text-4xl">Lead Generation Services FAQs</h2><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50">Clear answers about finding potential customers and bringing enquiries into your business.</p></div>
          <div className="space-y-3">
            {faqs.map((faq, index) => <details key={faq.q} className="group rounded-2xl border border-white/10 bg-white/[.035] p-5 sm:p-6" open={index === 0}><summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-extrabold sm:text-base">{faq.q}<span className="text-xl font-normal text-[#d9a52e] transition group-open:rotate-45">+</span></summary><p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-white/55">{faq.a}</p></details>)}
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080808] py-20">
        <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#d9a52e]/10 blur-[110px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <SectionLabel>Start with a conversation</SectionLabel>
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Ready to Bring More Potential Customers to Your Business?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">Tell me what your business offers, who you want to reach and what kind of enquiries you need. We can discuss a practical way to get started.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4"><PrimaryLink>Let&apos;s Talk</PrimaryLink><a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"><MessageCircle size={16} /> WhatsApp 8618605595</a></div>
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

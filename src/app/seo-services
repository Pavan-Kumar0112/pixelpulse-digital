import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FileText,
  Globe,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Target,
  TrendingUp,
} from "lucide-react";

export const metadata: Metadata = {
  title: "SEO Services | Website & Local SEO | Apex Marketing Agency",
  description:
    "Improve your Google visibility with website SEO, local SEO and Google Business Profile optimisation. Talk to Apex Marketing Agency about SEO for your business.",
  alternates: {
    canonical: "https://apexmarketingagency.in/seo-services",
  },
  openGraph: {
    title: "SEO Services | Apex Marketing Agency",
    description:
      "Website SEO and local SEO to help more potential customers find your business on Google.",
    url: "https://apexmarketingagency.in/seo-services",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink =
  "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20discuss%20SEO%20for%20my%20business.";

const faqs = [
  {
    question: "What is SEO and how does it help a business?",
    answer:
      "SEO is the work done to help your website and business appear in relevant, unpaid Google search results. It can make it easier for people looking for your products or services to discover you. Better visibility can create more opportunities for calls and enquiries, but results depend on your market and competition.",
  },
  {
    question: "How long does SEO take to show results?",
    answer:
      "SEO usually takes time. Some improvements may be noticed earlier, but meaningful changes in search visibility can take several months. The timeline depends on your website, competition, location and the work required. I will explain what is realistic after reviewing your business.",
  },
  {
    question: "How much do SEO services cost?",
    answer:
      "The cost depends on the size of your website, the number of services or locations you want to target, your competition and the work involved. After understanding your requirements, I will explain the work and charges before anything begins.",
  },
  {
    question: "Can you guarantee that my business will rank first on Google?",
    answer:
      "No. Google rankings are affected by many factors, including competition and changes to Google's systems. I cannot honestly promise a first-place ranking or a fixed number of enquiries. The focus is on making useful improvements and tracking what changes.",
  },
  {
    question: "Do you provide both website SEO and local SEO?",
    answer:
      "Yes. I can work on your website and Google Business Profile, depending on what your business needs. For businesses serving a particular area, local SEO can be an important part of the plan.",
  },
  {
    question: "Do I need to have a website to start local SEO?",
    answer:
      "A Google Business Profile can help local customers find a business even if it does not have a website. A website can provide more information and support your wider search visibility. I can review what you currently have and explain what would be useful next.",
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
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

export default function SEOServicePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
      {/* Service page navigation */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[.06] bg-[#080808]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="/" className="flex items-center gap-3" aria-label="Apex Marketing Agency home">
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
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            <a href="/" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Home</a>
            <a href="/#services" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Services</a>
            <a href="/#projects" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">Work</a>
            <a href="/#faq" className="text-[11px] font-bold uppercase tracking-[.14em] text-white/60 transition hover:text-[#f2c65c]">FAQs</a>
            <a href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-[#d9a52e] px-5 py-3 text-[10px] font-black uppercase tracking-[.12em] text-black transition hover:bg-[#f4c75d]">
              Let&apos;s Talk <ArrowUpRight size={14} />
            </a>
          </nav>
          <a href="/#contact" className="rounded-full bg-[#d9a52e] px-4 py-3 text-[10px] font-black uppercase tracking-wider text-black md:hidden">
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
              Website SEO · Local SEO · Google
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              SEO Services to Help Your Business Get Found on <span className="text-gradient">Google.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              When people search for the products or services you offer, your business should have a chance to be seen. I work on your website and Google Business Profile to improve how your business appears in relevant searches.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryLink>Let&apos;s Talk About SEO</PrimaryLink>
              <a href="#seo-services" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">
                Explore SEO Services <ArrowRight size={15} />
              </a>
            </div>
            <p className="mt-6 text-xs text-white/35">No ranking promises. Just clear work focused on improving your search visibility.</p>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center gap-3 border-b border-white/10 pb-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#d9a52e]/10 text-[#e9bd54]"><Search size={20} /></div>
                <div><p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">A customer&apos;s search</p><p className="mt-1 text-sm font-semibold text-white">Looking for a service like yours</p></div>
              </div>
              <div className="my-6 rounded-xl border border-white/10 bg-black/40 p-4">
                <p className="text-[9px] uppercase tracking-[.16em] text-white/35">Example Google search</p>
                <div className="mt-3 flex items-center gap-3 rounded-lg border border-white/10 bg-white/[.04] px-3 py-3 text-sm text-white/75"><Search size={15} className="shrink-0 text-[#d9a52e]" /> <span>service + your city</span></div>
              </div>
              <div className="space-y-3">
                <div className="rounded-xl border border-[#d9a52e]/25 bg-[#d9a52e]/[.07] p-4"><div className="flex items-center gap-2 text-[#e9bd54]"><MapPin size={15} /><span className="text-[9px] font-bold uppercase tracking-[.16em]">Local search</span></div><p className="mt-2 text-sm font-bold text-white">Your Google Business Profile</p><p className="mt-1 text-xs leading-5 text-white/45">Help nearby customers find useful details about your business.</p></div>
                <div className="rounded-xl border border-white/[.08] bg-white/[.035] p-4"><div className="flex items-center gap-2 text-[#e9bd54]"><Globe size={15} /><span className="text-[9px] font-bold uppercase tracking-[.16em]">Website search</span></div><p className="mt-2 text-sm font-bold text-white">Your website pages</p><p className="mt-1 text-xs leading-5 text-white/45">Make it easier for Google and visitors to understand what you offer.</p></div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-[9px] leading-5 text-white/35">Illustrative example. Search placement depends on competition, location and many other factors.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY: deliberately placed immediately after the hero */}
      <section className="relative overflow-hidden bg-white py-16 text-[#111111] sm:py-20">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#d9a52e]/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Experience you can speak to directly</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Why Choose Apex for SEO Services?</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
              I have spent over 2,920 hours working on digital marketing for businesses. I have also worked with businesses across different industries, including landscaping, real estate, restaurants, education, interiors and fitness. At Apex, you deal directly with me, from understanding your business to carrying out and reviewing the agreed work.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6">
              <Clock3 className="mb-5 text-[#b7831d]" size={25} />
              <p className="text-4xl font-black tracking-tight">2,920+</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Hours of marketing work</p>
            </div>
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6">
              <Target className="mb-5 text-[#b7831d]" size={25} />
              <p className="text-xl font-black tracking-tight">Direct</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Communication and involvement</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT THE SERVICE INCLUDES */}
      <section id="seo-services" className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What I can work on</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">SEO Services for Your Website and Google Business Profile</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">SEO is not one single change. The work depends on where your business needs improvement and what customers search for.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><MapPin size={22} /></div>
              <h3 className="text-xl font-extrabold">Local SEO and Google Business Profile</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">For businesses that serve customers in specific cities or nearby areas. I work on the information and local signals that help people understand where you are, what you offer and how to contact you.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {["Review and improve your Google Business Profile information", "Choose relevant business categories and services", "Improve how your business details appear in local searches", "Make it easier for customers to call, get directions or visit your website"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}
              </ul>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Globe size={22} /></div>
              <h3 className="text-xl font-extrabold">Website SEO</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">For businesses that want their website pages to appear for relevant searches. I review the pages, content and technical basics that affect how search engines understand your website.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">
                {["Find the search terms relevant to your services", "Improve page titles, headings and descriptions", "Make page content clearer and more useful", "Review page structure, links and important technical issues"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 4. BENEFITS: distinct from the list of deliverables above */}
      <section className="relative overflow-hidden bg-white py-24 text-[#111111]">
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#d9a52e]/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Why it matters</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">How SEO Helps Your Business Get More Customers</h2>
            <p className="mt-5 text-sm leading-7 text-black/60">People often turn to Google when they need a product, service or local business. Showing up for the right searches gives them a way to discover you before they choose who to contact.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: Search, title: "Be seen for relevant searches", copy: "Help potential customers come across your business when they search for the services you provide." },
              { icon: FileText, title: "Explain what you offer", copy: "Clear pages help visitors understand your services, location and what makes your business relevant to them." },
              { icon: Phone, title: "Make the next step clear", copy: "Useful business details make it easier for interested people to call, message or visit your website." },
              { icon: TrendingUp, title: "Build visibility over time", copy: "SEO work can strengthen your presence in search over time, although progress depends on your market and competition." },
            ].map((item) => {
              const Icon = item.icon;
              return <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Icon size={23} className="mb-5 text-[#b7831d]" /><h3 className="text-base font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{item.copy}</p></article>;
            })}
          </div>
        </div>
      </section>

      {/* 5. PROCESS */}
      <section className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What happens next</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">How SEO Works for Your Business</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">You will know what is being worked on and why. The plan starts with your business, not a fixed package.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand your business", copy: "I learn about your services, customers, locations and the enquiries you want to attract." },
              { n: "02", title: "Review your online presence", copy: "I check your website, Google Business Profile where relevant, and the searches your customers may use." },
              { n: "03", title: "Set the priorities", copy: "I explain what needs attention first and agree on the work before starting." },
              { n: "04", title: "Make and review improvements", copy: "I carry out the agreed work, monitor useful changes and identify what should be improved next." },
            ].map((step) => <article key={step.n} className="relative rounded-2xl border border-white/10 bg-white/[.035] p-6"><span className="text-3xl font-black text-[#d9a52e]/70">{step.n}</span><h3 className="mt-6 text-lg font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-white/50">{step.copy}</p></article>)}
          </div>
        </div>
      </section>

      {/* 6. SUITABILITY */}
      <section className="bg-[#111111] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionLabel>Is SEO right for your business?</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Who Needs SEO Services?</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">SEO may be worth considering if customers search online before choosing a business like yours. It can support local businesses, service providers and companies that want their website to reach people searching for what they offer.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {["Local service businesses", "Professional service providers", "Shops and product businesses", "Businesses with an existing website", "Businesses serving multiple locations", "Businesses building their online presence"].map((item) => <div key={item} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/20 px-4 py-4 text-sm font-semibold text-white/75"><CheckCircle2 size={17} className="shrink-0 text-[#d9a52e]" />{item}</div>)}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="bg-white py-24 text-[#111111]">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <SectionLabel>Before you get started</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">SEO Services FAQs</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-black/55">Straight answers to common questions about SEO, timelines and costs.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, index) => <details key={faq.question} className="group rounded-2xl border border-black/10 bg-[#faf9f6] p-5 sm:p-6" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-sm font-extrabold sm:text-base">{faq.question}<span className="text-xl font-normal text-[#b7831d] transition group-open:rotate-45">+</span></summary>
              <p className="mt-4 max-w-3xl pr-8 text-sm leading-7 text-black/60">{faq.answer}</p>
            </details>)}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="relative overflow-hidden bg-[#080808] py-20">
        <div className="absolute left-1/2 top-0 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#d9a52e]/10 blur-[110px]" />
        <div className="relative mx-auto max-w-4xl px-6 text-center">
          <SectionLabel>Start with a conversation</SectionLabel>
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Want to improve how your business appears on Google?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">Tell me what your business does and what you want to achieve. I can explain whether SEO is the right next step.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <PrimaryLink>Let&apos;s Talk</PrimaryLink>
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/85 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]"><MessageCircle size={16} /> WhatsApp 8618605595</a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[.07] bg-black py-9">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <a href="/" className="flex items-center gap-3"><Image src="/apex-logo.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-full object-cover" /><span className="text-xs font-extrabold uppercase tracking-[.16em]">APEX<span className="text-[#d9a52e]">.</span><span className="mt-1 block text-[8px] font-medium tracking-[.24em] text-white/40">MARKETING AGENCY</span></span></a>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-bold uppercase tracking-[.13em] text-white/45"><a href="/" className="hover:text-[#e9bd54]">Home</a><a href="/#services" className="hover:text-[#e9bd54]">Services</a><a href="/#contact" className="hover:text-[#e9bd54]">Contact</a><a href={whatsappLink} target="_blank" rel="noreferrer" className="hover:text-[#e9bd54]">WhatsApp</a></div>
          <p className="text-[10px] text-white/35">© {new Date().getFullYear()} Apex Marketing Agency. All rights reserved.</p>
        </div>
      </footer>

      <a href={whatsappLink} target="_blank" rel="noreferrer" aria-label="Chat with Apex Marketing Agency on WhatsApp" className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-[#f1c65b]/40 bg-[#d9a52e] text-black shadow-[0_8px_30px_rgba(217,165,46,.25)] transition hover:-translate-y-1">
        <MessageCircle size={23} />
      </a>
    </main>
  );
}

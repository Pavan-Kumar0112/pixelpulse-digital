import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  ArrowRight, ArrowUpRight, BarChart3, CheckCircle2, Clock3,
  Instagram, MapPin, MessageCircle, MousePointerClick, Target, Wallet,
  Users, Image as ImageIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Facebook and Instagram Ads Management | Apex Marketing Agency",
  description:
    "Reach potential customers on Facebook and Instagram with Meta Ads management. Get help with campaign planning, audience targeting, ad creatives and performance reviews.",
  alternates: { canonical: "https://apexmarketingagency.in/meta-ads" },
  openGraph: {
    title: "Facebook and Instagram Ads Management | Apex Marketing Agency",
    description:
      "Meta Ads campaign management to help your business reach relevant audiences on Facebook and Instagram.",
    url: "https://apexmarketingagency.in/meta-ads",
    siteName: "Apex Marketing Agency",
    type: "website",
  },
};

const whatsappLink =
  "https://wa.me/918618605595?text=Hi%20Apex%2C%20I%27d%20like%20to%20discuss%20Facebook%20and%20Instagram%20Ads%20for%20my%20business.";

const faqs = [
  {
    question: "What are Meta Ads?",
    answer:
      "Meta Ads are paid advertisements that businesses can run across platforms such as Facebook and Instagram. You choose the audience, locations, budget and campaign goal. Meta then delivers your ads to people it considers relevant, based on the campaign settings and its advertising system.",
  },
  {
    question: "How much do Facebook and Instagram ads cost?",
    answer:
      "There is no fixed price for every business. Your advertising spend depends on your audience, location, competition, campaign goal and how many people respond. The amount paid to Meta is separate from any fee for managing your campaigns.",
  },
  {
    question: "Are Meta Ads suitable for small businesses?",
    answer:
      "They can be useful for small businesses that want to introduce their products or services to a selected audience. The right approach depends on what you sell, who is likely to buy it and whether you have a clear way to handle enquiries.",
  },
  {
    question: "Can Facebook and Instagram ads generate leads?",
    answer:
      "Yes, campaigns can be set up to encourage people to submit an enquiry, start a conversation or visit your website. The number and quality of leads are not guaranteed. Your offer, audience, ad message and follow-up process all matter.",
  },
  {
    question: "Do I need to post regularly on Instagram to run ads?",
    answer:
      "You do not need to rely only on regular organic posts to advertise. However, a complete and credible profile can help people understand your business when they visit it after seeing an ad.",
  },
  {
    question: "How long does it take for Meta Ads to work?",
    answer:
      "Your ads may start reaching people after they are approved, but useful results take time to assess. The campaign needs enough relevant activity to understand which audiences and messages are working. Timing varies by business, budget and goal.",
  },
  {
    question: "Can you guarantee sales or a fixed number of leads?",
    answer:
      "No. Paid advertising can help your business reach potential customers, but nobody can honestly guarantee a fixed number of sales or enquiries. Results also depend on your product, pricing, offer, audience and how enquiries are handled.",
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
      <ArrowUpRight
        size={16}
        className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      />
    </a>
  );
}

export default function MetaAdsPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-white">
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
              Facebook Ads · Instagram Ads · Campaign Management
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[1.06] tracking-[-.045em] text-white sm:text-5xl md:text-6xl xl:text-[68px]">
              Facebook and Instagram Ads to Reach <span className="text-gradient">More Customers.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              Your potential customers spend time on Facebook and Instagram. I help businesses plan and manage Meta Ads that put their products or services in front of relevant audiences and give people a clear reason to take the next step.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <PrimaryLink>Let&apos;s Talk About Meta Ads</PrimaryLink>
              <a href="#meta-ads-services" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-7 py-4 text-xs font-bold uppercase tracking-[.12em] text-white/80 transition hover:border-[#d9a52e]/60 hover:text-[#f2c65c]">
                Explore Meta Ads <ArrowRight size={15} />
              </a>
            </div>
            <p className="mt-6 text-xs text-white/35">
              Your advertising budget and campaign management charges are separate and explained before work begins.
            </p>
          </div>

          <div className="relative mx-auto w-full max-w-[470px] lg:col-span-5">
            <div className="absolute inset-8 rounded-full bg-[#d9a52e]/10 blur-[85px]" />
            <div className="relative rounded-[28px] border border-[#d9a52e]/25 bg-gradient-to-br from-[#1b1914] via-[#101010] to-[#080808] p-6 shadow-[0_30px_100px_rgba(0,0,0,.55)] sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <div>
                  <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#d9a52e]">Meta advertising</p>
                  <p className="mt-1 text-sm font-semibold text-white">A sample sponsored post</p>
                </div>
                <div className="flex gap-2 text-[#e9bd54]"><Users size={19} /><Instagram size={19} /></div>
              </div>
              <div className="my-6 rounded-xl border border-white/10 bg-black/40 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#d9a52e]/15 text-[#e9bd54]"><ImageIcon size={17} /></div>
                  <div><p className="text-xs font-bold text-white">Your Business</p><p className="text-[9px] text-white/35">Sponsored · Example</p></div>
                </div>
                <div className="mt-4 flex aspect-[4/3] items-center justify-center rounded-lg border border-[#d9a52e]/20 bg-gradient-to-br from-[#302719] via-[#17130d] to-[#090909] p-6 text-center">
                  <div><p className="text-[9px] font-bold uppercase tracking-[.22em] text-[#e9bd54]">Your service, clearly shown</p><p className="mt-3 text-2xl font-black leading-tight text-white">A message that speaks to your customer.</p><p className="mt-3 text-xs text-white/45">Use an image or video that makes your offer easy to understand.</p></div>
                </div>
                <p className="mt-4 text-xs leading-5 text-white/65">A short explanation of what you offer and why someone should learn more.</p>
                <div className="mt-4 flex items-center justify-between rounded-lg bg-[#d9a52e] px-4 py-3 text-[10px] font-extrabold uppercase tracking-wider text-black"><span>Learn More</span><ArrowUpRight size={14} /></div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><Target size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold text-white">Relevant audience</p><p className="mt-1 text-[9px] leading-4 text-white/40">Reach people based on campaign settings.</p></div>
                <div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><MousePointerClick size={17} className="mb-2 text-[#e9bd54]" /><p className="text-[10px] font-bold text-white">Clear next step</p><p className="mt-1 text-[9px] leading-4 text-white/40">Make it easy to enquire or learn more.</p></div>
              </div>
              <p className="mt-5 border-t border-white/10 pt-4 text-[9px] leading-5 text-white/35">Illustrative ad concept. Actual placements and formats depend on Meta&apos;s available options and campaign settings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY: immediately after hero */}
      <section className="relative overflow-hidden bg-white py-16 text-[#111111] sm:py-20">
        <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#d9a52e]/10 blur-[90px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionLabel>Experience you can speak to directly</SectionLabel>
            <h2 className="max-w-2xl text-3xl font-black leading-tight tracking-tight sm:text-4xl">Meta Ads Planned Around Your Business</h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-black/60 sm:text-base">
              I have spent over 2,920 hours working on digital marketing for businesses across different industries, including landscaping, real estate, restaurants, education, interiors and fitness. At Apex, you deal directly with me. I take time to understand your customers, your offer and what you want your advertising to achieve.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Clock3 className="mb-5 text-[#b7831d]" size={25} /><p className="text-4xl font-black tracking-tight">2,920+</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Hours of marketing work</p></div>
            <div className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Target className="mb-5 text-[#b7831d]" size={25} /><p className="text-xl font-black tracking-tight">Direct</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.16em] text-black/45">Communication and involvement</p></div>
          </div>
        </div>
      </section>

      {/* 3. SERVICE DETAILS */}
      <section id="meta-ads-services" className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What I can work on</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Facebook and Instagram Ads for Businesses</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">An effective campaign needs the right audience, a clear message and a useful next step. Each part should support the goal of your business.</p>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Instagram size={22} /></div>
              <h3 className="text-xl font-extrabold">Instagram Ads Management</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">Use image, video, Stories and other available placements to introduce your business and explain what makes your offer worth considering.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">{["Plan ad messages for your products or services","Prepare or guide the choice of suitable images and videos","Choose audiences and locations relevant to your business","Direct interested people to your profile, website or enquiry option"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul>
            </article>
            <article className="rounded-3xl border border-white/10 bg-[#111111] p-7 sm:p-9">
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#e9bd54]"><Users size={22} /></div>
              <h3 className="text-xl font-extrabold">Facebook Ads and Lead Campaigns</h3>
              <p className="mt-4 text-sm leading-7 text-white/55">Reach people on Facebook and set up campaigns that encourage suitable prospects to contact your business or submit their details.</p>
              <ul className="mt-6 space-y-3 text-sm text-white/75">{["Choose a campaign goal that matches your business need","Set audience, location and placement settings","Create clear ad copy and calls to action","Review lead quality and campaign activity where tracking allows"].map((item) => <li key={item} className="flex gap-3"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-[#d9a52e]" />{item}</li>)}</ul>
            </article>
          </div>
        </div>
      </section>

      {/* 4. LEAD GENERATION */}
      <section className="relative overflow-hidden bg-white py-24 text-[#111111]">
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-[#d9a52e]/10 blur-[100px]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>From attention to action</SectionLabel>
            <h2 className="text-3xl font-black leading-tight tracking-tight sm:text-4xl">Facebook Ads for Lead Generation</h2>
            <p className="mt-5 text-sm leading-7 text-black/60">Getting someone to notice an ad is only the first step. The campaign should make it easy for an interested person to ask a question, request a quote or learn more.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {[
              { icon: Target, title: "Reach a relevant audience", copy: "Choose audience and location settings that fit the people your business can serve." },
              { icon: ImageIcon, title: "Show what you offer", copy: "Use clear visuals and simple copy so people understand your product or service." },
              { icon: MousePointerClick, title: "Make the next step clear", copy: "Guide people to a form, message, website page or another suitable enquiry route." },
              { icon: BarChart3, title: "Review the enquiries", copy: "Look beyond clicks and review the enquiries and actions that matter to your business." },
            ].map((item) => { const Icon = item.icon; return <article key={item.title} className="rounded-2xl border border-black/10 bg-[#faf9f6] p-6"><Icon size={23} className="mb-5 text-[#b7831d]" /><h3 className="text-base font-extrabold">{item.title}</h3><p className="mt-3 text-sm leading-6 text-black/55">{item.copy}</p></article>; })}
          </div>
        </div>
      </section>

      {/* 5. COST */}
      <section className="bg-[#111111] py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>Know where the money goes</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Much Do Facebook and Instagram Ads Cost?</h2>
            <p className="mt-5 text-sm leading-7 text-white/55">There are two separate costs to plan for: the advertising budget paid to Meta and the fee for managing your campaigns. Both should be clear before the campaign starts.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <article className="rounded-2xl border border-[#d9a52e]/20 bg-gradient-to-br from-[#17140e] to-[#101010] p-7"><Wallet size={25} className="mb-5 text-[#e9bd54]" /><h3 className="text-lg font-extrabold">Meta Ads budget</h3><p className="mt-3 text-sm leading-7 text-white/55">The amount you set aside for Facebook and Instagram advertising. It depends on your audience, locations, competition and campaign goal.</p></article>
            <article className="rounded-2xl border border-white/10 bg-[#0b0b0b] p-7"><Target size={25} className="mb-5 text-[#e9bd54]" /><h3 className="text-lg font-extrabold">Campaign management</h3><p className="mt-3 text-sm leading-7 text-white/55">The fee for planning, setting up, reviewing and improving your campaigns. The work and charges are discussed with you beforehand.</p></article>
          </div>
        </div>
      </section>

      {/* 6. PROCESS */}
      <section className="bg-[#0b0b0b] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <SectionLabel>What happens next</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">How Meta Ads Management Works</h2>
            <p className="mt-5 text-sm leading-7 text-white/50">The campaign starts with understanding your business and the people you want to reach.</p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: "Understand your business", copy: "I learn about your offer, customers, service areas and the action you want people to take." },
              { n: "02", title: "Plan the campaign", copy: "I choose a suitable campaign goal, audience approach, budget and destination for interested people." },
              { n: "03", title: "Prepare and launch ads", copy: "I prepare the ad message and creative direction, set up the campaign and submit it for review." },
              { n: "04", title: "Review and improve", copy: "I check campaign activity and available enquiry data, then make suitable adjustments." },
            ].map((step) => <article key={step.n} className="rounded-2xl border border-white/10 bg-white/[.035] p-6"><span className="text-3xl font-black text-[#d9a52e]/70">{step.n}</span><h3 className="mt-6 text-lg font-extrabold">{step.title}</h3><p className="mt-3 text-sm leading-7 text-white/50">{step.copy}</p></article>)}
          </div>
        </div>
      </section>

      {/* 7. META ADS VS GOOGLE ADS */}
      <section className="bg-white py-24 text-[#111111]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <SectionLabel>Choosing the right approach</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Meta Ads vs Google Ads: What Is the Difference?</h2>
            <p className="mt-5 text-sm leading-7 text-black/55">Both are paid advertising options, but they reach people in different situations.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-3xl border border-[#d9a52e]/30 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#d9a52e]/10 text-[#b7831d]"><Instagram size={22} /></div><h3 className="text-xl font-extrabold">Facebook and Instagram Ads</h3><p className="mt-4 text-sm leading-7 text-black/60">Show your business to selected audiences while they browse social platforms. Useful for introducing an offer, building interest and encouraging people to enquire.</p></article>
            <article className="rounded-3xl border border-black/10 bg-[#faf9f6] p-7 sm:p-9"><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-black/[.05] text-[#b7831d]"><Target size={22} /></div><h3 className="text-xl font-extrabold">Google Search Ads</h3><p className="mt-4 text-sm leading-7 text-black/60">Show paid ads to people searching Google for products or services like yours. Useful for reaching people who are actively looking for a particular solution.</p></article>
          </div>
          <p className="mx-auto mt-7 max-w-3xl text-center text-xs leading-6 text-black/45">The right choice depends on your customers, offer, budget and goals. Some businesses may benefit from using both.</p>
        </div>
      </section>

      {/* 8. FAQ */}
      <section className="bg-[#111111] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mb-12 text-center">
            <SectionLabel>Before you get started</SectionLabel>
            <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Facebook and Instagram Ads FAQs</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/50">Straight answers about Meta Ads, budgets, enquiries and campaign management.</p>
          </div>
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
          <h2 className="text-3xl font-black tracking-tight sm:text-5xl">Want to Reach More People on Facebook and Instagram?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/55">Tell me what your business offers, who you want to reach and what you want your advertising to achieve. I can help you understand whether Meta Ads are a suitable option.</p>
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

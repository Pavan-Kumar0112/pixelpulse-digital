
"use client";

import React from "react";
import Accordion from "../ui/Accordion";

const FAQ_ITEMS = [
  {
    id: "1",
    question: "Who will actually be handling my marketing?",
    answer:
      "Your marketing will be handled directly by me. From understanding your business and planning campaigns to monitoring performance, I stay personally involved in the work. You'll know exactly who you're communicating with and who is handling your marketing.",
  },
  {
    id: "2",
    question: "How will I know whether your work is actually making a difference?",
    answer:
      "I'll share relevant performance updates so you can see what's happening with your campaigns. Depending on the service, this may include website traffic, Google search visibility, enquiries, advertising performance and other useful metrics. You'll have a clearer picture of where your marketing efforts are going.",
  },
  {
    id: "3",
    question: "Do you guarantee first-page Google rankings or a fixed number of leads?",
    answer:
      "No genuine marketer can guarantee exact Google rankings or a fixed number of leads. Search rankings, customer behaviour and advertising performance depend on several factors. My focus is on doing the right work, monitoring the results and improving the approach based on what the data shows.",
  },
  {
    id: "4",
    question: "How much do I need to spend on Google or Meta Ads?",
    answer:
      "Your advertising budget depends on your business, target audience, location and goals. We'll discuss a suitable starting budget before launching campaigns. The advertising spend goes directly towards the respective advertising platform and is separate from my service charges.",
  },
  {
    id: "5",
    question: "How will you keep me updated about my campaigns?",
    answer:
      "I believe you should always know what's happening with your marketing. I'll keep you informed about the work being carried out, important campaign updates and areas that may need improvement. You can also reach out to me directly if you have questions or concerns.",
  },
  {
    id: "6",
    question: "Will I have access to my Google Ads, Meta Ads and other business accounts?",
    answer:
      "Yes. Your business accounts should remain under your ownership. I'll work with the necessary access permissions to manage the agreed marketing activities. You won't have to hand over ownership of your business accounts to me.",
  },
  {
    id: "7",
    question: "How will you understand my business before starting?",
    answer:
      "Before starting, I'll take time to understand your business, your customers, your services and what you want to achieve. This helps me decide which marketing activities make sense for your business instead of following the same approach for everyone.",
  },
  {
    id: "8",
    question: "Can you help if my business already runs advertisements but isn't getting enough enquiries?",
    answer:
      "Yes. I'll first look at your existing campaigns, audience targeting, advertisements and the page customers land on. This helps identify possible reasons why you're not receiving the enquiries you expect and what could be improved.",
  },
  {
    id: "9",
    question: "Will you work on both my Google presence and my website?",
    answer:
      "Yes. Depending on your business and requirements, I can work on your Google Business Profile and website to improve how your business appears when potential customers search for your products or services. The aim is to help more relevant people discover your business online.",
  },
  {
    id: "10",
    question: "How do we get started?",
    answer:
      "Simply get in touch through WhatsApp or the contact form. We'll discuss your business, what you're looking to achieve and which marketing services would be suitable. From there, we can discuss the next steps.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-primary/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-primary">
            Got Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-bg-dark tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-muted text-base leading-relaxed">
            A few things you may want to know before getting started.
          </p>
        </div>

        {/* FAQs Accordion */}
        <Accordion items={FAQ_ITEMS} />

      </div>
    </section>
  );
}

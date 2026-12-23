import type { Metadata } from 'next';
import { CONTACT_EMAIL } from '@/lib/site';

export const metadata: Metadata = {
  title: "Privacy and Cookies — A Pilgrim's Tour",
  description: "What personal information A Pilgrim's Tour collects, why we use it, who handles it, and the choices you have.",
  alternates: { canonical: '/privacy' },
};

const h2 = 'font-display text-2xl text-slate-deep';
const p = 'mt-3 leading-relaxed text-stone';
const li = 'leading-relaxed text-stone';

export default function PrivacyPage() {
  const email = <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-forest underline underline-offset-4">{CONTACT_EMAIL}</a>;
  return (
    <article className="bg-parchment px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl space-y-10">
        <header>
          <h1 className="font-display text-4xl text-slate-deep sm:text-5xl">Privacy and cookies</h1>
          <p className="mt-5 text-lg leading-relaxed text-stone">This page explains what A Pilgrim&apos;s Tour does with your personal information. A Pilgrim&apos;s Tour is run by Jamie Green, who is responsible for that information. You can contact us about it at {email}.</p>
          <p className="mt-3 text-sm text-stone">Last updated December 2026</p>
        </header>
        <section>
          <h2 className={h2}>What we collect and why</h2>
          <ul className="mt-3 list-disc space-y-3 pl-5">
            <li className={li}><strong className="text-slate-deep">When you enquire:</strong> your name, email address, phone number if you give it, and what you tell us about your plans. We use this to reply and to prepare a proposal, because you have asked us to.</li>
            <li className={li}><strong className="text-slate-deep">When you book or pay:</strong> the details needed to arrange your trip and keep our accounts. We need these to carry out our contract with you and to meet our legal duties. Stripe takes card payments, and we never see your full card number.</li>
            <li className={li}><strong className="text-slate-deep">When you visit the site:</strong> our hosting provider keeps short technical logs, such as your IP address, to run the site securely. That is in our legitimate interests. If you accept analytics cookies, we also see which pages are visited.</li>
          </ul>
          <p className={p}>Please only tell us about your health or beliefs if it helps us plan your walk. If you do, we use it only for that, with your consent.</p>
        </section>
        <section>
          <h2 className={h2}>Who handles it</h2>
          <p className={p}>We do not sell your information. These companies process it for us: Vercel hosts the site, Resend sends enquiry emails, Apple provides our mailbox, Stripe takes payments, and Google provides analytics if you accept it. If you book, we share what is needed with the places you stay, baggage carriers and guides.</p>
          <p className={p}>Some of these companies handle information outside the UK. When they do, UK data protection law requires safeguards, such as approved contract terms.</p>
        </section>
        <section>
          <h2 className={h2}>How long we keep it</h2>
          <p className={p}>We keep enquiries for as long as we need them to reply and help you plan. We keep booking and payment records for as long as tax and other laws require. You can ask us to delete your enquiry at any time.</p>
        </section>
        <section id="cookies">
          <h2 className={h2}>Cookies</h2>
          <p className={p}>We use Google Analytics cookies only if you accept them. Their names begin with <code>_ga</code>, and they can last up to two years. They tell us how many people visit and which pages they read. We also store your cookie choice in your browser, so that we do not ask on every page.</p>
          <p className={p}>To change your mind, select &ldquo;Cookie choices&rdquo; at the bottom of any page.</p>
          <p className={p}>Some route photos load from Unsplash, which receives your IP address when your browser requests them.</p>
        </section>
        <section>
          <h2 className={h2}>Your rights</h2>
          <p className={p}>You can ask for a copy of your information, or ask us to correct it, delete it, limit how we use it or pass it to someone else. You can also object to how we use it, and withdraw consent at any time. Write to {email}.</p>
          <p className={p}>If you are unhappy with how we handle your information, please tell us first so we can try to put it right. You can also complain to the <a href="https://ico.org.uk" className="font-medium text-forest underline underline-offset-4">Information Commissioner&apos;s Office</a>.</p>
        </section>
      </div>
    </article>
  );
}

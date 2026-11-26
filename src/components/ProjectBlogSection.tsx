import React, { useState } from 'react';
import { BookOpen, Copy, Check, ArrowUpRight } from 'lucide-react';
import conceptIllustration from '../assets/images/creditsense_concept_blog_1795716880941.jpg';

interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  subtitle: string;
  hasIllustration?: boolean;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  takeaway: string;
}

const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'overall-concept',
    category: 'Overall Idea & Concept',
    readTime: '4 min read',
    date: 'November 2026',
    title: 'The Idea Behind CreditSense: Making Credit Card Math Simple for Everyday Spenders',
    subtitle:
      'Why choosing a credit card should start with your monthly spending habits rather than bank advertisements or joining gifts.',
    hasIllustration: true,
    sections: [
      {
        heading: '1. The Problem With How People Pick Credit Cards',
        paragraphs: [
          'Most college students and young working professionals get their first credit card through a bank call, a mall kiosk, or a friend referral. Very few people stop to check whether that card actually matches what they spend money on every month.',
          'Someone who orders food online and pays utility bills ends up holding a travel card with a high annual fee, while a frequent flyer gets stuck with a basic card that offers almost no lounge or ticket value. On top of that, bank websites list rewards in points, caps, and fine print that are hard to compare side by side.'
        ]
      },
      {
        heading: '2. Core Concept of CreditSense',
        paragraphs: [
          'CreditSense was designed around one practical idea: instead of asking users to read dozens of bank brochures, turn credit card selection into clear rupee math. A user only needs to enter five everyday numbers—monthly take-home salary, online shopping, food and dining, travel, and utility bills—or pick a lifestyle preset.',
          'From those five inputs, the system estimates yearly rewards across Indian credit cards, subtracts any annual maintenance fee, and highlights the cards that leave the most real money in the user’s pocket.'
        ]
      },
      {
        heading: '3. How the Three Modules Fit Together',
        paragraphs: [
          'First, the Card Finder ranks cards based on actual spending categories and basic salary eligibility so beginners do not waste time applying for cards they cannot qualify for.',
          'Second, the Savings & Fee ROI Calculator shows net yearly savings. A card advertising 5% cashback looks attractive until you notice a ₹1,000 or ₹2,500 annual fee. Checking whether your yearly spend crosses the fee-waiver mark gives an honest picture of real profit.',
          'Third, the Interest & Debt Warning module focuses on risk. Many first-time cardholders assume paying the "5% Minimum Due" keeps them safe. In reality, carrying a balance triggers roughly 3.5% interest per month (42% per year) along with 18% GST and late fees, quickly wiping out a whole year of cashback.'
        ]
      },
      {
        heading: '4. Goal of the Project',
        paragraphs: [
          'The goal of CreditSense is financial clarity, not promoting debt. A credit card only works in your favour when you pick one suited to your routine expenses, check the annual fee math upfront, and pay the full statement balance on time every single month.'
        ]
      }
    ],
    takeaway:
      'A good credit card decision comes down to three checks: match your real monthly categories, verify net savings after annual fees, and never carry an unpaid balance past the due date.'
  },
  {
    id: 'fee-waiver-math',
    category: 'Savings Logic',
    readTime: '3 min read',
    date: 'November 2026',
    title: 'Headline Cashback vs. Net Savings: Why Annual Fees Matter',
    subtitle:
      'How a ₹0 lifetime-free card can sometimes beat a premium 5% rewards card for modest monthly budgets.',
    sections: [
      {
        heading: 'Looking Past the Reward Percentage',
        paragraphs: [
          'Banks advertise high reward rates in bold text, such as 5% cashback on shopping or 10% on partner apps. However, reward percentages alone do not tell you what you actually gain at the end of twelve months.',
          'If you spend ₹8,000 per month and earn 3% cashback, your gross reward for the year is ₹2,880. If the card charges ₹1,000 plus GST as an annual fee and requires ₹2,00,000 in yearly spend to waive it, almost 40% of your rewards go straight back to the bank.'
        ]
      },
      {
        heading: 'Checking the Waiver Threshold First',
        paragraphs: [
          'Every paid card has a break-even point. Inside the CreditSense calculator, comparing your projected annual spend against the fee-waiver threshold makes it obvious whether a paid card pays for itself or if a zero-fee card gives higher net savings.'
        ]
      }
    ],
    takeaway:
      'Always subtract the annual fee from gross annual rewards unless your normal monthly spending comfortably crosses the fee-waiver requirement.'
  },
  {
    id: 'minimum-due-trap',
    category: 'Debt Awareness',
    readTime: '3 min read',
    date: 'November 2026',
    title: 'Why Paying Only the 5% Minimum Due Costs So Much',
    subtitle:
      'A plain-language look at how revolving credit card interest quietly erases years of cashback.',
    sections: [
      {
        heading: 'What "Minimum Amount Due" Actually Means',
        paragraphs: [
          'Every monthly card statement highlights a small Minimum Amount Due—usually around 5% of the total bill. Paying that small amount keeps your account from being marked as defaulted, which leads many beginners to believe they are avoiding penalties.',
          'In practice, once you leave even part of the statement unpaid, the interest-free grace period disappears. Banks charge roughly 3.5% interest per month on the remaining balance—and often on new purchases from day one—plus 18% GST on all interest charges.'
        ]
      },
      {
        heading: 'One Delayed Bill vs. Whole-Year Rewards',
        paragraphs: [
          'On an unpaid bill of ₹25,000 carried for two months, interest and GST alone cross ₹2,000—more than what many entry-level cards earn in rewards over six months. Keeping the Interest Warning tool alongside the recommender reminds users that disciplined full payments are the foundation of smart card use.'
        ]
      }
    ],
    takeaway:
      'Treat the credit card due date as non-negotiable: paying 100% of the statement balance keeps your interest cost at zero.'
  }
];

interface ProjectBlogSectionProps {
  onNavigateHome: () => void;
  onNavigateToSection: (sectionId: string) => void;
}

export function ProjectBlogSection({
  onNavigateHome,
  onNavigateToSection,
}: ProjectBlogSectionProps) {
  const [activeId, setActiveId] = useState<string>('overall-concept');
  const [copied, setCopied] = useState<boolean>(false);

  const activeArticle =
    BLOG_ARTICLES.find((article) => article.id === activeId) || BLOG_ARTICLES[0];

  const handleCopySummary = async () => {
    const plainText = [
      activeArticle.title,
      activeArticle.subtitle,
      '',
      ...activeArticle.sections.flatMap((section) => [
        section.heading,
        ...section.paragraphs,
        ''
      ]),
      `Key Takeaway: ${activeArticle.takeaway}`
    ].join('\n');

    try {
      await navigator.clipboard.writeText(plainText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div id="project-blog" className="py-10 sm:py-16 bg-[#050816] min-h-[75vh]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Top Back Navigation & Page Header */}
        <div className="space-y-6 border-b border-blue-900/40 pb-8">
          <button
            onClick={onNavigateHome}
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-blue-400 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Home</span>
          </button>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <BookOpen className="w-4 h-4 text-blue-400" />
                <span>CreditSense Blog</span>
                <span aria-hidden="true">·</span>
                <span className="text-slate-400">Overall Idea &amp; Concept</span>
              </div>
              <h1 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-bold text-white tracking-tight [text-wrap:balance]">
                Project Blog &amp; Core Concept
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                A dedicated overview of why CreditSense was built, how the rupee math works behind the scenes, and the financial principles behind every module.
              </p>
            </div>

            {/* Interactive Post Selector Tabs */}
            <div
              role="tablist"
              aria-label="Blog articles"
              className="flex flex-wrap items-center gap-1.5 p-1 bg-[#0a192f] border border-blue-900/40 rounded-xl shrink-0"
            >
              {BLOG_ARTICLES.map((post, idx) => {
                const isActive = post.id === activeArticle.id;
                const shortLabel =
                  idx === 0
                    ? 'Overall Concept'
                    : idx === 1
                    ? 'Fee & ROI Math'
                    : 'Minimum Due Trap';
                return (
                  <button
                    key={post.id}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(post.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-300 hover:text-white hover:bg-blue-950/60'
                    }`}
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Editorial Article Container */}
        <article className="bg-[#0a192f] border border-blue-900/40 rounded-2xl overflow-hidden shadow-xl shadow-black/40">
          {/* Optional Lead Illustration */}
          {activeArticle.hasIllustration && (
            <div className="relative w-full aspect-[16/7] bg-[#050816] border-b border-blue-900/40 overflow-hidden">
              <img
                src={conceptIllustration}
                alt="Illustration showing a credit card balanced against rupee savings bars on a dark navy backdrop"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f] via-transparent to-transparent pointer-events-none" />
            </div>
          )}

          {/* Article Body */}
          <div className="p-6 sm:p-10 max-w-3xl mx-auto space-y-8">
            {/* Unboxed Metadata Line */}
            <header className="space-y-3 border-b border-blue-900/30 pb-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span className="text-blue-300 font-semibold">{activeArticle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span>{activeArticle.readTime}</span>
              </div>

              <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold text-white leading-snug [text-wrap:balance]">
                {activeArticle.title}
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                {activeArticle.subtitle}
              </p>
            </header>

            {/* Prose Sections */}
            <div className="space-y-7">
              {activeArticle.sections.map((section) => (
                <section key={section.heading} className="space-y-3">
                  <h3 className="font-['Space_Grotesk'] text-lg font-bold text-white">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-[15px] text-slate-300 leading-[1.75]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>

            {/* Key Takeaway Box (subtle all-around hairline border) */}
            <div className="p-5 rounded-xl bg-[#050816] border border-blue-900/50 space-y-1.5">
              <p className="text-xs font-semibold text-emerald-400">
                Key Takeaway
              </p>
              <p className="text-sm text-slate-200 leading-relaxed">
                {activeArticle.takeaway}
              </p>
            </div>

            {/* Article Footer Actions */}
            <div className="pt-4 border-t border-blue-900/30 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={handleCopySummary}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#050816] hover:bg-blue-950/70 border border-blue-900/50 text-xs font-semibold text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-300">Article Text Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-blue-400" />
                    <span>Copy Article Text</span>
                  </>
                )}
              </button>

              <button
                onClick={() => onNavigateToSection('recommender')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Open Card Finder on Home</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </article>

        {/* Bottom Article Index Strip for Quick Switching */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BLOG_ARTICLES.map((post) => {
            const isCurrent = post.id === activeArticle.id;
            return (
              <button
                key={post.id}
                onClick={() => {
                  setActiveId(post.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left p-5 rounded-xl border transition-colors cursor-pointer space-y-2 ${
                  isCurrent
                    ? 'bg-blue-950/50 border-blue-500/60'
                    : 'bg-[#0a192f] border-blue-900/40 hover:border-blue-500/40'
                }`}
              >
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className={isCurrent ? 'text-blue-300 font-semibold' : 'text-slate-300 font-medium'}>
                    {post.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{post.readTime}</span>
                </div>
                <p className="text-sm font-bold text-white leading-snug">
                  {post.title}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

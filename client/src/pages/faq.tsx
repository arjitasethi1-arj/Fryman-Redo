import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft } from "lucide-react";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";

const faqSections = [
  {
    title: "About Fryman PC",
    questions: [
      {
        q: "What is Fryman PC?",
        a: "Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. We're based in Long Island and handle matters in New York and New Jersey state and federal courts, and in mediation and arbitration.",
      },
      {
        q: "Who does Fryman PC represent?",
        a: "We represent founders, entrepreneurs, investors, and businesses, including startups, small businesses, and established companies. We handle both litigation and corporate matters for clients across industries including technology, healthcare, real estate, and consumer goods.",
      },
      {
        q: "How do I contact Fryman PC?",
        a: "Call us at (516) 804-7040, email info@frymanpc.com, or schedule a call through our website.",
      },
    ],
  },
  {
    title: "About Commercial Litigation",
    questions: [
      {
        q: "What is commercial litigation?",
        a: "Commercial litigation encompasses legal disputes between businesses or involving business matters. It includes contract disputes, partner and shareholder disputes, intellectual property disputes, breach of fiduciary duty claims, and other conflicts arising from business relationships. It's handled in court, arbitration, or mediation.",
      },
      {
        q: "How long does commercial litigation take?",
        a: "Emergency matters seeking injunctive relief can resolve within days or weeks. Most commercial litigation cases run 12 to 36 months from filing through trial, though many cases settle earlier.",
      },
      {
        q: "What is the difference between arbitration and litigation?",
        a: "Litigation is handled in court before a judge (and sometimes a jury). Arbitration is a private process where disputes are resolved by one or more arbitrators. Many business contracts include arbitration clauses. Fryman PC handles both.",
      },
    ],
  },
  {
    title: "About Business Disputes",
    questions: [
      {
        q: "What is business dissolution?",
        a: "Business dissolution is the legal process of ending a business entity, a partnership, LLC, or corporation. It involves winding down operations, paying creditors, distributing assets, and filing dissolution documents. Disputes often arise over valuation, buyout terms, and liability allocation.",
      },
      {
        q: "What is shareholder oppression?",
        a: "Shareholder oppression occurs when majority owners use their control to harm minority owners, by excluding them from management, denying distributions, diluting their ownership, or terminating their employment to eliminate their equity. Minority owners may have legal remedies including forced buyouts.",
      },
    ],
  },
  {
    title: "About IP & Employment",
    questions: [
      {
        q: "What is trade secret misappropriation?",
        a: "Trade secret misappropriation occurs when someone improperly acquires, discloses, or uses another party's confidential business information. Common scenarios: departing employees taking proprietary information to competitors, or former co-founders using company technology at a competing business.",
      },
      {
        q: "Are non-compete agreements enforceable in New York?",
        a: "New York courts enforce non-compete agreements if they are reasonable in scope, duration, and geography, and protect a legitimate business interest such as trade secrets or customer relationships. Overbroad restrictions generally won't be enforced. The specific facts of each agreement matter.",
      },
    ],
  },
  {
    title: "About Corporate Services",
    questions: [
      {
        q: "What is a fractional general counsel?",
        a: "A fractional GC is an experienced attorney who provides ongoing legal counsel on a part-time or as-needed basis, without the cost of a full-time hire. It gives startups access to senior legal advice for contracts, negotiations, employment matters, and strategic legal questions.",
      },
      {
        q: "Does Fryman PC help with startup formation?",
        a: "Yes. We help founders choose the right entity structure, form the entity, establish governance documents, and address co-founder equity arrangements from the start.",
      },
      {
        q: "Does Fryman PC handle trademark registration?",
        a: "Yes. Moshe D. Lapin has handled over 1,000 trademark and copyright matters and maintains an active USPTO Trademark Trial and Appeal Board practice.",
      },
      {
        q: "Can Fryman PC help with SAFE agreements?",
        a: "Yes. We assist founders and investors with SAFE agreements, convertible notes, stock purchase agreements, and other investment documentation.",
      },
    ],
  },
  {
    title: "About Working With Us",
    questions: [
      {
        q: "Where is Fryman PC located?",
        a: "Fryman PC is based in Long Island, New York. The firm can be reached at (516) 804-7040 or info@frymanpc.com. We represent clients throughout New York and New Jersey.",
      },
      {
        q: "How much does it cost to hire Fryman PC?",
        a: "Costs depend on the nature of the matter and the fee arrangement. Fryman PC offers various fee structures depending on the type of matter. Contact the firm at (516) 804-7040 or info@frymanpc.com to discuss fees during an initial consultation.",
      },
    ],
  },
];

const allQuestions = faqSections.flatMap((s) => s.questions);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. The firm is based in Long Island, New York, and handles matters in New York and New Jersey state and federal courts, as well as in mediation and arbitration. Practice areas include contract disputes, business dissolution, intellectual property litigation, breach of fiduciary duty, employment disputes, startup formation, trademark registration, and fractional general counsel services."
      }
    },
    {
      "@type": "Question",
      "name": "What is commercial litigation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Commercial litigation encompasses legal disputes between businesses or involving business matters. It includes contract disputes, partnership and shareholder disputes, intellectual property disputes, breach of fiduciary duty claims, employment disputes, and other conflicts arising from business relationships and transactions. Commercial litigation is handled in state or federal court, though many business contracts require arbitration."
      }
    },
    {
      "@type": "Question",
      "name": "What types of disputes does Fryman PC handle?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC handles contract disputes, business dissolution and partner disputes, intellectual property misappropriation (including trade secrets), breach of fiduciary duty, copyright and trademark disputes, employment disputes, civil RICO and business fraud, franchise disputes, defamation, and commercial real estate disputes. On the corporate side, the firm handles startup formation, trademark registration, investment contracts, and fractional general counsel services."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC represent startups?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Fryman PC represents startups, founders, and investors in both litigation and corporate matters. The firm understands startup equity structures, SAFE agreements, cap tables, and founder dynamics. Matthew Holt provides fractional general counsel services specifically for founders and startups."
      }
    },
    {
      "@type": "Question",
      "name": "What is a fractional general counsel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A fractional general counsel is an experienced attorney who provides ongoing legal counsel to a company on a part-time or as-needed basis, without the cost of a full-time in-house hire. Fryman PC offers fractional GC services for startups and growing businesses that need regular access to senior legal counsel for contracts, negotiations, employment matters, and strategic legal questions."
      }
    },
    {
      "@type": "Question",
      "name": "What is business dissolution?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Business dissolution is the legal process of ending a business entity such as a partnership, LLC, or corporation. It involves winding down operations, paying creditors, distributing assets to owners, and filing dissolution documents with the state. Disputes often arise over asset valuation, buyout terms, and liability allocation. Fryman PC represents clients on all sides of dissolution disputes."
      }
    },
    {
      "@type": "Question",
      "name": "What is shareholder oppression?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Shareholder oppression occurs when majority shareholders use their control to harm minority shareholders, for example, by excluding them from management, refusing to declare dividends, diluting their ownership, or terminating their employment to eliminate their equity stake. Minority shareholders may have legal remedies including forced buyouts. Fryman PC represents both majority and minority owners in these disputes."
      }
    },
    {
      "@type": "Question",
      "name": "What is trade secret misappropriation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Trade secret misappropriation occurs when someone improperly acquires, discloses, or uses another party's confidential business information that derives economic value from not being publicly known. Common scenarios include departing employees taking proprietary information to competitors, former co-founders using company technology to start competing businesses, and business partners breaching confidentiality obligations. Fryman PC has represented technology companies in federal court in trade secret misappropriation cases."
      }
    },
    {
      "@type": "Question",
      "name": "Are non-compete agreements enforceable in New York?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "New York courts enforce non-compete agreements if they are reasonable in scope, duration, and geographic area, and protect a legitimate business interest such as trade secrets or customer relationships. However, New York courts scrutinize these agreements carefully and will not enforce overbroad restrictions. The enforceability of any specific non-compete agreement depends on its terms and the circumstances. Fryman PC advises clients on non-compete enforcement and defense."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC handle trademark registration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Moshe D. Lapin, Counsel at Fryman PC, has handled over 1,000 trademark and copyright matters and maintains a large Trademark Trial and Appeal Board practice at the USPTO. The firm handles trademark registration, opposition proceedings, trademark infringement disputes, and copyright protection."
      }
    },
    {
      "@type": "Question",
      "name": "How much does it cost to hire Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Costs depend on the nature of the matter and the fee arrangement. Fryman PC offers various fee structures depending on the type of matter. Contact the firm at (516) 804-7040 or info@frymanpc.com to discuss fees during an initial consultation."
      }
    },
    {
      "@type": "Question",
      "name": "Where is Fryman PC located?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC is based in Long Island, New York. The firm can be reached at (516) 804-7040 or info@frymanpc.com. The firm represents clients throughout New York and New Jersey."
      }
    },
    {
      "@type": "Question",
      "name": "How do I contact Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Call Fryman PC at (516) 804-7040, email info@frymanpc.com, or schedule a call directly through the firm's website at fryman-pc.replit.app."
      }
    }
  ]
};

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          <div className="flex items-center min-w-0">
            <Link href="/" className="block hover:opacity-80 transition-opacity">
              <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-14 sm:h-16 w-auto mix-blend-multiply" />
            </Link>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 px-2 sm:px-4" data-testid="button-back-home">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to Home</span>
              </Button>
            </Link>
            <Button size="sm" className="shadow-lg shadow-primary/25 text-xs sm:text-sm px-3 sm:px-4" asChild data-testid="button-header-schedule">
              <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                <span className="sm:hidden">Call</span>
                <span className="hidden sm:inline">Schedule a Call</span>
              </a>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="block">
            <img src={frymanLogo} alt="Fryman PC" className="h-12 w-auto brightness-0 invert" />
          </Link>
          <div className="text-sm text-background/50 text-center">
            <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
            <p className="mt-1">&copy; {new Date().getFullYear()} Fryman PC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Commercial Litigation & Corporate Law FAQ | Fryman PC"
        description="Answers to frequently asked questions about commercial litigation, contract disputes, business dissolution, intellectual property, startup formation, and fractional general counsel from Fryman PC."
        canonical="https://fryman-pc.replit.app/faq"
        schema={faqSchema}
      />
      <Header />
      
      <main className="flex-1 pt-24">
        <section className="py-20 sm:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-faq-headline">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-faq-lead">
                Answers to common questions about commercial litigation, corporate legal services, and working with Fryman PC. If you don't find what you're looking for, contact us at (516) 804-7040 or info@frymanpc.com.
              </p>
            </motion.div>
            
            <div className="space-y-16">
              {faqSections.map((section, sectionIndex) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + sectionIndex * 0.1 }}
                >
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8" data-testid={`text-section-title-${sectionIndex}`}>
                    {section.title}
                  </h2>
                  <div className="grid grid-cols-1 gap-6">
                    {section.questions.map((item, questionIndex) => (
                      <Card
                        key={questionIndex}
                        className="p-6 sm:p-8 border-border/50"
                        data-testid={`card-faq-${sectionIndex}-${questionIndex}`}
                      >
                        <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-3">
                          {item.q}
                        </h3>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.a}
                        </p>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-20 text-center"
            >
              <Card className="p-10 sm:p-14 border-border/50 shadow-xl max-w-2xl mx-auto">
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-cta-headline">
                  Still have questions?
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Schedule a consultation to discuss your specific situation with an experienced attorney.
                </p>
                <Button size="lg" className="shadow-lg shadow-primary/25" asChild data-testid="button-cta-schedule">
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

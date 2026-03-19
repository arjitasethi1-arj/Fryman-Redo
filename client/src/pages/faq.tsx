import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SEO } from "@/components/seo";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft } from "lucide-react";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";

const faqSections = [
  {
    title: "About Commercial Litigation",
    questions: [
      {
        q: "What is commercial litigation?",
        a: "Commercial litigation encompasses legal disputes between businesses or involving business matters. It includes contract disputes, partnership and shareholder disputes, intellectual property disputes, breach of fiduciary duty claims, and other conflicts arising from business relationships and transactions. Commercial litigation is typically handled in state or federal court, though many business contracts require arbitration.",
      },
      {
        q: "How long does commercial litigation take?",
        a: "Timelines vary significantly. Emergency matters seeking injunctive relief can move quickly, within days or weeks. Typical commercial litigation cases take 12 to 36 months from filing to trial, though many cases settle earlier. Complex cases or cases in congested courts can take longer.",
      },
      {
        q: "What determines whether a case goes to court or arbitration?",
        a: "The contracts involved usually determine whether disputes go to court or arbitration. Many business contracts include arbitration clauses requiring disputes to be resolved through private arbitration rather than court litigation. We handle matters in both forums.",
      },
    ],
  },
  {
    title: "About Our Services",
    questions: [
      {
        q: "Who does Fryman PC represent?",
        a: "We represent founders, entrepreneurs, and investors in commercial litigation matters. Our clients include startup founders, small business owners, angel investors, venture capital firms, and executives. We represent both plaintiffs and defendants.",
      },
      {
        q: "What types of contract disputes does Fryman PC handle?",
        a: "We handle contract disputes involving partnership and operating agreements, investment contracts (SAFEs, convertible notes, stock purchase agreements), vendor and service agreements, employment and equity compensation agreements, and non-compete and non-solicitation agreements.",
      },
      {
        q: "What is business dissolution and how can Fryman PC help?",
        a: "Business dissolution is the process of ending a business entity such as a partnership, LLC, or corporation. We help clients work through dissolution disputes including partner and member buyouts, asset distribution conflicts, valuation disputes, and shareholder oppression claims.",
      },
      {
        q: "What intellectual property litigation does Fryman PC handle?",
        a: "We handle trade secret misappropriation claims, non-compete enforcement and defense, copyright disputes, trademark disputes, and confidentiality agreement matters. We represent both companies protecting their IP and individuals defending against IP claims.",
      },
    ],
  },
  {
    title: "About Working With Us",
    questions: [
      {
        q: "Where is Fryman PC located?",
        a: "Fryman PC is based in Long Island, New York. We represent clients throughout New York, New Jersey, and several other states, and handle matters in federal courts as well.",
      },
      {
        q: "How much does it cost to hire Fryman PC?",
        a: "Costs depend on case complexity and the fee arrangement. We offer hourly billing, flat fees for defined matters, and contingency arrangements where appropriate. During your consultation, we will discuss fee structures that make sense for your matter.",
      },
      {
        q: "What should I do if I think I need a commercial litigation attorney?",
        a: "Contact us early, before making decisions that could affect your legal position. Early consultation helps you understand your rights and options, avoid missteps, and develop an informed strategy.",
      },
      {
        q: "How do I get started?",
        a: "Schedule a consultation through our website or call (516) 512-7616. We respond to inquiries within 24 hours.",
      },
    ],
  },
];

const allQuestions = faqSections.flatMap((s) => s.questions);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: allQuestions.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          <div className="flex items-center min-w-0">
            <Link href="/" className="block hover:opacity-80 transition-opacity">
              <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-14 sm:h-16 w-auto mix-blend-multiply contrast-[1.5] brightness-[1.1]" />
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
        title="Commercial Litigation FAQ | Fryman PC"
        description="Answers to frequently asked questions about commercial litigation, business disputes, contract disputes, business dissolution, and intellectual property litigation from Fryman PC."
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
                Answers to common questions about commercial litigation, business disputes, and working with Fryman PC. If you don't find the answer you're looking for, contact us to discuss your specific situation.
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
                  Schedule a consultation to discuss your specific situation with an experienced commercial litigation attorney.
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

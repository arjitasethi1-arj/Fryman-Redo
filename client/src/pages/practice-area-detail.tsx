import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import {
  ArrowRight,
  ArrowLeft,
  FileText,
  Users,
  Shield,
  Briefcase,
  Store,
  Lightbulb,
  Scale,
  Clock,
  CheckCircle,
} from "lucide-react";

const practiceAreasData: Record<string, {
  title: string;
  icon: any;
  heroDescription: string;
  overview: string;
  situations: string[];
  approach: string[];
}> = {
  "breach-of-contract": {
    title: "Breach of Contract",
    icon: FileText,
    heroDescription: "When a deal falls apart, money is at stake.",
    overview: "Contracts exist to create certainty. When a party fails to honor their obligations, the consequences ripple through your business: lost revenue, damaged relationships, derailed plans. We pursue and defend contract claims with a focus on practical outcomes, not just legal victories.",
    situations: [
      "A business partner or vendor failed to deliver on promised goods or services",
      "Payment disputes arising from contractual agreements",
      "Non-compete or non-disclosure agreement violations",
      "Service level agreement breaches",
      "Licensing agreement disputes",
    ],
    approach: [
      "Thorough analysis of contract terms and breach circumstances",
      "Clear assessment of damages and remedies available",
      "Negotiation aimed at resolving disputes efficiently",
      "Litigation when necessary to protect your interests",
      "Focus on practical business outcomes",
    ],
  },
  "business-dissolution": {
    title: "Business Dissolution",
    icon: Users,
    heroDescription: "When a partnership ends, the process should be clear.",
    overview: "Every business relationship deserves to end as soon as it is no longer in the best interest of one or more parties. The challenge is doing it cleanly. We help founders and business owners work through the complex legal, financial, and personal considerations of dissolving a business while protecting their interests.",
    situations: [
      "Partnership disputes making continued operation impossible",
      "Shareholder disagreements about company direction",
      "Voluntary dissolution requiring asset distribution",
      "Deadlocked corporations needing judicial dissolution",
      "Buy-out negotiations between business partners",
    ],
    approach: [
      "Comprehensive review of partnership or operating agreements",
      "Valuation disputes and asset distribution guidance",
      "Negotiation of separation terms and buyout structures",
      "Protection of your share of business value",
      "Litigation when partners act in bad faith",
    ],
  },
  "breach-of-fiduciary-duty": {
    title: "Breach of Fiduciary Duty",
    icon: Shield,
    heroDescription: "Holding fiduciaries accountable when they breach their duties.",
    overview: "Fiduciary relationships require the highest standard of care and loyalty. When directors, officers, partners, or trustees breach those duties, the damage is often both financial and personal. We pursue action to hold them accountable and recover what is owed.",
    situations: [
      "Corporate officers engaging in self-dealing transactions",
      "Directors failing to act in the company's best interests",
      "Partners diverting business opportunities for personal gain",
      "Trustees mismanaging assets or failing disclosure obligations",
      "Majority shareholders oppressing minority interests",
    ],
    approach: [
      "Investigation of fiduciary misconduct and evidence gathering",
      "Analysis of duty of care and duty of loyalty violations",
      "Pursuit of damages, disgorgement, and equitable remedies",
      "Derivative actions on behalf of corporations",
      "Defense against unfounded fiduciary duty claims",
    ],
  },
  "employment": {
    title: "Employment",
    icon: Briefcase,
    heroDescription: "Workplace disputes and employment contract matters.",
    overview: "Employment disputes consume management attention at exactly the moment your company can least afford it. We represent both employers and executives in complex employment matters, from executive agreements and non-competes to wrongful termination and discrimination claims.",
    situations: [
      "Executive employment agreement negotiations and disputes",
      "Wrongful termination claims and defenses",
      "Restrictive covenant enforcement (non-competes, non-solicits)",
      "Wage and compensation disputes",
      "Discrimination and harassment claims",
    ],
    approach: [
      "Review and drafting of employment agreements",
      "Clear advice on termination decisions",
      "Enforcement of restrictive covenants",
      "Defense against employment-related claims",
      "Mediation and settlement negotiations",
    ],
  },
  "franchise-law": {
    title: "Franchise Law",
    icon: Store,
    heroDescription: "Franchise disputes involve unique dynamics and significant stakes.",
    overview: "Franchise relationships are governed by a specific body of law with its own rules, disclosure requirements, and enforcement mechanisms. We represent both franchisors and franchisees in disputes arising from franchise agreements, territory conflicts, and operational disagreements.",
    situations: [
      "Franchise agreement termination disputes",
      "Disclosure document violations and fraud claims",
      "Territory encroachment issues",
      "Royalty and fee disputes",
      "Trademark and brand standard violations",
    ],
    approach: [
      "Analysis of franchise disclosure documents and agreements",
      "Evaluation of franchisor compliance with FTC rules",
      "Negotiation of dispute resolution",
      "Litigation of franchise disputes when necessary",
      "Practical guidance on franchise relationship matters",
    ],
  },
  "intellectual-property": {
    title: "Intellectual Property",
    icon: Lightbulb,
    heroDescription: "Your IP represents real business value. We protect it.",
    overview: "Intellectual property is often a company's most valuable asset and its primary competitive advantage. When someone infringes your rights, the harm is immediate and ongoing. We enforce IP rights through cease and desist actions, injunctive relief, and litigation.",
    situations: [
      "Trademark infringement and brand protection",
      "Trade secret misappropriation",
      "Copyright infringement claims",
      "Patent disputes",
      "IP licensing agreement disputes",
    ],
    approach: [
      "Cease and desist actions and infringement analysis",
      "Emergency injunctive relief to stop ongoing harm",
      "Damages calculation and recovery strategies",
      "Defense against IP infringement claims",
      "IP licensing dispute resolution",
    ],
  },
  "civil-rico": {
    title: "Civil RICO",
    icon: Scale,
    heroDescription: "Complex fraud and racketeering litigation.",
    overview: "Civil RICO claims are among the most complex commercial disputes. The statute allows recovery of treble damages, which makes these cases high-stakes for both plaintiffs and defendants. We have experience prosecuting and defending RICO cases involving organized fraud, mail and wire fraud, and racketeering activity.",
    situations: [
      "Pattern of fraudulent business practices",
      "Organized schemes involving multiple defendants",
      "Mail and wire fraud affecting business operations",
      "Extortion and bribery impacting commercial relationships",
      "Complex financial fraud schemes",
    ],
    approach: [
      "Thorough investigation of predicate acts and patterns",
      "Analysis of enterprise and racketeering activity elements",
      "Use of RICO's treble damages provisions",
      "Defense against RICO claims and motions to dismiss",
      "Coordination with criminal defense counsel when needed",
    ],
  },
  "fractional-general-counsel": {
    title: "Fractional General Counsel",
    icon: Clock,
    heroDescription: "Ongoing legal support at a fraction of the cost.",
    overview: "Growing businesses need legal guidance all the time, not just during emergencies. A supplier contract arrives and needs review by Friday. An employee situation requires immediate attention. A potential partner wants to see your standard terms. You need someone who knows your business well enough to answer quickly and correctly. That is what this service provides.",
    situations: [
      "Startups needing consistent legal support without full-time overhead",
      "Small businesses requiring contract review and business guidance",
      "Growing companies preparing for investment or acquisition",
      "Businesses wanting proactive legal risk management",
      "Companies needing a legal team on retainer",
    ],
    approach: [
      "A dedicated attorney who learns your business and industry",
      "Regular check-ins and priority access when issues arise",
      "Contract review, drafting, and negotiation support",
      "Business and legal planning",
      "Coordination with specialized counsel when needed",
    ],
  },
  "trademarks": {
    title: "Trademarks",
    icon: Shield,
    heroDescription: "Your brand is one of your most valuable business assets.",
    overview: "We help founders and businesses protect their brand identity through trademark clearance, registration strategy, and enforcement. The best time to protect your marks is before problems arise, not after a competitor starts using your name.",
    situations: [
      "Launching a new brand or product name",
      "Expanding into new markets or product categories",
      "Receiving a cease and desist letter about your mark",
      "Discovering infringement of your trademark",
      "Preparing for funding rounds where IP ownership matters",
    ],
    approach: [
      "Comprehensive trademark clearance searches",
      "Registration timing and filing strategy",
      "USPTO application prosecution and office action responses",
      "Cease and desist letters and infringement response",
      "Trademark licensing and assignment agreements",
    ],
  },
  "startup-formation": {
    title: "Startup Formation",
    icon: Briefcase,
    heroDescription: "The legal foundation your company needs from day one.",
    overview: "Starting a business requires more than a great idea. It requires a legal structure that supports growth, protects founders, and does not create problems when investors arrive. We help founders choose the right entity, allocate equity properly, and establish the governance documents their company will rely on.",
    situations: [
      "Forming a new company and choosing the right entity type",
      "Structuring equity among co-founders",
      "Preparing for angel or seed funding",
      "Establishing advisor and early employee equity programs",
      "Creating foundational corporate documents",
    ],
    approach: [
      "Entity selection and formation (LLC, C-Corp, S-Corp)",
      "Founder agreements with vesting schedules",
      "83(b) election guidance and filing",
      "Initial equity allocation and cap table setup",
      "Corporate governance documents and bylaws",
    ],
  },
  "contracts-agreements": {
    title: "Contracts & Agreements",
    icon: FileText,
    heroDescription: "The agreements that define your business relationships.",
    overview: "Every business relationship is defined by its contracts. A few sentences of precision at the drafting stage can prevent years of litigation later. We help startups and growing companies draft, review, and negotiate the agreements that matter most.",
    situations: [
      "Entering into significant customer or vendor contracts",
      "Negotiating partnership or joint venture agreements",
      "Licensing intellectual property or technology",
      "Creating terms of service and privacy policies",
      "Reviewing contracts before signing",
    ],
    approach: [
      "Contract drafting tailored to your business model",
      "Negotiation strategy and redlining support",
      "Risk identification and mitigation in proposed terms",
      "Template creation for repeatable deal structures",
      "Clear drafting that prevents disputes",
    ],
  },
};

const tiers = [
  {
    name: "Startup Tier",
    hours: "4 hours",
    period: "per month",
    commitment: "3-month commitment",
    description: "For startups that need regular legal support as they grow.",
    features: [
      "4 hours of legal support monthly",
      "Contract review and drafting",
      "Legal strategy consultations",
      "Priority response times",
      "Rollover of unused hours (up to 2)",
    ],
  },
  {
    name: "Small Business Tier",
    hours: "2 hours",
    period: "per month",
    commitment: "3-month commitment",
    description: "For small businesses that need reliable legal guidance on a regular basis.",
    features: [
      "2 hours of legal support monthly",
      "Contract review",
      "Legal consultations",
      "Email support",
      "Discounted rates for additional hours",
    ],
  },
];

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <div className="flex items-center min-w-0">
            <Link href="/" className="block text-foreground hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-1">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">FRYMAN</span>
                <span className="text-primary text-base sm:text-lg">&#x25C6;</span>
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight">PC</span>
              </div>
              <div className="hidden sm:block text-[10px] tracking-[0.3em] text-muted-foreground border-t border-primary/50 pt-0.5 text-center">
                ATTORNEYS <span className="text-primary">&#x25C6;</span> AT <span className="text-primary">&#x25C6;</span> LAW
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/practice-areas">
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 px-2 sm:px-4">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">All Practice Areas</span>
              </Button>
            </Link>
            <Button size="sm" className="shadow-lg shadow-primary/25 text-xs sm:text-sm px-3 sm:px-4" asChild>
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
            <div className="flex items-center gap-1 text-background">
              <span className="font-serif text-xl font-bold tracking-tight">FRYMAN</span>
              <span className="text-primary text-base">&#x25C6;</span>
              <span className="font-serif text-xl font-bold tracking-tight">PC</span>
            </div>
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

export default function PracticeAreaDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const area = practiceAreasData[slug];
  
  if (!area) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Practice Area Not Found</h1>
            <Link href="/practice-areas">
              <Button>View All Practice Areas</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const Icon = area.icon;
  const isFractionalGC = slug === "fractional-general-counsel";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-20">
        <section className="py-20 sm:py-28 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                {area.title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                {area.heroDescription}
              </p>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6">
                Overview
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                {area.overview}
              </p>
            </motion.div>
            
            {isFractionalGC && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mb-16"
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  Service Tiers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tiers.map((tier, index) => (
                    <Card key={index} className="p-8 border-border/50 hover:border-primary/30 transition-all">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{tier.name}</h3>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold text-primary">{tier.hours}</span>
                        <span className="text-muted-foreground">{tier.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{tier.commitment}</p>
                      <p className="text-muted-foreground mb-6">{tier.description}</p>
                      <ul className="space-y-3">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  {isFractionalGC ? "Who This Is For" : "When You Need Us"}
                </h2>
                <ul className="space-y-4">
                  {area.situations.map((situation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{situation}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  {isFractionalGC ? "What's Included" : "Our Approach"}
                </h2>
                <ul className="space-y-4">
                  {area.approach.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
        
        <section className="py-16 sm:py-20 bg-muted/30">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Let's talk about your situation.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Tell us about your situation. We will give you an honest assessment and explain your options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Link href="/contact-us">
                  <Button size="lg" variant="outline">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

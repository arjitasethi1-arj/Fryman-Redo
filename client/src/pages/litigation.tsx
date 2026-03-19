import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { motion } from "framer-motion";
import davidHeadshot from "@assets/DavidBlue-web_1769717661579.jpeg";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import {
  Phone,
  Mail,
  MapPin,
  Scale,
  Shield,
  Users,
  Lightbulb,
  BookOpen,
  Target,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  Quote,
  CheckCircle,
  Briefcase,
  FileText,
  Store,
  Building,
} from "lucide-react";
import { SEO } from "@/components/seo";

const litigationServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Commercial Litigation",
  "provider": {
    "@type": "LegalService",
    "name": "Fryman PC",
    "telephone": "(516) 804-7040",
    "email": "info@frymanpc.com"
  },
  "description": "Commercial litigation representation for founders, entrepreneurs, and investors in New York and New Jersey. Handling contract disputes, business dissolution, IP litigation, breach of fiduciary duty, employment disputes, and civil RICO matters.",
  "areaServed": ["New York", "New Jersey"],
  "serviceType": [
    "Contract Dispute Litigation",
    "Business Dissolution",
    "Intellectual Property Litigation",
    "Trade Secret Misappropriation",
    "Breach of Fiduciary Duty",
    "Employment Litigation",
    "Civil RICO",
    "Franchise Litigation",
    "Defamation",
    "Commercial Real Estate Disputes"
  ]
};

const litigationFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is commercial litigation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Commercial litigation encompasses legal disputes between businesses or involving business matters. It includes contract disputes, partnership and shareholder disputes, intellectual property disputes, breach of fiduciary duty claims, employment disputes, and other conflicts arising from business relationships and transactions. Commercial litigation is handled in state or federal court, though many business contracts require arbitration or mediation."
      }
    },
    {
      "@type": "Question",
      "name": "What commercial litigation does Fryman PC handle?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC handles contract disputes, business dissolution and partner disputes, intellectual property misappropriation (including trade secrets), breach of fiduciary duty, copyright and trademark disputes, employment disputes, civil RICO and business fraud, franchise disputes, defamation, and commercial real estate disputes. The firm represents clients in New York and New Jersey state and federal courts, and in mediation and arbitration."
      }
    },
    {
      "@type": "Question",
      "name": "How long does commercial litigation take?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Timelines vary based on case complexity and whether the matter settles or goes to trial. Emergency matters seeking injunctive relief can be resolved within days or weeks. Typical commercial litigation takes 12 to 36 months from filing through trial, though many cases settle before trial. Complex cases or congested courts can take longer."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC handle arbitration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Fryman PC represents clients in arbitration as well as state and federal court litigation and mediation. Many business contracts include arbitration clauses, and the firm has experience handling complex commercial arbitrations."
      }
    },
    {
      "@type": "Question",
      "name": "What should a founder do if facing a business dispute?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Consult with a commercial litigation attorney early, before making decisions that could affect your legal position. Early consultation helps you understand your rights and options, avoid missteps that could harm your case, and develop an informed strategy. Contact Fryman PC at (516) 804-7040 or info@frymanpc.com to schedule a consultation."
      }
    }
  ]
};

const litigationDisplayFaqs = [
  {
    q: "What is commercial litigation?",
    a: "Commercial litigation encompasses legal disputes between businesses or involving business matters, including contract disputes, partner and shareholder disputes, intellectual property misappropriation, breach of fiduciary duty, and other conflicts arising from business relationships. It's handled in court, arbitration, or mediation.",
  },
  {
    q: "What courts does Fryman PC practice in?",
    a: "We represent clients in New York and New Jersey state and federal courts. We also handle matters in mediation and arbitration proceedings throughout the region.",
  },
  {
    q: "How long does a commercial litigation case take?",
    a: "It depends on complexity and whether the case settles. Emergency injunction matters can be resolved within weeks. Most commercial litigation runs 12 to 36 months, though many cases settle before trial.",
  },
  {
    q: "Does Fryman PC handle arbitration?",
    a: "Yes. Many business contracts require arbitration, and we have significant experience in commercial arbitration proceedings.",
  },
  {
    q: "When should a founder call a litigator?",
    a: "As early as possible, ideally before a dispute becomes formal. Early counsel helps you understand your rights, avoid missteps, and approach the situation from the strongest possible position.",
  },
];

const approachItems = [
  {
    title: "Assess Early, Advise Honestly",
    description: "We analyze your legal position, identify strengths and weaknesses, and tell you what we actually think, not what you want to hear. Early, accurate assessment shapes the strategy.",
  },
  {
    title: "Align Strategy with Business Goals",
    description: "Do you want to preserve a business relationship? End it cleanly? Recover damages? Prevent the other side from taking an action? Your objectives drive our litigation strategy.",
  },
  {
    title: "Handle Litigation and Transactional Issues Together",
    description: "Most disputes have a transactional dimension. Because Fryman PC handles both litigation and corporate matters, we can address both sides of your problem under one roof.",
  },
  {
    title: "Prepare for Trial",
    description: "We prepare every case as though it will go to trial. That preparation creates settlement leverage and ensures we're ready if the other side won't negotiate.",
  },
  {
    title: "Move at Your Speed",
    description: "Litigation doesn't have to move slowly. We staff cases efficiently, communicate constantly, and make decisions quickly. You'll always know the status of your case.",
  },
];

const litigationAreas = [
  {
    title: "Breach of Contract",
    slug: "breach-of-contract",
    icon: FileText,
    description: "When a deal falls apart, money is at stake. We pursue and defend contract claims involving failed business deals, broken promises, and unfulfilled obligations.",
  },
  {
    title: "Business Dissolution",
    slug: "business-dissolution",
    icon: Users,
    description: "Business partnerships should last exactly as long as they serve everyone's interests. When they do not, we help resolve the unwinding with clarity and purpose.",
  },
  {
    title: "Breach of Fiduciary Duty",
    slug: "breach-of-fiduciary-duty",
    icon: Shield,
    description: "Directors, officers, and partners owe duties of care and loyalty. When they breach those duties, we hold them accountable and recover damages.",
  },
  {
    title: "Employment",
    slug: "employment",
    icon: Briefcase,
    description: "Non-competes, wrongful termination, executive agreements, and wage disputes. We represent both employers and executives in complex employment matters.",
  },
  {
    title: "Franchise Law",
    slug: "franchise-law",
    icon: Store,
    description: "Franchise relationships involve unique legal dynamics and significant financial stakes. We litigate disputes over agreements, territorial rights, and disclosure violations.",
  },
  {
    title: "Intellectual Property",
    slug: "intellectual-property",
    icon: Lightbulb,
    description: "Your IP represents real business value. We handle trademark, copyright, and trade secret disputes to protect the assets your company depends on.",
  },
  {
    title: "Civil RICO",
    slug: "civil-rico",
    icon: Scale,
    description: "RICO claims are among the most complex commercial disputes. We prosecute and defend cases involving organized fraud, mail and wire fraud, and racketeering activity.",
  },
  {
    title: "Defamation",
    slug: "defamation",
    icon: FileText,
    description: "We represent businesses and individuals in defamation actions, including claims arising from false online reviews and other false and disparaging statements.",
  },
  {
    title: "Commercial Real Estate Disputes",
    slug: "commercial-real-estate-disputes",
    icon: Building,
    description: "We handle commercial real estate litigation including lease disputes, purchase and sale agreement breaches, and related commercial property conflicts.",
  },
];

const stats = [
  { value: "90%", label: "of all businesses are engaged in litigation at any given time" },
  { value: "36-53%", label: "of small businesses are involved in litigation at least once a year" },
  { value: "60%", label: "of all civil cases filed in the US involve contract disputes" },
];

const wrongedReasons = [
  "Taken advantage of by a co-founder",
  "Vendor not delivering as promised",
  "Partner laid claim to an unfair share",
  "Competitor misappropriating your IP",
];

const threatenedReasons = [
  "Investor alleges mismanagement or fraud",
  "Vendor claims you breached their contract",
  "Accused of trademark infringement",
  "Co-founder demands to be bought out",
];

const expertiseAreas = [
  { title: "Breach of Contract", description: "When agreements fail and money is at stake" },
  { title: "Business Dissolution", description: "Unwinding partnerships with clarity and purpose" },
  { title: "Founder Dispute", description: "Resolving conflicts between business partners" },
  { title: "Copyright Infringement", description: "Protecting your creative and intellectual work" },
  { title: "Trademark Infringement", description: "Defending your brand identity in the market" },
  { title: "Acquisition Dispute", description: "When deals go sideways after closing" },
];

const advantages = [
  {
    icon: Users,
    title: "Boutique Service",
    description: "You get a team that knows your case, not a rotating cast of associates learning your file. We pick up the phone when you call.",
  },
  {
    icon: Scale,
    title: "Competitive Rates",
    description: "Big firms come with big overhead. Our lean operation delivers the same caliber of work without the price tag that comes from subsidizing marble lobbies.",
  },
  {
    icon: Target,
    title: "Niche Specialists",
    description: "Commercial litigation is all we do, and the only kind of work we accept. For over a decade, this focus has been our advantage.",
  },
  {
    icon: Lightbulb,
    title: "Creative Problem Solving",
    description: "When facts are hard to prove, you need creative thinking. Our best results come from cases where typical strategies fail.",
  },
  {
    icon: BookOpen,
    title: "Strategic Storytelling",
    description: "The difference between good and great litigation is how facts are presented. A strong fact section has the judge on your side before any case law is cited.",
  },
  {
    icon: Shield,
    title: "Strategic Advisors",
    description: "Litigation is sometimes necessary. But it is always a means to an end, not the end itself. We help you understand your options and make informed decisions.",
  },
];

const testimonials = [
  {
    quote: "I have worked with David Fryman for years. His ability to simplify complex issues has been invaluable in successfully resolving numerous disputes. David has obtained judgments for us against tenants that vanished with years left on the lease and successfully defended us against claims by former tenants. I have and will continue to recommend David to others. He is always a consummate professional.",
    author: "David Livshin",
    title: "CEO, The Dagar Group Ltd.",
  },
  {
    quote: "I've had the opportunity to work with David on multiple occasions in the last 2 years: he and his team were instrumental in the negotiations and closings of both my house sale and purchase, which were non-typical, and required extra work and attention. This year, David has diligently provided me with legal document review work, negotiating on my behalf, and making contract amendment recommendations as necessary. I would highly recommend David and his team's legal work. They are personable and make recommendations for their client's benefit.",
    author: "Dani Klein",
    title: "Client",
  },
  {
    quote: "When I found myself in need of legal assistance, I was lucky to find David Fryman. From our first conversation David was very attentive and responsive. He really took the time to understand my situation and lay out all my options. David's professionalism and his genuine care made the process far less stressful. I would absolutely recommend David to anyone looking for a knowledgeable and client-focused attorney.",
    author: "Michael R.",
    title: "Small Business Owner",
  },
  {
    quote: "David Fryman and his team handled a very complicated commercial dispute for our company with professionalism and tenacity. He kept us informed every step of the way and achieved a result that exceeded our expectations. His knowledge of commercial litigation is impressive and his dedication to his clients is evident in everything he does.",
    author: "Jonathan M.",
    title: "Managing Partner",
  },
];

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
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 px-2 sm:px-4">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to Home</span>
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

function Hero() {
  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-8"
          >
            <Briefcase className="h-4 w-4" />
            Boutique Commercial Litigation
          </motion.div>
          
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-[1.1] tracking-tight" data-testid="text-hero-headline">
            Commercial Litigation for Founders,{" "}
            <span className="text-primary">Entrepreneurs & Investors</span>
          </h1>
          
          <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
            Fryman PC handles commercial litigation for founders, entrepreneurs, and investors in New York and New Jersey. We represent clients in contract disputes, business dissolution, intellectual property misappropriation, breach of fiduciary duty claims, employment disputes, and other high-stakes commercial matters, in state and federal courts, and in mediation and arbitration.
          </p>
          
          <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Contract Disputes
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Business Dissolution
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-primary" />
              Intellectual Property
            </span>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="text-base px-8 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all" asChild data-testid="button-schedule-call-hero">
              <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                Schedule a Call
                <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" size="lg" className="text-base px-8" asChild data-testid="button-contact-hero">
              <Link href="/contact-us">Contact Us</Link>
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FeaturedTestimonial() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-background to-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="p-10 sm:p-14 bg-card border border-border/50 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            <Quote className="h-12 w-12 text-primary/20 mb-8" />
            <blockquote className="text-xl sm:text-2xl text-foreground leading-relaxed font-serif" data-testid="text-featured-testimonial">
              "{testimonials[0].quote}"
            </blockquote>
            <div className="mt-8 pt-8 border-t border-border/50 flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-semibold text-lg">{testimonials[0].author.charAt(0)}</span>
              </div>
              <div>
                <p className="font-semibold text-foreground" data-testid="text-testimonial-author">{testimonials[0].author}</p>
                <p className="text-sm text-muted-foreground">{testimonials[0].title}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}

function Statistics() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-stats-headline">
            "But we have a contract.{" "}
            <span className="text-primary">They can't do this!"</span>
          </h2>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            If you found yourself saying these words, you're not alone.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="text-center p-8 lg:p-10 bg-card/80 backdrop-blur-sm border-border/50 hover:border-primary/30 transition-all duration-300" data-testid={`stat-card-${index}`}>
                <p className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent" data-testid={`text-stat-value-${index}`}>
                  {stat.value}
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {stat.label}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <p className="mt-10 text-center text-xs text-muted-foreground">
          Sources: Rocket Lawyer, Forbes
        </p>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-problem-headline">
            The right legal team lets you focus on{" "}
            <span className="text-primary">running your business.</span>
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8 lg:p-10 border-border/50 h-full hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center mb-6">
                <Shield className="h-6 w-6 text-red-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-wronged-header">
                If you were <span className="text-red-500 font-bold">wronged</span>
              </h3>
              <ul className="space-y-4">
                {wrongedReasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground" data-testid={`wronged-reason-${index}`}>
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="p-8 lg:p-10 border-border/50 h-full hover:border-primary/30 hover:shadow-lg transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center mb-6">
                <Scale className="h-6 w-6 text-amber-500" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground mb-6" data-testid="text-threatened-header">
                If you are <span className="text-amber-500 font-bold">threatened or sued</span>
              </h3>
              <ul className="space-y-4">
                {threatenedReasons.map((reason, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground" data-testid={`threatened-reason-${index}`}>
                    <ChevronRight className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 text-center"
        >
          <p className="text-2xl font-bold text-foreground mb-6" data-testid="text-cta-help">
            We can help.
          </p>
          <Button size="lg" className="shadow-lg shadow-primary/25" asChild data-testid="button-book-consult">
            <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
              Book a Consult
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="py-20 sm:py-28 bg-muted/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative flex justify-center lg:justify-start"
          >
            <div className="w-72 lg:w-80 rounded-2xl overflow-hidden relative shadow-2xl">
              <div className="aspect-[3/4]">
                <img 
                  src={davidHeadshot} 
                  alt="David Fryman - Founder & Principal" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-background">
                <p className="text-xl font-serif font-semibold">David Fryman</p>
                <p className="text-background/80 text-sm mt-1">Founder & Principal</p>
                <div className="mt-2 flex gap-2 flex-wrap">
                  <span className="px-2 py-0.5 rounded-full bg-background/20 text-background text-xs font-medium backdrop-blur-sm">NY</span>
                  <span className="px-2 py-0.5 rounded-full bg-background/20 text-background text-xs font-medium backdrop-blur-sm">NJ</span>
                  <span className="px-2 py-0.5 rounded-full bg-background/20 text-background text-xs font-medium backdrop-blur-sm">DE</span>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium mb-4">About Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8" data-testid="text-about-headline">
              We are not order-takers.
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p data-testid="text-about-intro">
                I'm David Fryman, founder and principal at Fryman PC. We are a boutique New York firm specializing in commercial litigation for small to midsize businesses. Based in Long Island, licensed in New York, New Jersey, and several other states, we have represented corporations and startups across the tristate area and beyond.
              </p>
              <p className="font-semibold text-foreground text-xl" data-testid="text-about-differentiator">
                When you call us, we start by asking about your goals, your challenges, and your risks. Then we help determine what you actually need.
              </p>
              <p>
                For over a decade, we have handled high-stakes commercial disputes where the difference between good and great representation was how we presented the facts. Our litigation practice is built on strategic thinking, creative problem-solving, and storytelling that makes judges predisposed to rule in our clients' favor.
              </p>
            </div>
            <Link href="/attorneys/david-j-fryman">
              <Button className="mt-10 shadow-lg shadow-primary/25" data-testid="button-meet-david">
                Meet David
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SecondTestimonial() {
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Card className="p-8 sm:p-12 bg-card border-none shadow-lg">
          <Quote className="h-10 w-10 text-primary/30 mb-6" />
          <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed italic" data-testid="text-second-testimonial">
            "{testimonials[1].quote}"
          </blockquote>
          <div className="mt-6 pt-6 border-t border-border">
            <p className="font-semibold text-foreground">{testimonials[1].author}</p>
            <p className="text-sm text-muted-foreground">{testimonials[1].title}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">Practice Areas</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-expertise-headline">
            Our Expertise
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="p-8 border-border/50 h-full hover:border-primary/30 hover:shadow-lg transition-all duration-300 group" data-testid={`expertise-card-${index}`}>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                  <Scale className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{area.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{area.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ThirdTestimonial() {
  return (
    <section className="py-12 sm:py-16 bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed italic" data-testid="text-third-testimonial">
          "{testimonials[2].quote}"
        </blockquote>
        <div className="mt-6">
          <p className="font-semibold text-foreground">{testimonials[2].author}</p>
          <p className="text-sm text-muted-foreground italic">{testimonials[2].title}</p>
        </div>
      </div>
    </section>
  );
}

function StrategicAdvantages() {
  return (
    <section className="py-20 sm:py-28 bg-muted/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">Why Choose Us</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-advantages-headline">
            Our Strategic Advantage
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {advantages.map((advantage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="p-8 border-border/50 h-full bg-card/80 backdrop-blur-sm hover:border-primary/30 hover:shadow-xl transition-all duration-300 group" data-testid={`advantage-card-${index}`}>
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center mb-6 group-hover:from-primary/30 group-hover:to-primary/20 transition-all">
                  <advantage.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-4">{advantage.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{advantage.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Button size="lg" className="shadow-lg shadow-primary/25" asChild data-testid="button-schedule-call-advantages">
            <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
              Schedule a Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function FourthTestimonial() {
  return (
    <section className="py-16 sm:py-20 bg-primary/5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Card className="p-8 sm:p-12 bg-card border-none shadow-lg">
          <Quote className="h-10 w-10 text-primary/30 mb-6" />
          <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed italic" data-testid="text-fourth-testimonial">
            "{testimonials[3].quote}"
          </blockquote>
          <div className="mt-6 pt-6 border-t border-border">
            <p className="font-semibold text-foreground">{testimonials[3].author}</p>
            <p className="text-sm text-muted-foreground italic">{testimonials[3].title}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 sm:py-32 bg-gradient-to-br from-foreground via-foreground to-foreground/95 text-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-final-cta-headline">
            When the stakes are high,{" "}
            <span className="italic text-primary">choose well.</span>
          </h2>
          <p className="text-xl text-background/80 mb-6 max-w-2xl mx-auto">
            A lost case can threaten the enterprise itself. The outcome matters too much to leave to chance or to the wrong firm.
          </p>
          <p className="text-xl text-background font-semibold mb-8">
            We are selective about the cases we take.
          </p>
          <p className="text-background/70 mb-12">
            We accept cases where we are confident in our ability to help. If we are not the right fit, we will tell you.
          </p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30" asChild data-testid="button-schedule-call-final">
            <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
              Schedule a Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}

function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const mutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      return apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      setSubmitted(true);
      toast({
        title: "Message sent",
        description: "We'll be in touch shortly.",
      });
      setFormData({ name: "", email: "", phone: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again or call us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  if (submitted) {
    return (
      <section className="py-20 sm:py-28 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto text-center"
          >
            <Card className="p-14 border-border/50 shadow-xl">
              <div className="w-20 h-20 mx-auto rounded-full bg-green-500/10 flex items-center justify-center mb-8">
                <CheckCircle className="h-10 w-10 text-green-500" />
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="text-success-headline">
                Thank you for reaching out.
              </h2>
              <p className="text-lg text-muted-foreground mb-8" data-testid="text-success-message">
                We have received your message and will be in touch shortly. In the meantime, feel free to call us directly at (516) 804-7040.
              </p>
              <Button variant="outline" size="lg" onClick={() => setSubmitted(false)} data-testid="button-send-another">
                Send another message
              </Button>
            </Card>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 sm:py-28 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-primary font-medium mb-4">Contact Us</p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-8" data-testid="text-contact-headline">
              Get in Touch
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
              Tell us about your situation. We will listen carefully, give you an honest assessment, and explain your options clearly.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Phone</p>
                  <p className="text-muted-foreground">(516) 804-7040</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Email</p>
                  <p className="text-muted-foreground">info@frymanpc.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4 group">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">Location</p>
                  <p className="text-muted-foreground">Long Island, New York</p>
                  <p className="text-sm text-muted-foreground mt-1">Licensed in NY, NJ, DE, CA, AZ, MD</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-8 lg:p-10 border-border/50 shadow-xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium">Name</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Your name"
                    required
                    className="h-12"
                    data-testid="input-name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    required
                    className="h-12"
                    data-testid="input-email"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-sm font-medium">Phone (optional)</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(555) 555-5555"
                    className="h-12"
                    data-testid="input-phone"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-sm font-medium">How can we help?</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Briefly describe your situation..."
                    rows={4}
                    required
                    className="resize-none"
                    data-testid="input-message"
                  />
                </div>
                
                <Button type="submit" size="lg" className="w-full shadow-lg shadow-primary/25" disabled={mutation.isPending} data-testid="button-submit-contact">
                  {mutation.isPending ? "Sending..." : "Send Message"}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function OurApproach() {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-medium mb-4">Our Approach</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground" data-testid="text-approach-headline">
            How We Handle Commercial Litigation
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {approachItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="p-8 border-border/50 h-full hover:border-primary/30 hover:shadow-lg transition-all duration-300" data-testid={`approach-card-${index}`}>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-5 text-primary font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LitigationFAQ() {
  return (
    <section className="py-20 sm:py-28 bg-muted/20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-lit-faq-headline">
            Frequently Asked Questions
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 gap-6">
          {litigationDisplayFaqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Card className="p-6 sm:p-8 border-border/50" data-testid={`card-lit-faq-${index}`}>
                <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-3">{faq.q}</h3>
                <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PracticeAreasGrid() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-primary/5 to-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-primary font-medium mb-4">Our Services</p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Litigation Practice Areas
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
            High-stakes commercial disputes demand attorneys who have handled them before. Here is what we do.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {litigationAreas.map((area, index) => (
            <motion.div
              key={area.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <Link href={`/practice-areas/${area.slug}`}>
                <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 cursor-pointer group border-border/50 hover:border-primary/30">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      <area.icon className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                        {area.description}
                      </p>
                      <div className="flex items-center text-primary text-sm font-medium">
                        Learn More
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="block">
              <img src={frymanLogo} alt="Fryman PC" className="h-12 w-auto brightness-0 invert" />
            </Link>
            <p className="mt-4 text-background/70 text-sm leading-relaxed">
              A boutique law firm built for businesses at critical moments.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-5 text-background/90">Litigation</h3>
            <ul className="space-y-3 text-sm text-background/60">
              <li><Link href="/practice-areas/breach-of-contract" className="hover:text-background/90 transition-colors">Breach of Contract</Link></li>
              <li><Link href="/practice-areas/business-dissolution" className="hover:text-background/90 transition-colors">Business Dissolution</Link></li>
              <li><Link href="/practice-areas/breach-of-fiduciary-duty" className="hover:text-background/90 transition-colors">Founder Dispute</Link></li>
              <li><Link href="/practice-areas/intellectual-property" className="hover:text-background/90 transition-colors">IP Litigation</Link></li>
            </ul>
            <h3 className="font-semibold mb-5 mt-6 text-background/90">Corporate</h3>
            <ul className="space-y-3 text-sm text-background/60">
              <li><Link href="/practice-areas/fractional-general-counsel" className="hover:text-background/90 transition-colors">Fractional General Counsel</Link></li>
              <li><Link href="/practice-areas/trademarks" className="hover:text-background/90 transition-colors">Trademarks</Link></li>
              <li><Link href="/practice-areas/startup-formation" className="hover:text-background/90 transition-colors">Startup Formation</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-5 text-background/90">Quick Links</h3>
            <ul className="space-y-3 text-sm text-background/60">
              <li><Link href="/litigation" className="hover:text-background/90 transition-colors">All Litigation</Link></li>
              <li><Link href="/corporate" className="hover:text-background/90 transition-colors">All Corporate</Link></li>
              <li><Link href="/attorneys/david-j-fryman" className="hover:text-background/90 transition-colors">Meet David Fryman</Link></li>
              <li><Link href="/blog" className="hover:text-background/90 transition-colors">Blog</Link></li>
              <li><Link href="/contact-us" className="hover:text-background/90 transition-colors">Contact Us</Link></li>
              <li><a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer" className="hover:text-background/90 transition-colors">Schedule a Call</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-5 text-background/90">Contact</h3>
            <ul className="space-y-3 text-sm text-background/60">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                (516) 804-7040
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                info@frymanpc.com
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                Long Island, New York
              </li>
            </ul>
            <Button className="mt-6 w-full" size="sm" asChild>
              <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                Book a Consult
              </a>
            </Button>
          </div>
        </div>
        
        <div className="mt-14 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-background/40">
            <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
            <p>&copy; {new Date().getFullYear()} Fryman PC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Litigation() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Commercial Litigation Lawyers for Founders & Entrepreneurs | Fryman PC"
        description="Fryman PC handles commercial litigation for founders, entrepreneurs, and investors in New York and New Jersey. Contract disputes, business dissolution, IP misappropriation, breach of fiduciary duty, employment disputes, and more."
        canonical="https://fryman-pc.replit.app/litigation"
        schema={[litigationServiceSchema, litigationFaqSchema]}
      />
      <Header />
      <main className="pt-20 sm:pt-24">
        <Hero />
        <FeaturedTestimonial />
        <Statistics />
        <ProblemSolution />
        <About />
        <SecondTestimonial />
        <Expertise />
        <ThirdTestimonial />
        <StrategicAdvantages />
        <FourthTestimonial />
        <OurApproach />
        <LitigationFAQ />
        <FinalCTA />
        <ContactSection />
        <PracticeAreasGrid />
      </main>
      <Footer />
    </div>
  );
}

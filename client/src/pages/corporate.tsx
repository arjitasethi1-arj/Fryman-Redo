import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import {
  ArrowRight,
  ArrowLeft,
  FileText,
  Shield,
  Briefcase,
  Clock,
  Building,
  Phone,
  Mail,
  MapPin,
  Users,
  DollarSign,
  Handshake,
  CheckCircle,
} from "lucide-react";
import { SEO } from "@/components/seo";

const corporateServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Corporate Legal Services for Startups",
  "provider": {
    "@type": "LegalService",
    "name": "Fryman PC",
    "telephone": "(516) 804-7040",
    "email": "info@frymanpc.com"
  },
  "description": "Corporate legal services for startups, founders, and entrepreneurs. Entity formation, trademark registration, fundraising support, partnership and shareholder agreements, and fractional general counsel services in New York.",
  "areaServed": ["New York", "New Jersey"],
  "serviceType": [
    "Startup Entity Formation",
    "Trademark Registration",
    "Fractional General Counsel",
    "Partnership Agreements",
    "Shareholder Agreements",
    "Investment Contracts",
    "Business Acquisitions",
    "Employment Contracts"
  ]
};

const corporateFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What corporate legal services does Fryman PC offer for startups?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC offers startup entity formation, trademark registration, partnership and shareholder agreements, investment contract drafting (including SAFEs and convertible notes), employment and equity agreements, fractional general counsel services, and business acquisition and sale support."
      }
    },
    {
      "@type": "Question",
      "name": "What is a fractional general counsel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A fractional general counsel is an experienced attorney who provides ongoing legal counsel to a company on a part-time or as-needed basis, without the cost of a full-time in-house hire. This gives startups and growing companies access to senior legal advice for contracts, negotiations, employment matters, and strategic legal questions."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC help with trademark registration?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Moshe D. Lapin, Counsel at Fryman PC, has handled over 1,000 trademark and copyright matters and maintains a large Trademark Trial and Appeal Board practice at the USPTO. The firm handles trademark registration, opposition proceedings, trademark disputes, and copyright protection."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC help with startup formation?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Fryman PC helps founders choose the right entity structure, form the entity, establish governance documents, and address co-founder equity arrangements. The firm works with LLCs, S-Corps, and C-Corps."
      }
    }
  ]
};

const corporateAreas = [
  {
    title: "Startup Entity Formation",
    slug: "startup-formation",
    icon: Briefcase,
    description: "Choosing the right entity structure is the first legal decision a founder makes. We help founders select the appropriate structure (LLC, S-Corp, C-Corp), form the entity, establish governance documents, and address co-founder equity arrangements from the start.",
  },
  {
    title: "Fractional General Counsel",
    slug: "fractional-general-counsel",
    icon: Clock,
    description: "Many startups need senior legal counsel but aren't ready for a full-time in-house attorney. Our fractional GC service gives founders direct access to experienced legal counsel on an ongoing basis for contracts, negotiations, employment matters, and strategic legal questions.",
  },
  {
    title: "Trademark Registration & IP Protection",
    slug: "trademarks",
    icon: Shield,
    description: "Your brand is an asset. Moshe D. Lapin has handled over 1,000 trademark and copyright matters and has successfully negotiated with major brands including Time Inc., The Coca-Cola Company, Ford Motors, Apple Inc., and Blackberry.",
  },
  {
    title: "Partnership & Shareholder Agreements",
    slug: "contracts-agreements",
    icon: Users,
    description: "The agreements that govern founder and investor relationships are among the most important documents a startup will ever sign. We draft and negotiate partnership, operating, shareholder, and LLC member agreements.",
  },
  {
    title: "Investment Contracts & Fundraising",
    slug: "contracts-agreements",
    icon: DollarSign,
    description: "We assist founders and investors with investment documentation including SAFE agreements, convertible notes, stock purchase agreements, and related fundraising documents.",
  },
  {
    title: "Employment Contracts & Equity",
    slug: "contracts-agreements",
    icon: FileText,
    description: "We draft and negotiate employment agreements, equity compensation arrangements, offer letters, non-compete and non-solicitation agreements, and confidentiality agreements.",
  },
  {
    title: "Business Acquisitions & Sales",
    slug: "contracts-agreements",
    icon: Handshake,
    description: "We assist companies through liquidity events including business sales, acquisitions, asset purchases, and stock purchases.",
  },
  {
    title: "Service Agreements & Vendor Contracts",
    slug: "contracts-agreements",
    icon: FileText,
    description: "We draft and negotiate the commercial contracts that govern how your business operates, including master service agreements, SaaS agreements, licensing contracts, and vendor agreements.",
  },
];

const corporateDisplayFaqs = [
  {
    q: "What is a fractional general counsel?",
    a: "A fractional GC is an experienced attorney who provides ongoing legal counsel on a part-time or as-needed basis, without the cost of a full-time hire. It gives startups access to senior legal advice for contracts, negotiations, employment issues, and strategic legal questions as the business grows.",
  },
  {
    q: "Does Fryman PC help with trademark registration?",
    a: "Yes. Moshe D. Lapin has handled over 1,000 trademark and copyright matters and maintains an active USPTO Trademark Trial and Appeal Board practice. We handle registration, disputes, and licensing.",
  },
  {
    q: "What entity structure should I use for my startup?",
    a: "The right structure depends on your goals, your investors, and how you plan to grow. C-Corps are often preferred by venture-backed startups; LLCs offer flexibility for partnerships. We'll help you choose and set it up correctly from the start.",
  },
  {
    q: "Can Fryman PC help with SAFE agreements?",
    a: "Yes. We assist founders and investors with SAFE agreements, convertible notes, stock purchase agreements, and related fundraising documentation.",
  },
];

const whyCorporatePoints = [
  {
    title: "Litigation-Informed Drafting",
    description: "Our corporate work is informed by what we see in litigation. We know which contract clauses lead to disputes and how to draft around them.",
  },
  {
    title: "Startup Fluency",
    description: "We understand cap tables, vesting schedules, liquidation preferences, and SAFEs. You won't spend time educating us on how your business works.",
  },
  {
    title: "IP Expertise",
    description: "Moshe D. Lapin's deep intellectual property background means trademark and copyright work is handled by a specialist, not a generalist.",
  },
  {
    title: "Fractional GC Access",
    description: "Founders who need ongoing legal counsel without a full-time hire can access experienced legal advice through our fractional GC offering.",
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

function Footer() {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="block">
            <img src={frymanLogo} alt="Fryman PC" className="h-12 w-auto brightness-0 invert" />
          </Link>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-background/60">
            <a href="tel:5168047040" className="flex items-center gap-2 hover:text-background/90 transition-colors">
              <Phone className="h-4 w-4" />
              (516) 804-7040
            </a>
            <a href="mailto:info@frymanpc.com" className="flex items-center gap-2 hover:text-background/90 transition-colors">
              <Mail className="h-4 w-4" />
              info@frymanpc.com
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Long Island, NY
            </span>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-background/10 text-center text-sm text-background/40">
          <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
          <p className="mt-1">&copy; {new Date().getFullYear()} Fryman PC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function Corporate() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Corporate Legal Services for Startups & Founders | Fryman PC"
        description="Fryman PC provides corporate legal services for startups, founders, and entrepreneurs in New York. Entity formation, fundraising, trademarks, shareholder agreements, and fractional general counsel."
        canonical="https://fryman-pc.replit.app/corporate"
        schema={[corporateServiceSchema, corporateFaqSchema]}
      />
      <Header />
      
      <main className="pt-24 sm:pt-28">
        <section className="py-16 sm:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Building className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="text-corporate-headline">
                Corporate Legal Services for Startups, Founders & Entrepreneurs
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-corporate-lead">
                Fryman PC provides corporate legal services for startups, founders, and entrepreneurs in New York. We help founders build legal structures that work when things go well and protect them when they don't. Our corporate practice covers entity formation, trademark registration, partnership and shareholder agreements, investment contracts, and fractional general counsel services.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {corporateAreas.map((area, index) => (
                <motion.div
                  key={`${area.slug}-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Link href={area.slug === "fractional-general-counsel" ? "/fractional-general-counsel" : `/practice-areas/${area.slug}`}>
                    <Card className="p-6 h-full hover:shadow-lg transition-all duration-300 cursor-pointer group border-border/50 hover:border-primary/30" data-testid={`card-corporate-area-${index}`}>
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors flex-shrink-0">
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

        <section className="py-16 sm:py-24 bg-muted/20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-4" data-testid="text-why-corporate-headline">
                Why Fryman PC for Corporate Work
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {whyCorporatePoints.map((point, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-6 h-full border-border/50 hover:border-primary/30 transition-all duration-300" data-testid={`card-why-corporate-${index}`}>
                    <div className="flex items-start gap-4">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{point.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 sm:py-28 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
          
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-8" data-testid="text-gc-headline">
                Your startup needs a legal team, not just a lawyer on speed dial.
              </h2>
              <p className="text-lg sm:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
                A full-time general counsel costs more than most growing companies can justify. Our Fractional General Counsel service gives you a legal team that already knows your business.
              </p>
              <Button variant="secondary" size="lg" className="shadow-lg" asChild data-testid="button-learn-more-gc">
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Tell me more
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </motion.div>
          </div>
        </section>

        <section className="py-20 sm:py-28 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-corp-faq-headline">
                Frequently Asked Questions
              </h2>
            </motion.div>
            
            <div className="grid grid-cols-1 gap-6">
              {corporateDisplayFaqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 sm:p-8 border-border/50" data-testid={`card-corp-faq-${index}`}>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-3">{faq.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-primary/5">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-corp-cta-headline">
                Building a company? Let's make sure the legal foundation is solid.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Whether you are launching, raising capital, or need ongoing legal support, schedule a call and we will help you figure out the right approach.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <Button size="lg" className="shadow-lg shadow-primary/25" asChild data-testid="button-corp-schedule">
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </a>
                </Button>
              </div>
              <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
                <a href="tel:5168047040" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Phone className="h-4 w-4" />
                  (516) 804-7040
                </a>
                <a href="mailto:info@frymanpc.com" className="flex items-center gap-2 hover:text-foreground transition-colors">
                  <Mail className="h-4 w-4" />
                  info@frymanpc.com
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

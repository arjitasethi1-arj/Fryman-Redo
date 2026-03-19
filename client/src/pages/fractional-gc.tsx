import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import {
  ArrowRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  FileText,
  Shield,
  Users,
  Briefcase,
  MessageSquare,
} from "lucide-react";
import { SEO } from "@/components/seo";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Fractional General Counsel",
  "alternateName": "Fractional GC",
  "provider": {
    "@type": "LegalService",
    "name": "Fryman PC",
    "telephone": "(516) 804-7040",
    "email": "info@frymanpc.com",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Long Island",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    "url": "https://fryman-pc.replit.app"
  },
  "description": "Fractional general counsel services for startups and small businesses. Fryman PC provides ongoing legal support on a retainer basis, including contract review and drafting, legal strategy consultations, and dedicated attorney access — at a fraction of the cost of in-house counsel.",
  "areaServed": ["New York", "New Jersey", "United States"],
  "serviceType": "Fractional General Counsel",
  "offers": [
    {
      "@type": "Offer",
      "name": "Startup Tier",
      "description": "4 hours of legal support per month for startups that need regular legal support as they grow. Includes contract review and drafting, legal strategy consultations, priority response times, and rollover of up to 2 unused hours. 3-month commitment required."
    },
    {
      "@type": "Offer",
      "name": "Small Business Tier",
      "description": "2 hours of legal support per month for small businesses that need reliable legal guidance on a regular basis. Includes contract review, legal consultations, email support, and discounted rates for additional hours. 3-month commitment required."
    }
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Fractional GC Services",
    "itemListElement": [
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Contract Review and Drafting"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Legal Strategy Consultations"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Business and Legal Planning"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Priority Attorney Access"}},
      {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Coordination with Specialized Counsel"}}
    ]
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is fractional general counsel?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fractional general counsel is an arrangement where a law firm provides ongoing legal support to a business on a part-time or retainer basis, serving the role of in-house counsel at a fraction of the cost. Fryman PC's fractional GC service gives startups and small businesses in New York consistent access to experienced legal advice — without the overhead of a full-time hire."
      }
    },
    {
      "@type": "Question",
      "name": "How is fractional general counsel different from hiring a lawyer for a specific matter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "With fractional general counsel, the attorney learns your business, industry, and goals over time. Instead of starting from scratch each time an issue arises, your attorney already has context — and can provide faster, more informed advice. It is an ongoing relationship, not a one-time transaction."
      }
    },
    {
      "@type": "Question",
      "name": "Who provides fractional GC services at Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Matthew Holt, an attorney at Fryman PC licensed in New York, Arizona, California, and Maryland, focuses specifically on providing fractional general counsel services to founders and startups. He has experience in business litigation, corporate governance, business transactions, and technology law."
      }
    },
    {
      "@type": "Question",
      "name": "What types of legal work does a fractional general counsel handle?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "A fractional GC typically handles contract review and drafting, vendor and customer agreements, employment matters, equity documentation, corporate governance questions, and general legal risk management. For matters requiring specialized expertise — such as litigation or trademark registration — Fryman PC coordinates with the appropriate attorneys within the firm."
      }
    },
    {
      "@type": "Question",
      "name": "How much does fractional general counsel cost at Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC offers two fractional GC tiers: a Startup Tier (4 hours of legal support per month, 3-month commitment) and a Small Business Tier (2 hours per month, 3-month commitment). Additional hours beyond the monthly retainer are available at discounted rates. Contact Fryman PC at (516) 804-7040 or info@frymanpc.com for pricing."
      }
    },
    {
      "@type": "Question",
      "name": "Can Fryman PC handle litigation if a dispute arises while I'm on a fractional GC retainer?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Because Fryman PC is a full-service commercial litigation and corporate firm, your fractional GC attorney can immediately bring in the firm's litigation team if a dispute arises — with no handoff delay and no need to re-explain your situation to outside counsel."
      }
    },
    {
      "@type": "Question",
      "name": "Is Fryman PC's fractional general counsel service available outside New York?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC's attorneys are licensed in New York, New Jersey, California, Arizona, Maryland, and Delaware. The firm's fractional GC services are available to businesses operating in or governed by the laws of those states. Contact the firm to discuss your specific situation."
      }
    }
  ]
};

const tiers = [
  {
    name: "Startup Tier",
    hours: "4",
    period: "hours/month",
    commitment: "3-month commitment",
    description: "For startups that need consistent legal support as they build.",
    features: [
      "4 hours of legal support monthly",
      "Contract review and drafting",
      "Legal strategy consultations",
      "Priority response times",
      "Rollover of unused hours (up to 2 hours)",
    ],
  },
  {
    name: "Small Business Tier",
    hours: "2",
    period: "hours/month",
    commitment: "3-month commitment",
    description: "For established small businesses that need reliable legal guidance on a regular basis.",
    features: [
      "2 hours of legal support monthly",
      "Contract review",
      "Legal consultations",
      "Email support",
      "Discounted rates for additional hours",
    ],
  },
];

const whoThisIsFor = [
  { label: "Startups", text: "that need consistent legal support without full-time overhead" },
  { label: "Small businesses", text: "requiring regular contract review and business guidance" },
  { label: "Growing companies", text: "preparing for investment, fundraising, or acquisition" },
  { label: "Businesses", text: "that want proactive legal risk management, not reactive crisis response" },
  { label: "Founders", text: "who need a legal team that knows their business, not just their matter" },
];

const includedServices = [
  { icon: Users, text: "A dedicated Fryman PC attorney who learns your business, your industry, and your goals" },
  { icon: MessageSquare, text: "Regular check-ins and priority access when issues arise" },
  { icon: FileText, text: "Contract review, drafting, and negotiation support" },
  { icon: Briefcase, text: "Business and legal planning aligned with your growth stage" },
  { icon: Shield, text: "Coordination with specialized litigation or IP counsel when matters escalate" },
];

const displayFaqs = [
  {
    q: "What is fractional general counsel?",
    a: "Fractional general counsel is an arrangement where a law firm provides ongoing legal support to a business on a part-time or retainer basis, serving the role of in-house counsel at a fraction of the cost. This gives growing businesses consistent access to experienced legal advice without the overhead of a full-time hire.",
  },
  {
    q: "How is fractional general counsel different from hiring a lawyer for a specific matter?",
    a: "With fractional general counsel, your attorney learns your business, industry, and goals over time. Instead of starting from scratch each time an issue arises, your attorney already has context and can provide faster, more informed advice. It is a relationship, not a transaction.",
  },
  {
    q: "Who provides fractional GC services at Fryman PC?",
    a: "Matthew Holt, an attorney at Fryman PC licensed in New York, Arizona, California, and Maryland, focuses specifically on providing fractional general counsel services to founders and startups. He has experience in business litigation, corporate governance, business transactions, and technology.",
  },
  {
    q: "What types of legal work does a fractional GC handle?",
    a: "A fractional GC typically handles contract review and drafting, vendor and customer agreements, employment matters, equity documentation, corporate governance questions, regulatory compliance guidance, and general legal risk management. For matters requiring specialized expertise, such as litigation or trademark registration, Fryman PC coordinates with the appropriate attorneys within the firm.",
  },
  {
    q: "Is fractional general counsel right for my startup?",
    a: "If your business regularly encounters legal questions but isn't ready for a full-time in-house hire, fractional GC is likely the right fit. It's particularly valuable for startups approaching fundraising, businesses entering new contracts frequently, and companies dealing with employment or vendor matters on an ongoing basis.",
  },
  {
    q: "How is the monthly retainer structured?",
    a: "Fryman PC offers two tiers: a Startup Tier (4 hours/month, 3-month commitment) and a Small Business Tier (2 hours/month, 3-month commitment). Unused Startup Tier hours roll over up to 2 hours per month. Additional hours beyond the retainer are available at discounted rates.",
  },
  {
    q: "What happens if I need more than my monthly hours?",
    a: "Additional hours beyond your monthly retainer are available at discounted rates. For significant matters that fall outside routine legal support, such as litigation or a complex transaction, those are handled separately.",
  },
  {
    q: "Can Fryman PC handle litigation if a dispute arises?",
    a: "Yes. Because Fryman PC is a full-service commercial litigation and corporate firm, your fractional GC attorney can immediately bring in the firm's litigation team if a dispute arises, with no handoff delay and no need to re-explain your situation to outside counsel.",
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

export default function FractionalGC() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Fractional General Counsel for Startups & Small Businesses | Fryman PC"
        description="Fryman PC offers fractional general counsel services for startups and small businesses in New York. Ongoing legal support, contract review, and business legal guidance at a fraction of the cost of in-house counsel."
        canonical="https://fryman-pc.replit.app/fractional-general-counsel"
        schema={[serviceSchema, faqSchema]}
      />
      <Header />

      <main className="flex-1 pt-24 sm:pt-28">
        <section className="py-16 sm:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Clock className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-fgc-headline">
                Fractional General Counsel for Startups & Small Businesses
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-fgc-lead">
                Fryman PC offers fractional general counsel services for startups and small businesses in New York. As a fractional GC, we serve as your company's ongoing legal team on a part-time retainer basis, providing contract review, legal strategy, and dedicated attorney access at a fraction of the cost of full-time in-house counsel.
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6" data-testid="text-problem-headline">
                Growing businesses need legal guidance constantly, not just during emergencies.
              </h2>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  A supplier contract arrives and needs review by Friday. An employee situation requires immediate attention. A potential partner wants to see your standard terms. A vendor proposes changes to an agreement you've never analyzed carefully.
                </p>
                <p>
                  Each of these moments requires a lawyer who already knows your business: your industry, your agreements, your risk tolerance, your goals. Not someone starting from scratch on every call.
                </p>
                <p className="font-medium text-foreground">
                  That is what fractional general counsel provides.
                </p>
              </div>
            </motion.div>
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
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-tiers-headline">
                Service Tiers
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {tiers.map((tier, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="p-8 h-full border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300" data-testid={`card-tier-${index}`}>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">{tier.name}</h3>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-4xl font-bold text-primary">{tier.hours}</span>
                      <span className="text-muted-foreground">{tier.period}</span>
                    </div>
                    <p className="text-sm text-primary font-medium mb-4">{tier.commitment}</p>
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
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-background">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground" data-testid="text-who-headline">
                Fractional general counsel is built for:
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {whoThisIsFor.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <Card className="p-6 h-full border-border/50" data-testid={`card-who-${index}`}>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-muted-foreground">
                        <span className="font-semibold text-foreground">{item.label}</span> {item.text}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-24 bg-muted/20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground" data-testid="text-included-headline">
                What your retainer includes:
              </h2>
            </motion.div>
            <div className="space-y-6 max-w-3xl mx-auto">
              {includedServices.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className="flex items-start gap-4" data-testid={`item-included-${index}`}>
                    <div className="p-3 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                      <service.icon className="h-5 w-5" />
                    </div>
                    <p className="text-muted-foreground leading-relaxed pt-2">{service.text}</p>
                  </div>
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
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" data-testid="text-matthew-headline">
                Meet your fractional GC.
              </h2>
              <p className="text-lg sm:text-xl text-primary-foreground/90 mb-4 max-w-2xl mx-auto leading-relaxed">
                Matthew Holt, an attorney at Fryman PC licensed in New York, Arizona, California, and Maryland, focuses specifically on providing fractional general counsel services to founders and startups.
              </p>
              <p className="text-primary-foreground/75 mb-8 max-w-2xl mx-auto">
                He has experience in business litigation, corporate governance, business transactions, and technology law.
              </p>
              <Button variant="secondary" size="lg" className="shadow-lg" asChild data-testid="button-meet-matthew">
                <Link href="/attorneys/matthew-holt">
                  View Matthew's Profile
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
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
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-faq-headline">
                Frequently Asked Questions
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 gap-6">
              {displayFaqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.03 }}
                >
                  <Card className="p-6 sm:p-8 border-border/50" data-testid={`card-faq-${index}`}>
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
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-cta-headline">
                Let's talk about your situation.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Tell us what you're dealing with. We'll give you an honest assessment of whether fractional general counsel makes sense and what it would look like for your business.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                <Button size="lg" className="shadow-lg shadow-primary/25" asChild data-testid="button-cta-schedule">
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

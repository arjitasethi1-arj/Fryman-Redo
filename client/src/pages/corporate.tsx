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
} from "lucide-react";
import { SEO } from "@/components/seo";

const corporateAreas = [
  {
    title: "Fractional General Counsel",
    slug: "fractional-general-counsel",
    icon: Clock,
    description: "Growing businesses need legal guidance all the time, not just during emergencies. We provide ongoing support at a fraction of the cost of in-house counsel.",
  },
  {
    title: "Trademarks",
    slug: "trademarks",
    icon: Shield,
    description: "Your brand is one of your most valuable business assets. We handle clearance searches, registration strategy, and enforcement before problems arise.",
  },
  {
    title: "Startup Formation",
    slug: "startup-formation",
    icon: Briefcase,
    description: "A great idea requires a solid legal foundation. We help founders structure their companies properly from day one, avoiding mistakes that complicate future fundraising.",
  },
  {
    title: "Contracts & Agreements",
    slug: "contracts-agreements",
    icon: FileText,
    description: "Every business relationship is defined by its contracts. We draft, review, and negotiate the agreements that matter most, from customer contracts to partnership deals.",
  },
];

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

function GeneralCounsel() {
  return (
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
            A full-time general counsel costs more than most growing companies can justify. Calling an outside firm every time means paying someone to learn your context from scratch. Neither option works. Our Fractional General Counsel service gives you a legal team that already knows your business.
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
  );
}

export default function Corporate() {
  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Corporate Legal Services for Startups | Fryman PC"
        description="Fryman PC provides corporate legal services for startups and growing businesses. Services include fractional general counsel, trademark registration, startup formation, and contract drafting."
        schema={{
          "@context": "https://schema.org",
          "@type": "Service",
          "name": "Corporate Legal Services",
          "provider": { "@type": "LegalService", "name": "Fryman PC" },
          "description": "Corporate legal services for startups and growing businesses including fractional general counsel, trademarks, startup formation, and contracts.",
          "areaServed": ["New York", "New Jersey"],
          "serviceType": "Corporate Law"
        }}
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
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Corporate & Startup Law
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                Fryman PC provides corporate legal services for startups and growing businesses in New York. Our services include fractional general counsel, trademark clearance and registration, startup and business entity formation, and drafting and reviewing contracts and agreements. We work with founders, entrepreneurs, and investors from formation through growth, helping you build your business on a solid legal foundation.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {corporateAreas.map((area, index) => (
                <motion.div
                  key={area.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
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

        <GeneralCounsel />

        <section className="py-16 sm:py-20 bg-primary/5">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Let's talk about your business.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Whether you are launching, raising capital, or need ongoing legal support, schedule a call and we will help you figure out the right approach.
              </p>
              <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Schedule a Call
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

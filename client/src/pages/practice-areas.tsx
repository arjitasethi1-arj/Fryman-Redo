import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";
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
} from "lucide-react";
import { SEO } from "@/components/seo";

const litigationAreas = [
  {
    title: "Breach of Contract",
    slug: "breach-of-contract",
    icon: FileText,
    description: "Aggressive representation when contractual agreements are violated.",
  },
  {
    title: "Business Dissolution",
    slug: "business-dissolution",
    icon: Users,
    description: "Strategic guidance through partnership and business wind-downs.",
  },
  {
    title: "Breach of Fiduciary Duty",
    slug: "breach-of-fiduciary-duty",
    icon: Shield,
    description: "Holding fiduciaries accountable for violations of trust.",
  },
  {
    title: "Employment",
    slug: "employment",
    icon: Briefcase,
    description: "Resolving workplace disputes and employment contract issues.",
  },
  {
    title: "Franchise Law",
    slug: "franchise-law",
    icon: Store,
    description: "Protecting franchisee and franchisor interests in disputes.",
  },
  {
    title: "Intellectual Property",
    slug: "intellectual-property",
    icon: Lightbulb,
    description: "Defending and enforcing intellectual property rights.",
  },
  {
    title: "Civil RICO",
    slug: "civil-rico",
    icon: Scale,
    description: "Complex litigation involving racketeering and fraud claims.",
  },
];

const corporateAreas = [
  {
    title: "Fractional General Counsel",
    slug: "fractional-general-counsel",
    icon: Clock,
    description: "Affordable ongoing legal support for startups and small businesses.",
  },
  {
    title: "Trademarks",
    slug: "trademarks",
    icon: Shield,
    description: "Protecting your brand identity through strategic trademark counsel.",
  },
  {
    title: "Startup Formation",
    slug: "startup-formation",
    icon: Briefcase,
    description: "Building the legal foundation for your new venture.",
  },
  {
    title: "Contracts & Agreements",
    slug: "contracts-agreements",
    icon: FileText,
    description: "Drafting and negotiating the agreements that power your business.",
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

export default function PracticeAreas() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Practice Areas | Fryman PC"
        description="Fryman PC practice areas include commercial litigation (breach of contract, business dissolution, breach of fiduciary duty, employment, franchise law, IP, civil RICO) and corporate services (fractional general counsel, trademarks, startup formation, contracts)."
      />
      <Header />
      
      <main className="flex-1 pt-20">
        <section className="py-20 sm:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          
          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                Practice Areas
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Focused expertise in commercial litigation for founders, entrepreneurs, and investors.
              </p>
            </motion.div>
            
            <div className="mb-16">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <Scale className="h-8 w-8 text-primary" />
                Litigation
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {litigationAreas.map((area, index) => (
                  <motion.div
                    key={area.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Link href={`/practice-areas/${area.slug}`}>
                      <Card className="p-6 border-border/50 h-full hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                          <area.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {area.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {area.description}
                        </p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          Learn more
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <div className="mb-8">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
                <Briefcase className="h-8 w-8 text-primary" />
                Corporate
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {corporateAreas.map((area, index) => (
                  <motion.div
                    key={area.slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.05 }}
                  >
                    <Link href={`/practice-areas/${area.slug}`}>
                      <Card className="p-6 border-border/50 h-full hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                          <area.icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                          {area.title}
                        </h3>
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {area.description}
                        </p>
                        <div className="flex items-center text-primary text-sm font-medium">
                          Learn more
                          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </Card>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-16 text-center"
            >
              <p className="text-muted-foreground mb-6">
                Not sure which practice area fits your situation?
              </p>
              <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Schedule a Free Consultation
                  <ArrowRight className="ml-2 h-4 w-4" />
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

export { litigationAreas, corporateAreas };

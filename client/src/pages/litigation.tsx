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
} from "lucide-react";

const litigationAreas = [
  {
    title: "Breach of Contract",
    slug: "breach-of-contract",
    icon: FileText,
    description: "Aggressive representation when contractual agreements are violated. We pursue or defend claims involving failed business deals, broken promises, and unfulfilled obligations.",
  },
  {
    title: "Business Dissolution",
    slug: "business-dissolution",
    icon: Users,
    description: "Strategic guidance through partnership and business wind-downs. We help resolve disputes between co-founders, partners, and shareholders when it's time to part ways.",
  },
  {
    title: "Breach of Fiduciary Duty",
    slug: "breach-of-fiduciary-duty",
    icon: Shield,
    description: "Holding fiduciaries accountable for violations of trust. We represent clients harmed by directors, officers, partners, or agents who failed their duties.",
  },
  {
    title: "Employment",
    slug: "employment",
    icon: Briefcase,
    description: "Resolving workplace disputes and employment contract issues. We handle non-compete agreements, wrongful termination, discrimination claims, and wage disputes.",
  },
  {
    title: "Franchise Law",
    slug: "franchise-law",
    icon: Store,
    description: "Protecting franchisee and franchisor interests in disputes. We litigate matters involving franchise agreements, territorial rights, and disclosure violations.",
  },
  {
    title: "Intellectual Property",
    slug: "intellectual-property",
    icon: Lightbulb,
    description: "Defending and enforcing intellectual property rights. We handle trademark, copyright, and trade secret disputes to protect your creative and business assets.",
  },
  {
    title: "Civil RICO",
    slug: "civil-rico",
    icon: Scale,
    description: "Complex litigation involving racketeering and fraud claims. We pursue and defend cases under federal and state RICO statutes involving organized fraudulent schemes.",
  },
];

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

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

export default function Litigation() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-20 sm:pt-24">
        <section className="py-16 sm:py-24 bg-gradient-to-b from-primary/5 to-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12 sm:mb-16"
            >
              <div className="flex items-center justify-center gap-3 mb-4">
                <Scale className="h-10 w-10 sm:h-12 sm:w-12 text-primary" />
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                Litigation Practice Areas
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
                When disputes arise, you need experienced advocates who understand the complexities of commercial litigation. We fight for your interests in court and at the negotiating table.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {litigationAreas.map((area, index) => (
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

        <section className="py-16 sm:py-20 bg-primary/5">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Ready to Discuss Your Case?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Every dispute is unique. Schedule a consultation to discuss your situation and learn how our litigation experience can work for you.
              </p>
              <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Schedule a Free Consultation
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

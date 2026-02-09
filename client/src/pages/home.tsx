import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import frymanLogo from "@assets/fryman-law-pc-logo_1769717703107.jpeg";
import {
  Phone,
  Mail,
  MapPin,
  Scale,
  Building,
  ArrowRight,
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border/50">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={frymanLogo} alt="Fryman PC" className="h-10 sm:h-12 w-auto rounded-md" />
              <div>
                <div className="flex items-center gap-1">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-foreground">FRYMAN</span>
                  <span className="text-primary text-base sm:text-lg">&#x25C6;</span>
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-foreground">PC</span>
                </div>
                <div className="hidden sm:block text-[10px] tracking-[0.3em] text-muted-foreground border-t border-primary/50 pt-0.5 text-center">
                  ATTORNEYS <span className="text-primary">&#x25C6;</span> AT <span className="text-primary">&#x25C6;</span> LAW
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
              <Link href="/blog">
                <Button variant="ghost" size="sm" className="text-xs sm:text-sm" data-testid="nav-link-blog">
                  Blog
                </Button>
              </Link>
              <Link href="/contact-us">
                <Button variant="ghost" size="sm" className="text-xs sm:text-sm" data-testid="nav-link-contact">
                  Contact
                </Button>
              </Link>
              <Button size="sm" className="shadow-lg shadow-primary/25 text-xs sm:text-sm px-3 sm:px-4" asChild data-testid="button-schedule-call-header">
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  <span className="sm:hidden">Call</span>
                  <span className="hidden sm:inline">Schedule a Call</span>
                </a>
              </Button>
            </div>
          </div>
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center pt-16 sm:pt-20">
        <div className="w-full">
          <section className="py-12 sm:py-20 lg:py-28">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12 sm:mb-16"
              >
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-tight tracking-tight" data-testid="text-hero-headline">
                  Commercial law for founders,{" "}
                  <span className="text-primary">entrepreneurs & investors.</span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
                  Boutique New York law firm. Results-driven specialists. How can we help you?
                </p>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <Link href="/litigation">
                    <Card className="p-8 sm:p-10 h-full cursor-pointer group border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300" data-testid="card-litigation">
                      <div className="flex flex-col items-center text-center h-full">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Scale className="h-8 w-8 sm:h-10 sm:w-10 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          Litigation
                        </h2>
                        <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                          I'm facing a legal dispute, have been sued, or need to take legal action to protect my business interests.
                        </p>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          Explore Litigation Services
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <Link href="/corporate">
                    <Card className="p-8 sm:p-10 h-full cursor-pointer group border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300" data-testid="card-corporate">
                      <div className="flex flex-col items-center text-center h-full">
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <Building className="h-8 w-8 sm:h-10 sm:w-10 text-primary group-hover:text-primary-foreground transition-colors" />
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                          Corporate
                        </h2>
                        <p className="text-muted-foreground leading-relaxed mb-6 flex-1">
                          I need help forming a business, drafting contracts, registering trademarks, or ongoing legal counsel for my company.
                        </p>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          Explore Corporate Services
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="mt-10 sm:mt-14 text-center"
              >
                <p className="text-muted-foreground mb-4">Not sure what you need?</p>
                <Button variant="outline" size="lg" asChild data-testid="button-schedule-call-hero">
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Free Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              </motion.div>
            </div>
          </section>
        </div>
      </main>

      <footer className="py-10 bg-foreground text-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div>
              <div className="flex items-center gap-1 text-background">
                <span className="font-serif text-xl font-bold tracking-tight">FRYMAN</span>
                <span className="text-primary text-base">&#x25C6;</span>
                <span className="font-serif text-xl font-bold tracking-tight">PC</span>
              </div>
            </div>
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
    </div>
  );
}

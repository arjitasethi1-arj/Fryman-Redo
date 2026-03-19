import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import {
  Phone,
  Mail,
  MapPin,
  Scale,
  Building,
  ArrowRight,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { SEO } from "@/components/seo";

const litigationLinks = [
  { name: "View All Litigation", href: "/litigation" },
  { name: "Breach of Contract", href: "/practice-areas/breach-of-contract" },
  { name: "Business Dissolution", href: "/practice-areas/business-dissolution" },
  { name: "Breach of Fiduciary Duty", href: "/practice-areas/breach-of-fiduciary-duty" },
  { name: "Employment", href: "/practice-areas/employment" },
  { name: "Franchise Law", href: "/practice-areas/franchise-law" },
  { name: "Intellectual Property", href: "/practice-areas/intellectual-property" },
  { name: "Civil RICO", href: "/practice-areas/civil-rico" },
];

const corporateLinks = [
  { name: "View All Corporate", href: "/corporate" },
  { name: "Fractional General Counsel", href: "/practice-areas/fractional-general-counsel" },
  { name: "Trademarks", href: "/practice-areas/trademarks" },
  { name: "Startup Formation", href: "/practice-areas/startup-formation" },
  { name: "Contracts & Agreements", href: "/practice-areas/contracts-agreements" },
];

const attorneyLinks = [
  { name: "David J. Fryman", href: "/attorneys/david-j-fryman" },
  { name: "David Yeger", href: "/attorneys/david-yeger" },
  { name: "Sarah Ratner", href: "/attorneys/sarah-ratner" },
  { name: "Matthew Holt", href: "/attorneys/matthew-holt" },
  { name: "Moshe D. Lapin", href: "/attorneys/moshe-d-lapin" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Fryman PC | Commercial Litigation for Founders, Entrepreneurs & Investors"
        description="Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation. We handle contract disputes, business dissolution, IP litigation, employment disputes, and more."
        schema={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Fryman PC",
          "description": "Boutique commercial litigation firm representing founders, entrepreneurs, and investors in New York.",
          "url": "https://frymanpc.com",
          "telephone": "(516) 512-7616",
          "email": "info@frymanpc.com",
          "address": { "@type": "PostalAddress", "addressLocality": "Long Island", "addressRegion": "NY", "addressCountry": "US" },
          "areaServed": ["New York", "New Jersey"],
          "priceRange": "$$",
          "knowsAbout": ["Commercial Litigation", "Contract Disputes", "Business Dissolution", "Intellectual Property Litigation", "Breach of Fiduciary Duty", "Employment Disputes", "Franchise Law", "Civil RICO"]
        }}
      />
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50' : 'bg-background/95 backdrop-blur-md border-b border-border/50'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
          <div className="flex h-20 sm:h-24 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="block hover:opacity-80 transition-opacity">
                <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-14 sm:h-16 w-auto mix-blend-multiply contrast-[1.5] brightness-[1.1]" />
              </Link>
            </div>
            
            <div className="hidden md:flex md:items-center md:gap-x-6 lg:gap-x-8">
              <div className="relative group">
                <Link href="/litigation" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1" data-testid="nav-link-litigation">
                  Litigation
                  <ChevronRight className="h-3 w-3 rotate-90 transition-transform group-hover:rotate-[270deg]" />
                </Link>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-background border border-border/50 rounded-xl shadow-xl p-4 min-w-[280px]">
                    <div className="grid gap-1">
                      {litigationLinks.map((area) => (
                        <Link
                          key={area.name}
                          href={area.href}
                          className={`block px-4 py-2.5 text-sm rounded-lg transition-colors ${area.name === "View All Litigation" ? "text-primary font-semibold hover:bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                          data-testid={`nav-dropdown-${area.name.toLowerCase().replace(/ /g, '-')}`}
                        >
                          {area.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <Link href="/corporate" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1" data-testid="nav-link-corporate">
                  Corporate
                  <ChevronRight className="h-3 w-3 rotate-90 transition-transform group-hover:rotate-[270deg]" />
                </Link>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-background border border-border/50 rounded-xl shadow-xl p-4 min-w-[280px]">
                    <div className="grid gap-1">
                      {corporateLinks.map((area) => (
                        <Link
                          key={area.name}
                          href={area.href}
                          className={`block px-4 py-2.5 text-sm rounded-lg transition-colors ${area.name === "View All Corporate" ? "text-primary font-semibold hover:bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`}
                          data-testid={`nav-dropdown-${area.name.toLowerCase().replace(/ /g, '-')}`}
                        >
                          {area.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative group">
                <span
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1 cursor-pointer"
                  data-testid="nav-link-attorneys"
                >
                  Attorneys
                  <ChevronRight className="h-3 w-3 rotate-90 transition-transform group-hover:rotate-[270deg]" />
                </span>
                <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="bg-background border border-border/50 rounded-xl shadow-xl p-4 min-w-[200px]">
                    <div className="grid gap-1">
                      {attorneyLinks.map((attorney) => (
                        <Link
                          key={attorney.name}
                          href={attorney.href}
                          className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                          data-testid={`nav-dropdown-${attorney.name.toLowerCase().replace(/ /g, '-').replace(/\./g, '')}`}
                        >
                          {attorney.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full" data-testid="nav-link-blog">
                Blog
              </Link>
              <Link href="/faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full" data-testid="nav-link-faq">
                FAQ
              </Link>
              <Link href="/contact-us" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full" data-testid="nav-link-contact">
                Contact
              </Link>
              <Button className="shadow-lg shadow-primary/25" asChild data-testid="button-schedule-call-header">
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Schedule a Call
                </a>
              </Button>
            </div>
            
            <div className="md:hidden flex items-center gap-2">
              <Button size="sm" className="shadow-lg shadow-primary/25 text-xs px-3" asChild data-testid="button-schedule-call-header-mobile">
                <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                  Call
                </a>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                data-testid="button-mobile-menu"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </Button>
            </div>
          </div>
          
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-6 border-t border-border bg-background/95 backdrop-blur-md"
            >
              <div className="flex flex-col gap-2">
                <div className="py-2">
                  <Link href="/litigation" className="text-base font-medium text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    Litigation
                  </Link>
                  <div className="ml-4 mt-2 flex flex-col gap-1">
                    {litigationLinks.slice(1).map((area) => (
                      <Link
                        key={area.name}
                        href={area.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {area.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="py-2">
                  <Link href="/corporate" className="text-base font-medium text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>
                    Corporate
                  </Link>
                  <div className="ml-4 mt-2 flex flex-col gap-1">
                    {corporateLinks.slice(1).map((area) => (
                      <Link
                        key={area.name}
                        href={area.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {area.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="py-2">
                  <span className="text-base font-medium text-foreground">
                    Attorneys
                  </span>
                  <div className="ml-4 mt-2 flex flex-col gap-1">
                    {attorneyLinks.map((attorney) => (
                      <Link
                        key={attorney.name}
                        href={attorney.href}
                        className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {attorney.name}
                      </Link>
                    ))}
                  </div>
                </div>
                <Link href="/blog" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)} data-testid="nav-link-mobile-blog">
                  Blog
                </Link>
                <Link href="/faq" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)} data-testid="nav-link-mobile-faq">
                  FAQ
                </Link>
                <Link href="/contact-us" className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2" onClick={() => setMobileMenuOpen(false)} data-testid="nav-link-mobile-contact">
                  Contact
                </Link>
                <Button className="w-full mt-4" asChild data-testid="button-schedule-call-mobile">
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                  </a>
                </Button>
              </div>
            </motion.div>
          )}
        </nav>
      </header>

      <main className="flex-1 flex items-center justify-center pt-20 sm:pt-24">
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
                  Commercial law for startups,{" "}
                  <span className="text-primary">entrepreneurs & investors.</span>
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
                  Fryman PC is a boutique New York law firm that represents founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. We handle contract disputes, business dissolution, intellectual property litigation, breach of fiduciary duty claims, employment disputes, and corporate transactions including startup formation, trademark registration, and fractional general counsel services.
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
                          Contract disputes, founder conflicts, IP misappropriation, and the messy unwinding of business relationships. We handle high-stakes commercial disputes with precision.
                        </p>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          Explore Litigation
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
                          Corporate formation, fundraising, contracts, trademarks, and fractional general counsel. We help founders build structures that work when things go well and protect them when things do not.
                        </p>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          Explore Corporate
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
                <p className="text-muted-foreground mb-4">We can help you figure out the right next step.</p>
                <Button variant="outline" size="lg" asChild data-testid="button-schedule-call-hero">
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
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
    </div>
  );
}

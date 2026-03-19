import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import {
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

const litigationLinks = [
  { name: "View All Litigation", href: "/litigation" },
  { name: "Breach of Contract", href: "/practice-areas/breach-of-contract" },
  { name: "Business Dissolution", href: "/practice-areas/business-dissolution" },
  { name: "Breach of Fiduciary Duty", href: "/practice-areas/breach-of-fiduciary-duty" },
  { name: "Employment", href: "/practice-areas/employment" },
  { name: "Franchise Law", href: "/practice-areas/franchise-law" },
  { name: "Intellectual Property", href: "/practice-areas/intellectual-property" },
  { name: "Civil RICO", href: "/practice-areas/civil-rico" },
  { name: "Defamation", href: "/practice-areas/defamation" },
  { name: "Commercial Real Estate", href: "/practice-areas/commercial-real-estate-disputes" },
];

const corporateLinks = [
  { name: "View All Corporate", href: "/corporate" },
  { name: "Fractional General Counsel", href: "/fractional-general-counsel" },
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

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 sm:h-24 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="block hover:opacity-80 transition-opacity">
              <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-14 sm:h-16 w-auto mix-blend-multiply" />
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:gap-x-6 lg:gap-x-8">
            <div className="relative group">
              <Link href="/litigation" className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1 ${isActive("/litigation") || isActive("/practice-areas/breach-of-contract") || isActive("/practice-areas/business-dissolution") || isActive("/practice-areas/breach-of-fiduciary-duty") || isActive("/practice-areas/employment") || isActive("/practice-areas/franchise-law") || isActive("/practice-areas/intellectual-property") || isActive("/practice-areas/civil-rico") || isActive("/practice-areas/defamation") || isActive("/practice-areas/commercial-real-estate") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`} data-testid="nav-link-litigation">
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
              <Link href="/corporate" className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1 ${isActive("/corporate") || isActive("/fractional-general-counsel") || isActive("/practice-areas/trademarks") || isActive("/practice-areas/startup-formation") || isActive("/practice-areas/contracts-agreements") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`} data-testid="nav-link-corporate">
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
                className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1 cursor-pointer ${isActive("/attorneys") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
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
            
            <Link href="/blog" className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive("/blog") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`} data-testid="nav-link-blog">
              Blog
            </Link>
            <Link href="/faq" className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive("/faq") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`} data-testid="nav-link-faq">
              FAQ
            </Link>
            <Link href="/contact-us" className={`text-sm font-medium transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full ${isActive("/contact-us") ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`} data-testid="nav-link-contact">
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
  );
}

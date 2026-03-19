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
  CheckCircle,
  Users,
  Lightbulb,
  Briefcase,
  Target,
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
  { name: "Defamation", href: "/practice-areas/defamation" },
  { name: "Commercial Real Estate", href: "/practice-areas/commercial-real-estate-disputes" },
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

const whyUsPoints = [
  {
    icon: Users,
    title: "Senior attorneys on every matter.",
    description: "Your case is handled by experienced attorneys, not passed to associates.",
  },
  {
    icon: Lightbulb,
    title: "Startup fluency.",
    description: "We know the difference between a SAFE and a convertible note. We've seen hundreds of cap tables. You won't spend time educating us.",
  },
  {
    icon: Scale,
    title: "Litigation and corporate under one roof.",
    description: "Most disputes have a transactional dimension. We handle both sides.",
  },
  {
    icon: Target,
    title: "Trial-ready preparation.",
    description: "We prepare every case as though it will go to trial, because that preparation is what creates settlement leverage.",
  },
];

const homepageFaqs = [
  {
    q: "What is Fryman PC?",
    a: "Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. We're based in Long Island and handle matters throughout New York and New Jersey.",
  },
  {
    q: "Who does Fryman PC represent?",
    a: "We represent founders, entrepreneurs, investors, and businesses, including startups, small businesses, and established companies. We handle both litigation and corporate matters, representing clients across industries including technology, healthcare, real estate, and consumer goods.",
  },
  {
    q: "How do I contact Fryman PC?",
    a: "Call us at (516) 804-7040, email info@frymanpc.com, or schedule a call directly through our website.",
  },
];

const homepageFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What is Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. The firm handles contract disputes, business dissolution, intellectual property litigation, breach of fiduciary duty, employment disputes, startup formation, trademark registration, and fractional general counsel services. The firm is based in Long Island, New York, and represents clients throughout New York and New Jersey."
      }
    },
    {
      "@type": "Question",
      "name": "What types of cases does Fryman PC handle?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC handles commercial litigation including contract disputes, business dissolution, intellectual property misappropriation, breach of fiduciary duty, employment disputes, civil RICO, franchise law, defamation, and commercial real estate disputes. On the corporate side, the firm handles startup formation, trademark registration, partnership and shareholder agreements, investment contracts, and fractional general counsel services."
      }
    },
    {
      "@type": "Question",
      "name": "Where is Fryman PC located and what courts does it practice in?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC is based in Long Island, New York. The firm represents clients in New York and New Jersey state and federal courts, as well as in mediation and arbitration. The firm's attorneys are licensed in New York, New Jersey, California, Arizona, Maryland, and Delaware."
      }
    },
    {
      "@type": "Question",
      "name": "Who founded Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC was founded by David J. Fryman, who serves as the firm's principal. David is a commercial litigator who represents individuals and companies in commercial, real estate, and intellectual property disputes throughout New York and New Jersey. He is a graduate of Fordham University School of Law and is a member of the New York State, New York City, and Nassau County Bar Associations."
      }
    }
  ]
};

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
        title="Fryman PC | Commercial Litigation & Corporate Law for Founders"
        description="Fryman PC is a boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate matters. Contract disputes, business dissolution, IP litigation, startup formation, and fractional GC services."
        canonical="https://fryman-pc.replit.app/"
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "LegalService",
            "name": "Fryman PC",
            "description": "Boutique New York law firm representing founders, entrepreneurs, and investors in commercial litigation and corporate legal matters including contract disputes, business dissolution, intellectual property litigation, startup formation, and fractional general counsel services.",
            "url": "https://fryman-pc.replit.app",
            "telephone": "(516) 804-7040",
            "email": "info@frymanpc.com",
            "address": { "@type": "PostalAddress", "addressLocality": "Long Island", "addressRegion": "NY", "addressCountry": "US" },
            "areaServed": ["New York", "New Jersey", "United States"],
            "priceRange": "$$$$",
            "serviceType": [
              "Commercial Litigation",
              "Contract Disputes",
              "Business Dissolution",
              "Intellectual Property Litigation",
              "Startup Formation",
              "Fractional General Counsel",
              "Trademark Registration",
              "Breach of Fiduciary Duty",
              "Employment Disputes",
              "Civil RICO",
              "Franchise Law",
              "Defamation",
              "Commercial Real Estate Disputes"
            ],
            "knowsAbout": [
              "Startup Law",
              "Founder Disputes",
              "Business Litigation",
              "Technology Companies",
              "Venture Capital",
              "SAFE Agreements",
              "Trade Secret Misappropriation",
              "Corporate Governance"
            ],
            "employee": [
              { "@type": "Person", "name": "David J. Fryman", "jobTitle": "Founder & Principal" },
              { "@type": "Person", "name": "David Yeger", "jobTitle": "Of Counsel" },
              { "@type": "Person", "name": "Sarah Ratner", "jobTitle": "Associate & Chief Operating Officer" },
              { "@type": "Person", "name": "Matthew Holt", "jobTitle": "Attorney" },
              { "@type": "Person", "name": "Moshe D. Lapin", "jobTitle": "Counsel" }
            ]
          },
          homepageFaqSchema
        ]}
      />
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50' : 'bg-background/95 backdrop-blur-md border-b border-border/50'}`}>
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
          <div className="flex h-20 sm:h-24 items-center justify-between">
            <div className="flex items-center">
              <Link href="/" className="block hover:opacity-80 transition-opacity">
                <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-14 sm:h-16 w-auto mix-blend-multiply" />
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

      <main className="flex-1 pt-20 sm:pt-24">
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
                <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
                  Fryman PC is a boutique New York law firm that represents founders, entrepreneurs, and investors in commercial litigation and corporate legal matters.
                </p>
                <p className="mt-4 text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-body">
                  We handle contract disputes, business dissolution, intellectual property litigation, breach of fiduciary duty claims, and employment disputes, alongside corporate work including startup formation, trademark registration, fundraising support, and fractional general counsel services.
                </p>
                <p className="mt-4 text-base sm:text-lg text-foreground font-medium max-w-3xl mx-auto leading-relaxed" data-testid="text-hero-cta-line">
                  Whether you're building your company or fighting to protect it, Fryman PC is built for the legal challenges founders actually face.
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
                        <p className="text-muted-foreground leading-relaxed mb-4 flex-1">
                          Contract disputes, founder conflicts, IP misappropriation, and the messy unwinding of business relationships. We handle high-stakes commercial disputes in New York and New Jersey state and federal courts, as well as in mediation and arbitration.
                        </p>
                        <ul className="text-sm text-muted-foreground space-y-1 mb-6 text-left w-full">
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Breach of contract</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Business dissolution and partner disputes</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Trade secret misappropriation</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Breach of fiduciary duty</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Employment disputes</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Civil RICO and business fraud</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Franchise disputes</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Defamation</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Commercial real estate disputes</li>
                        </ul>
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
                        <p className="text-muted-foreground leading-relaxed mb-4 flex-1">
                          Corporate formation, fundraising, contracts, trademarks, and fractional general counsel. We help founders build legal structures that work when things go well and protect them when things don't.
                        </p>
                        <ul className="text-sm text-muted-foreground space-y-1 mb-6 text-left w-full">
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Startup entity formation</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Trademark registration and IP protection</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Partnership and shareholder agreements</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Investment contracts and fundraising support</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Fractional general counsel services</li>
                          <li className="flex items-center gap-2"><CheckCircle className="h-3.5 w-3.5 text-primary flex-shrink-0" /> Business acquisitions and sales</li>
                        </ul>
                        <div className="flex items-center gap-2 text-primary font-medium">
                          Explore Corporate
                          <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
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
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6" data-testid="text-why-headline">
                  Built for the people who build companies.
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Fryman PC was founded by David J. Fryman to serve the entrepreneurs, founders, and investors who drive business forward and to provide them with litigation and corporate counsel that understands how startups actually work.
                </p>
                <p className="mt-4 text-base text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                  Our team brings experience across commercial litigation, intellectual property, real estate, employment, corporate transactions, and technology. We handle matters in New York and New Jersey state and federal courts, and our attorneys are licensed across multiple states including New York, New Jersey, California, Arizona, Maryland, and Delaware.
                </p>
              </motion.div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {whyUsPoints.map((point, index) => (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 h-full border-border/50 hover:border-primary/30 transition-all duration-300" data-testid={`card-why-${index}`}>
                      <div className="flex items-start gap-4">
                        <div className="p-2.5 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                          <point.icon className="h-5 w-5" />
                        </div>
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

          <section className="py-16 sm:py-24">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-12"
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-faq-section-headline">
                  Common Questions
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
                {homepageFaqs.map((faq, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card className="p-6 border-border/50" data-testid={`card-home-faq-${index}`}>
                      <h3 className="font-serif text-lg font-bold text-foreground mb-2">{faq.q}</h3>
                      <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <section className="py-12 sm:py-16 bg-primary/5">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4" data-testid="text-contact-headline">
                  We can help you figure out the right next step.
                </h2>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
                  <Button size="lg" asChild data-testid="button-schedule-call-hero">
                    <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                      Schedule a Call
                      <ArrowRight className="ml-2 h-4 w-4" />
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
                  <span className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Long Island, NY
                  </span>
                </div>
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

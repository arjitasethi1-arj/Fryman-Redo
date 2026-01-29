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
import frymanLogo from "@assets/fryman-law-pc-logo_1769717703107.jpeg";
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
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Quote,
  CheckCircle,
  Briefcase,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const navigation = [
  { name: "Home", href: "#home" },
  { name: "Why Us", href: "#advantages" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact-us" },
];

const litigationLinks = [
  { name: "Breach of Contract", href: "/practice-areas/breach-of-contract" },
  { name: "Business Dissolution", href: "/practice-areas/business-dissolution" },
  { name: "Breach of Fiduciary Duty", href: "/practice-areas/breach-of-fiduciary-duty" },
  { name: "Employment", href: "/practice-areas/employment" },
  { name: "Franchise Law", href: "/practice-areas/franchise-law" },
  { name: "Intellectual Property", href: "/practice-areas/intellectual-property" },
  { name: "Civil RICO", href: "/practice-areas/civil-rico" },
];

const corporateLinks = [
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
  { title: "Business Dissolution", description: "Navigating the end of partnerships with clarity" },
  { title: "Founder Dispute", description: "Resolving conflicts between business partners" },
  { title: "Copyright Infringement", description: "Protecting your creative and intellectual work" },
  { title: "Trademark Infringement", description: "Defending your brand identity in the market" },
  { title: "Acquisition Dispute", description: "When deals go sideways after closing" },
];

const advantages = [
  {
    icon: Users,
    title: "Boutique Service",
    description: "Successful outcomes start with strong relationships. Our operations mean you can expect a warm connection, and a partner who picks up the phone when you need them.",
  },
  {
    icon: Scale,
    title: "Competitive Rates",
    description: "Big-name firms come with big-name price tags. Thanks to our tight, low-overhead operation, we provide the same expert service without budget-choking prices.",
  },
  {
    icon: Target,
    title: "Niche Specialists",
    description: "We know that your lawsuit is too critical to entrust to a generalist. For over a decade, commercial litigation is all we've done, and it's the only kind of work we accept.",
  },
  {
    icon: Lightbulb,
    title: "Creative Problem Solving",
    description: "When facts are hard to prove, you need out-of-the-box thinking. Our greatest successes involve messy cases when typical strategies won't work.",
  },
  {
    icon: BookOpen,
    title: "Strategic Storytelling",
    description: "In most lawsuits, the best storyteller wins. We turn complicated disputes into compelling legal briefs that sway judges and juries.",
  },
  {
    icon: Shield,
    title: "Customized Guidance",
    description: "Litigation is not always the answer. We look at your business and your needs to carve a path that protects your money, headspace, and reputation.",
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
    quote: "When our firm needed expertise on a contract dispute, David and his team were there for us. The process was explained so well, and I was so well prepared. David put us in a good position for the rest of the case.",
    author: "Benzion Sadigursky",
    title: "Founder and CEO of Sensory Scout",
  },
  {
    quote: "With regard to litigation, David understands the nuance of a conflict and can quickly surmise the outcomes of each option presented to him. He is objective and can see the potential results of each option.",
    author: "Michael Schwartz",
    title: "Founder and CEO of Organic Food Incubator",
  },
];

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useState(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  });

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background backdrop-blur-md shadow-sm border-b border-border/50' : ''}`}>
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <a href="#home" className="block text-foreground hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-bold tracking-tight">FRYMAN</span>
                <span className="text-primary text-lg">&#x25C6;</span>
                <span className="font-serif text-2xl font-bold tracking-tight">PC</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-muted-foreground border-t border-primary/50 pt-0.5 text-center">
                ATTORNEYS <span className="text-primary">&#x25C6;</span> AT <span className="text-primary">&#x25C6;</span> LAW
              </div>
            </a>
          </div>
          
          <div className="hidden md:flex md:items-center md:gap-x-8">
            {navigation.slice(0, 2).map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
                data-testid={`nav-link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
              </a>
            ))}
            
            <div className="relative group">
              <Link
                href="/litigation"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1"
                data-testid="nav-link-litigation"
              >
                Litigation
                <ChevronRight className="h-3 w-3 rotate-90 transition-transform group-hover:rotate-[270deg]" />
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-background border border-border/50 rounded-xl shadow-xl p-4 min-w-[280px]">
                  <div className="grid gap-1">
                    <Link
                      href="/litigation"
                      className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-muted/50 rounded-lg transition-colors border-b border-border/50 mb-1"
                    >
                      View All Litigation
                    </Link>
                    {litigationLinks.map((area) => (
                      <a
                        key={area.name}
                        href={area.href}
                        className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                        data-testid={`nav-dropdown-${area.name.toLowerCase().replace(/ /g, '-')}`}
                      >
                        {area.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative group">
              <Link
                href="/corporate"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full flex items-center gap-1"
                data-testid="nav-link-corporate"
              >
                Corporate
                <ChevronRight className="h-3 w-3 rotate-90 transition-transform group-hover:rotate-[270deg]" />
              </Link>
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="bg-background border border-border/50 rounded-xl shadow-xl p-4 min-w-[280px]">
                  <div className="grid gap-1">
                    <Link
                      href="/corporate"
                      className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-muted/50 rounded-lg transition-colors border-b border-border/50 mb-1"
                    >
                      View All Corporate
                    </Link>
                    {corporateLinks.map((area) => (
                      <a
                        key={area.name}
                        href={area.href}
                        className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                        data-testid={`nav-dropdown-${area.name.toLowerCase().replace(/ /g, '-')}`}
                      >
                        {area.name}
                      </a>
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
                      <a
                        key={attorney.name}
                        href={attorney.href}
                        className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-lg transition-colors"
                        data-testid={`nav-dropdown-${attorney.name.toLowerCase().replace(/ /g, '-').replace(/\./g, '')}`}
                      >
                        {attorney.name}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {navigation.slice(2).map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-all duration-200 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-primary after:transition-all hover:after:w-full"
                data-testid={`nav-link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
              </a>
            ))}
            <Button className="shadow-lg shadow-primary/25" asChild data-testid="button-schedule-call-header">
              <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                Schedule a Call
              </a>
            </Button>
          </div>
          
          <div className="md:hidden">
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
              {navigation.slice(0, 2).map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`nav-link-mobile-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </a>
              ))}
              <div className="py-2">
                <Link
                  href="/litigation"
                  className="text-base font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Litigation
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {litigationLinks.map((area) => (
                    <a
                      key={area.name}
                      href={area.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {area.name}
                    </a>
                  ))}
                </div>
              </div>
              <div className="py-2">
                <Link
                  href="/corporate"
                  className="text-base font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Corporate
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {corporateLinks.map((area) => (
                    <a
                      key={area.name}
                      href={area.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {area.name}
                    </a>
                  ))}
                </div>
              </div>
              <div className="py-2">
                <span className="text-base font-medium text-muted-foreground">
                  Attorneys
                </span>
                <div className="ml-4 mt-2 flex flex-col gap-1">
                  {attorneyLinks.map((attorney) => (
                    <a
                      key={attorney.name}
                      href={attorney.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {attorney.name}
                    </a>
                  ))}
                </div>
              </div>
              {navigation.slice(2).map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-base font-medium text-muted-foreground hover:text-foreground transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`nav-link-mobile-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </a>
              ))}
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

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-background to-accent/5" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(59,130,246,0.15),transparent)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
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
            When a dispute threatens their business,{" "}
            <span className="text-primary">founders call us.</span>
          </h1>
          
          <p className="mt-8 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subheadline">
            Commercial litigation for founders, entrepreneurs, and investors. Results-driven specialists in New York.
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
              <a href="/contact-us">Contact Us</a>
            </Button>
          </motion.div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2">
          <div className="w-1 h-2 bg-muted-foreground/50 rounded-full" />
        </div>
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
            With the right legal team, your business can{" "}
            <span className="text-primary">continue to thrive.</span>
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
            Are you an early-stage founder needing specific legal support?
          </h2>
          <p className="text-lg sm:text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto leading-relaxed">
            We offer outside general counsel services specifically designed to meet your needs, giving you the expertise and availability of a full-time lawyer in a more affordable, accessible framework.
          </p>
          <Button variant="secondary" size="lg" className="shadow-lg" asChild data-testid="button-learn-more-gc">
            <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
              Yes, I want to learn more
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
    <section id="about" className="py-20 sm:py-28 bg-muted/20 scroll-mt-20">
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
                <div className="mt-2 flex gap-2">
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
              Boutique commercial law specialists.
            </h2>
            <div className="space-y-5 text-muted-foreground leading-relaxed text-lg">
              <p data-testid="text-about-intro">
                I'm David Fryman, founder and principal at Fryman PC, a boutique New York firm specializing in commercial litigation for small to midsize enterprises. Based in Long Island, and licensed in NY and NJ, we've represented corporations and startups across the tristate area and beyond.
              </p>
              <p className="font-semibold text-foreground text-xl" data-testid="text-about-differentiator">
                Clients choose us because they know they will get results-driven specialists.
              </p>
              <p>
                For over a decade, we've helped companies reach favorable outcomes in thorny commercial disputes, when the stakes were high and significant sums at risk.
              </p>
            </div>
            <Button className="mt-10 shadow-lg shadow-primary/25" data-testid="button-meet-david">
              Meet David
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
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
    <section id="expertise" className="py-20 sm:py-28 bg-background scroll-mt-20">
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
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-14 text-center"
        >
          <Button variant="outline" size="lg" data-testid="button-learn-more-expertise">
            Learn more about our practice
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.div>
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
    <section id="advantages" className="py-20 sm:py-28 bg-muted/30 scroll-mt-20 relative overflow-hidden">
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
            Litigation is serious. Your entire business may be at risk. You need to secure the right partner.
          </p>
          <p className="text-xl text-background font-semibold mb-8">
            But we're not the right fit for everyone.
          </p>
          <p className="text-background/70 mb-12">
            We will only accept your case if we're confident in our ability to help.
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

function Contact() {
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
      <section id="contact" className="py-20 sm:py-28 bg-background scroll-mt-20">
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
    <section id="contact" className="py-20 sm:py-28 bg-background scroll-mt-20 relative overflow-hidden">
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
              Ready to discuss your situation? Contact us to schedule a consultation. We'll listen carefully and give you an honest assessment of how we can help.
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

function Footer() {
  return (
    <footer className="py-16 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <a href="#home" className="block">
              <div className="flex items-center gap-1 text-background">
                <span className="font-serif text-2xl font-bold tracking-tight">FRYMAN</span>
                <span className="text-primary text-lg">&#x25C6;</span>
                <span className="font-serif text-2xl font-bold tracking-tight">PC</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-background/70 border-t border-primary/50 pt-0.5">
                ATTORNEYS <span className="text-primary">&#x25C6;</span> AT <span className="text-primary">&#x25C6;</span> LAW
              </div>
            </a>
            <p className="mt-4 text-background/70 text-sm leading-relaxed">
              Boutique commercial litigation for founders, entrepreneurs, and investors.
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
              <li><Link href="/practice-areas" className="hover:text-background/90 transition-colors">All Practice Areas</Link></li>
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

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <FeaturedTestimonial />
        <Statistics />
        <ProblemSolution />
        <GeneralCounsel />
        <About />
        <SecondTestimonial />
        <Expertise />
        <ThirdTestimonial />
        <StrategicAdvantages />
        <FourthTestimonial />
        <FinalCTA />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

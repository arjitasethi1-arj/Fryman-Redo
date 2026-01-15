import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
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
} from "lucide-react";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Practice Areas", href: "#expertise" },
  { name: "Why Us", href: "#advantages" },
  { name: "Contact", href: "#contact" },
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

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
            <a href="#home" className="text-xl font-semibold text-foreground tracking-tight">
              <span className="font-serif font-bold">FRYMAN</span>
              <span className="text-primary font-light ml-1">PC</span>
            </a>
          </div>
          
          <div className="hidden md:flex md:items-center md:gap-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                data-testid={`nav-link-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
              </a>
            ))}
            <Button data-testid="button-schedule-call-header">
              Schedule a Call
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
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col gap-4">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                  data-testid={`nav-link-mobile-${item.name.toLowerCase().replace(' ', '-')}`}
                >
                  {item.name}
                </a>
              ))}
              <Button className="w-full" data-testid="button-schedule-call-mobile">
                Schedule a Call
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-16">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight" data-testid="text-hero-headline">
            When a dispute threatens their business, founders call us.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground italic font-serif" data-testid="text-hero-subheadline">
            Commercial litigation for founders, entrepreneurs, and investors.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-3 text-sm text-muted-foreground">
            <span>Contract Disputes</span>
            <span className="text-primary">|</span>
            <span>Business Dissolution</span>
            <span className="text-primary">|</span>
            <span>Intellectual Property</span>
          </div>
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-base" data-testid="button-schedule-call-hero">
              Schedule a Call
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="text-base" data-testid="button-contact-hero">
              <a href="#contact">Contact Us</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeaturedTestimonial() {
  return (
    <section className="py-16 sm:py-20 bg-primary/5">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Card className="p-8 sm:p-12 bg-card border-none shadow-lg">
          <Quote className="h-10 w-10 text-primary/30 mb-6" />
          <blockquote className="text-lg sm:text-xl text-foreground leading-relaxed italic" data-testid="text-featured-testimonial">
            "{testimonials[0].quote}"
          </blockquote>
          <div className="mt-6 pt-6 border-t border-border">
            <p className="font-semibold text-foreground" data-testid="text-testimonial-author">{testimonials[0].author}</p>
            <p className="text-sm text-muted-foreground">{testimonials[0].title}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}

function Statistics() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-stats-headline">
            "But we have a contract. They can't do this!"
          </h2>
          <p className="mt-4 text-lg text-muted-foreground italic">
            If you found yourself saying these words, you're not alone.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-6" data-testid={`stat-card-${index}`}>
              <p className="text-4xl sm:text-5xl font-bold text-primary" data-testid={`text-stat-value-${index}`}>
                {stat.value}
              </p>
              <p className="mt-3 text-muted-foreground leading-relaxed">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>Sources: Rocket Lawyer, Forbes</p>
        </div>
      </div>
    </section>
  );
}

function ProblemSolution() {
  return (
    <section className="py-16 sm:py-24 bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground text-center mb-12" data-testid="text-problem-headline">
          With the right legal team, your business can continue to thrive.
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          <Card className="p-8 hover-elevate">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2" data-testid="text-wronged-header">
              If you were <span className="text-primary font-bold">wronged</span>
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
          
          <Card className="p-8 hover-elevate">
            <h3 className="text-xl font-semibold text-foreground mb-6 flex items-center gap-2" data-testid="text-threatened-header">
              If you are <span className="text-primary font-bold">threatened or sued</span>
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
        </div>
        
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-bold text-primary mb-6" data-testid="text-cta-help">WE CAN HELP!</h3>
          <Button size="lg" data-testid="button-book-consult">
            Book a Consult
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

function GeneralCounsel() {
  return (
    <section className="py-16 sm:py-24 bg-primary text-primary-foreground">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold mb-6" data-testid="text-gc-headline">
          Are you an early-stage founder needing specific legal support?
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8">
          We offer outside general counsel services specifically designed to meet your needs, giving you the expertise and availability of a full-time lawyer in a more affordable, accessible framework.
        </p>
        <Button variant="secondary" size="lg" data-testid="button-learn-more-gc">
          Yes, I want to learn more
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-16 sm:py-24 bg-background scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center overflow-hidden">
              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/30 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <Scale className="w-16 h-16 text-primary" />
                  </div>
                  <p className="text-lg font-serif text-foreground/80 italic">David Fryman</p>
                  <p className="text-sm text-muted-foreground">Founder & Principal</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="text-about-headline">
              We are Boutique commercial law specialists.
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p data-testid="text-about-intro">
                I'm David Fryman, founder and principal at Fryman PC, a boutique New York firm specializing in commercial litigation for small to midsize enterprises. Based in Long Island, and licensed in NY and NJ, we've represented corporations and startups across the tristate area and beyond, often serving as local counsel for complex cross-state cases.
              </p>
              <p className="font-semibold text-foreground" data-testid="text-about-differentiator">
                Clients choose us because they know they will get results-driven specialists.
              </p>
              <p>
                For over a decade, we've helped companies reach favorable outcomes in thorny commercial disputes, when the stakes were high and significant sums at risk.
              </p>
            </div>
            <Button variant="outline" className="mt-8" data-testid="button-meet-david">
              Meet David
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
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
    <section id="expertise" className="py-16 sm:py-24 bg-background scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-expertise-headline">
            Our Expertise
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {expertiseAreas.map((area, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`expertise-card-${index}`}>
              <h3 className="text-lg font-semibold text-foreground mb-2">{area.title}</h3>
              <p className="text-muted-foreground text-sm">{area.description}</p>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button variant="outline" size="lg" data-testid="button-learn-more-expertise">
            Learn more
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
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
    <section id="advantages" className="py-16 sm:py-24 bg-background scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground" data-testid="text-advantages-headline">
            Our Strategic Advantage
          </h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {advantages.map((advantage, index) => (
            <Card key={index} className="p-6 hover-elevate" data-testid={`advantage-card-${index}`}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <advantage.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-3">{advantage.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{advantage.description}</p>
            </Card>
          ))}
        </div>
        
        <div className="mt-12 text-center">
          <Button size="lg" data-testid="button-schedule-call-advantages">
            Schedule a Call
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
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
    <section className="py-16 sm:py-24 bg-gradient-to-br from-primary/10 via-background to-accent/10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="text-final-cta-headline">
          When the stakes are high, <span className="italic">choose well.</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-4">
          Litigation is serious. Your entire business may be at risk. You need to secure the right partner.
        </p>
        <p className="text-lg text-foreground font-semibold italic mb-8">
          But we're not the right fit for everyone.
        </p>
        <p className="text-muted-foreground mb-10">
          We will only accept your case if we're confident in our ability to help.
        </p>
        <Button size="lg" data-testid="button-schedule-call-final">
          Schedule a Call
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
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
      <section id="contact" className="py-16 sm:py-24 bg-muted/30 scroll-mt-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-12">
              <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-4" data-testid="text-success-headline">
                Thank you for reaching out.
              </h2>
              <p className="text-muted-foreground mb-6" data-testid="text-success-message">
                We have received your message and will be in touch shortly. In the meantime, feel free to call us directly at (516) 804-7040.
              </p>
              <Button variant="outline" onClick={() => setSubmitted(false)} data-testid="button-send-another">
                Send another message
              </Button>
            </Card>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-16 sm:py-24 bg-muted/30 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-foreground mb-6" data-testid="text-contact-headline">
              Get in Touch
            </h2>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Ready to discuss your situation? Contact us to schedule a consultation. We'll listen carefully and give you an honest assessment of how we can help.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Phone</p>
                  <p className="text-muted-foreground">(516) 804-7040</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Email</p>
                  <p className="text-muted-foreground">info@frymanpc.com</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Location</p>
                  <p className="text-muted-foreground">Long Island, New York</p>
                  <p className="text-sm text-muted-foreground mt-1">Licensed in NY, NJ, DE, CA, AZ, MD</p>
                </div>
              </div>
            </div>
          </div>
          
          <Card className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name"
                  required
                  data-testid="input-name"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                  data-testid="input-email"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="phone">Phone (optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(555) 555-5555"
                  data-testid="input-phone"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="message">How can we help?</Label>
                <Textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Briefly describe your situation..."
                  rows={4}
                  required
                  data-testid="input-message"
                />
              </div>
              
              <Button type="submit" className="w-full" disabled={mutation.isPending} data-testid="button-submit-contact">
                {mutation.isPending ? "Sending..." : "Send Message"}
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 bg-foreground text-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <a href="#home" className="text-xl font-semibold tracking-tight">
              <span className="font-serif font-bold">FRYMAN</span>
              <span className="text-primary-foreground/70 font-light ml-1">PC</span>
            </a>
            <p className="mt-4 text-sm text-background/70 leading-relaxed">
              Boutique commercial litigation for founders, entrepreneurs, and investors in New York and beyond.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Practice Areas</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li>Contract Disputes</li>
              <li>Business Dissolution</li>
              <li>Founder Disputes</li>
              <li>IP Litigation</li>
              <li>General Counsel Services</li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-background/70">
              <li>(516) 804-7040</li>
              <li>info@frymanpc.com</li>
              <li>Long Island, New York</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-background/20 text-center text-sm text-background/50">
          <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
          <p className="mt-2">&copy; {new Date().getFullYear()} Fryman PC. All rights reserved.</p>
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

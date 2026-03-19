import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  CheckCircle,
  ArrowLeft,
} from "lucide-react";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import { SEO } from "@/components/seo";

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "mainEntity": {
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
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      "opens": "09:00",
      "closes": "18:00"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "(516) 804-7040",
      "email": "info@frymanpc.com",
      "contactType": "Legal Consultation"
    }
  }
};

const consultationSteps = [
  "Listen to understand your situation fully",
  "Identify the legal issues involved",
  "Discuss your options and potential approaches",
  "Explain how we work and our fee arrangements",
  "Tell you honestly whether your matter is something we can help with",
];

const contactFaqs = [
  {
    q: "How do I schedule a consultation with Fryman PC?",
    a: "Call (516) 804-7040, email info@frymanpc.com, or use the scheduling link on this page to book a call directly.",
  },
  {
    q: "How quickly does Fryman PC respond to inquiries?",
    a: "We respond to inquiries promptly. For urgent matters, call us directly at (516) 804-7040.",
  },
  {
    q: "What should I bring to my consultation?",
    a: "Bring relevant documents such as contracts, correspondence, corporate documents (operating agreements, bylaws), and any legal filings you've received. A written timeline of events is also helpful.",
  },
  {
    q: "Does Fryman PC handle matters outside New York?",
    a: "Fryman PC's attorneys are licensed in New York, New Jersey, California, Arizona, Maryland, Delaware, and the U.S. Virgin Islands. The firm handles matters in New York and New Jersey courts primarily, and may work with local counsel for matters in other jurisdictions.",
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
          <div className="text-sm text-background/50 text-center">
            <p>Attorney Advertising. Prior results do not guarantee a similar outcome.</p>
            <p className="mt-1">&copy; {new Date().getFullYear()} Fryman PC. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Contact() {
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

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Contact Fryman PC | Commercial Litigation & Corporate Law"
        description="Contact Fryman PC to schedule a consultation. Call (516) 804-7040, email info@frymanpc.com, or schedule online. Commercial litigation and corporate legal services for founders and entrepreneurs."
        canonical="https://fryman-pc.replit.app/contact"
        schema={contactSchema}
      />
      <Header />
      
      <main className="flex-1 pt-24">
        {submitted ? (
          <section className="py-20 sm:py-28">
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
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button variant="outline" size="lg" onClick={() => setSubmitted(false)} data-testid="button-send-another">
                      Send another message
                    </Button>
                    <Link href="/">
                      <Button size="lg" variant="ghost">
                        Back to Home
                      </Button>
                    </Link>
                  </div>
                </Card>
              </motion.div>
            </div>
          </section>
        ) : (
          <>
            <section className="py-20 sm:py-28 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
              
              <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-16"
                >
                  <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6" data-testid="text-contact-headline">
                    Let's Talk About Your Matter
                  </h1>
                  <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-lead">
                    Fryman PC represents founders, entrepreneurs, and investors in commercial litigation and corporate legal matters. If you're facing a business dispute, need corporate counsel, or want to get ahead of a potential problem, we're here to help.
                  </p>
                </motion.div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                  >
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-6">
                      Get in Touch
                    </h2>
                    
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
                          <p className="text-sm text-muted-foreground mt-1">Licensed in NY, NJ, DE, CA, AZ, MD, USVI</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-10 p-6 bg-muted/50 rounded-xl">
                      <p className="font-semibold text-foreground mb-2">Schedule a call directly.</p>
                      <p className="text-muted-foreground mb-4">Book a call at a time that works for you.</p>
                      <Button asChild className="shadow-lg shadow-primary/25" data-testid="button-schedule-sidebar">
                        <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                          Schedule a Call
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>

                    <div className="mt-10">
                      <h3 className="font-serif text-xl font-bold text-foreground mb-4">What to Expect</h3>
                      <p className="text-muted-foreground mb-4">During your initial consultation, we will:</p>
                      <ul className="space-y-3">
                        {consultationSteps.map((step, index) => (
                          <li key={index} className="flex items-start gap-3">
                            <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                  >
                    <Card className="p-8 lg:p-10 border-border/50 shadow-xl">
                      <h3 className="font-serif text-xl font-semibold text-foreground mb-6">Send us a message</h3>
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
                            rows={5}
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

            <section className="py-16 sm:py-24 bg-muted/20">
              <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="text-center mb-12"
                >
                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground" data-testid="text-contact-faq-headline">
                    Contact FAQ
                  </h2>
                </motion.div>
                <div className="grid grid-cols-1 gap-6">
                  {contactFaqs.map((faq, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.05 }}
                    >
                      <Card className="p-6 sm:p-8 border-border/50" data-testid={`card-contact-faq-${index}`}>
                        <h3 className="font-serif text-lg font-bold text-foreground mb-3">{faq.q}</h3>
                        <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                      </Card>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-8 text-center text-sm text-muted-foreground italic">
                  Your inquiry is confidential. Contacting Fryman PC does not create an attorney-client relationship.
                </p>
              </div>
            </section>
          </>
        )}
      </main>
      
      <Footer />
    </div>
  );
}

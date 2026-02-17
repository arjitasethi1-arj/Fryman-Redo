import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, ArrowLeft, Calendar, User } from "lucide-react";
import frymanLogo from "@assets/fryman-law-pc-logo_1769717703107.jpeg";
import { SEO } from "@/components/seo";

export const blogPosts = [
  {
    slug: "legal-considerations-for-startup-interview-questions",
    title: "Legal Considerations for Startup Interview Questions: How to Hire Effectively Without Inviting Legal Risk",
    excerpt: "When you're building your business, bringing on new team members is an exciting process. But missteps during the interview process can expose your growing company to potential discrimination claims.",
    author: "Sarah Ratner",
    date: "Jan 28, 2026",
    category: "Employment",
  },
  {
    slug: "legal-considerations-for-return-to-office-mandates",
    title: "Legal Considerations for Return-to-Office Mandates",
    excerpt: "Return-to-office mandates raise important legal considerations that employers must address carefully. Here is what you need to know.",
    author: "Sarah Ratner",
    date: "Jan 21, 2026",
    category: "Employment",
  },
  {
    slug: "2026-employment-law-updates-ai-regulations",
    title: "2026 Employment Law Updates: AI Regulations",
    excerpt: "New AI regulations are reshaping employment law in 2026. Here's what employers need to know about compliance and best practices.",
    author: "Sarah Ratner",
    date: "Jan 14, 2026",
    category: "Employment",
  },
  {
    slug: "the-co-founder-breakup-part-one",
    title: "The Co-Founder Breakup, Part One: Understanding Your Options Before You Act",
    excerpt: "Every co-founder relationship begins with optimism. Then something changes. The vision diverges. Trust erodes. Here is how to handle the separation deliberately.",
    author: "David Fryman",
    date: "Jan 7, 2026",
    category: "Business Dissolution",
  },
  {
    slug: "term-sheet-red-flags-every-founder-must-spot",
    title: "The Term Sheet Handshake: Red Flags Every Founder Must Spot Before Signing",
    excerpt: "Term sheets set the foundation for your investor relationship. Learn to identify red flags before they become binding commitments.",
    author: "David Fryman",
    date: "Dec 31, 2025",
    category: "Startups",
  },
  {
    slug: "co-founder-breakup-playbook",
    title: "The Co-Founder Breakup Playbook: Legal Steps When a Business Partnership Ends",
    excerpt: "A practical guide to the legal steps required when a business partnership ends.",
    author: "David Fryman",
    date: "Dec 23, 2025",
    category: "Business Dissolution",
  },
  {
    slug: "responding-to-cease-and-desist-letters",
    title: "Responding to Cease and Desist Letters: A Strategic Guide",
    excerpt: "Receiving a cease and desist letter can be alarming. Here's how to respond strategically and protect your interests.",
    author: "David Fryman",
    date: "Dec 17, 2025",
    category: "Litigation",
  },
  {
    slug: "minimum-viable-compliance-for-startups",
    title: "Minimum Viable Compliance: Essential Legal Requirements for Early Stage Startups",
    excerpt: "What are the essential legal requirements every early-stage startup needs to address? A practical compliance checklist.",
    author: "David Fryman",
    date: "Dec 10, 2025",
    category: "Startups",
  },
  {
    slug: "what-founders-should-know-about-trade-secrets",
    title: "What Every Founder Should Know About Trade Secrets",
    excerpt: "Trade secrets can be your company's most valuable assets. Learn how to identify, protect, and enforce them.",
    author: "David Fryman",
    date: "Nov 26, 2025",
    category: "Intellectual Property",
  },
  {
    slug: "what-founders-should-know-about-vesting-schedules",
    title: "What Every Founder Should Know About Vesting Schedules",
    excerpt: "Vesting schedules protect both the company and its founders. Understanding how they work is essential for any startup.",
    author: "David Fryman",
    date: "Nov 20, 2025",
    category: "Startups",
  },
  {
    slug: "hipaa-compliance-without-the-theater",
    title: "HIPAA Compliance Without the Theater",
    excerpt: "HIPAA compliance doesn't have to be overwhelming. Focus on what matters and skip the security theater.",
    author: "David Fryman",
    date: "Nov 11, 2025",
    category: "Compliance",
  },
  {
    slug: "trademark-registration-strategy-and-timing",
    title: "Trademark Registration Strategy and Timing",
    excerpt: "When should you register your trademark? Strategic timing can make all the difference in protecting your brand.",
    author: "David Fryman",
    date: "Nov 3, 2025",
    category: "Intellectual Property",
  },
  {
    slug: "ftc-non-compete-guidance-status",
    title: "Current Status of FTC's Non-Compete Guidance",
    excerpt: "The FTC's approach to non-compete agreements continues to evolve. Here's the current status and what it means for employers.",
    author: "Sarah Ratner",
    date: "Oct 22, 2025",
    category: "Employment",
  },
  {
    slug: "when-to-settle-vs-fight-litigation-strategy",
    title: "When to Settle and When to Fight: A Founder's Guide to Litigation Strategy",
    excerpt: "Knowing when to settle and when to litigate is one of the most important decisions a founder can make.",
    author: "Sarah Ratner",
    date: "Oct 16, 2025",
    category: "Litigation",
  },
  {
    slug: "liquidated-damages-clauses",
    title: "Liquidated Damages Clauses: Your Friend or a Legal Landmine?",
    excerpt: "Liquidated damages clauses can protect you or expose you to significant liability. Learn how to use them wisely.",
    author: "Sarah Ratner",
    date: "Oct 8, 2025",
    category: "Contracts",
  },
  {
    slug: "indemnification-clauses-vendor-agreements",
    title: "Indemnification Clauses: An Overlooked Risk in Vendor Agreements",
    excerpt: "Indemnification clauses in vendor agreements often go unnoticed until it's too late. Here's what to watch for.",
    author: "Sarah Ratner",
    date: "Oct 1, 2025",
    category: "Contracts",
  },
  {
    slug: "piercing-the-corporate-veil",
    title: "Piercing the Corporate Veil: When Founders Lose Their Liability Shield",
    excerpt: "Your corporate structure provides liability protection, but certain actions can pierce that veil. Learn what to avoid.",
    author: "Sarah Ratner",
    date: "Sep 23, 2025",
    category: "Business",
  },
  {
    slug: "questions-before-signing-commercial-lease",
    title: "The Top 10 Questions to Ask Before Signing Any Commercial Lease",
    excerpt: "Before signing a commercial lease, make sure you've asked these essential questions to protect your business.",
    author: "Sarah Ratner",
    date: "Sep 17, 2025",
    category: "Real Estate",
  },
  {
    slug: "litigation-hold-letters",
    title: "Litigation Hold Letters: What They Are and Why You Must Take Them Seriously",
    excerpt: "Receiving a litigation hold letter triggers important legal obligations. Here's what you need to know.",
    author: "Sarah Ratner",
    date: "Sep 9, 2025",
    category: "Litigation",
  },
  {
    slug: "asset-buyers-inherit-seller-problems",
    title: "When Asset Buyers Inherit the Seller's Problems: Avamer v. Hunter Boot",
    excerpt: "A recent case highlights how asset purchasers can unexpectedly inherit a seller's liabilities. Key lessons for buyers.",
    author: "David Fryman",
    date: "Sep 2, 2025",
    category: "M&A",
  },
];

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-16 sm:h-20 items-center justify-between">
          <div className="flex items-center min-w-0">
            <Link href="/" className="block hover:opacity-80 transition-opacity">
              <img src={frymanLogo} alt="Fryman PC - Attorneys at Law" className="h-10 sm:h-12 w-auto bg-white rounded-md p-1" />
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

export default function Blog() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title="Legal Insights & Blog | Fryman PC"
        description="Legal insights and analysis from Fryman PC on commercial litigation, employment law, business disputes, and corporate legal matters for founders and entrepreneurs."
        schema={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "name": "Fryman PC Legal Insights",
          "description": "Legal insights and analysis on commercial litigation and corporate law.",
          "publisher": { "@type": "LegalService", "name": "Fryman PC" }
        }}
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
                Blog
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Insights and analysis on commercial litigation, startup law, and business disputes.
              </p>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.03 }}
                >
                  <Link href={`/blog/${post.slug}`}>
                    <Card className="h-full p-6 border-border/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <span className="px-2 py-1 bg-primary/10 text-primary rounded-full font-medium">
                          {post.category}
                        </span>
                      </div>
                      <h2 className="font-serif text-lg font-semibold text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-3">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-4 border-t border-border/50">
                        <div className="flex items-center gap-1">
                          <User className="h-3 w-3" />
                          {post.author}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {post.date}
                        </div>
                      </div>
                    </Card>
                  </Link>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-16 text-center"
            >
              <p className="text-muted-foreground mb-6">
                Have a legal question for your business?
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

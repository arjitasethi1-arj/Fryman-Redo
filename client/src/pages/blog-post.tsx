import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import { ArrowRight, ArrowLeft, Calendar, User } from "lucide-react";
import { blogPosts } from "./blog";

const blogContent: Record<string, {
  content: string[];
}> = {
  "legal-considerations-for-startup-interview-questions": {
    content: [
      "When you're building your business, bringing on new team members is an exciting process. Successful new hires can help take your business to the next level by driving performance and growth, but missteps during the interview process can also expose your growing company to potential discrimination claims or even litigation. Your startup may not have formal HR infrastructure yet, but that makes it even more important to understand what kinds of interview questions are permissible and which ones create legal risk.",
      "## Core Legal Principles",
      "Employers are bound by federal, state, and in some cases local anti-discrimination laws. It's illegal to make hiring decisions based on race, gender, age, or other protected classes. Interview questions should relate to the candidate's ability to perform the job, not seek information about protected characteristics.",
      "## Pitfalls of \"Fit\" Questions",
      "Interviews can be a way to see how well someone will fit in with the team culture, and it is possible to do that, but it's best to do so in terms of work ethic, collaboration skills, and adaptability to new roles, rather than asking questions that could cross legal lines.",
      "For example, rather than asking an older candidate if they think they'll fit in with younger co-workers or be comfortable with a supervisor who is younger than they are, questions could be framed as:",
      "- \"How do you prefer to collaborate in fast-moving teams?\"",
      "- \"Tell me about a time you adapted to a new or evolving company culture.\"",
      "These questions focus on experience and skills, rather than asking the candidate potentially discriminatory questions based on their age.",
      "## Consistency and Documentation as a Legal Safeguard",
      "When hiring a new employee, make sure to have a clear job description before starting the process, so that any requirements (overtime, travel, weekend work) can be stated up front and consistently incorporated into the interview process. To avoid potential discrimination claims, interviewers should ask all candidates for the same role substantially similar questions, and efforts should be made to use standardized interview guides and metrics for hiring decisions.",
      "## The Importance of Training",
      "Start-ups, like all employers, should train interviewers to focus questions strictly on job-related qualifications and to avoid inquiries into personal or protected matters, such as marital status or disability, as these can lead to potential discrimination claims. Even if your company does not have a formal HR department yet, make sure that team members who are involved in the interview process are up to speed on which questions can create legal pitfalls.",
    ],
  },
  "the-co-founder-breakup-part-one": {
    content: [
      "Every co-founder relationship begins with optimism. Shared vision, complementary skills, late nights fueled by conviction that you're building something that matters. Nobody thinks about the exit when they're drafting the pitch deck.",
      "Then something changes. The vision diverges. The workload imbalances. Trust erodes. And suddenly you're sitting across from someone you once considered family, trying to figure out how to unwind a business relationship without destroying the business itself.",
      "I've guided dozens of founders through this process. The ones who come out intact share a few things in common: they moved deliberately, they separated emotion from economics, and they had a plan.",
      "## Why Co-Founder Breakups Are So Hard",
      "A co-founder separation has all the emotional intensity of a divorce with all the financial complexity of an M&A transaction. You're unwinding a relationship built on trust while negotiating asset division with someone you may no longer trust at all.",
      "The stakes are high. Get it wrong, and you can blow up the company, trigger investor panic, lose key employees, or end up in litigation that drains resources for years. Get it right, and one founder exits cleanly while the other continues building.",
      "## Before You Do Anything: Assess the Situation",
      "When a co-founder relationship starts to fracture, the instinct is to act. Confront the problem. Force a resolution. Have the difficult conversation.",
      "Resist that instinct until you've done your homework. Start with the documents. Pull your founders' agreement, stock purchase agreements, any vesting schedules, the company's certificate of incorporation, bylaws or operating agreement, and any investor agreements. Read them carefully.",
      "## The Four Paths Forward",
      "Co-founder separations generally follow one of four paths:",
      "**Path One: Voluntary departure with equity retention.** The departing founder leaves but keeps some or all of their vested equity. This works when the separation is amicable.",
      "**Path Two: Buyout.** The company or remaining founders purchase the departing founder's equity. This creates a clean break but requires cash or a structured payment arrangement.",
      "**Path Three: Forced departure.** The departing founder is terminated for cause, and unvested shares are forfeited. This is the most contentious path.",
      "**Path Four: Company dissolution.** When the founders can't agree on who leaves and can't work together, sometimes the only option is to wind down the company. This is the nuclear option.",
      "## What Comes Next",
      "Once you've assessed your situation and identified your path, the real work begins: negotiating the buyout, handling equity and IP, managing investors, and documenting the exit.",
      "For now, the takeaway is simple: slow down, know your documents, and understand your options before you act. The founders who navigate breakups successfully aren't the ones who move fastest. They're the ones who move deliberately.",
    ],
  },
};

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md shadow-sm border-b border-border/50">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex h-20 items-center justify-between">
          <div className="flex items-center">
            <Link href="/" className="block text-foreground hover:opacity-80 transition-opacity">
              <div className="flex items-center gap-1">
                <span className="font-serif text-2xl font-bold tracking-tight">FRYMAN</span>
                <span className="text-primary text-lg">&#x25C6;</span>
                <span className="font-serif text-2xl font-bold tracking-tight">PC</span>
              </div>
              <div className="text-[10px] tracking-[0.3em] text-muted-foreground border-t border-primary/50 pt-0.5 text-center">
                ATTORNEYS <span className="text-primary">&#x25C6;</span> AT <span className="text-primary">&#x25C6;</span> LAW
              </div>
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            <Link href="/blog">
              <Button variant="ghost" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                All Posts
              </Button>
            </Link>
            <Button className="shadow-lg shadow-primary/25" asChild>
              <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                Schedule a Call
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

export default function BlogPost() {
  const params = useParams();
  const slug = params.slug as string;
  const post = blogPosts.find(p => p.slug === slug);
  const content = blogContent[slug];
  
  if (!post) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-20 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Post Not Found</h1>
            <Link href="/blog">
              <Button>View All Posts</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentIndex = blogPosts.findIndex(p => p.slug === slug);
  const prevPost = currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 pt-20">
        <article className="py-20 sm:py-28">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="mb-8">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {post.category}
                </span>
              </div>
              
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 leading-tight">
                {post.title}
              </h1>
              
              <div className="flex items-center gap-6 text-muted-foreground mb-12 pb-8 border-b border-border/50">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{post.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>{post.date}</span>
                </div>
              </div>
              
              <div className="prose prose-lg max-w-none">
                {content ? (
                  content.content.map((paragraph, index) => {
                    if (paragraph.startsWith("## ")) {
                      return (
                        <h2 key={index} className="font-serif text-2xl font-bold text-foreground mt-10 mb-4">
                          {paragraph.replace("## ", "")}
                        </h2>
                      );
                    }
                    if (paragraph.startsWith("**") && paragraph.includes(":**")) {
                      const parts = paragraph.split(":**");
                      return (
                        <p key={index} className="text-lg text-muted-foreground leading-relaxed mb-4">
                          <strong className="text-foreground">{parts[0].replace(/\*\*/g, "")}:</strong>
                          {parts[1]?.replace(/\*\*/g, "")}
                        </p>
                      );
                    }
                    if (paragraph.startsWith("- ")) {
                      return (
                        <li key={index} className="text-lg text-muted-foreground leading-relaxed ml-6 mb-2">
                          {paragraph.replace("- ", "").replace(/"/g, '"')}
                        </li>
                      );
                    }
                    return (
                      <p key={index} className="text-lg text-muted-foreground leading-relaxed mb-6">
                        {paragraph}
                      </p>
                    );
                  })
                ) : (
                  <div className="space-y-6">
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {post.excerpt}
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      For the full article and more insights, please visit our main website or schedule a consultation to discuss how this topic applies to your specific situation.
                    </p>
                  </div>
                )}
              </div>
              
              <div className="mt-16 pt-8 border-t border-border/50">
                <div className="bg-muted/30 rounded-2xl p-8 text-center">
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                    Have Questions About This Topic?
                  </h3>
                  <p className="text-muted-foreground mb-6">
                    Schedule a consultation to discuss how this applies to your situation.
                  </p>
                  <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                    <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                      Schedule a Free Consultation
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </div>
              
              {(prevPost || nextPost) && (
                <div className="mt-12 pt-8 border-t border-border/50">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {prevPost && (
                      <Link href={`/blog/${prevPost.slug}`}>
                        <div className="p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-colors">
                          <span className="text-sm text-muted-foreground">Previous</span>
                          <p className="font-medium text-foreground mt-1 line-clamp-2">{prevPost.title}</p>
                        </div>
                      </Link>
                    )}
                    {nextPost && (
                      <Link href={`/blog/${nextPost.slug}`}>
                        <div className="p-4 rounded-xl border border-border/50 hover:border-primary/30 transition-colors text-right md:ml-auto">
                          <span className="text-sm text-muted-foreground">Next</span>
                          <p className="font-medium text-foreground mt-1 line-clamp-2">{nextPost.title}</p>
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </article>
      </main>
      
      <Footer />
    </div>
  );
}

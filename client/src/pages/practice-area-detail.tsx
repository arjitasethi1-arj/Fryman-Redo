import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link, useParams, Redirect } from "wouter";
import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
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
  Clock,
  CheckCircle,
} from "lucide-react";
import { SEO } from "@/components/seo";

const practiceAreasData: Record<string, {
  title: string;
  icon: any;
  heroDescription: string;
  overview: string;
  situations: string[];
  approach: string[];
  faqs?: { q: string; a: string }[];
}> = {
  "breach-of-contract": {
    title: "Breach of Contract",
    icon: FileText,
    heroDescription: "When a deal falls apart, money is at stake.",
    overview: "Contracts exist to create certainty. When a party fails to honor their obligations, the consequences ripple through your business: lost revenue, damaged relationships, derailed plans. We pursue and defend contract claims with a focus on practical outcomes, not just legal victories.",
    situations: [
      "A business partner or vendor failed to deliver on promised goods or services",
      "Payment disputes arising from contractual agreements",
      "Non-compete or non-disclosure agreement violations",
      "Service level agreement breaches",
      "Licensing agreement disputes",
    ],
    approach: [
      "Thorough analysis of contract terms and breach circumstances",
      "Clear assessment of damages and remedies available",
      "Negotiation aimed at resolving disputes efficiently",
      "Litigation when necessary to protect your interests",
      "Focus on practical business outcomes",
    ],
    faqs: [
      { q: "What qualifies as a breach of contract?", a: "A breach of contract occurs when one party fails to perform any term of the contract without a legitimate legal excuse. This includes failing to deliver goods or services, missing payment deadlines, or violating non-compete or confidentiality provisions." },
      { q: "What damages can I recover in a breach of contract case?", a: "Available damages typically include compensatory damages (the money you lost because of the breach), consequential damages (foreseeable losses resulting from the breach), and in some cases, attorneys' fees if the contract includes a fee-shifting provision." },
      { q: "How long do I have to file a breach of contract lawsuit in New York?", a: "In New York, the statute of limitations for breach of contract is six years from the date of the breach. However, waiting to file can weaken your position, so early action is important." },
    ],
  },
  "business-dissolution": {
    title: "Business Dissolution",
    icon: Users,
    heroDescription: "When a partnership ends, the process should be clear.",
    overview: "Every business relationship deserves to end as soon as it is no longer in the best interest of one or more parties. The challenge is doing it cleanly. We help founders and business owners work through the complex legal, financial, and personal considerations of dissolving a business while protecting their interests.",
    situations: [
      "Partnership disputes making continued operation impossible",
      "Shareholder disagreements about company direction",
      "Voluntary dissolution requiring asset distribution",
      "Deadlocked corporations needing judicial dissolution",
      "Buy-out negotiations between business partners",
    ],
    approach: [
      "Comprehensive review of partnership or operating agreements",
      "Valuation disputes and asset distribution guidance",
      "Negotiation of separation terms and buyout structures",
      "Protection of your share of business value",
      "Litigation when partners act in bad faith",
    ],
    faqs: [
      { q: "What is the process for dissolving a business in New York?", a: "Business dissolution in New York involves voting to dissolve (per the operating or partnership agreement), settling debts and obligations, distributing remaining assets to owners, and filing dissolution paperwork with the state. Disputes often arise over asset valuation and distribution." },
      { q: "Can a partner force the dissolution of a business?", a: "Yes. Under New York law, a partner or member can petition for judicial dissolution if the business can no longer operate effectively, if there is internal deadlock, or if the controlling members are engaged in oppressive conduct toward minority owners." },
      { q: "What happens to business debts during dissolution?", a: "Business debts must be settled before any assets are distributed to owners. Partners may have personal liability for business debts depending on the entity type and whether personal guarantees were signed." },
    ],
  },
  "breach-of-fiduciary-duty": {
    title: "Breach of Fiduciary Duty",
    icon: Shield,
    heroDescription: "Holding fiduciaries accountable when they breach their duties.",
    overview: "Fiduciary relationships require the highest standard of care and loyalty. When directors, officers, partners, or trustees breach those duties, the damage is often both financial and personal. We pursue action to hold them accountable and recover what is owed.",
    situations: [
      "Corporate officers engaging in self-dealing transactions",
      "Directors failing to act in the company's best interests",
      "Partners diverting business opportunities for personal gain",
      "Trustees mismanaging assets or failing disclosure obligations",
      "Majority shareholders oppressing minority interests",
    ],
    approach: [
      "Investigation of fiduciary misconduct and evidence gathering",
      "Analysis of duty of care and duty of loyalty violations",
      "Pursuit of damages, disgorgement, and equitable remedies",
      "Derivative actions on behalf of corporations",
      "Defense against unfounded fiduciary duty claims",
    ],
    faqs: [
      { q: "What is a fiduciary duty?", a: "A fiduciary duty is the highest standard of care in law. It requires the fiduciary (such as a corporate officer, director, or partner) to act in good faith, with loyalty, and in the best interests of the person or entity they serve, rather than in their own personal interest." },
      { q: "What are common examples of breach of fiduciary duty?", a: "Common examples include self-dealing (using company assets for personal benefit), diverting business opportunities away from the company, failing to disclose conflicts of interest, and majority shareholders taking actions that harm minority shareholders." },
      { q: "What remedies are available for breach of fiduciary duty?", a: "Remedies include monetary damages, disgorgement of profits gained through the breach, injunctive relief to prevent ongoing harm, and in corporate settings, removal of the breaching officer or director." },
    ],
  },
  "employment": {
    title: "Employment",
    icon: Briefcase,
    heroDescription: "Workplace disputes and employment contract matters.",
    overview: "Employment disputes consume management attention at exactly the moment your company can least afford it. We represent both employers and executives in complex employment matters, from executive agreements and non-competes to wrongful termination and discrimination claims.",
    situations: [
      "Executive employment agreement negotiations and disputes",
      "Wrongful termination claims and defenses",
      "Restrictive covenant enforcement (non-competes, non-solicits)",
      "Wage and compensation disputes",
      "Discrimination and harassment claims",
    ],
    approach: [
      "Review and drafting of employment agreements",
      "Clear advice on termination decisions",
      "Enforcement of restrictive covenants",
      "Defense against employment-related claims",
      "Mediation and settlement negotiations",
    ],
    faqs: [
      { q: "Are non-compete agreements enforceable in New York?", a: "New York courts enforce non-compete agreements only if they are reasonable in scope, duration, and geography, and necessary to protect a legitimate business interest such as trade secrets or client relationships. Overly broad non-competes are frequently struck down or narrowed by courts." },
      { q: "What should I do if I receive a cease and desist letter from a former employer?", a: "Take it seriously. A cease and desist letter is not a lawsuit, but it signals that your former employer believes you are violating your obligations. Contact an attorney before responding to understand your rights and avoid making statements that could be used against you." },
    ],
  },
  "franchise-law": {
    title: "Franchise Law",
    icon: Store,
    heroDescription: "Franchise disputes involve unique dynamics and significant stakes.",
    overview: "Franchise relationships are governed by a specific body of law with its own rules, disclosure requirements, and enforcement mechanisms. We represent both franchisors and franchisees in disputes arising from franchise agreements, territory conflicts, and operational disagreements.",
    situations: [
      "Franchise agreement termination disputes",
      "Disclosure document violations and fraud claims",
      "Territory encroachment issues",
      "Royalty and fee disputes",
      "Trademark and brand standard violations",
    ],
    approach: [
      "Analysis of franchise disclosure documents and agreements",
      "Evaluation of franchisor compliance with FTC rules",
      "Negotiation of dispute resolution",
      "Litigation of franchise disputes when necessary",
      "Practical guidance on franchise relationship matters",
    ],
    faqs: [
      { q: "What is the FTC Franchise Rule?", a: "The FTC Franchise Rule requires franchisors to provide prospective franchisees with a Franchise Disclosure Document (FDD) at least 14 days before any agreement is signed or payment is made. The FDD includes information about fees, obligations, litigation history, and financial performance." },
      { q: "Can a franchisor terminate my franchise agreement?", a: "Franchise agreements typically include termination provisions, but many states have laws requiring good cause for termination and providing franchisees with an opportunity to cure defaults before termination takes effect." },
    ],
  },
  "intellectual-property": {
    title: "Intellectual Property",
    icon: Lightbulb,
    heroDescription: "Your IP represents real business value. We protect it.",
    overview: "Intellectual property is often a company's most valuable asset and its primary competitive advantage. When someone infringes your rights, the harm is immediate and ongoing. We enforce IP rights through cease and desist actions, injunctive relief, and litigation.",
    situations: [
      "Trademark infringement and brand protection",
      "Trade secret misappropriation",
      "Copyright infringement claims",
      "Patent disputes",
      "IP licensing agreement disputes",
    ],
    approach: [
      "Cease and desist actions and infringement analysis",
      "Emergency injunctive relief to stop ongoing harm",
      "Damages calculation and recovery strategies",
      "Defense against IP infringement claims",
      "IP licensing dispute resolution",
    ],
    faqs: [
      { q: "What is trade secret misappropriation?", a: "Trade secret misappropriation occurs when someone acquires, uses, or discloses a trade secret through improper means such as theft, breach of contract, or breach of a confidentiality obligation. Under the federal Defend Trade Secrets Act and state laws, companies can pursue damages and injunctive relief." },
      { q: "What is the difference between a trademark and a copyright?", a: "A trademark protects brand identifiers such as names, logos, and slogans that distinguish goods or services in the marketplace. A copyright protects original works of authorship such as written content, software code, music, and visual art. Both are valuable forms of intellectual property, but they protect different things." },
      { q: "Can I sue for intellectual property infringement in federal court?", a: "Yes. Federal courts have jurisdiction over trademark cases under the Lanham Act, copyright cases under the Copyright Act, and trade secret cases under the Defend Trade Secrets Act. Many IP disputes are filed in federal court." },
    ],
  },
  "civil-rico": {
    title: "Civil RICO",
    icon: Scale,
    heroDescription: "Complex fraud and racketeering litigation.",
    overview: "Civil RICO claims are among the most complex commercial disputes. The statute allows recovery of treble damages, which makes these cases high-stakes for both plaintiffs and defendants. We have experience prosecuting and defending RICO cases involving organized fraud, mail and wire fraud, and racketeering activity.",
    situations: [
      "Pattern of fraudulent business practices",
      "Organized schemes involving multiple defendants",
      "Mail and wire fraud affecting business operations",
      "Extortion and bribery impacting commercial relationships",
      "Complex financial fraud schemes",
    ],
    approach: [
      "Thorough investigation of predicate acts and patterns",
      "Analysis of enterprise and racketeering activity elements",
      "Use of RICO's treble damages provisions",
      "Defense against RICO claims and motions to dismiss",
      "Coordination with criminal defense counsel when needed",
    ],
    faqs: [
      { q: "What is civil RICO?", a: "Civil RICO (Racketeer Influenced and Corrupt Organizations Act) is a federal statute that allows private parties to sue for treble damages (three times actual damages) when they have been harmed by a pattern of racketeering activity, such as fraud, extortion, or bribery conducted through an enterprise." },
      { q: "What does a plaintiff need to prove in a civil RICO case?", a: "A plaintiff must prove the existence of an enterprise, a pattern of racketeering activity (at least two predicate acts), that the defendant conducted or participated in the enterprise through the racketeering activity, and that the plaintiff suffered injury as a result." },
    ],
  },
  "fractional-general-counsel": {
    title: "Fractional General Counsel",
    icon: Clock,
    heroDescription: "Ongoing legal support at a fraction of the cost.",
    overview: "Growing businesses need legal guidance all the time, not just during emergencies. A supplier contract arrives and needs review by Friday. An employee situation requires immediate attention. A potential partner wants to see your standard terms. You need someone who knows your business well enough to answer quickly and correctly. That is what this service provides.",
    situations: [
      "Startups needing consistent legal support without full-time overhead",
      "Small businesses requiring contract review and business guidance",
      "Growing companies preparing for investment or acquisition",
      "Businesses wanting proactive legal risk management",
      "Companies needing a legal team on retainer",
    ],
    approach: [
      "A dedicated attorney who learns your business and industry",
      "Regular check-ins and priority access when issues arise",
      "Contract review, drafting, and negotiation support",
      "Business and legal planning",
      "Coordination with specialized counsel when needed",
    ],
    faqs: [
      { q: "What is fractional general counsel?", a: "Fractional general counsel is an arrangement where a law firm provides ongoing legal support to a business on a part-time or retainer basis, serving the role of in-house counsel at a fraction of the cost. This gives growing businesses consistent access to legal advice without the expense of a full-time hire." },
      { q: "How is fractional general counsel different from hiring a law firm for a specific matter?", a: "With fractional general counsel, the attorney learns your business, industry, and goals over time. Instead of starting from scratch on each issue, your attorney already has context and can provide faster, more informed advice. It is a relationship, not a transaction." },
    ],
  },
  "trademarks": {
    title: "Trademarks",
    icon: Shield,
    heroDescription: "Your brand is one of your most valuable business assets.",
    overview: "We help founders and businesses protect their brand identity through trademark clearance, registration strategy, and enforcement. The best time to protect your marks is before problems arise, not after a competitor starts using your name.",
    situations: [
      "Launching a new brand or product name",
      "Expanding into new markets or product categories",
      "Receiving a cease and desist letter about your mark",
      "Discovering infringement of your trademark",
      "Preparing for funding rounds where IP ownership matters",
    ],
    approach: [
      "Comprehensive trademark clearance searches",
      "Registration timing and filing strategy",
      "USPTO application prosecution and office action responses",
      "Cease and desist letters and infringement response",
      "Trademark licensing and assignment agreements",
    ],
    faqs: [
      { q: "How long does trademark registration take?", a: "The USPTO trademark registration process typically takes 8 to 12 months from filing to registration, assuming no objections or office actions. If the application encounters issues, it can take longer. A trademark attorney can help address any obstacles efficiently." },
      { q: "Do I need a trademark registration to protect my brand?", a: "You acquire common law trademark rights simply by using a mark in commerce, but federal registration provides significant advantages: nationwide priority, the ability to use the registration symbol, and stronger enforcement tools. Registration is especially important before raising capital or expanding into new markets." },
    ],
  },
  "startup-formation": {
    title: "Startup Formation",
    icon: Briefcase,
    heroDescription: "The legal foundation your company needs from day one.",
    overview: "Starting a business requires more than a great idea. It requires a legal structure that supports growth, protects founders, and does not create problems when investors arrive. We help founders choose the right entity, allocate equity properly, and establish the governance documents their company will rely on.",
    situations: [
      "Forming a new company and choosing the right entity type",
      "Structuring equity among co-founders",
      "Preparing for angel or seed funding",
      "Establishing advisor and early employee equity programs",
      "Creating foundational corporate documents",
    ],
    approach: [
      "Entity selection and formation (LLC, C-Corp, S-Corp)",
      "Founder agreements with vesting schedules",
      "83(b) election guidance and filing",
      "Initial equity allocation and cap table setup",
      "Corporate governance documents and bylaws",
    ],
    faqs: [
      { q: "Should my startup be an LLC or a C-Corp?", a: "It depends on your goals. C-Corps are generally preferred by startups planning to raise venture capital because of their standardized equity structure and investor familiarity. LLCs offer more flexibility and tax advantages for businesses that may not seek institutional investment. We help founders evaluate the trade-offs for their specific situation." },
      { q: "What is an 83(b) election and why does it matter?", a: "An 83(b) election is a tax filing that allows founders receiving stock subject to vesting to pay taxes on the stock's value at the time of grant rather than at the time it vests. Filing within 30 days of receiving the stock can result in significant tax savings as the company grows in value." },
    ],
  },
  "contracts-agreements": {
    title: "Contracts & Agreements",
    icon: FileText,
    heroDescription: "The agreements that define your business relationships.",
    overview: "Every business relationship is defined by its contracts. A few sentences of precision at the drafting stage can prevent years of litigation later. We help startups and growing companies draft, review, and negotiate the agreements that matter most.",
    situations: [
      "Entering into significant customer or vendor contracts",
      "Negotiating partnership or joint venture agreements",
      "Licensing intellectual property or technology",
      "Creating terms of service and privacy policies",
      "Reviewing contracts before signing",
    ],
    approach: [
      "Contract drafting tailored to your business model",
      "Negotiation strategy and redlining support",
      "Risk identification and mitigation in proposed terms",
      "Template creation for repeatable deal structures",
      "Clear drafting that prevents disputes",
    ],
    faqs: [
      { q: "What contracts does a startup need?", a: "At minimum, startups typically need a founders' agreement, employee offer letters and proprietary information agreements, independent contractor agreements, customer terms of service, and a privacy policy. As the business grows, you will need vendor agreements, NDAs, and potentially licensing agreements." },
      { q: "Should I have a lawyer review a contract before I sign it?", a: "Yes. Contracts define your obligations and rights for the duration of the relationship. A lawyer can identify unfavorable terms, hidden liabilities, and missing protections before you sign. The cost of review is almost always less than the cost of a dispute later." },
    ],
  },
  "defamation": {
    title: "Defamation",
    icon: Shield,
    heroDescription: "Protecting your reputation when false statements cause real damage.",
    overview: "A single false statement can cost a business millions in lost deals, partnerships, and reputation. Defamation claims in the commercial context often involve former partners, competitors, or disgruntled employees making false statements that damage a company or individual's standing. We represent both plaintiffs pursuing defamation claims and defendants facing them.",
    situations: [
      "A former partner or co-founder is making false statements about you or your business",
      "A competitor is spreading false information to your clients or investors",
      "Online reviews or social media posts contain materially false claims",
      "False statements have caused you to lose a business deal or investment",
      "You have been accused of defamation and need to defend the claim",
    ],
    approach: [
      "Assessing whether statements meet the legal standard for defamation",
      "Documenting the false statements and tracing their impact",
      "Pursuing injunctive relief to stop ongoing defamatory conduct",
      "Calculating and proving actual damages to your business or reputation",
      "Defending against defamation claims with truth, privilege, and opinion defenses",
    ],
    faqs: [
      { q: "What is commercial defamation?", a: "Commercial defamation occurs when someone makes a false statement of fact about a business or business person that causes economic harm. This includes libel (written) and slander (spoken). The statement must be presented as fact, not opinion, and must be communicated to a third party." },
      { q: "What damages can I recover in a defamation case?", a: "Depending on the circumstances, you may recover actual damages (lost business, lost revenue), presumed damages, and in some cases punitive damages. In New York, defamation per se (false statements about a person's profession or business) can allow recovery without proof of specific economic loss." },
    ],
  },
  "commercial-real-estate-disputes": {
    title: "Commercial Real Estate Disputes",
    icon: Briefcase,
    heroDescription: "Resolving disputes over commercial property transactions and leases.",
    overview: "Commercial real estate disputes involve significant financial stakes. Whether it is a lease dispute, a failed purchase, a title issue, or a landlord-tenant conflict, these matters can affect your business operations and your bottom line. We represent landlords, tenants, buyers, sellers, and investors in commercial real estate litigation throughout New York and New Jersey.",
    situations: [
      "Breach of a commercial lease agreement",
      "Disputes over the sale or purchase of commercial property",
      "Landlord-tenant disputes including eviction and holdover proceedings",
      "Title disputes and boundary issues",
      "Construction disputes and mechanic's lien claims",
    ],
    approach: [
      "Thorough review of lease terms, purchase agreements, and title documents",
      "Assessment of damages and available remedies",
      "Negotiation aimed at practical resolution when possible",
      "Litigation in state and federal courts when necessary",
      "Coordination with real estate professionals for valuation and inspection issues",
    ],
    faqs: [
      { q: "What counts as a commercial real estate dispute?", a: "Commercial real estate disputes include lease breaches, purchase agreement failures, title defects, boundary disputes, landlord-tenant conflicts, construction defects, mechanic's liens, and disputes over property management or co-ownership. These are distinct from residential disputes and often involve higher stakes and more complex agreements." },
      { q: "Can I recover attorney fees in a commercial real estate dispute?", a: "In many cases, yes. Commercial leases and purchase agreements frequently contain attorney fee provisions that allow the prevailing party to recover their legal costs. Even without a contractual provision, certain statutes may allow fee recovery in specific types of real estate disputes." },
    ],
  },
};

const tiers = [
  {
    name: "Startup Tier",
    hours: "4 hours",
    period: "per month",
    commitment: "3-month commitment",
    description: "For startups that need regular legal support as they grow.",
    features: [
      "4 hours of legal support monthly",
      "Contract review and drafting",
      "Legal strategy consultations",
      "Priority response times",
      "Rollover of unused hours (up to 2)",
    ],
  },
  {
    name: "Small Business Tier",
    hours: "2 hours",
    period: "per month",
    commitment: "3-month commitment",
    description: "For small businesses that need reliable legal guidance on a regular basis.",
    features: [
      "2 hours of legal support monthly",
      "Contract review",
      "Legal consultations",
      "Email support",
      "Discounted rates for additional hours",
    ],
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
            <Link href="/practice-areas">
              <Button variant="ghost" size="sm" className="gap-1 sm:gap-2 px-2 sm:px-4">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">All Practice Areas</span>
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

export default function PracticeAreaDetail() {
  const params = useParams();
  const slug = params.slug as string;

  if (slug === "fractional-general-counsel") {
    return <Redirect to="/fractional-general-counsel" />;
  }

  const area = practiceAreasData[slug];
  
  if (!area) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Practice Area Not Found</h1>
            <Link href="/practice-areas">
              <Button>View All Practice Areas</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }
  
  const Icon = area.icon;
  const isFractionalGC = slug === "fractional-general-counsel";

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={`${area.title} Attorney | Fryman PC`}
        description={area.overview}
        canonical={`https://fryman-pc.replit.app/practice-areas/${slug}`}
        schema={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": area.title,
            "provider": { "@type": "LegalService", "name": "Fryman PC" },
            "description": area.overview,
            "areaServed": ["New York", "New Jersey"],
            "serviceType": area.title
          },
          ...(area.faqs ? [{
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": area.faqs.map(faq => ({
              "@type": "Question",
              "name": faq.q,
              "acceptedAnswer": { "@type": "Answer", "text": faq.a }
            }))
          }] : [])
        ]}
      />
      <Header />
      
      <main className="flex-1 pt-24">
        <section className="py-20 sm:py-28 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-8">
                <Icon className="h-8 w-8 text-primary" />
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                {area.title}
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
                {area.heroDescription}
              </p>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                {area.overview}
              </p>
            </motion.div>
          </div>
        </section>
        
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            {isFractionalGC && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="mb-16"
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8">
                  Service Tiers
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {tiers.map((tier, index) => (
                    <Card key={index} className="p-8 border-border/50 hover:border-primary/30 transition-all">
                      <h3 className="text-xl font-semibold text-foreground mb-2">{tier.name}</h3>
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-4xl font-bold text-primary">{tier.hours}</span>
                        <span className="text-muted-foreground">{tier.period}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">{tier.commitment}</p>
                      <p className="text-muted-foreground mb-6">{tier.description}</p>
                      <ul className="space-y-3">
                        {tier.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  {isFractionalGC ? "Who This Is For" : "When You Need Us"}
                </h2>
                <ul className="space-y-4">
                  {area.situations.map((situation, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{situation}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  {isFractionalGC ? "Included Services" : "Our Approach"}
                </h2>
                <ul className="space-y-4">
                  {area.approach.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </div>
        </section>
        
        {area.faqs && area.faqs.length > 0 && (
          <section className="py-16 sm:py-20 bg-muted/30">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-8" data-testid="text-faq-heading">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-4">
                  {area.faqs.map((faq, index) => (
                    <Card key={index} className="p-6 border-border/50" data-testid={`card-faq-${index}`}>
                      <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                        {faq.q}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {faq.a}
                      </p>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>
          </section>
        )}

        <section className={`py-16 sm:py-20 ${area.faqs && area.faqs.length > 0 ? '' : 'bg-muted/30'}`}>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-foreground mb-4">
                Let's talk about your situation.
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Tell us about your situation. We will give you an honest assessment and explain your options.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="shadow-lg shadow-primary/25" asChild>
                  <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                    Schedule a Call
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Link href="/contact-us">
                  <Button size="lg" variant="outline">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import {
  ArrowRight,
  ArrowLeft,
  Mail,
  Linkedin,
  CheckCircle,
} from "lucide-react";

import frymanLogo from "@assets/Gemini_Generated_Image_2t2usq2t2usq2t2u_1773947819888.png";
import davidFrymanImg from "@assets/DavidBlue-web_1769717661579.jpeg";
import davidYegerImg from "@assets/IMG_0660_1769718809224.jpeg";
import sarahRatnerImg from "@assets/SarahR-web_1769718800825.jpeg";
import matthewHoltImg from "@assets/MatthewHolt_1769718804590.jpeg";
import mosheLapinImg from "@assets/IMG_0660_(1)_1773948375981.jpeg";
import { SEO } from "@/components/seo";

const attorneySchemaData: Record<string, object> = {
  "david-j-fryman": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "David J. Fryman",
    "jobTitle": "Founder & Principal",
    "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
    "email": "dfryman@frymanpc.com",
    "sameAs": ["https://www.linkedin.com/in/david-fryman"],
    "alumniOf": [
      {"@type": "CollegeOrUniversity", "name": "Fordham University School of Law"},
      {"@type": "CollegeOrUniversity", "name": "Brandeis University"}
    ],
    "knowsAbout": ["Commercial Litigation", "Intellectual Property", "Real Estate Disputes", "Business Dissolution", "Breach of Fiduciary Duty", "Civil RICO", "Franchise Law", "Defamation"],
    "hasCredential": "Member, New York State, New York City, and Nassau County Bar Associations"
  },
  "david-yeger": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "David Yeger",
    "jobTitle": "Of Counsel",
    "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
    "email": "dyeger@frymanpc.com",
    "sameAs": ["https://www.linkedin.com/in/david-yeger-4a18345"],
    "alumniOf": {"@type": "CollegeOrUniversity", "name": "Fordham University School of Law"},
    "knowsAbout": ["Commercial Litigation", "Real Estate", "Contract Disputes", "Bankruptcy", "Governmental Agency Proceedings", "Business Torts", "Business Divorce", "Corporate Buyouts"]
  },
  "sarah-ratner": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sarah Ratner",
    "jobTitle": "Associate & Chief Operating Officer",
    "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
    "email": "sratner@frymanpc.com",
    "sameAs": ["https://www.linkedin.com/in/sarah-ratner-8093aa39"],
    "alumniOf": {"@type": "CollegeOrUniversity", "name": "University of Pennsylvania Law School"},
    "knowsAbout": ["Commercial Litigation", "Breach of Contract", "Labor and Employment", "Bankruptcy", "Product Liability"]
  },
  "matthew-holt": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Matthew Holt",
    "jobTitle": "Attorney",
    "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
    "email": "mholt@frymanpc.com",
    "sameAs": ["https://www.linkedin.com/in/matthewholtjd/"],
    "alumniOf": {"@type": "CollegeOrUniversity", "name": "Arizona State University"},
    "knowsAbout": ["Business Litigation", "Corporate Governance", "Business Transactions", "Technology Law", "Fractional General Counsel", "Smart Contracts"]
  },
  "moshe-d-lapin": {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Moshe D. Lapin",
    "jobTitle": "Counsel",
    "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
    "email": "mlapin@frymanpc.com",
    "alumniOf": {"@type": "CollegeOrUniversity", "name": "The George Washington University Law School"},
    "knowsAbout": ["Intellectual Property", "Trademark Registration", "Copyright", "Business Transactions", "Entity Formation", "Partnership Agreements", "Business Acquisitions"]
  },
};

const attorneyItemListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  "name": "Fryman PC Attorneys",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "item": {
        "@type": "Person",
        "name": "David J. Fryman",
        "jobTitle": "Founder & Principal",
        "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
        "alumniOf": [
          {"@type": "CollegeOrUniversity", "name": "Fordham University School of Law"},
          {"@type": "CollegeOrUniversity", "name": "Brandeis University"}
        ],
        "knowsAbout": ["Commercial Litigation", "Intellectual Property", "Real Estate Disputes", "Business Dissolution", "Breach of Fiduciary Duty", "Civil RICO", "Franchise Law", "Defamation"],
        "hasCredential": "Member, New York State, New York City, and Nassau County Bar Associations"
      }
    },
    {
      "@type": "ListItem",
      "position": 2,
      "item": {
        "@type": "Person",
        "name": "David Yeger",
        "jobTitle": "Of Counsel",
        "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
        "alumniOf": {"@type": "CollegeOrUniversity", "name": "Fordham University School of Law"},
        "knowsAbout": ["Commercial Litigation", "Real Estate", "Contract Disputes", "Bankruptcy", "Governmental Agency Proceedings", "Business Torts", "Business Divorce", "Corporate Buyouts"]
      }
    },
    {
      "@type": "ListItem",
      "position": 3,
      "item": {
        "@type": "Person",
        "name": "Sarah Ratner",
        "jobTitle": "Associate & Chief Operating Officer",
        "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
        "alumniOf": {"@type": "CollegeOrUniversity", "name": "University of Pennsylvania Law School"},
        "knowsAbout": ["Commercial Litigation", "Breach of Contract", "Labor and Employment", "Bankruptcy", "Product Liability"]
      }
    },
    {
      "@type": "ListItem",
      "position": 4,
      "item": {
        "@type": "Person",
        "name": "Matthew Holt",
        "jobTitle": "Attorney",
        "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
        "alumniOf": {"@type": "CollegeOrUniversity", "name": "Arizona State University"},
        "knowsAbout": ["Business Litigation", "Corporate Governance", "Business Transactions", "Technology Law", "Fractional General Counsel", "Smart Contracts"]
      }
    },
    {
      "@type": "ListItem",
      "position": 5,
      "item": {
        "@type": "Person",
        "name": "Moshe D. Lapin",
        "jobTitle": "Counsel",
        "worksFor": {"@type": "LegalService", "name": "Fryman PC"},
        "alumniOf": {"@type": "CollegeOrUniversity", "name": "The George Washington University Law School"},
        "knowsAbout": ["Intellectual Property", "Trademark Registration", "Copyright", "Business Transactions", "Entity Formation", "Partnership Agreements", "Business Acquisitions"]
      }
    }
  ]
};

const attorneyFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Who are the attorneys at Fryman PC?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Fryman PC's attorneys are David J. Fryman (Founder & Principal), David Yeger (Of Counsel), Sarah Ratner (Associate & COO), Matthew Holt (Attorney), and Moshe D. Lapin (Counsel). The team covers commercial litigation, intellectual property, employment, corporate transactions, technology, and real estate."
      }
    },
    {
      "@type": "Question",
      "name": "Where are Fryman PC's attorneys licensed?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Collectively, Fryman PC's attorneys are licensed in New York, New Jersey, California, Arizona, Maryland, Delaware, and the United States Virgin Islands."
      }
    },
    {
      "@type": "Question",
      "name": "Does Fryman PC have an intellectual property specialist?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Moshe D. Lapin is Counsel at Fryman PC and focuses his practice on intellectual property and business transactions. He has handled over 1,000 trademark and copyright matters and has experience before the USPTO, U.S. Courts of Appeal, and the Trademark Trial and Appeal Board."
      }
    }
  ]
};

const attorneyDisplayFaqs = [
  {
    q: "Who are the attorneys at Fryman PC?",
    a: "Fryman PC's attorneys are David J. Fryman (Founder & Principal), David Yeger (Of Counsel), Sarah Ratner (Associate & COO), Matthew Holt (Attorney), and Moshe D. Lapin (Counsel). The team covers commercial litigation, intellectual property, employment, corporate transactions, technology, and real estate.",
  },
  {
    q: "Where are Fryman PC's attorneys licensed?",
    a: "Collectively, Fryman PC's attorneys are licensed in New York, New Jersey, California, Arizona, Maryland, Delaware, and the United States Virgin Islands.",
  },
  {
    q: "Does Fryman PC have an intellectual property specialist?",
    a: "Yes. Moshe D. Lapin is Counsel at Fryman PC and focuses his practice on intellectual property and business transactions. He has handled over 1,000 trademark and copyright matters and has experience before the USPTO, U.S. Courts of Appeal, and the Trademark Trial and Appeal Board.",
  },
];

const attorneysData: Record<string, {
  name: string;
  title: string;
  image: string;
  email: string;
  linkedin?: string;
  bio: string[];
  education?: string[];
  experience?: string[];
  admissions?: string[];
  personal?: string;
}> = {
  "david-j-fryman": {
    name: "David J. Fryman",
    title: "Founder & Principal",
    image: davidFrymanImg,
    email: "dfryman@frymanpc.com",
    linkedin: "https://www.linkedin.com/in/david-fryman",
    bio: [
      "David Fryman is the founder and principal of Fryman PC, where he represents individuals and companies in commercial, real estate, and intellectual property disputes throughout New York and New Jersey.",
      "David has represented clients in complex commercial disputes involving breach of contract, intellectual property, commercial real estate, business dissolution, breach of fiduciary duty, employment, civil RICO, franchise law, and defamation. David represents clients before New York and New Jersey state and federal courts, as well as in mediation and arbitration. He is a member of the New York State, New York City, and Nassau County Bar Associations.",
    ],
    experience: [
      "Representing healthcare company in arbitration against medical technology company regarding breach of telemetry agreement",
      "Defending textbook manufacturer in copyright infringement action",
      "Representing information technology company in federal court action against former employee for misappropriation of trade secrets and wiretapping",
      "Representing real estate purchaser in action for breach of purchase and sale agreement",
      "Defending appliance servicing company against action alleging trademark infringement, deceptive practices, and related business torts",
      "Representing shareholders in the beer wholesale business in arbitration over the valuation of assets and CEO compensation",
      "Prosecuting defamation action on behalf of restaurant owner for false and disparaging online reviews",
    ],
    education: [
      "J.D., Fordham University School of Law - Associate Editor, Fordham Intellectual Property, Media & Entertainment Law Journal",
      "B.A. in Philosophy (highest honors), Brandeis University - Philosophy Faculty Prize recipient",
    ],
    admissions: ["New York", "New Jersey"],
    personal: "David lives in West Hempstead with his wife and children.",
  },
  "david-yeger": {
    name: "David Yeger",
    title: "Of Counsel",
    image: davidYegerImg,
    email: "dyeger@frymanpc.com",
    linkedin: "https://www.linkedin.com/in/david-yeger-4a18345",
    bio: [
      "David Yeger is an experienced commercial litigator whose clients come to him for practical solutions to complex problems. David's experience runs the gamut from litigation involving real estate, contract and partnership disputes, bankruptcy, governmental agency proceedings, and business torts, to transactional real estate matters and corporate buyouts.",
      "Whether advocating for creditors in bankruptcy, negotiating a business divorce, or protecting a minority partner's interests, David's clients rely on him as a strategic counselor, skilled negotiator, and diligent attorney.",
    ],
    education: [
      "J.D., Fordham University School of Law, 2004",
    ],
    admissions: ["New York", "New Jersey", "Various Federal Courts"],
  },
  "sarah-ratner": {
    name: "Sarah Ratner",
    title: "Associate & Chief Operating Officer",
    image: sarahRatnerImg,
    email: "sratner@frymanpc.com",
    linkedin: "https://www.linkedin.com/in/sarah-ratner-8093aa39",
    bio: [
      "Sarah Ratner is an associate and Chief Operating Officer with Fryman PC. She focuses her practice on commercial litigation and breach of contract issues. Sarah also has experience in labor and employment litigation, bankruptcy and insolvency-related law, and product liability.",
      "She has represented companies in wage and hour disputes before both the New York State and United States Departments of Labor and in cases in state and federal courts.",
    ],
    education: [
      "J.D., University of Pennsylvania Law School - Executive Editor, University of Pennsylvania Journal of Constitutional Law",
      "B.A. (magna cum laude), University of Pennsylvania",
    ],
    admissions: ["New York", "Delaware"],
  },
  "matthew-holt": {
    name: "Matthew Holt",
    title: "Attorney",
    image: matthewHoltImg,
    email: "mholt@frymanpc.com",
    linkedin: "https://www.linkedin.com/in/matthewholtjd/",
    bio: [
      "Matt is a business and litigation attorney that also provides fractional general counsel (GC) services in New York and the Sun Valley. He has experience in business litigation, corporate governance, business transactions, and technology.",
      "Matt has an innovative approach to litigation and advising founders. He excels in delivering high-end client services, developing competitive strategies, and fostering a collaborative environment for his clients.",
    ],
    education: [
      "J.D., Arizona State University - Technology and Litigation focus",
      "B.A. in Political Science, UC Santa Barbara - Technology Management Program Certificate",
    ],
    admissions: ["New York", "Arizona", "California", "Maryland"],
    personal: "He has a goal to golf in every state, and he enjoys surfing, exploring the Canadian wilderness, and Smart Contracts.",
  },
  "moshe-d-lapin": {
    name: "Moshe D. Lapin",
    title: "Counsel",
    image: mosheLapinImg,
    email: "mlapin@frymanpc.com",
    bio: [
      "Moshe Lapin focuses his practice on intellectual property and business transactions. He has handled over 1,000 trademark and copyright matters and has successfully litigated and negotiated settlements with major North American brands including Time Inc., The Coca-Cola Company, Ford Motors, Apple Inc., and Blackberry.",
      "His corporate practice covers entity formation, partnership and shareholder agreements, service agreements, and employment contracts. He also assists companies through liquidity events including business sales, acquisitions, and asset and stock purchases. Moshe litigates at the state and federal trial level, handles federal appeals at U.S. Courts of Appeal, and maintains a large Trademark Trial and Appeal Board practice at the USPTO.",
      "Prior to joining Fryman PC, Moshe began his legal career at a large international law firm and later founded his own firm to provide affordable, high-end legal services to small and mid-size businesses, serving over 1,000 clients. He is a repeat guest lecturer at The George Washington University Law School on business law topics.",
    ],
    education: [
      "J.D., The George Washington University Law School",
      "B.A. in Talmudic Law, Yeshiva College of the Nation's Capital",
    ],
    admissions: ["New York", "California", "Maryland", "United States Virgin Islands"],
  },
};

const attorneys = [
  { name: "David J. Fryman", slug: "david-j-fryman" },
  { name: "David Yeger", slug: "david-yeger" },
  { name: "Sarah Ratner", slug: "sarah-ratner" },
  { name: "Matthew Holt", slug: "matthew-holt" },
  { name: "Moshe D. Lapin", slug: "moshe-d-lapin" },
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

export default function AttorneyDetail() {
  const params = useParams();
  const slug = params.slug as string;
  const attorney = attorneysData[slug];
  
  if (!attorney) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Header />
        <main className="flex-1 pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Attorney Not Found</h1>
            <Link href="/">
              <Button>Back to Home</Button>
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SEO
        title={`${attorney.name} - ${attorney.title} | Fryman PC`}
        description={attorney.bio[0]}
        canonical={`https://fryman-pc.replit.app/attorneys/${slug}`}
        schema={[
          attorneySchemaData[slug] || {
            "@context": "https://schema.org",
            "@type": "Person",
            "name": attorney.name,
            "jobTitle": attorney.title,
            "worksFor": { "@type": "LegalService", "name": "Fryman PC" },
            "email": attorney.email,
          },
          attorneyItemListSchema,
          attorneyFaqSchema
        ]}
      />
      <Header />
      
      <main className="flex-1 pt-24">
        <section className="py-20 sm:py-28 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
          
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:col-span-1"
              >
                <div className="sticky top-28">
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl" />
                    <img
                      src={attorney.image}
                      alt={attorney.name}
                      className="w-full aspect-[3/4] object-cover object-top rounded-2xl shadow-xl"
                    />
                  </div>
                  
                  <div className="flex gap-3 mb-6">
                    <a
                      href={`mailto:${attorney.email}`}
                      className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-sm"
                    >
                      <Mail className="h-4 w-4" />
                      Email
                    </a>
                    {attorney.linkedin && (
                      <a
                        href={attorney.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-lg hover:bg-muted transition-colors text-sm"
                      >
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                  
                  <Button size="lg" className="w-full shadow-lg shadow-primary/25" asChild>
                    <a href="https://calendly.com/frymanlaw/intro-call" target="_blank" rel="noopener noreferrer">
                      Schedule a Call
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="lg:col-span-2"
              >
                <h1 className="font-serif text-4xl sm:text-5xl font-bold text-foreground mb-2">
                  {attorney.name}
                </h1>
                <p className="text-xl text-primary font-medium mb-8">
                  {attorney.title}
                </p>
                
                <div className="space-y-6 mb-10">
                  {attorney.bio.map((paragraph, index) => (
                    <p key={index} className="text-lg text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
                
                {attorney.experience && attorney.experience.length > 0 && (
                  <Card className="p-6 mb-8 border-border/50">
                    <h2 className="font-serif text-xl font-bold text-foreground mb-4">
                      Representative Experience
                    </h2>
                    <ul className="space-y-3">
                      {attorney.experience.map((item, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <CheckCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {attorney.education && attorney.education.length > 0 && (
                    <Card className="p-6 border-border/50">
                      <h3 className="font-semibold text-foreground mb-3">Education</h3>
                      <ul className="space-y-2">
                        {attorney.education.map((item, index) => (
                          <li key={index} className="text-sm text-muted-foreground">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </Card>
                  )}
                  
                  {attorney.admissions && attorney.admissions.length > 0 && (
                    <Card className="p-6 border-border/50">
                      <h3 className="font-semibold text-foreground mb-3">Bar Admissions</h3>
                      <div className="flex flex-wrap gap-2">
                        {attorney.admissions.map((admission, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                          >
                            {admission}
                          </span>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
                
                {attorney.personal && (
                  <p className="mt-8 text-muted-foreground italic">
                    {attorney.personal}
                  </p>
                )}
              </motion.div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mt-16 pt-12 border-t border-border/50"
            >
              <h3 className="font-serif text-2xl font-bold text-foreground mb-8" data-testid="text-attorney-faq-headline">Attorneys FAQ</h3>
              <div className="grid grid-cols-1 gap-6 mb-16">
                {attorneyDisplayFaqs.map((faq, index) => (
                  <Card key={index} className="p-6 sm:p-8 border-border/50" data-testid={`card-attorney-faq-${index}`}>
                    <h4 className="font-serif text-lg font-bold text-foreground mb-3">{faq.q}</h4>
                    <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                  </Card>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-12 border-t border-border/50"
            >
              <h3 className="text-lg font-semibold text-foreground mb-6">Meet Our Team</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {attorneys.filter(a => a.slug !== slug).map((a) => (
                  <Link key={a.slug} href={`/attorneys/${a.slug}`}>
                    <Card className="p-4 border-border/50 hover:border-primary/30 hover:shadow-lg transition-all cursor-pointer text-center">
                      <img
                        src={attorneysData[a.slug].image}
                        alt={a.name}
                        className="w-16 h-16 rounded-full object-cover object-top mx-auto mb-3"
                      />
                      <p className="font-medium text-foreground text-sm">{a.name}</p>
                      <p className="text-xs text-muted-foreground">{attorneysData[a.slug].title}</p>
                    </Card>
                  </Link>
                ))}
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}

export { attorneys, attorneysData };

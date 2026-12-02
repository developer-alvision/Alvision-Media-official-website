import fs from 'fs';
import path from 'path';

// Content interfaces served to the public site (read-only JSON file store).
export interface Blog {
  id: string;
  title: string;
  slug: string;
  category: 'social_media' | 'ai' | 'marketing' | 'creator_economy' | 'youtube_growth';
  content: string;
  author: string;
  image_url: string;
  published_at: string;
}

export interface Channel {
  id: string;
  name: string;
  slug: string;
  subscribers: string;
  videos_count: number;
  views_count: string;
  description: string;
  logo_url: string;
  category: string;
  url: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  client_name: string;
  metrics: string;
  description: string;
  image_url: string;
  case_study_content: string;
  created_at: string;
}

interface DatabaseSchema {
  blogs: Blog[];
  channels: Channel[];
  portfolio: PortfolioProject[];
}

const DB_FILE_PATH = path.join(process.cwd(), 'database.json');

// Initial Seed Data
const defaultData: DatabaseSchema = {
  blogs: [
    {
      id: 'b-1',
      title: 'Cracking the YouTube Algorithm in 2026',
      slug: 'cracking-youtube-algorithm-2026',
      category: 'youtube_growth',
      content: 'The YouTube algorithm has evolved from simple click-through rates and watch time to understanding deep viewer satisfaction metrics, returning viewer loyalty, and contextual search associations. In this post, we break down how Alvision Media optimized our channels to gain over 3M subscribers. First, focus on the first 30 seconds - viewer retention curves are highly weighted. Second, construct video packages (thumbnail + title) that trigger high curiosity without clickbait. Lastly, utilize the community tab to build returning viewer habits.',
      author: 'Alvision Team',
      image_url: '/images/service_social.webp',
      published_at: '2026-07-04T12:00:00.000Z'
    },
    {
      id: 'b-2',
      title: 'WhatsApp Marketing: The Next Frontier for D2C Brands',
      slug: 'whatsapp-marketing-d2c-brands',
      category: 'marketing',
      content: 'Email open rates are hovering around 15%, while WhatsApp messages enjoy an astounding 98% open rate. For D2C brands, this represents a massive opportunity to drive direct sales, recover abandoned carts, and offer rapid support. In this guide, we outline our WhatsApp Automation pipeline using official Meta Cloud API, building smart opt-in templates, and optimizing broadcasts so that they do not feel spammy.',
      author: 'Marketing Desk',
      image_url: '/images/service_whatsapp.webp',
      published_at: '2026-07-03T10:00:00.000Z'
    },
    {
      id: 'b-3',
      title: 'Leveraging AI in Modern Graphic Design Workflows',
      slug: 'ai-in-graphic-design-workflows',
      category: 'ai',
      content: 'AI is not replacing graphic designers; it is giving them superpowers. From generative fill to automated color-palette harmonizers, tools like Midjourney and Adobe Firefly have shortened the ideation cycle from days to minutes. Read how our creative studio mixes AI-driven concepts with human craftsmanship to deliver premium assets that convert.',
      author: 'Design Studio',
      image_url: '/images/service_design.webp',
      published_at: '2026-07-01T08:30:00.000Z'
    }
  ],
  channels: [
    {
      id: 'c-1',
      name: 'Slam Book Tamil',
      slug: 'slam-book-tamil',
      subscribers: '1.2M',
      videos_count: 320,
      views_count: '145M',
      description: 'Tamil Nadu\'s leading lifestyle, celebrity interview, and pop-culture digital network. Celebrated for its unique, personal, and conversational formatting.',
      logo_url: '/images/Slam Book Tamil.webp',
      category: 'Entertainment & Lifestyle',
      url: 'https://youtube.com/c/slambooktamil'
    },
    {
      id: 'c-3',
      name: 'Mr. Guru',
      slug: 'mr-guru',
      subscribers: '850K',
      videos_count: 290,
      views_count: '98M',
      description: 'Premium tech education, programming tutorials, software development guidelines, and career mentorship delivered in regional languages.',
      logo_url: '/images/Mr.Guru.webp',
      category: 'Tech & Education',
      url: 'https://youtube.com/c/mrguru'
    },
    {
      id: 'c-4',
      name: 'Alvision Fusion',
      slug: 'alvision-fusion',
      subscribers: '280K',
      videos_count: 420,
      views_count: '32M',
      description: 'Short-form informative content, business analysis, and digital tech trends packaged for the modern fast-paced consumer.',
      logo_url: '/images/Alvision Fusion.webp',
      category: 'Infotainment & Shorts',
      url: 'https://youtube.com/c/alvisionfusion'
    },
    {
      id: 'c-5',
      name: 'Alvision Tamil',
      slug: 'alvision-tamil',
      subscribers: '550K',
      videos_count: 210,
      views_count: '65M',
      description: 'Local business case studies, regional financial advice, entrepreneur interviews, and digital success stories in Tamil.',
      logo_url: '/images/Alvision Tamil.webp',
      category: 'Business & Finance',
      url: 'https://youtube.com/c/alvisiontamil'
    },
    {
      id: 'c-6',
      name: 'Wild Card',
      slug: 'wild-card',
      subscribers: '180K',
      videos_count: 95,
      views_count: '18M',
      description: 'Deep dives into pop-culture phenomena, movie essays, and digital community memes that connect with Gen-Z audiences.',
      logo_url: '/images/Wild Card.webp',
      category: 'Pop Culture & Analysis',
      url: 'https://youtube.com/c/wildcard'
    }
  ],
  portfolio: [
    {
      id: 'p-1',
      title: 'Preetham Infra Web Tech & Campaign Strategy',
      category: 'Web Tech & Campaign Strategy',
      client_name: 'Preetham Infra Constructions Company',
      metrics: '10M Reach, 350% Lead Growth',
      description: 'Engineered high-performance web platforms and multi-channel campaign strategies for enterprise infrastructure developments.',
      image_url: '/images/case_skincare_web.webp',
      case_study_content: 'Leveraged native distribution channels and Web Tech infrastructure to introduce digital property suites, scaling qualified lead inquiries and achieving 10M+ total audience reach.',
      created_at: '2026-06-15T00:00:00.000Z'
    },
    {
      id: 'p-2',
      title: 'MLL Hospital Digital Acquisition',
      category: 'Digital Marketing & Acquisition',
      client_name: 'MLL Hospital',
      metrics: '250% Patient Inquiries, 4.8M Reach',
      description: 'Designed targeted digital marketing, local search optimization, and patient acquisition booking funnels.',
      image_url: '/images/service_google_ads.webp',
      case_study_content: 'Built high-intent search ads combined with automated appointment reminders, scaling patient consultation sign-ups while maintaining top local search rankings.',
      created_at: '2026-05-20T00:00:00.000Z'
    },
    {
      id: 'p-3',
      title: 'Jyosthna Maternity Healthcare Awareness',
      category: 'Content Creation & Distribution',
      client_name: 'Jyosthna Maternity Hospital',
      metrics: '3.2M Impressions, 45% Direct Bookings',
      description: 'High-retention video content creation and distribution for specialized maternity healthcare awareness.',
      image_url: '/images/service_social.webp',
      case_study_content: 'Produced educational short-form Reels and video content packages that built strong community trust and scaled direct online appointment bookings by 45%.',
      created_at: '2026-06-28T00:00:00.000Z'
    },
    {
      id: 'p-4',
      title: 'Jyothi Dental Digital Visibility',
      category: 'Digital Marketing',
      client_name: 'Jyothi Dental Hospital',
      metrics: '180% Monthly Appointments',
      description: 'Local search campaign strategy and high-intent Google Ads performance setup for dental health services.',
      image_url: '/images/case_cart_recovery.webp',
      case_study_content: 'Implemented geo-targeted search campaigns and streamlined WhatsApp booking flows, significantly reducing missed appointments and increasing patient volume.',
      created_at: '2026-07-02T00:00:00.000Z'
    }
  ]
};

// Database class that handles reading the JSON content store
class JSONDb {
  private data: DatabaseSchema | null = null;

  constructor() {
    this.init();
  }

  private init() {
    try {
      if (!fs.existsSync(DB_FILE_PATH)) {
        this.data = defaultData;
        this.save();
      } else {
        const fileContent = fs.readFileSync(DB_FILE_PATH, 'utf-8');
        const parsed = JSON.parse(fileContent);

        // Merge in any missing keys dynamically in case of updates
        let updated = false;
        this.data = { ...defaultData };
        for (const key of Object.keys(defaultData) as Array<keyof DatabaseSchema>) {
          if (Array.isArray(parsed[key]) && (parsed[key] as unknown[]).length > 0) {
            this.data[key] = parsed[key];
          } else {
            updated = true;
          }
        }

        if (updated) this.save();
      }
    } catch (e) {
      console.error("Database initialization error, falling back to in-memory:", e);
      this.data = defaultData;
    }
  }

  private save() {
    if (!this.data) return;
    try {
      fs.writeFileSync(DB_FILE_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (e) {
      console.error("Database save failed:", e);
    }
  }

  // Getters (read-only content for public pages)
  public getBlogs(): Blog[] { return this.data?.blogs || []; }
  public getChannels(): Channel[] { return this.data?.channels || []; }
  public getPortfolio(): PortfolioProject[] { return this.data?.portfolio || []; }
}

export const db = new JSONDb();

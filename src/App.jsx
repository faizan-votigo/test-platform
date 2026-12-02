import React, { useState, useEffect, useMemo, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import {
  LayoutDashboard,
  Plus,
  Search,
  ExternalLink,
  Settings,
  Copy,
  Trash2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Clock,
  Rocket,
  Archive,
  FileJson,
  Palette,
  FormInput,
  Inbox,
  Globe,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Upload,
  Download,
  FileText,
  Image as ImageIcon,
  Film,
  X,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  Share2,
  Sliders,
  Sparkles,
  Layers,
  Menu,
  Play
} from 'lucide-react';

// ============================================================================
// 1. SAMPLE MEDIA DATA URIS & SEED DATA
// ============================================================================

const createSvgDataUri = (svg) => `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;

const SAMPLE_CREATOR_ARTWORK = createSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#4f46e5"/>
      <stop offset="50%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#g1)"/>
  <circle cx="620" cy="140" r="110" fill="rgba(255,255,255,0.18)"/>
  <circle cx="190" cy="370" r="150" fill="rgba(255,255,255,0.12)"/>
  <text x="60" y="230" font-family="sans-serif" font-size="44" font-weight="bold" fill="#ffffff">Neon Horizons</text>
  <text x="60" y="280" font-family="sans-serif" font-size="22" fill="rgba(255,255,255,0.9)">Digital Art Submission — Global Creator Awards</text>
</svg>
`);

const SAMPLE_PORTFOLIO_ART = createSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs>
    <linearGradient id="g2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#0ea5e9"/>
    </linearGradient>
  </defs>
  <rect width="800" height="500" fill="url(#g2)"/>
  <polygon points="400,60 700,420 100,420" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="4"/>
  <text x="400" y="270" text-anchor="middle" font-family="sans-serif" font-size="38" font-weight="bold" fill="#ffffff">CYBER ARCHITECTURE</text>
  <text x="400" y="315" text-anchor="middle" font-family="sans-serif" font-size="20" fill="#bae6fd">3D Concept Series • 2026</text>
</svg>
`);

const SAMPLE_DOC_DATA_URI = `data:text/plain;charset=utf-8,${encodeURIComponent(
  'GLOBAL CREATOR AWARDS 2026 — ARTIST STATEMENT\n\nTitle: Neon Horizons\nArtist: Elena Rostova\nMedium: Generative 3D & Procedural Shaders\n\nStatement:\nThis piece explores the intersection of human memory and algorithmic light in futuristic urban landscapes.'
)}`;

const HERO_AI_SUMMIT = createSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="aiBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="55%" stop-color="#1e1b4b"/>
      <stop offset="100%" stop-color="#312e81"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#aiBg)"/>
  <circle cx="950" cy="180" r="240" fill="#6366f1" opacity="0.22"/>
  <circle cx="240" cy="520" r="220" fill="#06b6d4" opacity="0.18"/>
  <g stroke="#818cf8" stroke-width="1.5" opacity="0.35">
    <line x1="100" y1="100" x2="400" y2="260"/>
    <line x1="400" y1="260" x2="820" y2="180"/>
    <line x1="820" y1="180" x2="1050" y2="420"/>
    <line x1="400" y1="260" x2="620" y2="480"/>
  </g>
  <circle cx="400" cy="260" r="10" fill="#38bdf8"/>
  <circle cx="820" cy="180" r="12" fill="#a855f7"/>
  <circle cx="620" cy="480" r="8" fill="#34d399"/>
  <text x="90" y="310" font-family="sans-serif" font-size="64" font-weight="800" fill="#ffffff">HORIZON AI SUMMIT</text>
  <text x="90" y="375" font-family="sans-serif" font-size="28" fill="#c7d2fe">Autonomous Systems • Multimodal Intelligence • 2026</text>
</svg>
`);

const HERO_CREATOR_AWARDS = createSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="crBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#18181b"/>
      <stop offset="50%" stop-color="#701a75"/>
      <stop offset="100%" stop-color="#be185d"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#crBg)"/>
  <circle cx="960" cy="315" r="260" fill="#f43f5e" opacity="0.22"/>
  <rect x="85" y="130" width="180" height="8" rx="4" fill="#fbbf24"/>
  <text x="85" y="260" font-family="sans-serif" font-size="66" font-weight="800" fill="#ffffff">GLOBAL CREATOR</text>
  <text x="85" y="335" font-family="sans-serif" font-size="66" font-weight="800" fill="#fde047">AWARDS 2026</text>
  <text x="85" y="400" font-family="sans-serif" font-size="26" fill="#fce7f3">Film • Design • Interactive Media • $250K Prize Pool</text>
</svg>
`);

const HERO_ECOPULSE = createSvgDataUri(`
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ecoBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#022c22"/>
      <stop offset="60%" stop-color="#065f46"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ecoBg)"/>
  <circle cx="920" cy="240" r="220" fill="#34d399" opacity="0.18"/>
  <circle cx="920" cy="240" r="140" fill="#6ee7b7" opacity="0.18"/>
  <text x="90" y="290" font-family="sans-serif" font-size="68" font-weight="800" fill="#ffffff">ECOPULSE GEN-2</text>
  <text x="90" y="355" font-family="sans-serif" font-size="28" fill="#a7f3d0">Zero-Carbon Smart Home Energy Core • Limited Drop</text>
</svg>
`);

// Helper to create ISO dates relative to today so demo phases always work accurately
const offsetDaysISO = (days) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 16);
};

const SEED_CAMPAIGNS = [
  {
    id: 'camp-horizon-ai-2026',
    name: 'Horizon AI Summit 2026',
    slug: 'horizon-ai-summit-2026',
    type: 'alpha',
    lifecycle: {
      launchDate: offsetDaysISO(-10),
      endDate: offsetDaysISO(35)
    },
    branding: {
      primaryColor: '#4f46e5',
      secondaryColor: '#0f172a',
      accentColor: '#06b6d4',
      backgroundColor: '#f8fafc',
      logoUrl: '',
      fontFamily: 'Inter, system-ui, sans-serif'
    },
    pages: {
      preLaunch: {
        headline: 'Horizon AI Summit 2026 is Almost Here',
        description: 'Registration opens soon for the premier global conference on frontier AI research, autonomous agents, and enterprise deployment.',
        heroImage: HERO_AI_SUMMIT,
        badgeText: 'Early Access Opening Soon'
      },
      landing: {
        title: 'Shape the Next Decade of Artificial Intelligence',
        subtitle: 'October 14–16, 2026 • San Francisco & Global Livestream',
        description: 'Join 5,000+ researchers, founders, and engineering leaders for three days of keynotes, live architecture workshops, and hands-on agentic AI labs.',
        heroImage: HERO_AI_SUMMIT,
        videoUrl: '',
        ctaText: 'Reserve Your Pass',
        highlights: [
          { title: '60+ Frontier Keynotes', description: 'Direct insights from leading AI labs and infrastructure pioneers.' },
          { title: 'Hands-On Engineering Labs', description: 'Build and deploy production multi-agent workflows in live workshops.' },
          { title: 'Executive Networking', description: 'Curated roundtables with CTOs, researchers, and venture partners.' }
        ]
      },
      confirmation: {
        headline: 'Your Summit Registration is Confirmed!',
        message: 'Thank you for registering for Horizon AI Summit 2026. We have sent your digital badge and agenda builder link to your email.',
        ctaText: 'Explore Speaker Lineup',
        ctaUrl: 'https://example.com/horizon-ai-speakers'
      },
      end: {
        headline: 'Horizon AI Summit 2026 Registration Closed',
        message: 'All in-person and virtual passes have been claimed. Watch the recorded keynote sessions in our archive.',
        ctaText: 'Watch 2026 Keynotes',
        ctaUrl: 'https://example.com/horizon-archive'
      }
    },
    form: {
      title: 'Delegate Registration',
      description: 'Complete the form below to secure your seat at Horizon AI Summit 2026.',
      submitButtonText: 'Complete Registration',
      fields: [
        {
          id: 'f1',
          name: 'fullName',
          label: 'Full Name',
          type: 'text',
          placeholder: 'Dr. Maya Lin',
          helperText: 'As it should appear on your conference badge.',
          required: true,
          validation: { minLength: 2, maxLength: 80 }
        },
        {
          id: 'f2',
          name: 'workEmail',
          label: 'Work Email',
          type: 'email',
          placeholder: 'maya@horizonlabs.ai',
          helperText: 'We will send your QR badge to this address.',
          required: true,
          validation: {}
        },
        {
          id: 'f3',
          name: 'company',
          label: 'Organization / Company',
          type: 'text',
          placeholder: 'Horizon Labs',
          required: true,
          validation: { minLength: 2 }
        },
        {
          id: 'f4',
          name: 'track',
          label: 'Primary Track Interest',
          type: 'select',
          required: true,
          options: ['Frontier Models & Research', 'Enterprise AI Infrastructure', 'Agentic Workflows & Tools', 'AI Policy & Safety'],
          validation: {}
        },
        {
          id: 'f5',
          name: 'attendanceMode',
          label: 'Attendance Format',
          type: 'radio',
          required: true,
          options: ['In-Person (San Francisco)', 'Virtual All-Access Pass'],
          validation: {}
        },
        {
          id: 'f6',
          name: 'teamSize',
          label: 'Engineering Team Size',
          type: 'number',
          placeholder: '25',
          required: false,
          validation: { min: 1, max: 10000 }
        },
        {
          id: 'f7',
          name: 'topics',
          label: 'Topics You Want Covered',
          type: 'textarea',
          placeholder: 'Tell us what challenges you are solving...',
          required: false,
          validation: { maxLength: 500 }
        },
        {
          id: 'f8',
          name: 'agreeCode',
          label: 'I agree to the Summit Code of Conduct and Privacy Policy',
          type: 'checkbox',
          required: true,
          validation: {}
        }
      ]
    },
    seo: {
      title: 'Horizon AI Summit 2026 | Register Now',
      description: 'Join 5,000+ AI researchers and engineers in San Francisco for Horizon AI Summit 2026. Reserve your pass today.',
      keywords: 'AI summit, artificial intelligence conference, 2026 tech events, machine learning',
      canonicalUrl: 'https://campaigns.example.com/horizon-ai-summit-2026',
      robots: 'index, follow',
      ogTitle: 'Horizon AI Summit 2026 — Shape the Future of AI',
      ogDescription: 'Three days of frontier AI keynotes, live engineering labs, and executive networking.',
      ogImage: HERO_AI_SUMMIT,
      twitterCard: 'summary_large_image'
    },
    submissions: [
      {
        id: 'sub-ai-1',
        submittedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        data: {
          fullName: 'Arjun Mehta',
          workEmail: 'arjun.mehta@neuralgrid.io',
          company: 'NeuralGrid Systems',
          track: 'Enterprise AI Infrastructure',
          attendanceMode: 'In-Person (San Francisco)',
          teamSize: '42',
          topics: 'Low-latency inference serving and GPU cluster orchestration.',
          agreeCode: true
        }
      },
      {
        id: 'sub-ai-2',
        submittedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        data: {
          fullName: 'Claire Dubois',
          workEmail: 'claire@lumiere-ai.fr',
          company: 'Lumiere AI Research',
          track: 'Frontier Models & Research',
          attendanceMode: 'In-Person (San Francisco)',
          teamSize: '18',
          topics: 'Multimodal reasoning benchmarks and alignment.',
          agreeCode: true
        }
      },
      {
        id: 'sub-ai-3',
        submittedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
        data: {
          fullName: 'Marcus Vance',
          workEmail: 'mvance@cloudscale.dev',
          company: 'CloudScale',
          track: 'Agentic Workflows & Tools',
          attendanceMode: 'Virtual All-Access Pass',
          teamSize: '120',
          topics: 'Evaluating autonomous coding agents in CI/CD.',
          agreeCode: true
        }
      }
    ]
  },
  {
    id: 'camp-global-creator-awards',
    name: 'Global Creator Awards',
    slug: 'global-creator-awards-2026',
    type: 'beta',
    lifecycle: {
      launchDate: offsetDaysISO(-5),
      endDate: offsetDaysISO(45)
    },
    branding: {
      primaryColor: '#db2777',
      secondaryColor: '#18181b',
      accentColor: '#f59e0b',
      backgroundColor: '#fdf2f8',
      logoUrl: '',
      fontFamily: 'Inter, system-ui, sans-serif'
    },
    pages: {
      preLaunch: {
        headline: 'Global Creator Awards 2026 — Submissions Opening Soon',
        description: 'Prepare your best digital art, short films, and interactive design portfolios for our $250,000 global prize pool.',
        heroImage: HERO_CREATOR_AWARDS,
        badgeText: 'Call for Entries Opening Soon'
      },
      landing: {
        title: 'Celebrate Bold Digital Craftsmanship',
        subtitle: '$250,000 in Grants • Global Exhibition • Jury of Industry Icons',
        description: 'Submit your original artwork, motion reel, or design case study to the 2026 Global Creator Awards. Open to independent creators, studios, and students worldwide.',
        heroImage: HERO_CREATOR_AWARDS,
        videoUrl: '',
        ctaText: 'Submit Your Entry',
        highlights: [
          { title: '$250K Total Grants', description: 'Equity-free creative grants across 6 international categories.' },
          { title: 'Media-Rich Portfolio Review', description: 'Upload high-res imagery, video reels, and artist statements directly.' },
          { title: 'Global Showcase', description: 'Finalists exhibited in Tokyo, London, and New York.' }
        ]
      },
      confirmation: {
        headline: 'Your Creative Entry Has Been Received!',
        message: 'Our curatorial team has logged your submission and attached media files. Shortlist announcements will be emailed on November 15.',
        ctaText: 'View Past Winners',
        ctaUrl: 'https://example.com/creator-winners'
      },
      end: {
        headline: '2026 Entries Are Now Closed',
        message: 'Thank you to the thousands of creators who submitted their work. Our jury is currently reviewing all entries.',
        ctaText: 'Follow Jury Updates',
        ctaUrl: 'https://example.com/creator-updates'
      }
    },
    form: {
      title: 'Official Award Submission',
      description: 'Upload your work and project details. Supports images, videos, and PDF/TXT statements.',
      submitButtonText: 'Submit Official Entry',
      fields: [
        {
          id: 'b1',
          name: 'creatorName',
          label: 'Creator / Studio Name',
          type: 'text',
          placeholder: 'Elena Rostova Studio',
          required: true,
          validation: { minLength: 2, maxLength: 100 }
        },
        {
          id: 'b2',
          name: 'email',
          label: 'Contact Email',
          type: 'email',
          placeholder: 'elena@rostova.art',
          required: true,
          validation: {}
        },
        {
          id: 'b3',
          name: 'category',
          label: 'Award Category',
          type: 'select',
          required: true,
          options: ['Digital Art & Illustration', '3D & Motion Design', 'Short Film & Animation', 'Interactive Experience'],
          validation: {}
        },
        {
          id: 'b4',
          name: 'projectTitle',
          label: 'Project Title',
          type: 'text',
          placeholder: 'Neon Horizons',
          required: true,
          validation: { minLength: 2 }
        },
        {
          id: 'b5',
          name: 'artworkFile',
          label: 'Primary Artwork / Cover Media (Image or Video)',
          type: 'file',
          helperText: 'Upload PNG, JPG, SVG, or MP4 (Max 10MB).',
          required: true,
          validation: {
            acceptedFileTypes: 'image/*,video/*',
            maxFileSizeMB: 10
          }
        },
        {
          id: 'b6',
          name: 'artistStatement',
          label: 'Artist Statement / Case Study Document',
          type: 'file',
          helperText: 'Optional PDF or TXT document explaining your creative process.',
          required: false,
          validation: {
            acceptedFileTypes: '.pdf,.txt,.doc,.docx,text/plain,application/pdf',
            maxFileSizeMB: 5
          }
        },
        {
          id: 'b7',
          name: 'description',
          label: 'Project Synopsis',
          type: 'textarea',
          placeholder: 'Briefly describe the inspiration and tools used...',
          required: true,
          validation: { minLength: 15, maxLength: 600 }
        }
      ]
    },
    seo: {
      title: 'Global Creator Awards 2026 | Submit Your Portfolio',
      description: 'Enter the Global Creator Awards 2026 for a chance to win $250,000 in creative grants and international exhibition.',
      keywords: 'creator awards, digital art competition, design grants, portfolio submission',
      canonicalUrl: 'https://campaigns.example.com/global-creator-awards-2026',
      robots: 'index, follow',
      ogTitle: 'Global Creator Awards 2026 — $250K Prize Pool',
      ogDescription: 'Submit your artwork, motion reel, or interactive project today.',
      ogImage: HERO_CREATOR_AWARDS,
      twitterCard: 'summary_large_image'
    },
    submissions: [
      {
        id: 'sub-cr-1',
        submittedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        data: {
          creatorName: 'Elena Rostova',
          email: 'elena@rostova.art',
          category: 'Digital Art & Illustration',
          projectTitle: 'Neon Horizons',
          artworkFile: {
            name: 'neon-horizons-cover.svg',
            type: 'image/svg+xml',
            size: 14280,
            dataUrl: SAMPLE_CREATOR_ARTWORK
          },
          artistStatement: {
            name: 'elena-artist-statement.txt',
            type: 'text/plain',
            size: 294,
            dataUrl: SAMPLE_DOC_DATA_URI
          },
          description: 'A generative exploration of light, memory, and futuristic architecture built with custom GLSL shaders.'
        }
      },
      {
        id: 'sub-cr-2',
        submittedAt: new Date(Date.now() - 3600000 * 9).toISOString(),
        data: {
          creatorName: 'Kaito Studio',
          email: 'hello@kaitostudio.jp',
          category: '3D & Motion Design',
          projectTitle: 'Cyber Architecture Series',
          artworkFile: {
            name: 'cyber-architecture-01.svg',
            type: 'image/svg+xml',
            size: 11840,
            dataUrl: SAMPLE_PORTFOLIO_ART
          },
          description: 'Architectural light studies rendered in real-time using procedural geometry nodes.'
        }
      }
    ]
  },
  {
    id: 'camp-ecopulse-drop',
    name: 'EcoPulse Product Drop',
    slug: 'ecopulse-gen2-drop',
    type: 'alpha',
    lifecycle: {
      launchDate: offsetDaysISO(12),
      endDate: offsetDaysISO(40)
    },
    branding: {
      primaryColor: '#059669',
      secondaryColor: '#022c22',
      accentColor: '#34d399',
      backgroundColor: '#ecfdf5',
      logoUrl: '',
      fontFamily: 'Inter, system-ui, sans-serif'
    },
    pages: {
      preLaunch: {
        headline: 'EcoPulse Gen-2 Drops Soon',
        description: 'The world’s sleekest zero-carbon smart home energy core is almost here. Only 1,000 Founders Edition units will be released.',
        heroImage: HERO_ECOPULSE,
        badgeText: 'Limited Founders Drop'
      },
      landing: {
        title: 'Power Your Home With Clean Intelligence',
        subtitle: 'EcoPulse Gen-2 • Limited Founders Edition',
        description: 'Cut household energy waste by up to 38% automatically. Reserve your allocation before the Founders batch sells out.',
        heroImage: HERO_ECOPULSE,
        videoUrl: '',
        ctaText: 'Claim Founders Allocation',
        highlights: [
          { title: '38% Energy Savings', description: 'Adaptive AI load balancing across solar, battery, and grid.' },
          { title: 'Recycled Aluminum Body', description: 'Crafted from 100% aerospace-grade recycled alloy.' },
          { title: '5-Minute Setup', description: 'Snap-on magnetic telemetry with instant mobile app pairing.' }
        ]
      },
      confirmation: {
        headline: 'Allocation Request Locked In!',
        message: 'You are on the priority list for EcoPulse Gen-2. Check your inbox for your reservation token.',
        ctaText: 'Read Technical Specs',
        ctaUrl: 'https://example.com/ecopulse-specs'
      },
      end: {
        headline: 'Founders Edition Sold Out',
        message: 'All 1,000 EcoPulse Gen-2 units have been claimed. Stay tuned for our general retail release.',
        ctaText: 'Visit EcoPulse Store',
        ctaUrl: 'https://example.com/ecopulse'
      }
    },
    form: {
      title: 'Founders Edition Reservation',
      description: 'Enter your details to reserve one of 1,000 Founders Edition units.',
      submitButtonText: 'Reserve My Unit',
      fields: [
        {
          id: 'e1',
          name: 'fullName',
          label: 'Full Name',
          type: 'text',
          placeholder: 'Jordan Taylor',
          required: true,
          validation: { minLength: 2 }
        },
        {
          id: 'e2',
          name: 'email',
          label: 'Email Address',
          type: 'email',
          placeholder: 'jordan@example.com',
          required: true,
          validation: {}
        },
        {
          id: 'e3',
          name: 'preferredDate',
          label: 'Preferred Delivery Window',
          type: 'date',
          required: true,
          validation: {}
        },
        {
          id: 'e4',
          name: 'finish',
          label: 'Hardware Finish',
          type: 'radio',
          required: true,
          options: ['Forest Matte', 'Glacier Silver', 'Obsidian Carbon'],
          validation: {}
        }
      ]
    },
    seo: {
      title: 'EcoPulse Gen-2 Product Drop | Limited Founders Edition',
      description: 'Countdown to the EcoPulse Gen-2 smart home energy core drop. Only 1,000 units available.',
      keywords: 'EcoPulse, smart home energy, clean tech, product drop',
      canonicalUrl: 'https://campaigns.example.com/ecopulse-gen2-drop',
      robots: 'index, follow',
      ogTitle: 'EcoPulse Gen-2 — Coming Soon',
      ogDescription: 'Zero-carbon smart home energy intelligence. Limited Founders Edition drop.',
      ogImage: HERO_ECOPULSE,
      twitterCard: 'summary_large_image'
    },
    submissions: []
  }
];

const STORAGE_KEY = 'campaign_mgmt_platform_v1';

// ============================================================================
// 2. UTILITY FUNCTIONS
// ============================================================================

function computeLifecyclePhase(lifecycle) {
  if (!lifecycle || !lifecycle.launchDate || !lifecycle.endDate) return 'launch';
  const now = Date.now();
  const launch = new Date(lifecycle.launchDate).getTime();
  const end = new Date(lifecycle.endDate).getTime();
  if (isNaN(launch) || isNaN(end)) return 'launch';
  if (now < launch) return 'pre-launch';
  if (now > end) return 'end';
  return 'launch';
}

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

function getYouTubeEmbedUrl(url) {
  if (!url) return null;
  const match = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : null;
}

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function downloadDataUrl(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename || 'download';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function validateCampaignSchema(obj) {
  const errors = [];
  if (!obj || typeof obj !== 'object') return ['Root JSON must be an object.'];
  if (!obj.name || typeof obj.name !== 'string') errors.push('Missing or invalid "name" (string).');
  if (!['alpha', 'beta'].includes(obj.type)) errors.push('"type" must be either "alpha" or "beta".');
  if (!obj.lifecycle || !obj.lifecycle.launchDate || !obj.lifecycle.endDate) {
    errors.push('Missing "lifecycle.launchDate" or "lifecycle.endDate".');
  }
  if (!obj.branding || !obj.branding.primaryColor) errors.push('Missing "branding.primaryColor".');
  if (!obj.pages || !obj.pages.landing || !obj.pages.preLaunch || !obj.pages.confirmation || !obj.pages.end) {
    errors.push('Missing one or more required "pages" sections (preLaunch, landing, confirmation, end).');
  }
  if (!obj.form || !Array.isArray(obj.form.fields)) {
    errors.push('Missing "form.fields" array.');
  } else if (obj.type === 'alpha' && obj.form.fields.some((f) => f.type === 'file')) {
    errors.push('Alpha campaigns cannot contain "file" upload fields. Switch type to "beta" or remove file fields.');
  }
  return errors;
}

function createTemplateCampaign(type, name, slug) {
  const isBeta = type === 'beta';
  const id = `camp-${Date.now()}`;
  const cleanSlug = (slug || name || 'new-campaign')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return {
    id,
    name: name || (isBeta ? 'New Beta Media Campaign' : 'New Alpha Campaign'),
    slug: cleanSlug || id,
    type,
    lifecycle: {
      launchDate: offsetDaysISO(-1),
      endDate: offsetDaysISO(30)
    },
    branding: {
      primaryColor: isBeta ? '#7c3aed' : '#2563eb',
      secondaryColor: '#0f172a',
      accentColor: isBeta ? '#f43f5e' : '#06b6d4',
      backgroundColor: '#f8fafc',
      logoUrl: '',
      fontFamily: 'Inter, system-ui, sans-serif'
    },
    pages: {
      preLaunch: {
        headline: `${name || 'Our New Campaign'} is Launching Soon`,
        description: 'Get ready for an exciting experience. Mark your calendar and check back when the countdown hits zero.',
        heroImage: isBeta ? HERO_CREATOR_AWARDS : HERO_AI_SUMMIT,
        badgeText: 'Coming Soon'
      },
      landing: {
        title: `Welcome to ${name || 'Our Campaign'}`,
        subtitle: 'Limited-Time Digital Experience',
        description: 'Discover everything this campaign has to offer and submit your details in under two minutes.',
        heroImage: isBeta ? HERO_CREATOR_AWARDS : HERO_AI_SUMMIT,
        videoUrl: '',
        ctaText: 'Get Started Now',
        highlights: [
          { title: 'Fast & Seamless', description: 'Built for desktop and mobile with instant confirmation.' },
          { title: 'Verified Entries', description: 'Smart validation ensures your submission is complete.' },
          { title: isBeta ? 'Rich Media Support' : 'Instant Registration', description: isBeta ? 'Upload images, videos, and documents effortlessly.' : 'Receive immediate confirmation upon submitting.' }
        ]
      },
      confirmation: {
        headline: 'Submission Confirmed!',
        message: 'Thank you for participating. We have recorded your response below.',
        ctaText: 'Return to Home',
        ctaUrl: 'https://example.com'
      },
      end: {
        headline: 'This Campaign Has Ended',
        message: 'Thank you for your interest. Submissions are now closed.',
        ctaText: 'Explore More',
        ctaUrl: 'https://example.com'
      }
    },
    form: {
      title: isBeta ? 'Media Submission Form' : 'Campaign Registration Form',
      description: 'Please fill out all required fields below.',
      submitButtonText: 'Submit Entry',
      fields: [
        {
          id: `f-${Date.now()}-1`,
          name: 'fullName',
          label: 'Full Name',
          type: 'text',
          placeholder: 'Alex Morgan',
          required: true,
          validation: { minLength: 2 }
        },
        {
          id: `f-${Date.now()}-2`,
          name: 'email',
          label: 'Email Address',
          type: 'email',
          placeholder: 'alex@example.com',
          required: true,
          validation: {}
        },
        ...(isBeta
          ? [
              {
                id: `f-${Date.now()}-3`,
                name: 'mediaUpload',
                label: 'Upload Media (Image, Video, or Document)',
                type: 'file',
                helperText: 'Supports PNG, JPG, MP4, or PDF up to 10MB.',
                required: true,
                validation: { acceptedFileTypes: 'image/*,video/*,.pdf', maxFileSizeMB: 10 }
              }
            ]
          : []),
        {
          id: `f-${Date.now()}-4`,
          name: 'notes',
          label: 'Additional Comments',
          type: 'textarea',
          placeholder: 'Share any extra details...',
          required: false,
          validation: { maxLength: 500 }
        }
      ]
    },
    seo: {
      title: `${name || 'New Campaign'} | Official Page`,
      description: 'Participate in our latest digital campaign powered by JSON-driven configuration.',
      keywords: 'campaign, registration, digital experience',
      canonicalUrl: `https://campaigns.example.com/${cleanSlug}`,
      robots: 'index, follow',
      ogTitle: name || 'New Campaign',
      ogDescription: 'Join our latest digital campaign experience today.',
      ogImage: isBeta ? HERO_CREATOR_AWARDS : HERO_AI_SUMMIT,
      twitterCard: 'summary_large_image'
    },
    submissions: []
  };
}

// ============================================================================
// 3. SHARED UI BADGES & MODALS
// ============================================================================

function PhaseBadge({ phase }) {
  const styles = {
    'pre-launch': 'bg-amber-100 text-amber-800 border-amber-200',
    launch: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    end: 'bg-slate-100 text-slate-700 border-slate-200'
  };
  const labels = {
    'pre-launch': 'Pre-launch',
    launch: 'Launch (Active)',
    end: 'Ended'
  };
  const icons = {
    'pre-launch': <Clock className="w-3.5 h-3.5" />,
    launch: <Rocket className="w-3.5 h-3.5" />,
    end: <Archive className="w-3.5 h-3.5" />
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[phase] || styles.launch}`}>
      {icons[phase]}
      {labels[phase] || phase}
    </span>
  );
}

function TypeBadge({ type }) {
  const isBeta = type === 'beta';
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
        isBeta
          ? 'bg-purple-100 text-purple-800 border-purple-200'
          : 'bg-sky-100 text-sky-800 border-sky-200'
      }`}
    >
      <Sparkles className="w-3 h-3" />
      {isBeta ? 'Beta (Media)' : 'Alpha (Text)'}
    </span>
  );
}

function ConfirmModal({ isOpen, title, message, confirmText = 'Confirm', danger = false, onConfirm, onCancel }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 border border-slate-200">
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className={`px-4 py-2 text-sm font-medium text-white rounded-lg transition-colors ${
              danger ? 'bg-rose-600 hover:bg-rose-700' : 'bg-indigo-600 hover:bg-indigo-700'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

function MediaPreview({ fileObj, compact = false }) {
  if (!fileObj || typeof fileObj !== 'object' || !fileObj.dataUrl) return null;
  const isImage = fileObj.type?.startsWith('image/');
  const isVideo = fileObj.type?.startsWith('video/');

  return (
    <div className={`rounded-xl border border-slate-200 bg-slate-50 overflow-hidden ${compact ? 'p-2' : 'p-3'}`}>
      {isImage && (
        <img
          src={fileObj.dataUrl}
          alt={fileObj.name}
          className={`w-full object-cover rounded-lg border border-slate-200 bg-white ${compact ? 'h-28' : 'max-h-64'}`}
        />
      )}
      {isVideo && (
        <video
          src={fileObj.dataUrl}
          controls
          className={`w-full rounded-lg bg-black ${compact ? 'h-28' : 'max-h-64'}`}
        />
      )}
      {!isImage && !isVideo && (
        <div className="flex items-center gap-3 p-3 bg-white rounded-lg border border-slate-200">
          <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600">
            <FileText className="w-5 h-5" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-slate-900 truncate">{fileObj.name}</p>
            <p className="text-xs text-slate-500">{fileObj.type || 'Document'} • {formatBytes(fileObj.size)}</p>
          </div>
        </div>
      )}
      <div className="mt-2 flex items-center justify-between gap-2 text-xs text-slate-600">
        <span className="truncate font-medium">{fileObj.name}</span>
        <button
          type="button"
          onClick={() => downloadDataUrl(fileObj.dataUrl, fileObj.name)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 font-medium shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Download
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// 4. PUBLIC-FACING CAMPAIGN EXPERIENCE
// ============================================================================

function CountdownTimer({ targetDate, accentColor }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, new Date(targetDate).getTime() - Date.now());
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60)
      });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const blocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds }
  ];

  return (
    <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto my-8">
      {blocks.map((b) => (
        <div
          key={b.label}
          className="bg-white/95 backdrop-blur rounded-2xl p-3 sm:p-4 shadow-md border border-slate-200/80 text-center"
        >
          <div className="text-2xl sm:text-4xl font-extrabold tabular-nums" style={{ color: accentColor }}>
            {String(b.value).padStart(2, '0')}
          </div>
          <div className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">
            {b.label}
          </div>
        </div>
      ))}
    </div>
  );
}

function PublicCampaignView({ campaign, onBackToDashboard, onOpenAdmin, onAddSubmission, notify }) {
  const [phaseOverride, setPhaseOverride] = useState('auto'); // 'auto' | 'pre-launch' | 'launch' | 'end'
  const [activePage, setActivePage] = useState('landing'); // 'landing' | 'form' | 'confirmation'
  const [simBarOpen, setSimBarOpen] = useState(true);
  const [lastSubmission, setLastSubmission] = useState(null);

  const computedPhase = computeLifecyclePhase(campaign.lifecycle);
  const effectivePhase = phaseOverride === 'auto' ? computedPhase : phaseOverride;
  const { branding, pages, form, seo } = campaign;

  // Dynamically update document.title and meta tags for SEO
  useEffect(() => {
    const prevTitle = document.title;
    document.title = seo?.title || campaign.name;

    const setMeta = (attr, key, value) => {
      if (!value) return;
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('name', 'description', seo?.description);
    setMeta('name', 'keywords', seo?.keywords);
    setMeta('name', 'robots', seo?.robots);
    setMeta('property', 'og:title', seo?.ogTitle || seo?.title);
    setMeta('property', 'og:description', seo?.ogDescription || seo?.description);
    setMeta('property', 'og:image', seo?.ogImage);
    setMeta('name', 'twitter:card', seo?.twitterCard || 'summary_large_image');

    return () => {
      document.title = prevTitle;
    };
  }, [campaign.name, seo]);

  const handleFormSuccess = (submission) => {
    onAddSubmission(campaign.id, submission);
    setLastSubmission(submission);
    setActivePage('confirmation');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      className="min-h-screen flex flex-col transition-colors"
      style={{ backgroundColor: branding.backgroundColor || '#f8fafc', fontFamily: branding.fontFamily || 'Inter, sans-serif' }}
    >
      {/* Floating Preview & Simulator Bar */}
      <div className="sticky top-0 z-40">
        {simBarOpen ? (
          <div className="bg-slate-900/95 backdrop-blur text-white border-b border-slate-700/80 px-4 py-2.5 shadow-lg">
            <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={onBackToDashboard}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium transition-colors"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Dashboard
                </button>
                <button
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Admin
                </button>
                <span className="hidden md:inline-flex items-center gap-1.5 ml-2 text-xs text-slate-300">
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                  Public Preview
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Lifecycle Simulator */}
                <div className="flex items-center gap-1.5 bg-slate-800 rounded-lg p-1 text-xs">
                  <span className="px-2 text-slate-400 hidden sm:inline">Phase:</span>
                  {[
                    { id: 'auto', label: `Auto (${computedPhase})` },
                    { id: 'pre-launch', label: 'Pre-launch' },
                    { id: 'launch', label: 'Launch' },
                    { id: 'end', label: 'End' }
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => setPhaseOverride(opt.id)}
                      className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                        phaseOverride === opt.id
                          ? 'bg-white text-slate-900'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Page Switcher (Launch only) */}
                {effectivePhase === 'launch' && (
                  <div className="flex items-center gap-1 bg-slate-800 rounded-lg p-1 text-xs">
                    {[
                      { id: 'landing', label: 'Landing' },
                      { id: 'form', label: 'Form' },
                      { id: 'confirmation', label: 'Confirmation' }
                    ].map((p) => (
                      <button
                        key={p.id}
                        onClick={() => setActivePage(p.id)}
                        className={`px-2.5 py-1 rounded-md font-medium transition-colors ${
                          activePage === p.id
                            ? 'bg-emerald-500 text-white'
                            : 'text-slate-300 hover:text-white'
                        }`}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                )}

                <button
                  onClick={() => setSimBarOpen(false)}
                  title="Collapse Simulator Bar"
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex justify-end p-2 pointer-events-none">
            <button
              onClick={() => setSimBarOpen(true)}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 text-white text-xs font-medium shadow-lg hover:bg-slate-800"
            >
              <Sliders className="w-3.5 h-3.5" />
              Simulator Bar
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Campaign Public Header */}
      <header className="w-full bg-white/85 backdrop-blur border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => effectivePhase === 'launch' && setActivePage('landing')}
          >
            {branding.logoUrl ? (
              <img src={branding.logoUrl} alt={campaign.name} className="h-9 w-auto object-contain rounded" />
            ) : (
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-xs"
                style={{ backgroundColor: branding.primaryColor }}
              >
                {campaign.name.charAt(0).toUpperCase()}
              </div>
            )}
            <span className="font-bold text-slate-900 text-lg tracking-tight">{campaign.name}</span>
          </div>
          {effectivePhase === 'launch' && (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setActivePage('landing')}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  activePage === 'landing' ? 'bg-slate-100 text-slate-900' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActivePage('form')}
                className="px-4 py-1.5 rounded-lg text-sm font-semibold text-white shadow-xs transition-opacity hover:opacity-90"
                style={{ backgroundColor: branding.primaryColor }}
              >
                {pages.landing.ctaText || 'Participate'}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Content Area by Phase */}
      <main className="flex-1">
        {effectivePhase === 'pre-launch' && (
          <section className="max-w-4xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
            <span
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider text-white shadow-xs"
              style={{ backgroundColor: branding.primaryColor }}
            >
              <Clock className="w-3.5 h-3.5" />
              {pages.preLaunch.badgeText || 'Coming Soon'}
            </span>
            <h1 className="mt-5 text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
              {pages.preLaunch.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
              {pages.preLaunch.description}
            </p>

            <CountdownTimer targetDate={campaign.lifecycle.launchDate} accentColor={branding.primaryColor} />

            {pages.preLaunch.heroImage && (
              <div className="mt-8 rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-white">
                <img
                  src={pages.preLaunch.heroImage}
                  alt={pages.preLaunch.headline}
                  className="w-full max-h-[420px] object-cover"
                />
              </div>
            )}

            <div className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-slate-200 text-sm text-slate-600 shadow-xs">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Submissions open on{' '}
              <strong className="text-slate-900">
                {new Date(campaign.lifecycle.launchDate).toLocaleString()}
              </strong>
            </div>
          </section>
        )}

        {effectivePhase === 'end' && (
          <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20 text-center">
            <div
              className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white shadow-md"
              style={{ backgroundColor: branding.secondaryColor || '#1e293b' }}
            >
              <Archive className="w-8 h-8" />
            </div>
            <h1 className="mt-6 text-3xl sm:text-4xl font-extrabold text-slate-900">
              {pages.end.headline}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-600">{pages.end.message}</p>
            {pages.end.ctaText && (
              <a
                href={pages.end.ctaUrl || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold shadow-md hover:opacity-90 transition-opacity"
                style={{ backgroundColor: branding.primaryColor }}
              >
                {pages.end.ctaText}
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </section>
        )}

        {effectivePhase === 'launch' && activePage === 'landing' && (
          <PublicLandingPage
            campaign={campaign}
            onStartForm={() => {
              setActivePage('form');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {effectivePhase === 'launch' && activePage === 'form' && (
          <PublicFormPage
            campaign={campaign}
            onSubmitSuccess={handleFormSuccess}
            onBack={() => setActivePage('landing')}
          />
        )}

        {effectivePhase === 'launch' && activePage === 'confirmation' && (
          <PublicConfirmationPage
            campaign={campaign}
            submission={lastSubmission || campaign.submissions[0]}
            onBackToLanding={() => setActivePage('landing')}
            notify={notify}
          />
        )}
      </main>

      {/* Public Footer */}
      <footer className="bg-white/80 border-t border-slate-200 py-6 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {campaign.name}. Powered by CampaignOS JSON Engine.</p>
      </footer>
    </div>
  );
}

function PublicLandingPage({ campaign, onStartForm }) {
  const { branding, pages } = campaign;
  const landing = pages.landing;
  const ytEmbed = getYouTubeEmbedUrl(landing.videoUrl);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-6">
          {landing.subtitle && (
            <span
              className="inline-block px-3.5 py-1 rounded-full text-xs font-bold tracking-wide uppercase text-white"
              style={{ backgroundColor: branding.accentColor || branding.primaryColor }}
            >
              {landing.subtitle}
            </span>
          )}
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight tracking-tight">
            {landing.title}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{landing.description}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onStartForm}
              className="px-7 py-3.5 rounded-xl text-white font-semibold text-base shadow-lg hover:opacity-95 transition-all cursor-pointer"
              style={{ backgroundColor: branding.primaryColor }}
            >
              {landing.ctaText || 'Get Started'}
            </button>
            <span className="text-xs text-slate-500">
              Ends {new Date(campaign.lifecycle.endDate).toLocaleDateString()}
            </span>
          </div>
        </div>

        <div className="lg:col-span-6">
          {landing.heroImage && (
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200/80 bg-white">
              <img
                src={landing.heroImage}
                alt={landing.title}
                className="w-full h-auto object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Optional Video Player */}
      {landing.videoUrl && (
        <div className="mt-16 max-w-4xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 bg-black aspect-video">
            {ytEmbed ? (
              <iframe
                src={ytEmbed}
                title="Campaign Video"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video src={landing.videoUrl} controls className="w-full h-full" />
            )}
          </div>
        </div>
      )}

      {/* Feature Highlights */}
      {Array.isArray(landing.highlights) && landing.highlights.length > 0 && (
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {landing.highlights.map((h, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 shadow-xs border border-slate-200/80 hover:shadow-md transition-shadow"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold mb-4"
                style={{ backgroundColor: branding.primaryColor }}
              >
                {idx + 1}
              </div>
              <h3 className="text-lg font-bold text-slate-900">{h.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{h.description}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function PublicFormPage({ campaign, onSubmitSuccess, onBack }) {
  const { branding, form, type } = campaign;
  // Strictly enforce Alpha = no file fields
  const visibleFields = useMemo(
    () => (form.fields || []).filter((f) => (type === 'alpha' ? f.type !== 'file' : true)),
    [form.fields, type]
  );

  const [values, setValues] = useState({});
  const [errors, setErrors] = useState({});
  const [dragActiveField, setDragActiveField] = useState(null);

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const handleFileSelect = (field, file) => {
    if (!file) return;
    const maxMB = field.validation?.maxFileSizeMB || 10;
    if (file.size > maxMB * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, [field.name]: `File exceeds maximum size of ${maxMB}MB.` }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      handleChange(field.name, {
        name: file.name,
        type: file.type || 'application/octet-stream',
        size: file.size,
        dataUrl: reader.result
      });
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const newErrors = {};
    visibleFields.forEach((f) => {
      const val = values[f.name];
      const rules = f.validation || {};

      if (f.required) {
        if (f.type === 'checkbox' && !val) {
          newErrors[f.name] = 'This field is required.';
          return;
        }
        if (f.type === 'file' && (!val || !val.dataUrl)) {
          newErrors[f.name] = 'Please upload a required file.';
          return;
        }
        if (f.type !== 'checkbox' && f.type !== 'file' && (val === undefined || val === null || String(val).trim() === '')) {
          newErrors[f.name] = `${f.label} is required.`;
          return;
        }
      }

      if (val !== undefined && val !== null && val !== '' && f.type !== 'file' && f.type !== 'checkbox') {
        const str = String(val);
        if (f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(str)) {
          newErrors[f.name] = 'Please enter a valid email address.';
        }
        if (rules.minLength && str.length < Number(rules.minLength)) {
          newErrors[f.name] = `Must be at least ${rules.minLength} characters.`;
        }
        if (rules.maxLength && str.length > Number(rules.maxLength)) {
          newErrors[f.name] = `Must be at most ${rules.maxLength} characters.`;
        }
        if (rules.pattern) {
          try {
            const regex = new RegExp(rules.pattern);
            if (!regex.test(str)) {
              newErrors[f.name] = `Does not match required format.`;
            }
          } catch {
            // ignore invalid regex
          }
        }
        if (f.type === 'number') {
          const num = Number(val);
          if (rules.min !== undefined && rules.min !== '' && num < Number(rules.min)) {
            newErrors[f.name] = `Minimum value is ${rules.min}.`;
          }
          if (rules.max !== undefined && rules.max !== '' && num > Number(rules.max)) {
            newErrors[f.name] = `Maximum value is ${rules.max}.`;
          }
        }
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const submission = {
      id: `sub-${Date.now()}`,
      submittedAt: new Date().toISOString(),
      data: values
    };
    onSubmitSuccess(submission);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Campaign Overview
      </button>

      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8">
        <div className="border-b border-slate-100 pb-5 mb-6">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-2xl font-extrabold text-slate-900">{form.title || 'Campaign Form'}</h2>
            <TypeBadge type={type} />
          </div>
          {form.description && <p className="mt-1.5 text-sm text-slate-600">{form.description}</p>}
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {visibleFields.map((field) => {
            const err = errors[field.name];
            return (
              <div key={field.id || field.name}>
                {field.type !== 'checkbox' && (
                  <label className="block text-sm font-semibold text-slate-800 mb-1.5">
                    {field.label}
                    {field.required && <span className="text-rose-500 ml-1">*</span>}
                  </label>
                )}

                {/* TEXT / EMAIL / NUMBER / DATE */}
                {['text', 'email', 'number', 'date'].includes(field.type) && (
                  <input
                    type={field.type}
                    value={values[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder || ''}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                      err ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-300 focus:ring-indigo-200'
                    }`}
                  />
                )}

                {/* TEXTAREA */}
                {field.type === 'textarea' && (
                  <textarea
                    rows={4}
                    value={values[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    placeholder={field.placeholder || ''}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                      err ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-300 focus:ring-indigo-200'
                    }`}
                  />
                )}

                {/* SELECT */}
                {field.type === 'select' && (
                  <select
                    value={values[field.name] || ''}
                    onChange={(e) => handleChange(field.name, e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 ${
                      err ? 'border-rose-400 focus:ring-rose-200' : 'border-slate-300 focus:ring-indigo-200'
                    }`}
                  >
                    <option value="">Select an option...</option>
                    {(field.options || []).map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                )}

                {/* RADIO */}
                {field.type === 'radio' && (
                  <div className="space-y-2 pt-1">
                    {(field.options || []).map((opt) => (
                      <label
                        key={opt}
                        className="flex items-center gap-2.5 p-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={field.name}
                          value={opt}
                          checked={values[field.name] === opt}
                          onChange={() => handleChange(field.name, opt)}
                          className="w-4 h-4 accent-indigo-600"
                        />
                        <span className="text-sm text-slate-800">{opt}</span>
                      </label>
                    ))}
                  </div>
                )}

                {/* CHECKBOX */}
                {field.type === 'checkbox' && (
                  <label className="flex items-start gap-2.5 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={Boolean(values[field.name])}
                      onChange={(e) => handleChange(field.name, e.target.checked)}
                      className="mt-0.5 w-4 h-4 rounded accent-indigo-600"
                    />
                    <span className="text-sm text-slate-700">
                      {field.label}
                      {field.required && <span className="text-rose-500 ml-1">*</span>}
                    </span>
                  </label>
                )}

                {/* FILE UPLOAD (Beta Only) */}
                {field.type === 'file' && type === 'beta' && (
                  <div>
                    {!values[field.name] ? (
                      <div
                        onDragOver={(e) => {
                          e.preventDefault();
                          setDragActiveField(field.name);
                        }}
                        onDragLeave={() => setDragActiveField(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          setDragActiveField(null);
                          const dropped = e.dataTransfer.files?.[0];
                          if (dropped) handleFileSelect(field, dropped);
                        }}
                        className={`relative border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
                          dragActiveField === field.name
                            ? 'border-indigo-500 bg-indigo-50/50'
                            : err
                            ? 'border-rose-300 bg-rose-50/30'
                            : 'border-slate-300 hover:border-slate-400 bg-slate-50/50'
                        }`}
                      >
                        <Upload className="w-7 h-7 mx-auto text-slate-400 mb-2" />
                        <p className="text-sm font-medium text-slate-700">
                          Drag & drop a file here, or{' '}
                          <label className="text-indigo-600 hover:underline cursor-pointer">
                            browse
                            <input
                              type="file"
                              accept={field.validation?.acceptedFileTypes || '*/*'}
                              onChange={(e) => handleFileSelect(field, e.target.files?.[0])}
                              className="hidden"
                            />
                          </label>
                        </p>
                        <p className="text-xs text-slate-500 mt-1">
                          Accepted: {field.validation?.acceptedFileTypes || 'Any'} • Max{' '}
                          {field.validation?.maxFileSizeMB || 10}MB
                        </p>
                      </div>
                    ) : (
                      <div className="relative">
                        <MediaPreview fileObj={values[field.name]} />
                        <button
                          type="button"
                          onClick={() => handleChange(field.name, null)}
                          className="mt-2 text-xs font-medium text-rose-600 hover:text-rose-700"
                        >
                          Remove file & upload another
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {field.helperText && !err && (
                  <p className="mt-1 text-xs text-slate-500">{field.helperText}</p>
                )}
                {err && (
                  <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {err}
                  </p>
                )}
              </div>
            );
          })}

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 rounded-xl text-white font-semibold text-base shadow-md hover:opacity-95 transition-opacity cursor-pointer"
              style={{ backgroundColor: branding.primaryColor }}
            >
              {form.submitButtonText || 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function PublicConfirmationPage({ campaign, submission, onBackToLanding, notify }) {
  const { branding, pages, form } = campaign;
  const conf = pages.confirmation;

  const shareUrl = campaign.seo?.canonicalUrl || window.location.href;
  const shareText = encodeURIComponent(`I just joined ${campaign.name}!`);

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(shareUrl);
    notify('Campaign link copied to clipboard!');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-10 text-center">
        <div
          className="w-16 h-16 rounded-full mx-auto flex items-center justify-center text-white shadow-md"
          style={{ backgroundColor: branding.primaryColor }}
        >
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h1 className="mt-5 text-2xl sm:text-3xl font-extrabold text-slate-900">{conf.headline}</h1>
        <p className="mt-3 text-slate-600">{conf.message}</p>

        {/* Submission Summary */}
        {submission && (
          <div className="mt-8 text-left bg-slate-50 rounded-xl p-5 border border-slate-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              Submission Summary
            </h3>
            <dl className="space-y-3 text-sm">
              {Object.entries(submission.data || {}).map(([key, val]) => {
                const fieldMeta = form.fields.find((f) => f.name === key);
                const label = fieldMeta?.label || key;
                const isFile = val && typeof val === 'object' && val.dataUrl;
                return (
                  <div key={key} className="border-b border-slate-200/70 pb-2.5 last:border-0 last:pb-0">
                    <dt className="text-xs font-semibold text-slate-500">{label}</dt>
                    <dd className="mt-1 text-slate-900 font-medium">
                      {isFile ? (
                        <MediaPreview fileObj={val} compact />
                      ) : typeof val === 'boolean' ? (
                        val ? 'Yes' : 'No'
                      ) : (
                        String(val)
                      )}
                    </dd>
                  </div>
                );
              })}
            </dl>
          </div>
        )}

        {/* CTA & Social Share */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {conf.ctaText && (
            <a
              href={conf.ctaUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white font-semibold shadow-sm hover:opacity-90"
              style={{ backgroundColor: branding.primaryColor }}
            >
              {conf.ctaText}
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          <button
            onClick={onBackToLanding}
            className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-medium text-sm"
          >
            Back to Campaign
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-100">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Share this campaign
          </p>
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium"
            >
              <Copy className="w-3.5 h-3.5" />
              Copy Link
            </button>
            <a
              href={`https://twitter.com/intent/tweet?text=${shareText}&url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-medium"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share on X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium"
            >
              <Share2 className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 5. DEDICATED CAMPAIGN ADMIN WORKSPACE (6 SECTIONS)
// ============================================================================

function CampaignAdminView({ campaign, onUpdateCampaign, onBackToDashboard, onOpenPublic, notify }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview & Lifecycle', icon: Sliders },
    { id: 'branding', label: 'Branding & Pages', icon: Palette },
    { id: 'form', label: 'Form Builder', icon: FormInput },
    { id: 'json', label: 'JSON Config Editor', icon: FileJson },
    { id: 'submissions', label: 'Submissions & Media', icon: Inbox, badge: campaign.submissions.length },
    { id: 'seo', label: 'SEO & Social', icon: Globe }
  ];

  const phase = computeLifecyclePhase(campaign.lifecycle);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Admin Topbar */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            onClick={onBackToDashboard}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">All Campaigns</span>
          </button>
          <span className="text-slate-300">/</span>
          <h1 className="font-bold text-slate-900 truncate">{campaign.name}</h1>
          <div className="hidden md:flex items-center gap-2">
            <TypeBadge type={campaign.type} />
            <PhaseBadge phase={phase} />
          </div>
        </div>

        <button
          onClick={onOpenPublic}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs shrink-0"
        >
          <ExternalLink className="w-4 h-4" />
          Open Public Site
        </button>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Sidebar */}
        <aside
          className={`${
            mobileMenuOpen ? 'fixed inset-y-16 left-0 z-20 block shadow-xl' : 'hidden'
          } lg:block w-64 shrink-0 bg-white border-r border-slate-200 p-4`}
        >
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-slate-200/80 text-slate-700">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Active Section */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {activeTab === 'overview' && (
            <AdminOverviewTab campaign={campaign} onChange={onUpdateCampaign} notify={notify} />
          )}
          {activeTab === 'branding' && (
            <AdminBrandingTab campaign={campaign} onChange={onUpdateCampaign} />
          )}
          {activeTab === 'form' && (
            <AdminFormBuilderTab campaign={campaign} onChange={onUpdateCampaign} />
          )}
          {activeTab === 'json' && (
            <AdminJsonEditorTab campaign={campaign} onChange={onUpdateCampaign} notify={notify} />
          )}
          {activeTab === 'submissions' && (
            <AdminSubmissionsTab campaign={campaign} notify={notify} />
          )}
          {activeTab === 'seo' && (
            <AdminSeoTab campaign={campaign} onChange={onUpdateCampaign} />
          )}
        </main>
      </div>
    </div>
  );
}

// --- Admin Tab 1: Overview & Lifecycle ---
function AdminOverviewTab({ campaign, onChange, notify }) {
  const phase = computeLifecyclePhase(campaign.lifecycle);

  const handleTypeChange = (newType) => {
    let updatedFields = campaign.form.fields;
    if (newType === 'alpha') {
      const hadFiles = updatedFields.some((f) => f.type === 'file');
      updatedFields = updatedFields.filter((f) => f.type !== 'file');
      if (hadFiles) {
        notify('Switched to Alpha: media upload fields were removed.');
      }
    }
    onChange({
      ...campaign,
      type: newType,
      form: { ...campaign.form, fields: updatedFields }
    });
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Overview & Lifecycle</h2>
        <p className="text-sm text-slate-500 mt-1">
          Configure core campaign identity, Alpha/Beta capabilities, and automated launch schedule.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Campaign Name</label>
            <input
              type="text"
              value={campaign.name}
              onChange={(e) => onChange({ ...campaign, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">URL Slug</label>
            <input
              type="text"
              value={campaign.slug}
              onChange={(e) => onChange({ ...campaign, slug: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono"
            />
          </div>
        </div>

        {/* Alpha vs Beta Selector */}
        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-2">Campaign Type</label>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              {
                id: 'alpha',
                title: 'Alpha (Standard)',
                desc: 'Text-based form submissions only. Media upload fields are strictly disabled.'
              },
              {
                id: 'beta',
                title: 'Beta (Media-Enabled)',
                desc: 'Supports text fields plus image, video, and document uploads with admin previews.'
              }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleTypeChange(opt.id)}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  campaign.type === opt.id
                    ? 'border-indigo-600 bg-indigo-50/50'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-slate-900">{opt.title}</span>
                  {campaign.type === opt.id && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                </div>
                <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lifecycle Dates */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900">Lifecycle Schedule</h3>
            <p className="text-xs text-slate-500">Public pages automatically transition based on these dates.</p>
          </div>
          <PhaseBadge phase={phase} />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Launch Date & Time</label>
            <input
              type="datetime-local"
              value={campaign.lifecycle.launchDate?.slice(0, 16) || ''}
              onChange={(e) =>
                onChange({
                  ...campaign,
                  lifecycle: { ...campaign.lifecycle, launchDate: e.target.value }
                })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">End Date & Time</label>
            <input
              type="datetime-local"
              value={campaign.lifecycle.endDate?.slice(0, 16) || ''}
              onChange={(e) =>
                onChange({
                  ...campaign,
                  lifecycle: { ...campaign.lifecycle, endDate: e.target.value }
                })
              }
              className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Admin Tab 2: Branding & Pages Content ---
function AdminBrandingTab({ campaign, onChange }) {
  const { branding, pages } = campaign;

  const updateBranding = (key, value) =>
    onChange({ ...campaign, branding: { ...branding, [key]: value } });

  const updatePage = (pageKey, field, value) =>
    onChange({
      ...campaign,
      pages: { ...pages, [pageKey]: { ...pages[pageKey], [field]: value } }
    });

  const updateHighlight = (index, field, value) => {
    const next = [...(pages.landing.highlights || [])];
    next[index] = { ...next[index], [field]: value };
    updatePage('landing', 'highlights', next);
  };

  const addHighlight = () => {
    const next = [...(pages.landing.highlights || []), { title: 'New Highlight', description: 'Describe a key benefit.' }];
    updatePage('landing', 'highlights', next);
  };

  const removeHighlight = (index) => {
    const next = (pages.landing.highlights || []).filter((_, i) => i !== index);
    updatePage('landing', 'highlights', next);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900">Branding & Pages Content</h2>
        <p className="text-sm text-slate-500 mt-1">
          Customize colors, logo, and copy across Pre-launch, Landing, Confirmation, and End experiences.
        </p>
      </div>

      {/* Colors & Logo */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-bold text-slate-900">Brand Identity</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { key: 'primaryColor', label: 'Primary Color' },
            { key: 'secondaryColor', label: 'Secondary Color' },
            { key: 'accentColor', label: 'Accent Color' },
            { key: 'backgroundColor', label: 'Page Background' }
          ].map((c) => (
            <div key={c.key}>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">{c.label}</label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={branding[c.key] || '#4f46e5'}
                  onChange={(e) => updateBranding(c.key, e.target.value)}
                  className="w-9 h-9 rounded-lg border border-slate-300 cursor-pointer p-0.5"
                />
                <input
                  type="text"
                  value={branding[c.key] || ''}
                  onChange={(e) => updateBranding(c.key, e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs font-mono"
                />
              </div>
            </div>
          ))}
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">Logo Image URL (Optional)</label>
          <input
            type="url"
            value={branding.logoUrl || ''}
            onChange={(e) => updateBranding('logoUrl', e.target.value)}
            placeholder="https://example.com/logo.png"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>
      </div>

      {/* Landing Page */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <h3 className="font-bold text-slate-900">Landing Page (Launch Phase)</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Hero Title</label>
            <input
              type="text"
              value={pages.landing.title || ''}
              onChange={(e) => updatePage('landing', 'title', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subtitle / Eyebrow</label>
            <input
              type="text"
              value={pages.landing.subtitle || ''}
              onChange={(e) => updatePage('landing', 'subtitle', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Description</label>
          <textarea
            rows={3}
            value={pages.landing.description || ''}
            onChange={(e) => updatePage('landing', 'description', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
          />
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Hero Image URL</label>
            <input
              type="text"
              value={pages.landing.heroImage || ''}
              onChange={(e) => updatePage('landing', 'heroImage', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Video URL (YouTube or MP4)</label>
            <input
              type="text"
              value={pages.landing.videoUrl || ''}
              onChange={(e) => updatePage('landing', 'videoUrl', e.target.value)}
              placeholder="https://youtube.com/watch?v=..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Primary CTA Button Text</label>
            <input
              type="text"
              value={pages.landing.ctaText || ''}
              onChange={(e) => updatePage('landing', 'ctaText', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        {/* Highlights */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold text-slate-600">Feature Highlights</label>
            <button
              type="button"
              onClick={addHighlight}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
            >
              <Plus className="w-3.5 h-3.5" /> Add Highlight
            </button>
          </div>
          <div className="space-y-2">
            {(pages.landing.highlights || []).map((h, i) => (
              <div key={i} className="flex gap-2 items-start">
                <input
                  type="text"
                  value={h.title}
                  onChange={(e) => updateHighlight(i, 'title', e.target.value)}
                  placeholder="Title"
                  className="w-1/3 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium"
                />
                <input
                  type="text"
                  value={h.description}
                  onChange={(e) => updateHighlight(i, 'description', e.target.value)}
                  placeholder="Description"
                  className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
                <button
                  type="button"
                  onClick={() => removeHighlight(i)}
                  className="p-1.5 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pre-Launch, Confirmation, End */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900">Pre-Launch Teaser</h3>
          <input
            type="text"
            value={pages.preLaunch.badgeText || ''}
            onChange={(e) => updatePage('preLaunch', 'badgeText', e.target.value)}
            placeholder="Badge Text"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
          <input
            type="text"
            value={pages.preLaunch.headline || ''}
            onChange={(e) => updatePage('preLaunch', 'headline', e.target.value)}
            placeholder="Headline"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium"
          />
          <textarea
            rows={3}
            value={pages.preLaunch.description || ''}
            onChange={(e) => updatePage('preLaunch', 'description', e.target.value)}
            placeholder="Description"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900">Confirmation Page</h3>
          <input
            type="text"
            value={pages.confirmation.headline || ''}
            onChange={(e) => updatePage('confirmation', 'headline', e.target.value)}
            placeholder="Success Headline"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium"
          />
          <textarea
            rows={3}
            value={pages.confirmation.message || ''}
            onChange={(e) => updatePage('confirmation', 'message', e.target.value)}
            placeholder="Success Message"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
          <input
            type="text"
            value={pages.confirmation.ctaText || ''}
            onChange={(e) => updatePage('confirmation', 'ctaText', e.target.value)}
            placeholder="CTA Button Text"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 className="font-bold text-sm text-slate-900">End / Closed State</h3>
          <input
            type="text"
            value={pages.end.headline || ''}
            onChange={(e) => updatePage('end', 'headline', e.target.value)}
            placeholder="Closed Headline"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-medium"
          />
          <textarea
            rows={3}
            value={pages.end.message || ''}
            onChange={(e) => updatePage('end', 'message', e.target.value)}
            placeholder="Closed Message"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
          <input
            type="text"
            value={pages.end.ctaText || ''}
            onChange={(e) => updatePage('end', 'ctaText', e.target.value)}
            placeholder="Archive CTA Text"
            className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
          />
        </div>
      </div>
    </div>
  );
}

// --- Admin Tab 3: Dynamic Form Builder ---
function AdminFormBuilderTab({ campaign, onChange }) {
  const { form, type } = campaign;
  const fields = form.fields || [];

  const updateFormMeta = (key, value) =>
    onChange({ ...campaign, form: { ...form, [key]: value } });

  const updateField = (idx, updates) => {
    const next = [...fields];
    next[idx] = { ...next[idx], ...updates };
    updateFormMeta('fields', next);
  };

  const updateValidation = (idx, vKey, vVal) => {
    const next = [...fields];
    next[idx] = {
      ...next[idx],
      validation: { ...(next[idx].validation || {}), [vKey]: vVal }
    };
    updateFormMeta('fields', next);
  };

  const addField = () => {
    const newField = {
      id: `f-${Date.now()}`,
      name: `field_${fields.length + 1}`,
      label: `New Field ${fields.length + 1}`,
      type: 'text',
      placeholder: '',
      helperText: '',
      required: false,
      validation: {}
    };
    updateFormMeta('fields', [...fields, newField]);
  };

  const removeField = (idx) => {
    updateFormMeta('fields', fields.filter((_, i) => i !== idx));
  };

  const moveField = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= fields.length) return;
    const next = [...fields];
    [next[idx], next[target]] = [next[target], next[idx]];
    updateFormMeta('fields', next);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Dynamic Form Builder</h2>
          <p className="text-sm text-slate-500 mt-1">
            Add, reorder, and configure validation rules.{' '}
            {type === 'alpha'
              ? 'Alpha mode: File upload fields are locked.'
              : 'Beta mode: File upload fields are enabled.'}
          </p>
        </div>
        <button
          type="button"
          onClick={addField}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs"
        >
          <Plus className="w-4 h-4" />
          Add Field
        </button>
      </div>

      {/* Form Header Config */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 grid sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Form Title</label>
          <input
            type="text"
            value={form.title || ''}
            onChange={(e) => updateFormMeta('title', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Form Description</label>
          <input
            type="text"
            value={form.description || ''}
            onChange={(e) => updateFormMeta('description', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Submit Button Text</label>
          <input
            type="text"
            value={form.submitButtonText || ''}
            onChange={(e) => updateFormMeta('submitButtonText', e.target.value)}
            className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
          />
        </div>
      </div>

      {/* Fields List */}
      <div className="space-y-4">
        {fields.map((f, idx) => (
          <div key={f.id || idx} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-600 text-xs font-bold flex items-center justify-center">
                  {idx + 1}
                </span>
                <span className="font-bold text-sm text-slate-900">{f.label || 'Untitled Field'}</span>
                <span className="text-xs font-mono text-slate-400">({f.name})</span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveField(idx, -1)}
                  disabled={idx === 0}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-30"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveField(idx, 1)}
                  disabled={idx === fields.length - 1}
                  className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 disabled:opacity-30"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => removeField(idx)}
                  className="p-1.5 rounded-lg hover:bg-rose-50 text-slate-400 hover:text-rose-600"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Label</label>
                <input
                  type="text"
                  value={f.label}
                  onChange={(e) => updateField(idx, { label: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Field Key (JSON)</label>
                <input
                  type="text"
                  value={f.name}
                  onChange={(e) => updateField(idx, { name: e.target.value.replace(/\s+/g, '_') })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Field Type</label>
                <select
                  value={f.type}
                  onChange={(e) => updateField(idx, { type: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="text">Text</option>
                  <option value="email">Email</option>
                  <option value="number">Number</option>
                  <option value="textarea">Textarea</option>
                  <option value="select">Dropdown Select</option>
                  <option value="radio">Radio Group</option>
                  <option value="checkbox">Checkbox</option>
                  <option value="date">Date</option>
                  <option value="file" disabled={type === 'alpha'}>
                    File Upload {type === 'alpha' ? '(Beta Only)' : ''}
                  </option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 items-center">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Placeholder</label>
                <input
                  type="text"
                  value={f.placeholder || ''}
                  onChange={(e) => updateField(idx, { placeholder: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Helper Text</label>
                <input
                  type="text"
                  value={f.helperText || ''}
                  onChange={(e) => updateField(idx, { helperText: e.target.value })}
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
              <div className="pt-4">
                <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(f.required)}
                    onChange={(e) => updateField(idx, { required: e.target.checked })}
                    className="w-4 h-4 rounded accent-indigo-600"
                  />
                  Required Field
                </label>
              </div>
            </div>

            {/* Options for select/radio */}
            {['select', 'radio'].includes(f.type) && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Options (comma-separated)
                </label>
                <input
                  type="text"
                  value={(f.options || []).join(', ')}
                  onChange={(e) =>
                    updateField(idx, {
                      options: e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                    })
                  }
                  placeholder="Option A, Option B, Option C"
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                />
              </div>
            )}

            {/* Validation Rules */}
            {['text', 'textarea'].includes(f.type) && (
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Min Length</label>
                  <input
                    type="number"
                    value={f.validation?.minLength || ''}
                    onChange={(e) => updateValidation(idx, 'minLength', e.target.value ? Number(e.target.value) : '')}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Max Length</label>
                  <input
                    type="number"
                    value={f.validation?.maxLength || ''}
                    onChange={(e) => updateValidation(idx, 'maxLength', e.target.value ? Number(e.target.value) : '')}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Regex Pattern</label>
                  <input
                    type="text"
                    value={f.validation?.pattern || ''}
                    onChange={(e) => updateValidation(idx, 'pattern', e.target.value)}
                    placeholder="^[A-Za-z ]+$"
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-mono"
                  />
                </div>
              </div>
            )}

            {f.type === 'number' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Min Value</label>
                  <input
                    type="number"
                    value={f.validation?.min ?? ''}
                    onChange={(e) => updateValidation(idx, 'min', e.target.value)}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Max Value</label>
                  <input
                    type="number"
                    value={f.validation?.max ?? ''}
                    onChange={(e) => updateValidation(idx, 'max', e.target.value)}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              </div>
            )}

            {f.type === 'file' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Accepted File Types</label>
                  <input
                    type="text"
                    value={f.validation?.acceptedFileTypes || 'image/*,video/*,.pdf'}
                    onChange={(e) => updateValidation(idx, 'acceptedFileTypes', e.target.value)}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">Max File Size (MB)</label>
                  <input
                    type="number"
                    value={f.validation?.maxFileSizeMB || 10}
                    onChange={(e) => updateValidation(idx, 'maxFileSizeMB', Number(e.target.value))}
                    className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// --- Admin Tab 4: JSON Configuration Editor ---
function AdminJsonEditorTab({ campaign, onChange, notify }) {
  // Exclude submissions from the config JSON to keep it clean and focused on configuration
  const configOnly = useMemo(() => {
    const { submissions, ...rest } = campaign;
    return rest;
  }, [campaign]);

  const [rawJson, setRawJson] = useState(() => JSON.stringify(configOnly, null, 2));
  const [parseError, setParseError] = useState(null);
  const [schemaErrors, setSchemaErrors] = useState([]);
  const fileInputRef = useRef(null);

  useEffect(() => {
    setRawJson(JSON.stringify(configOnly, null, 2));
    setParseError(null);
    setSchemaErrors([]);
  }, [configOnly]);

  const handleTextChange = (text) => {
    setRawJson(text);
    try {
      const parsed = JSON.parse(text);
      setParseError(null);
      setSchemaErrors(validateCampaignSchema(parsed));
    } catch (e) {
      setParseError(e.message);
      setSchemaErrors([]);
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(rawJson);
      setRawJson(JSON.stringify(parsed, null, 2));
      setParseError(null);
    } catch (e) {
      setParseError(e.message);
    }
  };

  const handleApply = () => {
    try {
      const parsed = JSON.parse(rawJson);
      const errs = validateCampaignSchema(parsed);
      if (errs.length > 0) {
        setSchemaErrors(errs);
        return;
      }
      onChange({ ...parsed, id: campaign.id, submissions: campaign.submissions });
      notify('JSON configuration applied and synced!');
    } catch (e) {
      setParseError(e.message);
    }
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(rawJson);
    notify('JSON copied to clipboard!');
  };

  const handleDownload = () => {
    downloadFile(rawJson, `${campaign.slug || campaign.id}.json`, 'application/json');
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handleTextChange(String(reader.result || ''));
      notify('JSON file loaded into editor. Click "Apply Changes" to save.');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const isValid = !parseError && schemaErrors.length === 0;

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">JSON Configuration Editor</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            Bidirectionally synced with visual editors and public pages.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleFormat}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            Format JSON
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <Copy className="w-3.5 h-3.5" /> Copy
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <Download className="w-3.5 h-3.5" /> Download .json
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700"
          >
            <Upload className="w-3.5 h-3.5" /> Import .json
          </button>
          <input ref={fileInputRef} type="file" accept=".json,application/json" onChange={handleImportFile} className="hidden" />
          <button
            type="button"
            onClick={handleApply}
            disabled={!isValid}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-xs font-semibold shadow-xs"
          >
            <Check className="w-3.5 h-3.5" /> Apply Changes
          </button>
        </div>
      </div>

      {/* Validation Status */}
      <div
        className={`rounded-xl px-4 py-2.5 text-xs font-medium flex items-start gap-2 border ${
          isValid
            ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
            : 'bg-rose-50 border-rose-200 text-rose-800'
        }`}
      >
        {isValid ? (
          <>
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>Valid JSON syntax and campaign schema.</span>
          </>
        ) : (
          <div className="space-y-1">
            <div className="flex items-center gap-1.5 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0" />
              Validation Errors Found:
            </div>
            {parseError && <p className="font-mono">SyntaxError: {parseError}</p>}
            {schemaErrors.map((err, i) => (
              <p key={i}>• {err}</p>
            ))}
          </div>
        )}
      </div>

      <textarea
        value={rawJson}
        onChange={(e) => handleTextChange(e.target.value)}
        spellCheck={false}
        className="w-full h-[540px] p-4 rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs leading-relaxed border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}

// --- Admin Tab 5: Submissions & Media Manager ---
function AdminSubmissionsTab({ campaign, notify }) {
  const [search, setSearch] = useState('');
  const [selectedSub, setSelectedSub] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return campaign.submissions;
    return campaign.submissions.filter((sub) =>
      JSON.stringify(sub.data).toLowerCase().includes(q)
    );
  }, [campaign.submissions, search]);

  const handleExportJSON = () => {
    downloadFile(
      JSON.stringify(campaign.submissions, null, 2),
      `${campaign.slug}-submissions.json`,
      'application/json'
    );
    notify('Submissions exported as JSON.');
  };

  const handleExportCSV = () => {
    if (campaign.submissions.length === 0) return;
    const keys = Array.from(
      new Set(campaign.submissions.flatMap((s) => Object.keys(s.data || {})))
    );
    const header = ['submission_id', 'submitted_at', ...keys].join(',');
    const rows = campaign.submissions.map((s) => {
      const vals = [
        s.id,
        s.submittedAt,
        ...keys.map((k) => {
          const v = s.data?.[k];
          if (v && typeof v === 'object' && v.name) return `"[File: ${v.name}]"`;
          return `"${String(v ?? '').replace(/"/g, '""')}"`;
        })
      ];
      return vals.join(',');
    });
    downloadFile([header, ...rows].join('\n'), `${campaign.slug}-submissions.csv`, 'text/csv');
    notify('Submissions exported as CSV.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Submissions & Media Manager</h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {campaign.submissions.length} total submission{campaign.submissions.length === 1 ? '' : 's'} recorded.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportCSV}
            disabled={campaign.submissions.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-40 text-xs font-semibold text-slate-700"
          >
            <Download className="w-3.5 h-3.5" /> Export CSV
          </button>
          <button
            type="button"
            onClick={handleExportJSON}
            disabled={campaign.submissions.length === 0}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-xs font-semibold text-white"
          >
            <FileJson className="w-3.5 h-3.5" /> Export JSON
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search submissions..."
          className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-white text-sm"
        />
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Inbox className="w-10 h-10 mx-auto text-slate-300 mb-2" />
            <p className="text-sm font-medium">No submissions found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Date</th>
                  <th className="px-4 py-3 font-semibold">Primary Details</th>
                  <th className="px-4 py-3 font-semibold">Media Attached</th>
                  <th className="px-4 py-3 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((sub) => {
                  const entries = Object.entries(sub.data || {});
                  const textEntries = entries.filter(([, v]) => !(v && typeof v === 'object' && v.dataUrl));
                  const mediaEntries = entries.filter(([, v]) => v && typeof v === 'object' && v.dataUrl);
                  return (
                    <tr
                      key={sub.id}
                      onClick={() => setSelectedSub(sub)}
                      className="hover:bg-indigo-50/40 cursor-pointer transition-colors"
                    >
                      <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                        {new Date(sub.submittedAt).toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-semibold text-slate-900">
                          {String(textEntries[0]?.[1] || sub.id)}
                        </div>
                        <div className="text-xs text-slate-500 truncate max-w-xs">
                          {textEntries.slice(1, 3).map(([, v]) => String(v)).join(' • ')}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        {mediaEntries.length > 0 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                            <ImageIcon className="w-3 h-3" />
                            {mediaEntries.length} file{mediaEntries.length > 1 ? 's' : ''}
                          </span>
                        ) : (
                          <span className="text-xs text-slate-400">Text only</span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <span className="text-xs font-semibold text-indigo-600">View Details →</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Submission Detail Drawer/Modal */}
      {selectedSub && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="bg-white w-full max-w-lg h-full shadow-2xl flex flex-col">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900">Submission Details</h3>
                <p className="text-xs text-slate-500">
                  {new Date(selectedSub.submittedAt).toLocaleString()} • {selectedSub.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedSub(null)}
                className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {Object.entries(selectedSub.data || {}).map(([key, val]) => {
                const field = campaign.form.fields.find((f) => f.name === key);
                const isFile = val && typeof val === 'object' && val.dataUrl;
                return (
                  <div key={key} className="border-b border-slate-100 pb-3 last:border-0">
                    <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {field?.label || key}
                    </div>
                    <div className="mt-1.5 text-sm text-slate-900">
                      {isFile ? (
                        <MediaPreview fileObj={val} />
                      ) : typeof val === 'boolean' ? (
                        val ? 'Yes' : 'No'
                      ) : (
                        <p className="whitespace-pre-wrap">{String(val)}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// --- Admin Tab 6: SEO & Social Media Settings ---
function AdminSeoTab({ campaign, onChange }) {
  const seo = campaign.seo || {};
  const updateSeo = (key, value) =>
    onChange({ ...campaign, seo: { ...seo, [key]: value } });

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h2 className="text-xl font-bold text-slate-900">SEO & Social Media Settings</h2>
        <p className="text-sm text-slate-500 mt-1">
          Configure search engine metadata and Open Graph tags with real-time SERP and social card previews.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Form */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Page Title (&lt;title&gt;)</label>
            <input
              type="text"
              value={seo.title || ''}
              onChange={(e) => updateSeo('title', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={seo.description || ''}
              onChange={(e) => updateSeo('description', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Keywords</label>
              <input
                type="text"
                value={seo.keywords || ''}
                onChange={(e) => updateSeo('keywords', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Robots Directive</label>
              <select
                value={seo.robots || 'index, follow'}
                onChange={(e) => updateSeo('robots', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="index, follow">index, follow</option>
                <option value="noindex, follow">noindex, follow</option>
                <option value="noindex, nofollow">noindex, nofollow</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Canonical URL</label>
            <input
              type="url"
              value={seo.canonicalUrl || ''}
              onChange={(e) => updateSeo('canonicalUrl', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono"
            />
          </div>
          <hr className="border-slate-100" />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Open Graph Title</label>
              <input
                type="text"
                value={seo.ogTitle || ''}
                onChange={(e) => updateSeo('ogTitle', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Twitter Card Type</label>
              <select
                value={seo.twitterCard || 'summary_large_image'}
                onChange={(e) => updateSeo('twitterCard', e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
              >
                <option value="summary_large_image">summary_large_image</option>
                <option value="summary">summary</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Open Graph Description</label>
            <textarea
              rows={2}
              value={seo.ogDescription || ''}
              onChange={(e) => updateSeo('ogDescription', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Social Share Image URL (og:image)</label>
            <input
              type="text"
              value={seo.ogImage || ''}
              onChange={(e) => updateSeo('ogImage', e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        {/* Real-time Previews */}
        <div className="lg:col-span-5 space-y-5">
          {/* Google SERP Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Google Search (SERP) Preview
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-600 truncate">
                {seo.canonicalUrl || `https://campaigns.example.com/${campaign.slug}`}
              </div>
              <div className="text-lg font-medium text-[#1a0dab] hover:underline leading-snug">
                {seo.title || campaign.name}
              </div>
              <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                {seo.description || 'Add a meta description to preview how your campaign appears in search results.'}
              </p>
            </div>
          </div>

          {/* Open Graph Social Card Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
              Social Media Share Card (Open Graph)
            </div>
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
              {seo.ogImage ? (
                <img src={seo.ogImage} alt="OG Preview" className="w-full h-44 object-cover bg-slate-200" />
              ) : (
                <div className="w-full h-44 bg-slate-200 flex items-center justify-center text-slate-400 text-xs">
                  No OG Image Set
                </div>
              )}
              <div className="p-3.5">
                <div className="text-[11px] uppercase tracking-wider text-slate-500">
                  campaigns.example.com
                </div>
                <div className="font-bold text-sm text-slate-900 mt-0.5 line-clamp-1">
                  {seo.ogTitle || seo.title || campaign.name}
                </div>
                <div className="text-xs text-slate-600 mt-1 line-clamp-2">
                  {seo.ogDescription || seo.description}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 6. PLATFORM DASHBOARD & NEW CAMPAIGN MODAL
// ============================================================================

function NewCampaignModal({ isOpen, onClose, onCreate }) {
  const [mode, setMode] = useState('template'); // 'template' | 'json'
  const [templateType, setTemplateType] = useState('alpha');
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [jsonText, setJsonText] = useState('');
  const [jsonError, setJsonError] = useState(null);

  if (!isOpen) return null;

  const handleCreateTemplate = (e) => {
    e.preventDefault();
    const camp = createTemplateCampaign(templateType, name.trim() || 'Untitled Campaign', slug.trim());
    onCreate(camp);
    setName('');
    setSlug('');
    onClose();
  };

  const handleCreateFromJson = () => {
    try {
      const parsed = JSON.parse(jsonText);
      const errs = validateCampaignSchema(parsed);
      if (errs.length > 0) {
        setJsonError(errs.join(' '));
        return;
      }
      const camp = {
        ...parsed,
        id: `camp-${Date.now()}`,
        submissions: Array.isArray(parsed.submissions) ? parsed.submissions : []
      };
      onCreate(camp);
      setJsonText('');
      setJsonError(null);
      onClose();
    } catch (e) {
      setJsonError(`Invalid JSON: ${e.message}`);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setJsonText(String(reader.result || ''));
      setJsonError(null);
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-900">Create New Campaign</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-5">
            <button
              type="button"
              onClick={() => setMode('template')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                mode === 'template' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Start from Template
            </button>
            <button
              type="button"
              onClick={() => setMode('json')}
              className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                mode === 'json' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              Paste / Upload JSON
            </button>
          </div>

          {mode === 'template' ? (
            <form onSubmit={handleCreateTemplate} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: 'alpha', title: 'Alpha Standard', desc: 'Text-only forms & registration' },
                  { id: 'beta', title: 'Beta Media', desc: 'Images, videos & document uploads' }
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTemplateType(t.id)}
                    className={`p-3.5 rounded-xl border-2 text-left transition-all ${
                      templateType === t.id ? 'border-indigo-600 bg-indigo-50/50' : 'border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-sm text-slate-900">{t.title}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{t.desc}</div>
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Campaign Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                  }}
                  placeholder="e.g., Spring Design Challenge 2026"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">URL Slug</label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder="spring-design-challenge-2026"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm font-mono"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
                >
                  Generate Campaign
                </button>
              </div>
            </form>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">Paste Campaign JSON</span>
                <label className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline cursor-pointer">
                  <Upload className="w-3.5 h-3.5" /> Upload .json file
                  <input type="file" accept=".json,application/json" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
              <textarea
                rows={9}
                value={jsonText}
                onChange={(e) => {
                  setJsonText(e.target.value);
                  setJsonError(null);
                }}
                placeholder='{"name": "My Campaign", "type": "alpha", ...}'
                className="w-full p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs border border-slate-700"
              />
              {jsonError && (
                <p className="text-xs text-rose-600 font-medium bg-rose-50 p-2.5 rounded-lg border border-rose-200">
                  {jsonError}
                </p>
              )}
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleCreateFromJson}
                  disabled={!jsonText.trim()}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-40 text-white text-sm font-semibold"
                >
                  Import & Launch
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function DashboardView({
  campaigns,
  onOpenPublic,
  onOpenAdmin,
  onDuplicate,
  onDelete,
  onCreate,
  onResetDemo
}) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [phaseFilter, setPhaseFilter] = useState('all');
  const [newModalOpen, setNewModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [resetConfirmOpen, setResetConfirmOpen] = useState(false);

  const stats = useMemo(() => {
    const active = campaigns.filter((c) => computeLifecyclePhase(c.lifecycle) === 'launch').length;
    const totalSubs = campaigns.reduce((acc, c) => acc + (c.submissions?.length || 0), 0);
    const alphaCount = campaigns.filter((c) => c.type === 'alpha').length;
    const betaCount = campaigns.filter((c) => c.type === 'beta').length;
    return { total: campaigns.length, active, totalSubs, alphaCount, betaCount };
  }, [campaigns]);

  const filtered = useMemo(() => {
    return campaigns.filter((c) => {
      const matchSearch =
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.slug.toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'all' || c.type === typeFilter;
      const matchPhase = phaseFilter === 'all' || computeLifecyclePhase(c.lifecycle) === phaseFilter;
      return matchSearch && matchType && matchPhase;
    });
  }, [campaigns, search, typeFilter, phaseFilter]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Navbar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-slate-900 tracking-tight text-lg">CampaignOS</span>
              <span className="hidden sm:inline-block ml-2 text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">
                JSON-Driven Platform
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setResetConfirmOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-600"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset Demo Data</span>
            </button>
            <button
              onClick={() => setNewModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs"
            >
              <Plus className="w-4 h-4" />
              New Campaign
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Campaigns</div>
            <div className="mt-2 text-3xl font-extrabold text-slate-900">{stats.total}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Active (Launch)</div>
            <div className="mt-2 text-3xl font-extrabold text-emerald-600">{stats.active}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Submissions</div>
            <div className="mt-2 text-3xl font-extrabold text-indigo-600">{stats.totalSubs}</div>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs">
            <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">Alpha vs. Beta</div>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-2xl font-extrabold text-sky-600">{stats.alphaCount}</span>
              <span className="text-xs text-slate-400">Alpha</span>
              <span className="text-slate-300">/</span>
              <span className="text-2xl font-extrabold text-purple-600">{stats.betaCount}</span>
              <span className="text-xs text-slate-400">Beta</span>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[220px] max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search campaigns by name or slug..."
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-300 bg-white text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700"
            >
              <option value="all">All Types</option>
              <option value="alpha">Alpha (Text)</option>
              <option value="beta">Beta (Media)</option>
            </select>
            <select
              value={phaseFilter}
              onChange={(e) => setPhaseFilter(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700"
            >
              <option value="all">All Phases</option>
              <option value="pre-launch">Pre-launch</option>
              <option value="launch">Launch (Active)</option>
              <option value="end">Ended</option>
            </select>
          </div>
        </div>

        {/* Campaign Grid */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <LayoutDashboard className="w-10 h-10 mx-auto text-slate-300 mb-3" />
            <h3 className="font-bold text-slate-800">No campaigns match your filters</h3>
            <p className="text-sm text-slate-500 mt-1">Try adjusting your search or create a new campaign.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((camp) => {
              const phase = computeLifecyclePhase(camp.lifecycle);
              return (
                <div
                  key={camp.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-2xs hover:shadow-md transition-shadow flex flex-col overflow-hidden"
                >
                  {/* Color Accent Bar */}
                  <div className="h-2 w-full" style={{ backgroundColor: camp.branding.primaryColor }} />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <TypeBadge type={camp.type} />
                      <PhaseBadge phase={phase} />
                    </div>

                    <h3 className="mt-3 text-lg font-bold text-slate-900 leading-snug">{camp.name}</h3>
                    <p className="text-xs font-mono text-slate-400 mt-0.5">/{camp.slug}</p>

                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Inbox className="w-3.5 h-3.5 text-slate-400" />
                        {camp.submissions.length} submission{camp.submissions.length === 1 ? '' : 's'}
                      </span>
                      <span>{camp.form.fields.length} form fields</span>
                    </div>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => onOpenPublic(camp.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        Public Site
                      </button>
                      <button
                        onClick={() => onOpenAdmin(camp.id)}
                        className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold"
                      >
                        <Settings className="w-3.5 h-3.5" />
                        Manage
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-end gap-1">
                      <button
                        onClick={() => onDuplicate(camp.id)}
                        title="Duplicate Campaign"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      >
                        <Copy className="w-3.5 h-3.5" /> Duplicate
                      </button>
                      <button
                        onClick={() => setDeleteTarget(camp)}
                        title="Delete Campaign"
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <NewCampaignModal
        isOpen={newModalOpen}
        onClose={() => setNewModalOpen(false)}
        onCreate={onCreate}
      />

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Delete Campaign?"
        message={`Are you sure you want to permanently delete "${deleteTarget?.name}" and all its submissions?`}
        confirmText="Delete Campaign"
        danger
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          onDelete(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />

      <ConfirmModal
        isOpen={resetConfirmOpen}
        title="Reset Demo Data?"
        message="This will restore the 3 pre-seeded demo campaigns and clear any custom changes stored in your browser."
        confirmText="Reset Data"
        danger
        onCancel={() => setResetConfirmOpen(false)}
        onConfirm={() => {
          onResetDemo();
          setResetConfirmOpen(false);
        }}
      />
    </div>
  );
}

// ============================================================================
// 7. MAIN APP COMPONENT
// ============================================================================
function App() {
  const [campaigns, setCampaigns] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback to seed
    }
    return SEED_CAMPAIGNS;
  });

  const [view, setView] = useState({ mode: 'dashboard', campaignId: null });
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(campaigns));
    } catch {
      // ignore storage quota errors
    }
  }, [campaigns]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const activeCampaign = useMemo(
    () => campaigns.find((c) => c.id === view.campaignId) || null,
    [campaigns, view.campaignId]
  );

  const handleUpdateCampaign = (updated) => {
    setCampaigns((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  };

  const handleAddSubmission = (campaignId, submission) => {
    setCampaigns((prev) =>
      prev.map((c) =>
        c.id === campaignId
          ? { ...c, submissions: [submission, ...(c.submissions || [])] }
          : c
      )
    );
    notify('Submission recorded successfully!');
  };

  const handleCreateCampaign = (newCamp) => {
    setCampaigns((prev) => [newCamp, ...prev]);
    setView({ mode: 'admin', campaignId: newCamp.id });
    notify(`Created "${newCamp.name}"!`);
  };

  const handleDuplicateCampaign = (id) => {
    const orig = campaigns.find((c) => c.id === id);
    if (!orig) return;
    const copy = {
      ...JSON.parse(JSON.stringify(orig)),
      id: `camp-${Date.now()}`,
      name: `${orig.name} (Copy)`,
      slug: `${orig.slug}-copy`,
      submissions: []
    };
    setCampaigns((prev) => [copy, ...prev]);
    notify(`Duplicated "${orig.name}".`);
  };

  const handleDeleteCampaign = (id) => {
    setCampaigns((prev) => prev.filter((c) => c.id !== id));
    if (view.campaignId === id) setView({ mode: 'dashboard', campaignId: null });
    notify('Campaign deleted.');
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setCampaigns(SEED_CAMPAIGNS);
    setView({ mode: 'dashboard', campaignId: null });
    notify('Demo data restored.');
  };

  return (
    <div className="antialiased text-slate-900">
      {view.mode === 'dashboard' && (
        <DashboardView
          campaigns={campaigns}
          onOpenPublic={(id) => setView({ mode: 'public', campaignId: id })}
          onOpenAdmin={(id) => setView({ mode: 'admin', campaignId: id })}
          onDuplicate={handleDuplicateCampaign}
          onDelete={handleDeleteCampaign}
          onCreate={handleCreateCampaign}
          onResetDemo={handleResetDemo}
        />
      )}

      {view.mode === 'admin' && activeCampaign && (
        <CampaignAdminView
          campaign={activeCampaign}
          onUpdateCampaign={handleUpdateCampaign}
          onBackToDashboard={() => setView({ mode: 'dashboard', campaignId: null })}
          onOpenPublic={() => setView({ mode: 'public', campaignId: activeCampaign.id })}
          notify={notify}
        />
      )}

      {view.mode === 'public' && activeCampaign && (
        <PublicCampaignView
          campaign={activeCampaign}
          onBackToDashboard={() => setView({ mode: 'dashboard', campaignId: null })}
          onOpenAdmin={() => setView({ mode: 'admin', campaignId: activeCampaign.id })}
          onAddSubmission={handleAddSubmission}
          notify={notify}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          {toast}
        </div>
      )}
    </div>
  );
}

const rootEl = document.getElementById('root');
if (rootEl) {
  ReactDOM.createRoot(rootEl).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

export default App;

export type ProjectCategory = "web" | "graphics" | "support";

export type ProjectFilter = "all" | ProjectCategory;

export type NavItem = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  title: string;
  category: ProjectCategory;
  summary: string;
  description: string;
  tags: string[];
  tech: string[];
  image: string;
  imageAlt: string;
  imageFit?: "cover" | "contain";
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
};

export type Service = {
  title: string;
  description?: string;
  skills: string[];
};

export type SocialLink = {
  name: string;
  href: string;
  handle?: string;
};

export type ContactChannelIcon =
  | "WhatsApp"
  | "Email"
  | "LinkedIn"
  | "Instagram"
  | "X"
  | "Facebook";

export type ContactChannel = {
  icon: ContactChannelIcon;
  name: string;
  description: string;
  handle: string;
  href: string;
  actionLabel: string;
  external: boolean;
};

export type ContactFormCopy = {
  nameLabel: string;
  nameError: string;
  emailLabel: string;
  emailOptionalLabel: string;
  emailError: string;
  messageLabel: string;
  messageError: string;
  characterCountLabel: string;
  errorPrefix: string;
  whatsappAction: string;
  emailAction: string;
  note: string;
  messageIntro: string;
  nameFieldLabel: string;
  emailFieldLabel: string;
  messageFieldLabel: string;
  emailSubjectPrefix: string;
  maxMessageLength: number;
};

export type ExperienceItem = {
  role: string;
  company: string;
  location?: string;
  description?: string;
  period?: string;
};

export type AboutCardIcon =
  | "web"
  | "ai"
  | "branding"
  | "photography"
  | "support"
  | "leadership";

export type AboutCard = {
  title: string;
  description: string;
  icon: AboutCardIcon;
};

export type EducationItem = {
  degree: string;
  year: string;
};

export type LeadershipItem = {
  role: string;
  organization: string;
};

export type HighlightItem = {
  title: string;
};

export type ProcessStep = {
  title: string;
};

export type SiteConfig = {
  name: string;
  brand: string;
  tagline: string;
  title: string;
  yearsExperience: number;
  metaDescription: string;
  typewriter: {
    homeRoles: string[];
    about: string[];
    services: string[];
    contact: string[];
  };
  home: {
    heroBadge: string;
    heroIntro: string;
    servicesEyebrow: string;
    servicesLinkLabel: string;
  };
  shortBio: string;
  bio: string;
  role: string;
  email: string;
  whatsapp: string;
  cvUrl: string;
  profileImage: string;
  profileImageAlt: string;
  nav: NavItem[];
  services: Service[];
  projects: Project[];
  socials: SocialLink[];
  experience: ExperienceItem[];
  about: {
    eyebrow: string;
    headline: string;
    intro: string;
    cvLabel: string;
    servicesLabel: string;
    whatIDoTitle: string;
    whatIDo: AboutCard[];
    experienceTitle: string;
    educationTitle: string;
    education: EducationItem[];
    leadershipTitle: string;
    leadership: LeadershipItem[];
    highlightsTitle: string;
    highlights: HighlightItem[];
    metaTitle: string;
    metaDescription: string;
  };
  servicesPage: {
    eyebrow: string;
    headline: string;
    processTitle: string;
    process: ProcessStep[];
    metaTitle: string;
    metaDescription: string;
  };
  projectsPage: {
    metaDescription: string;
  };
  contactCta: {
    eyebrow: string;
    heading: string;
    buttonLabel: string;
    whatsappLabel: string;
  };
  contactPage: {
    eyebrow: string;
    headline: string;
    intro: string;
    directTitle: string;
    directContacts: ContactChannel[];
    formTitle: string;
    form: ContactFormCopy;
    closingTitle: string;
    cvLabel: string;
    metaTitle: string;
    metaDescription: string;
  };
};

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web Dev",
  graphics: "Graphics",
  support: "Technical Support",
};

export const categoryFilters = [
  { value: "all", label: "All" },
  { value: "web", label: "Web Dev" },
  { value: "graphics", label: "Graphics" },
  { value: "support", label: "Technical Support" },
] as const satisfies ReadonlyArray<{ value: ProjectFilter; label: string }>;

const emailAddress = "famouzsmith0@gmail.com";
const whatsappUrl = "https://wa.me/2347089906211";
const socialUrls = {
  linkedin: "https://www.linkedin.com/in/smith-tech-6565b01b5",
  instagram: "https://www.instagram.com/smith_ishaku",
  x: "https://x.com/officailfamous",
  facebook: "https://www.facebook.com/smith.monet.94",
} as const;

export const site = {
  name: "Smith Ishaku",
  brand: "SMITH TECH",
  tagline: "Web · Graphics · Technical Support",
  title: "Web Developer, Creative Designer & Technical Support",
  yearsExperience: 2,
  metaDescription:
    "Smith Ishaku builds websites, designs brands, shoots photos, and uses AI-assisted workflows across digital and print work.",
  typewriter: {
    homeRoles: [
      "Web Developer",
      "Creative Designer",
      "Technical Support Specialist",
      "AI-Assisted Developer",
      "Photographer",
    ],
    about: ["Web Developer, Creative Designer and Team Lead"],
    services: ["Everything your brand needs, from code to camera."],
    contact: ["Let's work together."],
  },
  home: {
    heroBadge: "Founder, Smith Tech",
    heroIntro:
      "I build websites, design brands, shoot photos, and keep computers running, using AI-assisted workflows to turn ideas into practical digital work.",
    servicesEyebrow: "Services",
    servicesLinkLabel: "View services",
  },
  shortBio:
    "I build websites, design brands, shoot photos, and use AI-assisted workflows across digital and print work.",
  bio: "I don't just write code, I build businesses. With over 2 years of experience, I bridge digital software and physical branding, from the first line of code to the final printed flyer. I also use AI-assisted workflows and photography. As Team Lead at Mind Upgrade Global Consult, I direct creative projects and guide teams to deliver excellence.",
  role: "Team Lead at Mind Upgrade Global Consult",
  email: emailAddress,
  whatsapp: whatsappUrl,
  cvUrl: "/smith-ishaku-cv.pdf",
  profileImage: "/images/profile/smith-ishaku.jpg",
  profileImageAlt:
    "Portrait of Smith Ishaku, web developer, creative designer and photographer",
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Services & Skills", href: "/services" },
    { label: "Contact", href: "/contact" },
  ],
  services: [
    {
      title: "Web Development",
      skills: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Angular",
        "Node.js",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Responsive UI/UX",
        "AI-Assisted Development",
      ],
    },
    {
      title: "AI & Prompting",
      skills: ["Prompt Writing", "AI Coding Agents", "AI-Assisted Design"],
    },
    {
      title: "Graphics & Branding",
      skills: [
        "Brand Identity",
        "Logo Design",
        "Corel Draw",
        "Illustrator",
        "Digital Art",
      ],
    },
    {
      title: "Photography & Photo Editing",
      skills: [
        "Event Coverage",
        "Church Events",
        "Outdoor Photo Shoots",
        "Photo Editing (Photoshop)",
      ],
    },
    {
      title: "Printing & Business Services",
      skills: [
        "Flyers",
        "Business Cards",
        "Banners",
        "Large Format Printing",
        "Online Registration Support",
        "Technical Support",
        "Windows Installation",
        "Windows Activation",
        "Virus Detection & Removal",
        "Software Updates",
      ],
    },
    {
      title: "Leadership & Management",
      skills: [
        "Team Leadership",
        "Project Management",
        "Brand Management",
        "Client Relations",
        "Operations",
        "Public Speaking",
        "Mentorship",
      ],
    },
  ],
  projects: [
    {
      slug: "maikatako-website",
      title: "Maikatako Website",
      category: "web",
      summary: "Company website for Maikatako Nigeria Limited.",
      description:
        "Company website for Maikatako Nigeria Limited, covering pure water, fish farming, cattle, general contracting, real estate and road transportation. Designed and built with AI-assisted workflows.",
      tags: [],
      tech: ["Next.js", "Tailwind CSS", "AI-Assisted Development"],
      image: "/images/projects/maikatako-website.webp",
      imageAlt: "Screenshot of the Maikatako website",
      imageFit: "cover",
      featured: true,
      liveUrl: "https://maikatako.vercel.app",
    },
    {
      slug: "mindupgrade-website",
      title: "Mind Upgrade Website",
      category: "web",
      summary: "Website for Mind Upgrade Global Consult.",
      description:
        "Website for Mind Upgrade Global Consult, designed and built with AI-assisted workflows.",
      tags: [],
      tech: ["AI-Assisted Development"],
      image: "/images/projects/mindupgrade-website.webp",
      imageAlt: "Screenshot of the Mind Upgrade website",
      imageFit: "cover",
      featured: true,
    },
    {
      slug: "smith-ishaku-portfolio",
      title: "Smith Ishaku Portfolio",
      category: "web",
      summary: "My personal portfolio website.",
      description: "My personal portfolio, designed and built with AI-assisted workflows.",
      tags: [],
      tech: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Vercel",
        "AI-Assisted Development",
      ],
      image: "/images/projects/smith-ishaku-portfolio.webp",
      imageAlt: "Screenshot of the Smith Ishaku portfolio website",
      imageFit: "cover",
      featured: true,
      liveUrl: "https://smith-ishaku.vercel.app",
      githubUrl: "https://github.com/famouzsmith/smith-tech-portfolio",
    },
    {
      slug: "kasu-navigator",
      title: "KASU Navigator",
      category: "web",
      summary: "Campus navigation system.",
      description: "A navigation system to help students find their way around the institution.",
      tags: [],
      tech: ["Angular", "Vercel"],
      image: "/images/projects/kasu-navigator.webp",
      imageAlt: "Screenshot of the KASU Navigator website",
      imageFit: "cover",
      featured: false,
      liveUrl: "https://kasu-navigator.vercel.app",
      githubUrl: "https://github.com/famouzsmith/KASU-student-navigation",
    },
    {
      slug: "smith-tech-first-portfolio",
      title: "Smith Tech First Portfolio",
      category: "web",
      summary: "My first portfolio website.",
      description:
        "My first portfolio website, built with Angular and Bootstrap and later upgraded to the current Next.js version.",
      tags: [],
      tech: ["Angular", "Bootstrap"],
      image: "/images/projects/smith-tech-first-portfolio.webp",
      imageAlt: "Screenshot of the Smith Tech first portfolio website",
      imageFit: "cover",
      featured: false,
      liveUrl: "https://smith-tech.vercel.app",
      githubUrl: "https://github.com/famouzsmith/my-portfolio",
    },
    {
      slug: "affordable",
      title: "Affordable",
      category: "graphics",
      summary: "Flyer design.",
      description: "Flyer design.",
      tags: ["Graphic Design", "Flyer"],
      tech: ["Graphic Design", "Flyer"],
      image: "/images/projects/affordable.webp",
      imageAlt: "Affordable flyer design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "georgia",
      title: "Georgia",
      category: "graphics",
      summary: "Event flyer design.",
      description: "Event flyer design.",
      tags: ["Graphic Design", "Flyer"],
      tech: ["Graphic Design", "Flyer"],
      image: "/images/projects/georgia.webp",
      imageAlt: "Georgia event flyer design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "georg",
      title: "Georg",
      category: "graphics",
      summary: "Event flyer design.",
      description: "Event flyer design.",
      tags: ["Graphic Design", "Flyer"],
      tech: ["Graphic Design", "Flyer"],
      image: "/images/projects/georg.webp",
      imageAlt: "Georg event flyer design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "isah-collection",
      title: "Isah Collection",
      category: "graphics",
      summary: "Collection design.",
      description: "Collection design.",
      tags: ["Graphic Design", "Collection"],
      tech: ["Graphic Design", "Collection"],
      image: "/images/projects/isah-collection.webp",
      imageAlt: "Isah Collection graphic design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "mama-smith",
      title: "Mama Smith",
      category: "graphics",
      summary: "Graphic design piece.",
      description: "Graphic design piece.",
      tags: ["Graphic Design"],
      tech: ["Graphic Design"],
      image: "/images/projects/mama-smith.webp",
      imageAlt: "Mama Smith graphic design piece",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "mirrian-scent",
      title: "Mirrian Scent",
      category: "graphics",
      summary: "Brand design.",
      description: "Brand design.",
      tags: ["Graphic Design", "Brand"],
      tech: ["Graphic Design", "Brand"],
      image: "/images/projects/mirrian-scent.webp",
      imageAlt: "Mirrian Scent brand design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "services",
      title: "Services",
      category: "graphics",
      summary: "Services flyer design.",
      description: "Services flyer design.",
      tags: ["Graphic Design", "Flyer"],
      tech: ["Graphic Design", "Flyer"],
      image: "/images/projects/services.webp",
      imageAlt: "Services flyer design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "tech",
      title: "Tech",
      category: "graphics",
      summary: "Tech graphic design.",
      description: "Tech graphic design.",
      tags: ["Graphic Design"],
      tech: ["Graphic Design"],
      image: "/images/projects/tech.webp",
      imageAlt: "Tech graphic design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "sharon-brand",
      title: "Sharon Brand",
      category: "graphics",
      summary: "Brand design.",
      description: "Brand design.",
      tags: ["Graphic Design", "Brand"],
      tech: ["Graphic Design", "Brand"],
      image: "/images/projects/sharon-brand.webp",
      imageAlt: "Sharon Brand graphic design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "main-card",
      title: "Main Card",
      category: "graphics",
      summary: "Business card design.",
      description: "Business card design.",
      tags: ["Graphic Design", "Business Card"],
      tech: ["Graphic Design", "Business Card"],
      image: "/images/projects/main-card.webp",
      imageAlt: "Main Card business card design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "jonathan-peter",
      title: "Jonathan Peter",
      category: "graphics",
      summary: "Event flyer design.",
      description: "Event flyer design.",
      tags: ["Graphic Design", "Flyer"],
      tech: ["Graphic Design", "Flyer"],
      image: "/images/projects/jonathan-peter.webp",
      imageAlt: "Jonathan Peter event flyer design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "gems-collection",
      title: "Gems Collection",
      category: "graphics",
      summary: "Collection design.",
      description: "Collection design.",
      tags: ["Graphic Design", "Collection"],
      tech: ["Graphic Design", "Collection"],
      image: "/images/projects/gems-collection.webp",
      imageAlt: "Gems Collection graphic design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "grad",
      title: "Grad",
      category: "graphics",
      summary: "Graduation design.",
      description: "Graduation design.",
      tags: ["Graphic Design", "Graduation"],
      tech: ["Graphic Design", "Graduation"],
      image: "/images/projects/grad.webp",
      imageAlt: "Grad design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "graduation",
      title: "Graduation",
      category: "graphics",
      summary: "Graduation design.",
      description: "Graduation design.",
      tags: ["Graphic Design", "Graduation"],
      tech: ["Graphic Design", "Graduation"],
      image: "/images/projects/graduation.webp",
      imageAlt: "Graduation design",
      imageFit: "contain",
      featured: false,
    },
    {
      slug: "cuisine",
      title: "Cuisine",
      category: "graphics",
      summary: "Cuisine design.",
      description: "Cuisine design.",
      tags: ["Graphic Design", "Cuisine"],
      tech: ["Graphic Design", "Cuisine"],
      image: "/images/projects/cuisine.webp",
      imageAlt: "Cuisine graphic design",
      imageFit: "contain",
      featured: false,
    },
  ],
  socials: [
    {
      name: "LinkedIn",
      href: socialUrls.linkedin,
      handle: "Smith Ishaku",
    },
    {
      name: "Instagram",
      href: socialUrls.instagram,
      handle: "@smith_ishaku",
    },
    {
      name: "X",
      href: socialUrls.x,
      handle: "@officailfamous",
    },
    {
      name: "Facebook",
      href: socialUrls.facebook,
      handle: "smith.monet.94",
    },
    {
      name: "WhatsApp",
      href: whatsappUrl,
      handle: "Chat with me",
    },
  ],
  about: {
    eyebrow: "About",
    headline: "Web Developer, Creative Designer and Team Lead",
    intro:
      "I'm Smith Ishaku, a Computer Science graduate and founder of Smith Tech. I build websites and web apps, design brands, deliver print work, handle photography and photo editing, and use AI-assisted workflows. I also lead teams that get it done.",
    cvLabel: "Download CV",
    servicesLabel: "View Services & Skills",
    whatIDoTitle: "What I do",
    whatIDo: [
      {
        title: "Websites & Web Apps",
        description:
          "Websites and web apps, from the first line of code to responsive pages.",
        icon: "web",
      },
      {
        title: "AI & Prompting",
        description:
          "Prompt writing and AI-assisted workflows for development and design.",
        icon: "ai",
      },
      {
        title: "Branding and Design",
        description: "Brand design and print work.",
        icon: "branding",
      },
      {
        title: "Photography",
        description:
          "Event, church, and outdoor photo shoots with photo editing.",
        icon: "photography",
      },
      {
        title: "Technical Support",
        description:
          "Windows installation and activation, virus detection and removal, and software updates to keep your computer fast and secure.",
        icon: "support",
      },
      {
        title: "Leadership",
        description: "Leading teams that get it done.",
        icon: "leadership",
      },
    ],
    experienceTitle: "Experience",
    educationTitle: "Education",
    education: [
      {
        degree: "BSc Computer Science",
        year: "2025",
      },
    ],
    leadershipTitle: "Leadership",
    leadership: [
      {
        role: "President",
        organization: "Joint Christian Campus Fellowship KASU",
      },
      {
        role: "President",
        organization: "Redeemed Christian Fellowship KASU",
      },
      {
        role: "Auditor",
        organization: "Nigerian Association of Computing Students KASU",
      },
      {
        role: "Treasurer and Financial Secretary",
        organization: "Royal Ambassadors",
      },
    ],
    highlightsTitle: "Highlights",
    highlights: [
      {
        title: "Over 2 years of experience",
      },
      {
        title: "Founder of Smith Tech",
      },
      {
        title: "Projects Wrap2Grow and Navigator",
      },
    ],
    metaTitle: "About",
    metaDescription:
      "I'm Smith Ishaku, a Computer Science graduate and founder of Smith Tech. I build websites, design brands, handle photography, and use AI-assisted workflows.",
  },
  servicesPage: {
    eyebrow: "Services",
    headline: "Services & Skills",
    processTitle: "Process",
    process: [
      { title: "Discover" },
      { title: "Design" },
      { title: "Build" },
      { title: "Deliver" },
    ],
    metaTitle: "Services & Skills",
    metaDescription:
      "Web Development, AI & Prompting, Graphics & Branding, Photography & Photo Editing, Printing & Business Services, Leadership & Management.",
  },
  projectsPage: {
    metaDescription: "Selected web development and graphic design work.",
  },
  contactCta: {
    eyebrow: "Next step",
    heading: "Contact",
    buttonLabel: "Get in touch",
    whatsappLabel: "Message on WhatsApp",
  },
  contactPage: {
    eyebrow: "Contact",
    headline: "Let's work together",
    intro:
      "I'm open to web, AI-assisted design, branding, photography, print and support projects, and job opportunities.",
    directTitle: "Direct contact",
    directContacts: [
      {
        icon: "WhatsApp",
        name: "WhatsApp",
        description: "Chat about a project or ask a quick question.",
        handle: "Chat with me",
        href: whatsappUrl,
        actionLabel: "Start chat",
        external: true,
      },
      {
        icon: "Email",
        name: "Email",
        description: "Send a brief, document, or detailed request.",
        handle: emailAddress,
        href: `mailto:${emailAddress}`,
        actionLabel: "Send email",
        external: false,
      },
      {
        icon: "LinkedIn",
        name: "LinkedIn",
        description: "Connect with me professionally.",
        handle: "Smith Ishaku",
        href: socialUrls.linkedin,
        actionLabel: "View profile",
        external: true,
      },
      {
        icon: "Instagram",
        name: "Instagram",
        description: "See my design and photo work.",
        handle: "@smith_ishaku",
        href: socialUrls.instagram,
        actionLabel: "View profile",
        external: true,
      },
      {
        icon: "X",
        name: "X",
        description: "Follow updates and send a short message.",
        handle: "@officailfamous",
        href: socialUrls.x,
        actionLabel: "View profile",
        external: true,
      },
      {
        icon: "Facebook",
        name: "Facebook",
        description: "Message me or follow my work.",
        handle: "smith.monet.94",
        href: socialUrls.facebook,
        actionLabel: "View profile",
        external: true,
      },
    ],
    formTitle: "Send a message",
    form: {
      nameLabel: "Name",
      nameError: "Please enter your name.",
      emailLabel: "Email",
      emailOptionalLabel: "(optional)",
      emailError: "Please enter a valid email address.",
      messageLabel: "Message",
      messageError: "Please enter a message.",
      characterCountLabel: "characters",
      errorPrefix: "Error:",
      whatsappAction: "Send via WhatsApp",
      emailAction: "Send by email",
      note: "Your message opens in WhatsApp or your email app and is not stored on this site.",
      messageIntro: "Hello Smith, I found you through your portfolio.",
      nameFieldLabel: "Name:",
      emailFieldLabel: "Email:",
      messageFieldLabel: "Message:",
      emailSubjectPrefix: "Portfolio enquiry from",
      maxMessageLength: 1000,
    },
    closingTitle: "Prefer direct email?",
    cvLabel: "Download CV",
    metaTitle: "Contact",
    metaDescription:
      "I'm open to web, AI-assisted design, branding, photography, print and support projects, and job opportunities. Get in touch with Smith Ishaku.",
  },
  experience: [
    {
      role: "Team Lead",
      company: "Mind Upgrade Global Consult",
      location: "Kaduna State",
      period: "2024 to present",
    },
    {
      role: "Manager / Lead Strategist",
      company: "Diakonia Business Centre",
      location: "Kaduna State University",
      period: "2025 to present",
      description:
        "Technical support for online registrations such as JAMB and CAC, and graphic design projects.",
    },
    {
      role: "Volunteer to the Director of ICT",
      company: "Kaduna State University",
      period: "Current",
    },
    {
      role: "Manager",
      company: "NB Prints",
      location: "Zaria",
      period: "2020",
      description:
        "Financial records, online services, printing, and vendor relationships.",
    },
    {
      role: "Treasurer and Financial Secretary",
      company: "Royal Ambassadors",
      location: "Makidoniya Baptist Church Zaria",
      period: "2019 to 2022",
    },
    {
      role: "Assistant Manager",
      company: "Najet Cyber Cafe",
      location: "Zaria",
      period: "2018 to 2019",
    },
  ],
} satisfies SiteConfig;

export type CompanyImage = { src: string; alt: string; width: number; height: number; presentation?: 'icon' | 'logo' };
export type CompanyLink = { label: string; href: string };
type TextSection = { title: string; paragraphs: string[] };
type Feature = TextSection & { image?: CompanyImage; badge?: CompanyImage; bullets?: string[]; tags?: string[]; link?: CompanyLink };
type FeatureBlock = Feature & { kind: 'feature'; layout?: 'split' | 'backdrop' | 'award' | 'recognition'; mediaFirst?: boolean };
export type CompanyBlock =
  | FeatureBlock
  | ({ kind: 'cards'; items: Feature[] } & TextSection)
  | ({ kind: 'metrics'; subtitle?: string; items: { value: string; label: string }[] } & TextSection)
  | ({ kind: 'quotes'; items: { quote: string; name: string; role: string }[] } & TextSection)
  | { kind: 'testimonials' }
  | { kind: 'cta'; title: string; link: CompanyLink }
  | { kind: 'image'; image: CompanyImage };
type CompanyContent = { title: string; lead: string; hero: CompanyImage; blocks: CompanyBlock[] };

const talentPool: CompanyBlock = {
  "items": [
    {
      "label": "hold BS, MSc, or MBA degrees",
      "value": "90%"
    },
    {
      "label": "senior & mid-level specialists",
      "value": "70%"
    },
    {
      "label": "of our team with 5+ years tenure",
      "value": "35%"
    }
  ],
  "kind": "metrics",
  "paragraphs": [
    "Kaz Software delivers software engineering and consulting services to clients in 35+ countries across Asia, Europe, and North America. From our Dhaka headquarters, we combine local expertise with global best practices to create reliable, innovative solutions."
  ],
  "subtitle": "Our talent pool",
  "title": "Global delivery"
};

const getStarted: CompanyBlock = {
  "kind": "cta",
  "link": {
    "href": "https://www.kaz.com.bd/contact",
    "label": "Get Started"
  },
  "title": "Ready to turn ideas into reality?"
};

const qualityManagement: CompanyBlock = {
  "bullets": [
    "Quality management and information security compliance",
    "Rigorous testing and validation at every development stage",
    "Proactive system performance monitoring and coordination"
  ],
  "image": {
    "alt": "",
    "src": "company/quality-management.webp",
    "width": 1080,
    "height": 71,
    "presentation": "logo"
  },
  "kind": "feature",
  "paragraphs": [
    "Kaz Software is a quality-driven software development company, committed to setting and maintaining high standards in engineering practices. We follow proven processes and comply with established quality and information security frameworks to ensure every solution is robust, secure, and built to last."
  ],
  "title": "Quality management"
};

const launchWithUs: CompanyBlock = {
  "kind": "cta",
  "link": {
    "href": "https://www.kaz.com.bd/contact",
    "label": "Launch with us"
  },
  "title": "Ready to elevate your app game?"
};

const differentiators: CompanyBlock = {
  "items": [
    {
      "paragraphs": [
        "We have the capacity and experience to handle projects of any size, delivering consistent quality from proof-of-concept to enterprise-wide rollouts."
      ],
      "title": "Scale"
    },
    {
      "paragraphs": [
        "Our team combines deep technical skills with domain knowledge, ensuring solutions are not just functional but also strategically aligned."
      ],
      "title": "Expertise"
    },
    {
      "paragraphs": [
        "We operate with clear communication, predictable timelines, and full visibility at every stage of the project."
      ],
      "title": "Transparency"
    },
    {
      "paragraphs": [
        "From engagement models to delivery approaches, we adapt to your needs—ensuring the right fit for every partnership."
      ],
      "title": "Flexibility"
    }
  ],
  "kind": "cards",
  "paragraphs": [],
  "title": "Our Differentiators"
};

const mobileServices: CompanyBlock = {
  "kind": "cta",
  "link": {
    "href": "https://www.kaz.com.bd/contact",
    "label": "Turn to Kaz Software"
  },
  "title": "Looking for an experienced mobile application services company?"
};

const quickFacts: CompanyBlock = {
  "items": [
    {
      "label": "years on the market",
      "value": "20+"
    },
    {
      "label": "employees globally",
      "value": "100+"
    },
    {
      "label": "projects completed",
      "value": "250+"
    },
    {
      "label": "customers",
      "value": "200+"
    },
    {
      "label": "beneficiaries",
      "value": "5M+"
    },
    {
      "label": "SMBs supported",
      "value": "50+"
    }
  ],
  "kind": "metrics",
  "paragraphs": [
    "For over two decades, Kaz Software has been delivering software solutions that create measurable impact for clients worldwide. Our track record spans industries, technologies, and markets, backed by a team committed to excellence."
  ],
  "title": "Quick Facts"
};

export const companyContent = {
  "about-us": {
    "title": "About Us",
    "lead": "Kaz Software is a software company in Dhaka, Bangladesh with 20+ years of experience. Learn how our team works and the quality standards we follow.",
    "hero": {
      "src": "company/about-us-hero.webp",
      "width": 1440,
      "height": 368,
      "alt": ""
    },
    "blocks": [
      talentPool,
      getStarted,
      qualityManagement,
      {
        "kind": "cards",
        "title": "Our Commitment to Innovation & Excellence",
        "paragraphs": [
          "We believe in constant growth and improvement, which is why Kaz Software invests in Research and Development (R&D), adheres to quality management best practices, and fosters knowledge sharing and employee education."
        ],
        "items": [
          {
            "title": "Continuous R&D and Process Improvement",
            "paragraphs": [
              "Our team is always exploring new technologies, refining our processes, and developing innovative solutions. We embrace experimentation, validate emerging tools, and ensure continuous learning for staying at the forefront of the software development industry."
            ],
            "bullets": [
              "Testing and evaluating new tools and technologies",
              "Prototyping innovative solutions for clients",
              "Analyzing and optimizing development processes",
              "Experimenting with AI and machine learning advancements"
            ]
          },
          {
            "title": "Building a Culture of Quality and Best Practices",
            "paragraphs": [
              "Quality is at the core of everything we do. We ensure that all products meet the highest standards through continuous monitoring, adherence to industry best practices, and a culture of excellence in development."
            ],
            "bullets": [
              "Adopting industry best practices and coding standards",
              "Regular quality audits and reviews",
              "Automated testing and performance monitoring",
              "Secure coding and vulnerability assessments"
            ]
          },
          {
            "title": "Empowering Employees through Knowledge Sharing and Education",
            "paragraphs": [
              "At Kaz Software, we believe that the more our employees learn, the more our clients benefit. We invest in education, certifications, and internal knowledge-sharing initiatives to keep our teams empowered and well-equipped for any challenge."
            ],
            "bullets": [
              "Ongoing internal workshops and training",
              "Sponsorship for professional certifications",
              "Participation in industry conferences and meetups",
              "Access to self-paced educational resources"
            ]
          }
        ]
      },
      {
        "kind": "feature",
        "title": "Technologies",
        "paragraphs": [
          "A full spectrum of modern technologies is used to build scalable, secure, and future-ready solutions. From frontend to backend, mobile to cloud, the focus is on proven stacks that support successful digital products."
        ],
        "image": {
          "src": "company/about-technologies.webp",
          "width": 1080,
          "height": 166,
          "presentation": "logo",
          "alt": ""
        }
      },
      launchWithUs,
      differentiators,
      mobileServices,
      {
        "kind": "feature",
        "title": "Industries & Verticals Served",
        "layout": "backdrop",
        "paragraphs": [
          "With a global footprint and proven delivery track record, Kaz Software serves a wide spectrum of industries—helping clients innovate, scale, and succeed. Our experience spans sectors from fast-growing startups to established enterprises, across continents and markets."
        ],
        "tags": [
          "Agritech",
          "Manufacturing",
          "eCommerce",
          "Healthcare",
          "NGO",
          "Startups",
          "Telecom",
          "Enterprise",
          "Edtech"
        ],
        "image": {
          "src": "company/about-us-industries.webp",
          "width": 720,
          "height": 517,
          "alt": ""
        }
      },
      quickFacts
    ]
  },
  "people-culture": {
    "title": "People & Culture",
    "lead": "People-first culture at Kaz Software. 90% degree holders, collaborative innovation & 20+ years expertise. Build meaningful software with a team that cares.",
    "hero": {
      "src": "company/people-culture-hero.webp",
      "width": 1440,
      "height": 368,
      "alt": ""
    },
    "blocks": [
      {
        "kind": "cards",
        "title": "We live by our values.",
        "paragraphs": [
          "Our values guide how we work, the software we build, and the impact we create for clients worldwide."
        ],
        "items": [
          {
            "title": "Client first",
            "paragraphs": [
              "Every decision starts with understanding our clients’ needs. We are committed to building software that earns trust, creates value, and strengthens long-term partnerships."
            ],
            "image": {
              "src": "company/culture-value-1.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Own the outcome",
            "paragraphs": [
              "We treat every project as if it were our own. From code quality to delivery timelines, we hold ourselves accountable to the highest standards of craftsmanship and integrity."
            ],
            "image": {
              "src": "company/culture-value-2.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Be bold",
            "paragraphs": [
              "We take on ambitious challenges with confidence and creativity. By pushing boundaries and innovating relentlessly, we help our clients stay ahead in their industries."
            ],
            "image": {
              "src": "company/culture-value-3.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Respect the craft",
            "paragraphs": [
              "Software is both an art and a responsibility. We honor our profession by following best practices, protecting data, and maintaining the trust our clients place in us."
            ],
            "image": {
              "src": "company/culture-value-4.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Win together",
            "paragraphs": [
              "Collaboration is at the heart of Kaz. We succeed as one team, sharing knowledge and supporting each other to deliver outcomes greater than the sum of our parts."
            ],
            "image": {
              "src": "company/culture-value-5.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "People at the core",
            "paragraphs": [
              "We believe great software is built by empowered people. We foster a culture of respect, learning, and inclusivity — so every voice can contribute."
            ],
            "image": {
              "src": "company/culture-value-6.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          }
        ]
      },
      {
        "kind": "metrics",
        "title": "Global delivery",
        "paragraphs": [
          "Software engineering and consulting services are delivered to clients across Asia, Europe, and North America. From Dhaka, local expertise is combined with global best practices to build reliable, well-engineered solutions."
        ],
        "subtitle": "Our talent pool",
        "items": [
          {
            "value": "90%",
            "label": "hold BS, MSc, or MBA degrees"
          },
          {
            "value": "70%",
            "label": "senior & mid-level specialists"
          },
          {
            "value": "35%",
            "label": "of our team with 5+ years tenure"
          }
        ]
      },
      {
        "kind": "feature",
        "title": "Engineering Excellence",
        "paragraphs": [
          "Talented team and a culture that values innovation."
        ],
        "image": {
          "src": "company/glassdoor.webp",
          "width": 195,
          "height": 55,
          "presentation": "logo",
          "alt": ""
        }
      },
      {
        "kind": "feature",
        "title": "Quality management",
        "paragraphs": [
          "A strong focus on quality underpins every engagement. Proven processes and established quality and information security frameworks guide development, ensuring solutions are secure, dependable, and sustainable over time."
        ],
        "image": {
          "src": "company/quality-management.webp",
          "width": 1080,
          "height": 71,
          "presentation": "logo",
          "alt": ""
        },
        "bullets": [
          "Quality management and information security compliance",
          "Rigorous testing and validation at every development stage",
          "Proactive system performance monitoring and coordination"
        ]
      },
      getStarted,
      quickFacts,
      mobileServices
    ]
  },
  "company": {
    "title": "Company",
    "lead": "Skilled professionals with strong academic backgrounds and long-term commitment, focused on creating reliable and thoughtful digital experiences.",
    "hero": {
      "src": "company/company-hero.webp",
      "width": 1440,
      "height": 368,
      "alt": "Kaz Software team gathered outdoors"
    },
    "blocks": [
      {
        "kind": "feature",
        "title": "Our Team",
        "paragraphs": [
          "Finding Inspiration in Every Line of Code",
          "At Kaz Software, our team is a blend of curious minds, creative thinkers, and passionate technologists who believe that great software is born from collaboration and purpose. We bring together designers, engineers, and dreamers who love turning ideas into elegant, working realities.",
          "We take our work seriously — but not ourselves. Whether it’s debating the best design pattern over coffee or celebrating a successful sprint with cake, our culture thrives on learning, laughter, and innovation. Together, we build software that not only works beautifully but makes a difference."
        ],
        "image": {
          "src": "company/company-team.webp",
          "width": 1080,
          "height": 323,
          "alt": "Kaz Software team at work and at company events"
        }
      },
      {
        "kind": "feature",
        "title": "Our Story",
        "paragraphs": [
          "Kaz Software began with a simple belief — that software should make life better, not harder. What started as a small team of passionate developers has grown into a dynamic company crafting smart, user-friendly digital solutions for clients around the world.",
          "Our journey has been driven by curiosity, creativity, and a commitment to excellence. We’ve built lasting partnerships by listening closely, adapting quickly, and delivering with precision.",
          "At Kaz, we don’t just write code — we create experiences that empower people and businesses to thrive in a digital-first world.",
          "Behind every project is a story of teamwork, trust, and a shared love for problem-solving — and we’re just getting started."
        ]
      },
      {
        "kind": "testimonials"
      },
      talentPool,
      {
        "kind": "image",
        "image": {
          "src": "company/company-banner.webp",
          "width": 1080,
          "height": 371,
          "alt": "Selection of Kaz Software clients including UNICEF, the World Bank, and Thomson Reuters"
        }
      }
    ]
  },
  "awards": {
    "title": "Awards",
    "lead": "Global awards and industry recognition highlighting Kaz Software’s innovation, workplace culture, and excellence in delivering high-impact technology solutions.",
    "hero": {
      "src": "company/awards-hero.webp",
      "width": 1440,
      "height": 368,
      "alt": ""
    },
    "blocks": [
      {
        "kind": "feature",
        "title": "Celebrating Innovation on the Global Stage",
        "layout": "award",
        "paragraphs": [
          "Kaz Software earned top recognition at the Asia Smart Innovation Awards 2025, hosted by the Wireless Technology Industry Association (WTIA) in Hong Kong. This Gold Award celebrates our creativity and collaboration in advancing AI-driven and smart technology solutions that inspire and connect communities worldwide."
        ],
        "badge": {
          "src": "company/award-gold-badge.webp",
          "width": 424,
          "height": 135,
          "alt": "Gold Award at the Asia Smart Innovation Awards 2025"
        },
        "image": {
          "src": "company/award-kreebo.webp",
          "width": 356,
          "height": 516,
          "alt": "Kaz Software at the Asia Smart Innovation Awards"
        }
      },
      {
        "kind": "feature",
        "title": "Glassdoor Workplace Excellence",
        "layout": "recognition",
        "mediaFirst": true,
        "paragraphs": [
          "Glassdoor is the global leader in employee-driven workplace reviews. With a 4.5-star rating for Culture, our team highlights Kaz Software’s collaborative environment, supportive management, and strong career development opportunities. This recognition affirms that our people-first culture is one of our greatest strengths—and the foundation for every project we deliver."
        ],
        "image": {
          "src": "company/glassdoor.webp",
          "width": 195,
          "height": 55,
          "presentation": "logo",
          "alt": ""
        },
        "tags": [
          "Culture",
          "People",
          "Careers"
        ]
      },
      {
        "kind": "feature",
        "title": "Honored for Excellence Worldwide",
        "layout": "award",
        "mediaFirst": true,
        "paragraphs": [
          "Kaz Software received distinguished recognition at THE BIZZ Awards 2025, presented by the World Confederation of Businesses in Houston. This accolade celebrates our dedication to outstanding performance, strong organizational values, and the impact of our work across global markets."
        ],
        "image": {
          "src": "company/award-bizz.webp",
          "width": 488,
          "height": 388,
          "alt": ""
        }
      },
      {
        "kind": "feature",
        "title": "GoodFirms Top Developer",
        "layout": "recognition",
        "paragraphs": [
          "GoodFirms is a respected research and review platform that ranks technology companies based on quality, innovation, and client satisfaction. We are proud to be featured as a Top Software Development Company, with a 5-star rating that reflects our dedication to delivering consistent excellence and reliable outcomes across industries."
        ],
        "image": {
          "src": "company/award-goodfirms.webp",
          "width": 157,
          "height": 146,
          "presentation": "logo",
          "alt": ""
        },
        "tags": [
          "Software Development",
          "Innovation",
          "Client Satisfaction"
        ]
      },
      {
        "kind": "feature",
        "title": "Celebrating Excellence Together",
        "layout": "award",
        "paragraphs": [
          "Kaz Software was honored with the Synergy Excellence Award at JTI’s Suppliers Day 2024. Recognized for our commitment, innovation, and partnership, this award highlights the impact of our collaborative work with global enterprises."
        ],
        "image": {
          "src": "company/award-jti.webp",
          "width": 388,
          "height": 516,
          "alt": ""
        }
      },
      {
        "kind": "feature",
        "title": "Clutch Recognition",
        "layout": "recognition",
        "mediaFirst": true,
        "paragraphs": [
          "Clutch is a leading B2B ratings and reviews platform for IT service providers worldwide. We are proud to be recognized by Clutch among the Best Custom Software Development Companies for Healthcare Providers in Bangladesh. This award reflects our proven expertise in building secure, compliant, and innovative solutions that drive impact in the healthcare sector."
        ],
        "image": {
          "src": "company/award-clutch.webp",
          "width": 214,
          "height": 77,
          "presentation": "logo",
          "alt": ""
        },
        "tags": [
          "Healthcare",
          "Custom Software",
          "Compliance"
        ]
      },
      {
        "kind": "cta",
        "title": "Ready to turn ideas into reality?",
        "link": {
          "label": "Launch with us",
          "href": "https://www.kaz.com.bd/contact"
        }
      }
    ]
  },
  "career": {
    "title": "Career",
    "lead": "Build your career at Kaz Software with mentorship, real-world projects, and global exposure across engineering, design, and business roles.",
    "hero": {
      "src": "company/career-hero.webp",
      "width": 1344,
      "height": 840,
      "alt": ""
    },
    "blocks": [
      {
        "kind": "cards",
        "title": "Your journey starts here",
        "paragraphs": [
          "Our people are our greatest strength, and we are committed to helping every team member realize their full potential. At Kaz Software, growth is more than a buzzword — it’s a journey supported by learning, mentorship, and opportunities to explore new paths."
        ],
        "items": [
          {
            "title": "Software Development",
            "image": {
              "src": "company/career-role-1.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            },
            "paragraphs": []
          },
          {
            "title": "Design",
            "image": {
              "src": "company/career-role-2.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            },
            "paragraphs": []
          },
          {
            "title": "Project Management",
            "image": {
              "src": "company/career-role-3.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            },
            "paragraphs": []
          },
          {
            "title": "Technical Support",
            "image": {
              "src": "company/career-role-4.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            },
            "paragraphs": []
          },
          {
            "title": "Business Analysis",
            "image": {
              "src": "company/career-role-5.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            },
            "paragraphs": []
          }
        ]
      },
      {
        "kind": "cards",
        "title": "Career paths",
        "paragraphs": [],
        "items": [
          {
            "title": "Early Careers",
            "paragraphs": [
              "Your journey in the IT industry can begin with Kaz Software. We welcome students and fresh graduates through internships and entry-level opportunities designed to give you real project experience. With guidance from senior engineers and exposure to modern technologies, you can kickstart your career and grow into a full-time role."
            ]
          },
          {
            "title": "Experienced Professionals",
            "paragraphs": [
              "At Kaz, professional growth is both vertical and horizontal. Our team members are encouraged to deepen their expertise in chosen technologies or explore new domains altogether. Whether you want to lead teams, switch specializations, or broaden your skills, we provide the environment and support to make it happen."
            ]
          }
        ]
      },
      {
        "kind": "feature",
        "title": "Our alumni",
        "paragraphs": [
          "Former Kaz Software team members now accelerate growth at some of the world’s top companies—finance, big tech, media, and beyond. Their journeys are a reflection of the opportunities and challenges they first embraced with us."
        ],
        "image": {
          "src": "company/career-alumni.webp",
          "width": 1080,
          "height": 133,
          "presentation": "logo",
          "alt": "Selection of companies where Kaz Software alumni work"
        }
      },
      {
        "kind": "quotes",
        "title": "What our employees say",
        "paragraphs": [
          "We believe great software is built by great people. At Kaz Software, we focus on creating an environment where engineers, designers, and business leaders feel motivated, trusted, and empowered to do their best work."
        ],
        "items": [
          {
            "quote": "At Kaz, I’ve had the chance to work on challenging projects that pushed me to grow as both an engineer and a teammate. The culture here is about trust and responsibility, and that makes every project feel rewarding.",
            "name": "H. Robin",
            "role": "Senior Software Engineer"
          },
          {
            "quote": "Joining Kaz was my first step into a large software company, and it’s been a huge learning curve. I’ve gained not only professional skills but also personal confidence by working with supportive colleagues who know teamwork is the real key to success.",
            "name": "Z. Hayat",
            "role": "UI/UX Specialist"
          },
          {
            "quote": "Working in business development at Kaz has given me exposure to clients across APAC and beyond. The flexibility here means I can bring my best ideas forward, and the trust placed in younger professionals is what makes this company stand out.",
            "name": "T. Kamal",
            "role": "Offshore Business Development, APAC"
          }
        ]
      },
      {
        "kind": "cards",
        "title": "Life at Kaz",
        "paragraphs": [],
        "items": [
          {
            "title": "কাজে একদিন - এপিসোড ০ - এটলাস্ট অ্যাডাল্ট! শুভ ১৮তম জন্মদিন কাজ",
            "paragraphs": [],
            "image": {
              "src": "company/career-video-2.webp",
              "width": 1080,
              "height": 608,
              "alt": ""
            },
            "link": {
              "label": "Watch on YouTube",
              "href": "https://www.youtube.com/watch?v=6hBjo7oU08M"
            }
          },
          {
            "title": "কাজে একদিন - এপিসোড ২ - ডিভাইসের মারপ্যাঁচ",
            "paragraphs": [],
            "image": {
              "src": "company/career-video-3.webp",
              "width": 1080,
              "height": 608,
              "alt": ""
            },
            "link": {
              "label": "Watch on YouTube",
              "href": "https://www.youtube.com/watch?v=meehwKxRQio"
            }
          },
          {
            "title": "কাজে একদিন - এপিসোড ১ - ডিজাইনে গন্ডগোল",
            "paragraphs": [],
            "image": {
              "src": "company/career-video-4.webp",
              "width": 1080,
              "height": 608,
              "alt": ""
            },
            "link": {
              "label": "Watch on YouTube",
              "href": "https://www.youtube.com/watch?v=qxCg-Jmcjx4"
            }
          },
          {
            "title": "কাজে একদিন - এপিসোড ৩ - ডিভাইসের মারপ্যাঁচ",
            "paragraphs": [],
            "image": {
              "src": "company/career-video-5.webp",
              "width": 1080,
              "height": 608,
              "alt": ""
            },
            "link": {
              "label": "Watch on YouTube",
              "href": "https://www.youtube.com/watch?v=vlDpnOYKPHI"
            }
          }
        ]
      },
      {
        "kind": "metrics",
        "title": "Global delivery",
        "paragraphs": [
          "Kaz Software delivers software engineering and consulting services to clients in 20+ countries across Asia, Europe, and North America. From our Dhaka headquarters, we combine local expertise with global best practices to create reliable, innovative solutions."
        ],
        "subtitle": "Our talent pool",
        "items": [
          {
            "value": "35%",
            "label": "hold BS, MSc, or MBA degrees"
          },
          {
            "value": "82%",
            "label": "senior & mid-level specialists"
          },
          {
            "value": "40%",
            "label": "work with Kaz Software for more than 7 years"
          }
        ]
      },
      getStarted,
      differentiators,
      qualityManagement,
      {
        "kind": "feature",
        "title": "Current Openings",
        "paragraphs": [
          "Check the live careers page for the latest openings."
        ],
        "link": {
          "label": "View current openings",
          "href": "https://www.kaz.com.bd/company/career"
        }
      },
      mobileServices,
      {
        "kind": "feature",
        "title": "Career development days",
        "paragraphs": [
          "To support every team member in achieving their career and personal goals, we hold dedicated Career Development Days. During these sessions, resource managers gather peer and client feedback on your contributions and achievements. Together, you review progress, discuss challenges, and set clear goals for the year ahead — turning feedback into a practical growth plan."
        ],
        "image": {
          "src": "company/career-development.webp",
          "width": 720,
          "height": 465,
          "alt": ""
        }
      }
    ]
  },
  "why-us": {
    "title": "Why Us?",
    "lead": "Two decades of engineering excellence, transparent delivery, and adaptable engagement models supporting growth across global markets.",
    "hero": {
      "src": "company/why-us-hero.webp",
      "width": 1440,
      "height": 368,
      "alt": ""
    },
    "blocks": [
      {
        "kind": "feature",
        "title": "Why Choose Kaz Software?",
        "paragraphs": [
          "At Kaz Software, our focus is simple: we help businesses innovate, grow, and succeed through technology. From custom software solutions to consulting and system integration, our approach is built on a commitment to understanding your needs, delivering high-quality results, and maintaining long-term partnerships."
        ]
      },
      {
        "kind": "feature",
        "title": "Proven Track Record with Global Clients",
        "layout": "split",
        "paragraphs": [
          "Kaz Software has a 20-year legacy of delivering impactful, results-driven software solutions to companies around the globe. We’ve worked with startups to large enterprises across various industries, ensuring our solutions create lasting value for each client."
        ],
        "image": {
          "src": "company/why-track-record.webp",
          "width": 620,
          "height": 444,
          "alt": ""
        },
        "bullets": [
          "Over 200+ projects delivered successfully",
          "Diverse industry experience (e.g., finance, agritech, edtech)",
          "Long-term partnerships with high-profile clients",
          "Proven ability to scale and meet deadlines"
        ]
      },
      {
        "kind": "metrics",
        "title": "Global delivery",
        "paragraphs": [
          "Kaz Software delivers software engineering and consulting services to clients in 20+ countries across Asia, Europe, and North America. From our Dhaka headquarters, we combine local expertise with global best practices to create reliable, innovative solutions."
        ],
        "subtitle": "Our talent pool",
        "items": [
          {
            "value": "90%",
            "label": "hold BS, MSc, or MBA degrees"
          },
          {
            "value": "70%",
            "label": "senior & mid-level specialists"
          },
          {
            "value": "35%",
            "label": "of our team with 5+ years tenure"
          }
        ]
      },
      getStarted,
      qualityManagement,
      differentiators,
      {
        "kind": "feature",
        "title": "Technologies",
        "paragraphs": [
          "A full spectrum of modern technologies is used to build scalable, secure, and future-ready solutions. From frontend to backend, mobile to cloud, the focus is on proven stacks that support successful digital products."
        ],
        "image": {
          "src": "company/why-technologies.webp",
          "width": 1080,
          "height": 271,
          "presentation": "logo",
          "alt": ""
        }
      },
      {
        "kind": "cards",
        "title": "Software development methodologies",
        "paragraphs": [
          "At Kaz Software, we apply a variety of software development life cycle models, from structured to Agile, to ensure smooth delivery and maximum value for our clients."
        ],
        "items": [
          {
            "title": "Waterfall",
            "paragraphs": [
              "The development process moves through sequential phases, with each stage starting only after the previous one is complete. Waterfall is best for projects with strict requirements, fixed budgets, and clearly defined outcomes—such as compliance-driven or government systems.",
              "For example, we applied the Waterfall model while building an ERP module for a manufacturing client with strict audit requirements."
            ],
            "image": {
              "src": "company/methodology-1.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Scrum",
            "paragraphs": [
              "Scrum is one of the most widely used Agile frameworks at Kaz Software. Work is divided into short sprints, supported by constant communication with clients, ensuring flexibility, speed, and transparency. Teams adapt quickly, delivering incremental value every two to four weeks.",
              "Scrum proved effective when we delivered a healthcare application that required rapid iterations and continuous stakeholder feedback."
            ],
            "image": {
              "src": "company/methodology-2.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Kanban",
            "paragraphs": [
              "Kanban enables high mobility and continuous workflow. Tasks are visualized on boards and moved across stages, allowing our teams to adapt to changing priorities and release updates as they are ready. It’s ideal for dynamic projects with evolving requirements.",
              "We used Kanban to manage the roll-out of an eCommerce platform, ensuring continuous feature delivery without disrupting live operations."
            ],
            "image": {
              "src": "company/methodology-3.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          }
        ]
      },
      launchWithUs,
      {
        "kind": "feature",
        "title": "Industries & Verticals Served",
        "layout": "backdrop",
        "paragraphs": [
          "With a global footprint and proven delivery track record, Kaz Software serves a wide spectrum of industries—helping clients innovate, scale, and succeed. Our experience spans sectors from fast-growing startups to established enterprises, across continents and markets."
        ],
        "tags": [
          "Agritech",
          "Manufacturing",
          "eCommerce",
          "Healthcare",
          "NGO",
          "Startups",
          "Telecom",
          "Enterprise",
          "Edtech"
        ],
        "image": {
          "src": "company/why-us-industries.webp",
          "width": 720,
          "height": 517,
          "alt": ""
        }
      },
      mobileServices,
      {
        "kind": "cards",
        "title": "Pricing models",
        "paragraphs": [],
        "items": [
          {
            "title": "Time & Material",
            "paragraphs": [
              "In this model, you pay for the actual hours worked on your project, along with any agreed expenses. It’s well-suited for Agile development, where scope and priorities evolve over time. The flexibility allows you to scale the team size and adjust workloads as your project grows.",
              "A pay-as-you-go model where you’re billed for actual hours and effort, ideal for Agile projects with changing scope and shifting priorities."
            ],
            "image": {
              "src": "company/pricing-1.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          },
          {
            "title": "Dedicated Team",
            "paragraphs": [
              "This model gives you a hand-picked team of IT professionals working exclusively on your project. Engagement typically starts from part-time equivalents and can expand as needed. It’s the most effective choice for long-term projects, giving you the expertise you need without the overhead of managing in-house staff.",
              "A partnership model with a fully committed team working as an extension of your staff, giving you stability, expertise, and cost efficiency for long-term projects."
            ],
            "image": {
              "src": "company/pricing-2.webp",
              "width": 60,
              "height": 60,
              "presentation": "icon",
              "alt": ""
            }
          }
        ]
      },
      quickFacts
    ]
  }
} satisfies Record<string, CompanyContent>;

export type CompanyPageId = keyof typeof companyContent;

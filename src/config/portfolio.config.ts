export const portfolioConfig = {
  // Basic Information
  name: "Abdullah Al Abid",
  title: "Information Security Engineer",
  description:
    "Information Security Engineer focused on application and infrastructure security",
  location: "Dhaka, Bangladesh",

  // Contact Information
  email: "abdullah.abid.se@gmail.com", //

  // Social Media Links
  socialLinks: {
    facebook: "https://www.facebook.com/abdullahal.abid.12/",
    twitter: "https://x.com/abid_0306",
    linkedin: "https://www.linkedin.com/in/alabid/",
    github: "https://github.com/abid0-07", // Assuming this is the GitHub link
  },

  // SEO Information
  seo: {
    url: "https://portfolio-abid0-07s-projects.vercel.app/", // This will be your actual Vercel URL
    twitterHandle: "@abid_0306",
    keywords: [
      "Abdullah Al Abid",
      "abdullah al abid",
      "abid",
      "information security engineer",
      "cybersecurity",
      "application security",
      "vulnerability management",
      "vapt",
      "penetration testing",
      "mobile application security",
      "detection engineering",
      "siem",
      "threat hunting",
      "grc",
      "nagad",
      "bangladesh cybersecurity",
      "dhaka",
      "university of dhaka",
      "daffodil international university",
      "security portfolio",
      "abdullah abid portfolio",
      "@abid_0306",
      "github.com/abid0-07",
    ],
    authors: [
      {
        name: "Abdullah Al Abid",
        url: "https://github.com/abid0-07",
      },
    ],
  },

  // About Information
  about: {
    bio: "I'm Abdullah Al Abid, an Information Security Engineer at Nagad Limited with hands-on experience in vulnerability management, web and mobile application security, security monitoring, and governance, risk and compliance. I combine a software engineering background with offensive and defensive security skills to build, harden and test resilient systems. Outside work, I build detection and adversary-emulation labs with Wazuh, Suricata, Splunk and the ELK stack, and I'm pursuing a Professional M.Sc. in Information & Cybersecurity at Dhaka University.",
    hobbies: [
      "Coding",
      "Playing Video Games",
      "Watching Anime",
      "Reading Tech Blogs",
      "Reading Books",
      "Learning New Tech",
    ],
    personalInfo: {
      language: "English, Bengali",
      nationality: "Bangladeshi",
      gender: "Male",
    },
  },

  // Skills and Roles
  skills: {
    roles: [
      "Application Security",
      "Vulnerability Management",
      "Detection Engineering",
      "Threat Hunter",
      "Offensive Security Enthusiast",
      "GRC Practitioner",
    ],

    securityTools: [
      { name: "Appknox" },
      { name: "MobSF" },
      { name: "Nessus" },
      { name: "Acunetix" },
      { name: "Burp Suite" },
      { name: "Kali Linux" },
      { name: "Metasploit" },
      { name: "Wireshark" },
      { name: "Nmap" },
      { name: "Splunk" },
      { name: "Wazuh" },
      { name: "Autopsy" },
      { name: "Atomic Red Team" },
    ],
    scripting: [{ name: "Python" }, { name: "Bash" }, { name: "JavaScript" }],
    infrastructure: [
      { name: "Linux Hardening" },
      { name: "Windows Hardening" },
      { name: "IDS/IPS" },
      { name: "iptables" },
    ],
    methodologies: [
      { name: "OWASP Top 10" },
      { name: "CVSS" },
      { name: "NIST CSF" },
      { name: "Threat Modeling" },
      { name: "MITRE ATT&CK" },
      { name: "ISO 27001" },
    ],
    // Technical Skills
    programmingLanguages: [
      {
        name: "TypeScript",
      },
      {
        name: "C++",
      },
      {
        name: "C#",
      },
      {
        name: "Java",
      },
    ],
    frameworks: [
      {
        name: "React",
      },
      {
        name: "Next.js",
      },
      {
        name: "Node.js",
      },
      {
        name: ".NET Core",
      },
      {
        name: "Tailwind CSS",
      },
      {
        name: "Bootstrap",
      },
      {
        name: "Material UI",
      },
    ],
    tools: [
      {
        name: "Git",
      },
      {
        name: "GitHub",
      },
      {
        name: "Tortoise Git",
      },
      {
        name: "VS Code",
      },
      {
        name: "Prisma",
      },
      {
        name: "MongoDB",
      },
      {
        name: "PostgreSQL",
      },
      {
        name: "Postman",
      },
    ],
    ml: [
      {
        name: "TensorFlow",
      },
      {
        name: "Keras",
      },
      {
        name: "Anaconda",
      },
      {
        name: "Jupyter",
      },
      {
        name: "Kaggle",
      },
      {
        name: "Power BI",
      },
      {
        name: "Looker Studio",
      },
      {
        name: "Google Colab",
      },
    ],
  },

  // Education Information
  education: [
    {
      degree: "Professional M.Sc. in Information & Cybersecurity",
      institution: "University of Dhaka",
      location: "Dhaka, Bangladesh",
      period: "February 2026 - August 2027",
      description:
        "During my postgraduate study in information and cybersecurity, I have gained knowledge on Communication & Networking Protocols, Information System Security, Software Security, Network Security, Digital forensics, Privacy & Ethics, Information Security Management and Cloud Security.",
    },
    {
      degree: "Bachelor of Software Engineering",
      institution: "Daffodil International University",
      location: "Daffodil Smart City, Birulia, Savar, Dhaka, Bangladesh",
      period: "September 2021 - August 2025",
      description: `During my undergraduate studies, I built a strong foundation in software development, system design, and data-driven problem-solving.
      My coursework covered key subjects such as Data Structures & Algorithms, Object-Oriented Programming, Databases, Web Application Development, Design Pattern, Software Architecture & Design, Artificial Intelligence, Software Quality Assurance & Testing, Software Project Management & Documentation, 
      Machine Learning, Human-Computer Interaction, and Data Mining.
      Throughout the program, I worked on real-world projects, research activities, and team-based software development, gaining hands-on experience in building scalable and user-focused applications.`,
    },
  ],

  experience: [
    {
      company: "Nagad Limited",
      position: "Executive - Information Security",
      period: "September 2025 – Present",
      highlights: [
        "Vulnerability Management: deployed VA agents across endpoints and servers, ran scheduled Nessus scans, and validated remediation by CVSS severity and business impact.",
        "Mobile & Web AppSec: ran static and dynamic assessments of Android/iOS apps with Appknox and MobSF, and coordinated VAPT for enterprise web systems.",
        "Hardening & Migration: applied baseline OS hardening on RHEL 9 and Windows 11, and supported the DFS migration while preserving access controls and data integrity.",
        "Firewall & Monitoring: monitored Cisco and Palo Alto firewalls and log analytics, reducing MTTD through alert triage and correlation.",
        "Digital Risk Protection: used CTM360 to monitor the external attack surface, brand impersonation, fraudulent domains and rogue apps, driving takedowns.",
        "GRC: maintained security policies, SOPs and standards, and ran third-party risk assessments and user access reviews.",
      ],
    },
  ],

  research: [
    {
      title: "Fundamentals of Machine Learning in Neurology",
      author: "Md Rittique Alam & Abdullah Al Abid ",
      year: "01 November 2025",
      tags: [
        "Machine Learning",
        "Motor neuron disease",
        "Neurological models",
        "Neurology",
        "Neurological Disorders",
        "Predictive medicine",
      ],
      link: "https://link.springer.com/chapter/10.1007/978-3-032-04315-3_2#chapter-info",
    },
  ],

  // Certificates Information
  certificates: [
    {
      title: "Cyber Security 101",
      issuer: "TryHackMe",
      issueDate: "December 2025",
      description:
        "Comprehensive multi-course series from basic to advanced concepts of cyber security, including blue team and red-team work process and these team work together.",
      credentialUrl:
        "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-WNRS94PH40.pdf",
      skills: [
        "Networking & Protocol Analysis",
        "OS Fundamentals",
        "Command Line Usage",
        "Cryptography",
        "Web Application Security",
        "Exploitation & Tooling",
        "Security Operations",
        "Security Solutions & Tools",
        "Digital Forensics & Malware Analysis",
        "Credential Security",
      ],
    },
    {
      title: "Web Fundamentals",
      issuer: "TryHackMe",
      issueDate: "January 2026",
      description:
        "Comprehensive multi-course series with basic to advanced concepts of website fundamentals. This includes how websites works, how they are structured and where the vulnerability usually occurs.",
      credentialUrl:
        "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-IWVGZQGBJI.pdf",
      skills: [
        "DNS",
        "Content Discovery",
        "Subdomain Enumeration",
        "IDOR",
        "File Inclusion",
        "SSRF",
        "XSS",
        "Race Condition",
        "Burp Suite",
        " OWASP Top 10",
      ],
    },
    {
      title: "Jr Penetration Tester",
      issuer: "TryHackMe",
      issueDate: "January 2026",
      description:
        "Comprehensive multi-course series for basic to advanced concepts of penetration testing and vulnerability assessment.",
      credentialUrl:
        "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-F08DO2O50Q.pdf",
      skills: [
        "Penetration Testing Methodology",
        "Web Application Penetration Testing",
        "Burp Suite",
        "Network Security & Reconnaissance",
        "Vulnerability Research",
        "Metasploit Framework",
        "Privilege Escalation",
      ],
    },
    {
      title: "Web Application Pentesting",
      issuer: "TryHackMe",
      issueDate: "", // TODO: add the date shown on the certificate
      description:
        "Hands-on learning path covering manual web application penetration testing, from authentication flaws to server-side and client-side attacks, using Burp Suite throughout.",
      credentialUrl:
        "https://tryhackme-certificates.s3-eu-west-1.amazonaws.com/THM-I4ABDG2RF5.pdf",
      skills: [
        "Web Application Penetration Testing",
        "Burp Suite",
        "Authentication Attacks",
        "Injection Attacks",
        "Server-Side Attacks",
        "Client-Side Attacks",
        "OWASP Top 10",
      ],
    },
    {
      title: "Cyber Security & Ethical Hacking",
      issuer: "Ostad",
      issueDate: "", // TODO: add the date shown on the certificate
      description:
        "Instructor-led course on the foundations of cyber security and ethical hacking, covering reconnaissance, vulnerability assessment and exploitation techniques.",
      credentialUrl:
        "https://drive.google.com/file/d/1mEMONqTNvUQJETW_IsqzBL728tfAYOkV/view?usp=sharing",
      skills: [
        "Ethical Hacking",
        "Reconnaissance",
        "Vulnerability Assessment",
        "Exploitation",
        "Kali Linux",
      ],
    },
    {
      title: "IBM Data Science",
      issuer: "IBM",
      issueDate: "2023",
      description:
        "Completed comprehensive professional course of 10 courses with a capstone project involving real-world data science applications and analysis.",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/professional-cert/PGETC7752RBN",
      skills: [
        "Data Science",
        "Python",
        "Data Visualization",
        "Data Analysis",
        "SQL",
        "Machine Learning",
      ],
    },
    {
      title: "IBM Data Analyst",
      issuer: "IBM",
      issueDate: "2024",
      description:
        "Comprehensive program with 9 courses covering data analysis techniques, visualization, and business intelligence.",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/professional-cert/5JS2789LJBUE",
      skills: [
        "Data Analysis",
        "SQL",
        "Python",
        "Power BI",
        "Excel",
        "Cognos Analytics",
        "Data Visualization",
      ],
    },
    {
      title: "Machine Learning",
      issuer: "DeepLearning.ai",
      issueDate: "2024",
      description:
        "Comprehensive course covering Supervised Learning, Unsupervised Learning, and Reinforcement Learning.",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/54PSPZMDV9TF",
      skills: [
        "Python",
        "Supervised ML Algorithms",
        "Unsupervised ML Algorithms",
        "Reinforcement Learning",
      ],
    },
    {
      title: "Deep Learning",
      issuer: "DeepLearning.ai",
      issueDate: "2024",
      description:
        "Comprehensive course covering Neural Networks, Convolutional Neural Networks, Recurrent Neural Networks, Generative Adversarial Network and optimization.",
      credentialUrl:
        "https://www.coursera.org/account/accomplishments/specialization/L2MF2U97QZCN",
      skills: ["Neural Network", "Optimization"],
    },

    // {
    //   title: "Full Stack Developer",
    //   issuer: "Microsoft",
    //   issueDate: "Ongoing",
    //   description:
    //     "Comprehensive course basic to advanced concepts of full stack development, including front-end and back-end technologies in C# and ASP.NET.",
    //   credentialUrl:
    //     "https://university.mongodb.com/course_completion/your-certificate-id",
    //   skills: [
    //     "C#",
    //     "ASP.NET",
    //     "Blazor",
    //     "Database",
    //     "Optimization",
    //     "Scalability",
    //     "Data Structure",
    //     "Algorithms",
    //     "Deployment",
    //     "DevOps",
    //   ],
    // },
    // {
    //   title: "IBM Full-Stack JavaScript Developer Professional Certificate",
    //   issuer: "IBM",
    //   issueDate: "Ongoing",
    //   description:
    //     "full-stack development skills like React, Node.js, and DevOps to build and deploy cloud-native applications",
    //   credentialUrl:
    //     "https://university.mongodb.com/course_completion/your-certificate-id",
    //   skills: [
    //     "React",
    //     "JavaScript",
    //     "Node.js",
    //     "DevOps",
    //     "Docker",
    //     "Kubernetes",
    //     "NoSQL",
    //   ],
    // },
  ],

  // Projects Information
  projects: [
    {
      title: "DLP & Threat Detection Lab",
      period: "Ongoing",
      description:
        "Multi-VM enterprise simulation with Wazuh and Suricata, custom PCRE-based DLP signatures for PII and card-pattern exfiltration, and FIM feeding a unified SOC dashboard.",
      tags: ["Wazuh", "Suricata", "Linux", "VirtualBox"],
      link: "",
    },
    {
      title: "Insider Threat & Data Exfiltration Forensics",
      period: "Nov 2026",
      description:
        "Dead-box investigation of a Windows 7 E01 image in Autopsy, tracing IP theft via Google Drive, USB and CD-R, and identifying anti-forensic wiping.",
      tags: ["Autopsy", "Windows Registry", "OST Analysis"],
      link: "",
    },
    {
      title: "Adversary Emulation & SIEM Detection Lab",
      period: "May 2026",
      description:
        "Purple-team lab with Splunk and Sysmon; Atomic Red Team scenarios mapped to MITRE ATT&CK with custom SPL detections.",
      tags: ["Splunk", "Sysmon", "Atomic Red Team", "MITRE ATT&CK"],
      link: "https://github.com/abid0-07/splunk-log-analysis",
    },
    {
      title: "Endpoint Threat Detection Lab",
      period: "May 2026",
      description:
        "Custom Wazuh XML rules mapped to T1055 and T1547.001, plus ClickFix and Startup-folder persistence simulations.",
      tags: ["Wazuh", "Sysmon", "Kali Linux"],
      link: "",
    },
    {
      title: "Network Intrusion Detection & IR Lab",
      period: "May 2026",
      description:
        "Custom Suricata rules for RedLine Stealer C2 and SYN floods, a Filebeat to Elasticsearch/Kibana pipeline, and logged iptables containment.",
      tags: ["Suricata", "ELK", "iptables"],
      link: "",
    },
    {
      title: "Offensive Security & VA Lab",
      period: "Dec 2025",
      description:
        "Segmented host-only lab; BlueKeep (CVE-2019-0708) exploitation via Metasploit, web and Linux pentests, and CVSS-rated Nessus/Acunetix reports.",
      tags: ["Metasploit", "Nmap", "Nessus", "Burp Suite"],
      link: "https://github.com/abid0-07/home-lab-setup",
    },

    {
      title: "Online Shop",
      description:
        "A minimal online shop app with product listing, cart, and checkout features.",
      tags: ["Node.js", "Express", "MongoDB"],
      link: "https://github.com/abid0-07/online-shop",
    },
    {
      title: "Utshobkotha",
      description:
        "An event management platform for organizing and managing events.",
      tags: ["Next.js", "Tailwind CSS"],
      link: "https://github.com/abid0-07/utshobkotha",
    },
    {
      title: "Data Science Project",
      description:
        "Collected data from online sources and performed data analysis.",
      tags: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
      link: "https://github.com/abid0-07/Applied-Data-Science-Capston-Project",
    },
    {
      title: "Job Posting Analysis",
      description:
        "Collected data from job posting websites and performed analysis.",
      tags: ["Python", "Pandas", "NumPy", "Looker Studio"],
      link: "https://github.com/abid0-07/IBM-data-analyst",
    },
  ],

  // More Links Information
  moreLinks: [
    
    {
      title: "Hashnode",
      description:
        "I write blogs on web development,machine learning trending tech stacks or javascript guide or tips in Hashnode",
      link: "https://hashnode.com/@abdullahalabid",
    },
   
    {
      title: "Daily.Dev",
      description: "I am also the member of Daily Dev squads.",
      link: "https://app.daily.dev/abdullahalabid",
    },
  ],

  
};

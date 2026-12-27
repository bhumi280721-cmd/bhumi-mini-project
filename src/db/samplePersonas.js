import portraitPriya from "../Assets/portrait-priya.jpg";
import portraitArjun from "../Assets/portrait-arjun.jpg";

export const SAMPLE_PERSONAS = [
  {
    id: "swe",
    personaLabel: "Rohan Kulkarni • Full-Stack Software Engineer",
    industry: "Tech & Engineering",
    personalData: {
      profileImage: portraitArjun,
      name: "Rohan Kulkarni",
      profile: "Software Engineer | linkedin.com/in/rohankulkarni | github.com/rohan-k",
      summary:
        "Full-Stack Software Engineer with 2+ years of experience building scalable React and Node.js web platforms. Reduced checkout API latency by 38% and maintained 99.95% uptime across production microservices.",
      address: "Pune, Maharashtra, India",
      phone: "+91 98234 56789",
      email: "rohan.kulkarni@example.com",
      skill: "JavaScript, TypeScript, React, Node.js, Express, PostgreSQL, Redis, Docker, AWS EC2, REST APIs, Git, Jest",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Tech in Computer Engineering — Pune Institute of Computer Technology",
        eTitle2: "Higher Secondary (12th Science) — Fergusson College, Pune",
      },
      educationDesc: {
        eDescription1: "2019 - 2023 (Completed), CGPA: 9.04 / 10, Data Structures & DBMS & OS",
        eDescription2: "2017 - 2019, Percentage: 93.4%",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Software Engineer — FinStack Payments (Full-time)",
        wTitle2: "Software Engineering Intern — CloudPulse Technologies",
      },
      workDesc: {
        wDescription1:
          "Jul 2023 - Present, Built real-time merchant settlement dashboards in React & TypeScript serving 18k+ daily users, Optimized PostgreSQL queries and Redis caching cutting P95 API latency by 38%",
        wDescription2:
          "Jan 2023 - Jun 2023, Developed automated webhook retry queues using Node.js and BullMQ, Reduced failed payment alert noise by 45%",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "FinTrack — Personal Expense & GST Ledger",
        pTitle2: "CodeCollab — Real-Time Pair Programming Editor",
      },
      projectDesc: {
        pDescription1: "Double-entry ledger engine with CSV bank reconciliation, Deployed on AWS supporting 600+ beta users",
        pDescription2: "Operational-transform collaborative editing via Socket.io, Sandboxed Docker execution in 1.2s",
      },
    },
    awardData: {
      awards: "AWS Certified Developer – Associate (2024), Smart India Hackathon Finalist (2022), PICT IEEE Coding Cup Winner",
    },
  },
  {
    id: "ux",
    personaLabel: "Priya Nair • Senior Product & UX Designer",
    industry: "Creative & Design",
    personalData: {
      profileImage: portraitPriya,
      name: "Priya Nair",
      profile: "Senior Product Designer | behance.net/priyanair | linkedin.com/in/priyanair-ux",
      summary:
        "Product Designer with 4+ years working on B2B SaaS and mobile payment apps. Built design systems used across 6 product teams, raising onboarding completion by 29% and checkout conversion by 22%.",
      address: "Bengaluru, Karnataka, India",
      phone: "+91 97412 88901",
      email: "priya.nair@example.com",
      skill: "Figma, Design Systems, User Research, Wireframing, Prototyping, Usability Testing, HTML/CSS, Accessibility (WCAG), Mixpanel",
    },
    educationData: {
      educationTitles: {
        eTitle1: "M.Des in Interaction Design — IDC School of Design, IIT Bombay",
        eTitle2: "B.Des in Communication Design — Symbiosis Institute of Design",
      },
      educationDesc: {
        eDescription1: "2019 - 2021, CPI: 9.1 / 10, Thesis on Accessible Voice Interfaces",
        eDescription2: "2015 - 2019, GPA: 3.85 / 4.0",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Senior Product Designer — PayFlow Digital",
        wTitle2: "Product Designer — ZestCart Commerce",
      },
      workDesc: {
        wDescription1:
          "Apr 2023 - Present, Architected 120+ accessible Figma components across web & iOS, Redesigned KYC flow lifting first-attempt approval from 64% to 89%",
        wDescription2:
          "Jul 2021 - Mar 2023, Conducted 45+ moderated usability sessions, Improved mobile checkout conversion by 22% across 300k shoppers",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "Aura UI — Open-Source WCAG AA Design System",
        pTitle2: "CarePulse — Telehealth Triage App Redesign",
      },
      projectDesc: {
        pDescription1: "Published Figma library with 2.4k+ community duplicates, Dark-mode semantic tokens",
        pDescription2: "Simplified booking from 7 screens to 3 steps, 94% task completion across 24 participants",
      },
    },
    awardData: {
      awards: "Red Dot Design Concept Shortlist (2023), Google UX Design Certificate, Speaker at DesignUp Bengaluru (2024)",
    },
  },
  {
    id: "ds",
    personaLabel: "Ananya Deshmukh • Lead Data Scientist",
    industry: "Data & AI",
    personalData: {
      profileImage: portraitPriya,
      name: "Ananya Deshmukh",
      profile: "Lead Data Scientist | M.Tech AI | kaggle.com/ananyad",
      summary:
        "Lead Data Scientist with 5+ years delivering predictive modeling, NLP pipelines, and demand forecasting solutions for retail and healthcare enterprises, generating ₹4.2 Cr in annual inventory savings.",
      address: "Hyderabad, Telangana, India",
      phone: "+91 98490 11223",
      email: "ananya.deshmukh@example.com",
      skill: "Python, PyTorch, Scikit-Learn, SQL, Apache Spark, LangChain, MLflow, BigQuery, Tableau, A/B Testing, Forecasting",
    },
    educationData: {
      educationTitles: {
        eTitle1: "M.Tech in Artificial Intelligence — IIIT Hyderabad",
        eTitle2: "B.E. in Computer Science — RV College of Engineering",
      },
      educationDesc: {
        eDescription1: "2018 - 2020, CGPA: 9.2 / 10, Published IEEE paper on Clinical NER",
        eDescription2: "2014 - 2018, First Class with Distinction (89.6%)",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Lead Data Scientist — RetailIQ Analytics",
        wTitle2: "Data Scientist — MedBridge Health Systems",
      },
      workDesc: {
        wDescription1:
          "May 2022 - Present, Built hierarchical LightGBM forecasting across 14k SKUs cutting stockouts by 31%, Mentored 5 ML engineers",
        wDescription2:
          "Jul 2020 - Apr 2022, Deployed NLP clinical triage classifier reducing manual review by 52%, Built Bayesian A/B testing framework",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "ChurnGuard — Real-Time Retention Engine",
        pTitle2: "DocuQuery — Enterprise RAG Knowledge Assistant",
      },
      projectDesc: {
        pDescription1: "Survival-analysis pipeline flagging at-risk accounts 45 days early, Lifted retention by 11%",
        pDescription2: "Indexed 80k internal SOPs via hybrid BM25 + dense retrieval, 92% groundedness score",
      },
    },
    awardData: {
      awards: "Kaggle Competitions Expert (2 Silver Medals), IEEE Co-Author (2020), RetailIQ Innovator of the Year (2023)",
    },
  },
  {
    id: "creative",
    personaLabel: "Kabir Verma • Creative Frontend & Motion Developer",
    industry: "Creative & Design",
    personalData: {
      profileImage: portraitArjun,
      name: "Kabir Verma",
      profile: "Creative Frontend Engineer | kabirverma.dev | github.com/kabir-motion",
      summary:
        "Creative Frontend Developer blending WebGL, Framer Motion, and accessible React architectures to craft high-converting interactive brand experiences and SaaS web applications.",
      address: "Mumbai, Maharashtra, India",
      phone: "+91 98190 44556",
      email: "kabir.verma@example.com",
      skill: "React, Next.js, Three.js, Framer Motion, GSAP, TypeScript, Tailwind CSS, Chakra UI, Figma, Vite",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Sc. in Information Technology — St. Xavier's College, Mumbai",
      },
      educationDesc: {
        eDescription1: "2020 - 2023, CGPA: 8.8 / 10, Web Lead at TechFest Media Committee",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Frontend & Motion Developer — PixelForge Studio",
        wTitle2: "UI Engineering Intern — NovaMedia Digital",
      },
      workDesc: {
        wDescription1:
          "Aug 2023 - Present, Built 3D product configurators in Three.js & React lifting demo requests by 44%, Achieved 98/100 mobile Lighthouse scores",
        wDescription2:
          "Jan 2023 - Jun 2023, Created animated landing blocks in Framer Motion & Tailwind, Cut page delivery time by 60%",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "SonicCanvas — Audio-Reactive WebGL Visualizer",
        pTitle2: "LaunchKit — Interactive SaaS Pricing Builder",
      },
      projectDesc: {
        pDescription1: "60fps WebGL shader visualizer using Web Audio API, 1.1k+ Product Hunt upvotes",
        pDescription2: "Drag-and-drop pricing comparison widget used by 350+ indie makers",
      },
    },
    awardData: {
      awards: "Awwwards Honorable Mention (2024), Winner — Mumbai Creative Tech Jam (2023)",
    },
  },
  {
    id: "devops",
    personaLabel: "Arjun Malhotra • Senior Cloud & DevOps Engineer",
    industry: "Tech & Engineering",
    personalData: {
      profileImage: portraitArjun,
      name: "Arjun Malhotra",
      profile: "Senior Cloud & DevOps Engineer | CKA | AWS Solutions Architect",
      summary:
        "Cloud & Site Reliability Engineer with 4+ years automating multi-region Kubernetes clusters, Terraform IaC pipelines, and zero-downtime CI/CD workflows—cutting cloud spend by 34% while sustaining 99.99% SLA.",
      address: "Gurugram, Haryana, India",
      phone: "+91 98112 77334",
      email: "arjun.malhotra@example.com",
      skill: "AWS, Kubernetes, Terraform, Docker, GitHub Actions, Prometheus, Grafana, Linux, Python, Go, Helm, Vault",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Tech in Electronics & Communication — Delhi Technological University (DTU)",
      },
      educationDesc: {
        eDescription1: "2017 - 2021, CGPA: 8.65 / 10, President — Linux Users Group DTU",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Senior DevOps Engineer — ScaleGrid Cloud",
        wTitle2: "Cloud Infrastructure Engineer — InfoPulse Systems",
      },
      workDesc: {
        wDescription1:
          "Jun 2023 - Present, Migrated 45 microservices to AWS EKS with Karpenter saving $18k/month, Cut MTTR from 42 mins to 9 mins",
        wDescription2:
          "Jul 2021 - May 2023, Standardized Terraform modules across 6 AWS accounts enforcing CIS baselines, Automated ArgoCD blue-green rollouts",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "KubeCostGuard — Idle Pod Reaper",
        pTitle2: "ZeroTrust-Bastion — Ephemeral SSH Portal",
      },
      projectDesc: {
        pDescription1: "Go controller scaling off-peak staging workloads, Cut non-prod cluster spend by 41%",
        pDescription2: "Short-lived OIDC certificate broker integrated with Slack approvals across 80+ servers",
      },
    },
    awardData: {
      awards: "Certified Kubernetes Administrator (CKA), AWS Solutions Architect – Professional, Terraform Associate",
    },
  },
  {
    id: "ba",
    personaLabel: "Vikramaditya Joshi • Business & Data Analyst",
    industry: "Business & Finance",
    personalData: {
      profileImage: portraitArjun,
      name: "Vikramaditya Joshi",
      profile: "Business & Data Analyst | SQL • Power BI • Python",
      summary:
        "Analytical Business & Data Analyst skilled in transforming raw operational datasets into executive Power BI dashboards and automated SQL reporting pipelines that drove 16% faster quarterly planning.",
      address: "Chennai, Tamil Nadu, India",
      phone: "+91 98401 33445",
      email: "vikram.joshi@example.com",
      skill: "SQL, Power BI, Tableau, Python (Pandas), Advanced Excel, BigQuery, Snowflake, JIRA, Agile Analytics",
    },
    educationData: {
      educationTitles: {
        eTitle1: "MBA in Business Analytics — Great Lakes Institute of Management",
        eTitle2: "B.Com (Hons.) — Loyola College, Chennai",
      },
      educationDesc: {
        eDescription1: "2022 - 2024, CGPA: 3.72 / 4.0, Dean's Merit List",
        eDescription2: "2019 - 2022, Percentage: 88.2%",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Business Data Analyst — SwiftLogistics India",
        wTitle2: "Analytics Intern — FinEdge Advisory",
      },
      workDesc: {
        wDescription1:
          "Jun 2024 - Present, Built executive Power BI suite tracking 12 regional hubs, Reduced last-mile fuel variance by 12%",
        wDescription2:
          "Apr 2023 - Jun 2023, Automated weekly cohort retention reports using Python and SQL saving 9 hours/week",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "SupplyChain Pulse — SLA Forecasting Dashboard",
        pTitle2: "SaaS Revenue Cohort & Unit Economics Model",
      },
      projectDesc: {
        pDescription1: "Analyzed 120k+ shipment records in BigQuery & DAX, 91% delivery forecast accuracy",
        pDescription2: "Built LTV/CAC sensitivity model across 4 subscription tiers",
      },
    },
    awardData: {
      awards: "Microsoft Power BI Data Analyst Associate (PL-300), Winner — National Business Analytics Challenge (2024)",
    },
  },
  {
    id: "finance",
    personaLabel: "Meera Krishnan • Investment Banking & Strategy Analyst",
    industry: "Business & Finance",
    personalData: {
      profileImage: portraitPriya,
      name: "Meera Krishnan",
      profile: "Investment Banking & Corporate Finance Analyst | CFA Level II",
      summary:
        "Finance and Strategy Analyst with 3+ years executing DCF valuations, M&A due diligence, and LBO models across mid-market SaaS and consumer transactions totaling ₹950 Cr+.",
      address: "Mumbai, Maharashtra, India",
      phone: "+91 98201 66778",
      email: "meera.krishnan@example.com",
      skill: "Financial Modeling, DCF Valuation, LBO, M&A Due Diligence, Bloomberg Terminal, Capital IQ, Excel VBA, Pitch Decks, IFRS",
    },
    educationData: {
      educationTitles: {
        eTitle1: "MBA (Finance) — Indian Institute of Management (IIM) Kozhikode",
        eTitle2: "B.A. (Hons.) Economics — Shri Ram College of Commerce (SRCC)",
      },
      educationDesc: {
        eDescription1: "2020 - 2022, Top 10% of Cohort, President — Finance & Investment Club",
        eDescription2: "2017 - 2020, CGPA: 9.15 / 10",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Associate — Meridian Capital Advisors",
        wTitle2: "Financial Analyst — Apex Corporate Advisory",
      },
      workDesc: {
        wDescription1:
          "May 2022 - Present, Led 3-statement & DCF valuation models for 4 Series-B/C tech raises, Authored investor pitch books closing ₹420 Cr deal flow",
        wDescription2:
          "Jul 2020 - Apr 2022, Conducted comparable-company benchmarking and sensitivity analysis across 18 consumer brands",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "EV Battery Supply-Chain M&A Target Screening",
        pTitle2: "Automated Portfolio Risk & VaR Dashboard (Python + Excel)",
      },
      projectDesc: {
        pDescription1: "Evaluated 30+ domestic suppliers on EBITDA margins and capex intensity",
        pDescription2: "Monte Carlo simulation across NIFTY-50 equity baskets",
      },
    },
    awardData: {
      awards: "CFA Level II Cleared (Top 10% Band), National Finalist — CFA Institute Research Challenge",
    },
  },
  {
    id: "marketing",
    personaLabel: "Rhea Chatterjee • Growth & Digital Marketing Lead",
    industry: "Marketing & Growth",
    personalData: {
      profileImage: portraitPriya,
      name: "Rhea Chatterjee",
      profile: "Growth Marketing Lead | Performance • SEO • Lifecycle CRM",
      summary:
        "Growth Marketer with 4 years managing B2C and SaaS acquisition funnels. Oversaw ₹1.8 Cr/year in paid media, reducing CAC by 27% while growing organic search traffic 3.2x.",
      address: "Kolkata, West Bengal, India",
      phone: "+91 98301 55443",
      email: "rhea.chatterjee@example.com",
      skill: "Google Ads, Meta Ads, Technical SEO, HubSpot, GA4, Mixpanel, Copywriting, Email Automation, CRO, Ahrefs",
    },
    educationData: {
      educationTitles: {
        eTitle1: "PGDM in Marketing — MICA Ahmedabad",
        eTitle2: "B.B.A. — St. Xavier's University, Kolkata",
      },
      educationDesc: {
        eDescription1: "2019 - 2021, CGPA: 3.68 / 4.0",
        eDescription2: "2016 - 2019, First Class Honours",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Growth Marketing Manager — BrightLearn EdTech",
        wTitle2: "Performance Marketing Specialist — UrbanNest D2C",
      },
      workDesc: {
        wDescription1:
          "Mar 2023 - Present, Scaled monthly qualified leads from 12k to 39k at 27% lower CAC, Launched HubSpot drip funnels lifting trial-to-paid by 19%",
        wDescription2:
          "Jun 2021 - Feb 2023, Managed Meta & Google Shopping ROAS at 4.3x across 180+ SKUs",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "Zero-to-100k Organic Content Engine",
        pTitle2: "Landing Page CRO Experimentation Sprint",
      },
      projectDesc: {
        pDescription1: "Built programmatic SEO topic clusters ranking 140+ keywords in top 3 positions",
        pDescription2: "Executed 18 A/B headline & pricing tests raising signups by 24%",
      },
    },
    awardData: {
      awards: "Google Ads Search & Analytics Certified, HubSpot Inbound Marketing Certified",
    },
  },
  {
    id: "mech",
    personaLabel: "Siddharth Rao • Mechanical & Robotics Engineer",
    industry: "Tech & Engineering",
    personalData: {
      profileImage: portraitArjun,
      name: "Siddharth Rao",
      profile: "Mechanical & Robotics Engineer | SolidWorks • ROS2 • FEA",
      summary:
        "Hands-on Mechanical & Mechatronics Engineer specializing in autonomous mobile robot chassis design, ANSYS thermal/structural FEA, and rapid CNC/3D prototyping.",
      address: "Pune, Maharashtra, India",
      phone: "+91 98225 77889",
      email: "siddharth.rao@example.com",
      skill: "SolidWorks, AutoCAD, ANSYS Fluent, ROS2, MATLAB, Python, GD&T, 3D Printing, CNC Machining, PLC Basics",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Tech in Mechanical Engineering — COEP Technological University",
      },
      educationDesc: {
        eDescription1: "2020 - 2024, CGPA: 8.75 / 10, Captain — ROBOCON Team",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Robotics Mechanical Engineer — AutoBotics Logistics",
        wTitle2: "CAD Engineering Intern — Bharat Precision Gears",
      },
      workDesc: {
        wDescription1:
          "Jul 2024 - Present, Designed lightweight 6061-T6 aluminum AMR frame reducing weight by 19% while passing 1.5x payload safety factor",
        wDescription2:
          "May 2023 - Jul 2023, Modeled 25+ tolerance-checked gear assemblies in SolidWorks cutting prototyping rework by 30%",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "Autonomous Warehouse LiDAR Rover (ROS2 + SolidWorks)",
        pTitle2: "EV Battery Pack Liquid Cold-Plate Thermal Optimization",
      },
      projectDesc: {
        pDescription1: "Built differential-drive SLAM rover navigating dynamic aisles at 1.4 m/s",
        pDescription2: "ANSYS Fluent simulation lowering peak cell temperature by 7.4°C",
      },
    },
    awardData: {
      awards: "ABU Robocon India Top-8 Finalist (2023), Certified SolidWorks Professional (CSWP)",
    },
  },
  {
    id: "cyber",
    personaLabel: "Devansh Tiwari • Cybersecurity & SOC Analyst",
    industry: "Tech & Engineering",
    personalData: {
      profileImage: portraitArjun,
      name: "Devansh Tiwari",
      profile: "Cybersecurity Engineer | CompTIA Security+ • CEH • SIEM",
      summary:
        "Security Operations & Application Security Engineer experienced in Splunk SIEM threat hunting, OWASP Top-10 penetration testing, and automated cloud vulnerability remediation.",
      address: "Noida, Uttar Pradesh, India",
      phone: "+91 98180 22334",
      email: "devansh.tiwari@example.com",
      skill: "Splunk, Wireshark, Burp Suite, Nmap, OWASP, Python, AWS Security Hub, CrowdStrike, Linux, Incident Response",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Tech in Information Security — VIT Vellore",
      },
      educationDesc: {
        eDescription1: "2019 - 2023, CGPA: 8.82 / 10",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Security Analyst — ShieldNet Cyber Defense",
        wTitle2: "AppSec Intern — PaySecure Systems",
      },
      workDesc: {
        wDescription1:
          "Aug 2023 - Present, Triaged 150+ weekly SIEM alerts and authored 24 Splunk correlation rules cutting false positives by 35%",
        wDescription2:
          "Jan 2023 - Jun 2023, Executed dynamic OWASP API security scans identifying and patching 14 critical IDOR/XSS bugs",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "AutoSOAR — Phishing Email Triage Playbook",
        pTitle2: "CloudAudit — AWS IAM Least-Privilege Scanner",
      },
      projectDesc: {
        pDescription1: "Python + VirusTotal integration cutting SOC email investigation time by 65%",
        pDescription2: "CLI tool flagging wildcard IAM policies across multi-account environments",
      },
    },
    awardData: {
      awards: "CompTIA Security+ (SY0-701), TryHackMe Top 2% Global Rank, Bugcrowd Hall of Fame (2024)",
    },
  },
  {
    id: "healthcare",
    personaLabel: "Dr. Kavya Iyer • Clinical Research & Healthcare Analyst",
    industry: "Healthcare & Science",
    personalData: {
      profileImage: portraitPriya,
      name: "Dr. Kavya Iyer",
      profile: "Clinical Research Coordinator | Pharm.D • Biostats • ICH-GCP",
      summary:
        "Clinical Research Specialist with 3+ years coordinating Phase II/III oncology trials, EDC data validation, and regulatory submissions under ICH-GCP and CDSCO compliance.",
      address: "Chennai, Tamil Nadu, India",
      phone: "+91 98409 88776",
      email: "kavya.iyer@example.com",
      skill: "ICH-GCP, Clinical Trials (Phase II/III), REDCap, Medidata Rave, SAS Basics, SPSS, Pharmacovigilance, Medical Writing",
    },
    educationData: {
      educationTitles: {
        eTitle1: "Pharm.D (Doctor of Pharmacy) — Manipal College of Pharmaceutical Sciences",
      },
      educationDesc: {
        eDescription1: "2016 - 2022, Distinction (84%), Clinical Clerkship at Kasturba Hospital",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Clinical Research Coordinator — Apollo Clinical Trials Unit",
        wTitle2: "Drug Safety Associate — BioVeda CRO",
      },
      workDesc: {
        wDescription1:
          "Jul 2022 - Present, Managed 42 enrolled trial patients with 99% protocol adherence and zero major audit findings",
        wDescription2:
          "Jan 2022 - Jun 2022, Authored 60+ ICSR adverse-event narratives meeting strict 15-day regulatory timelines",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "Antibiotic Stewardship Audit in ICU Wards",
        pTitle2: "Patient Adherence Tele-Followup Protocol",
      },
      projectDesc: {
        pDescription1: "Retrospective study across 240 admissions reducing redundant prescriptions by 18%",
        pDescription2: "Structured SMS reminder workflow improving follow-up attendance by 26%",
      },
    },
    awardData: {
      awards: "NIDA Good Clinical Practice Certified, Published in Indian Journal of Pharmacy Practice",
    },
  },
  {
    id: "fresher",
    personaLabel: "Ishaan Kulkarni • Final-Year CSE Fresher",
    industry: "Fresher & Campus",
    personalData: {
      profileImage: portraitArjun,
      name: "Ishaan Kulkarni",
      profile: "B.Tech CSE Final-Year Student | Java • React • DSA (450+ LeetCode)",
      summary:
        "Enthusiastic final-year Computer Science undergraduate with strong foundations in Data Structures, OOP, and full-stack MERN development. Seeking an entry-level Software Developer role.",
      address: "Nagpur, Maharashtra, India",
      phone: "+91 97654 12340",
      email: "ishaan.kulkarni@example.com",
      skill: "Java, Python, C++, React, MongoDB, Express, Node.js, MySQL, Git, Linux, Problem Solving",
    },
    educationData: {
      educationTitles: {
        eTitle1: "B.Tech in Computer Science & Engineering — VNIT Nagpur",
        eTitle2: "12th HSC — Shivaji Science College, Nagpur",
      },
      educationDesc: {
        eDescription1: "2022 - 2026 (Pursuing), CGPA: 8.62 / 10",
        eDescription2: "2020 - 2022, Percentage: 94.8%",
      },
    },
    workData: {
      workTitles: {
        wTitle1: "Summer Software Intern — FinTech Innovators",
      },
      workDesc: {
        wDescription1:
          "May 2025 - Jul 2025, Built responsive student onboarding module in React & Chakra UI, Integrated REST APIs with JWT auth",
      },
    },
    projectData: {
      projectTitles: {
        pTitle1: "CampusConnect — Placement & Mock Interview Portal",
        pTitle2: "SmartAttend — Face-Recognition Attendance Logger",
      },
      projectDesc: {
        pDescription1: "MERN portal serving 500+ seniors with resume sharing and coding sheets",
        pDescription2: "Python OpenCV pipeline logging classroom attendance in under 2 seconds",
      },
    },
    awardData: {
      awards: "450+ Problems Solved on LeetCode (Knight Badge), NPTEL Elite Gold in DBMS, ACM ICPC Regionalist",
    },
  },
];

export function getPersonaForTemplate(index) {
  return SAMPLE_PERSONAS[index % SAMPLE_PERSONAS.length];
}

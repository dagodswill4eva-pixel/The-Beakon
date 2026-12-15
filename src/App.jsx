
import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useParams,
  useLocation,
  useSearchParams,
} from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  ArrowRight,
  Menu,
  X,
  Mail,
  MapPin,
  MessageCircle,
  CalendarDays,
  CheckCircle2,
  Layers3,
  Workflow,
  Monitor,
  Presentation,
  Sparkles,
  GraduationCap,
  Truck,
  ShoppingBag,
  Briefcase,
  Plus,
} from "lucide-react";
import "./App.css";
import "./creative-portfolio.css";
import "./site-v2.css";
import "./website-case-study.css";
import { industries, getIndustry } from "./industries";
import MidlifeCaseStudy from "./MidlifeCaseStudy";
import FlowPilotCaseStudy from "./FlowPilotCaseStudy";
import CoachingMembershipCaseStudy from "./CoachingMembershipCaseStudy";
import { ArticlePage, InsightsPage } from "./InsightsViews";
import { VisionStudioPage, VisionStudioSuccess, VisionStudioPreview } from "./VisionStudio";
import "./home-redesign.css"; // last: light design system overrides every page layer
import { absUrl, applySeo, useJsonLd } from "./seo";
import { getArticle, insights } from "./insights";
import logo from "./assets/beakon-lockup-dark.svg";
import portrait from "./assets/my image.png";
import aboutPortrait from "./assets/2nd image.jpg";

import phoneSystem from "./assets/portfolio/phone system.png";
import aiAnalytics from "./assets/portfolio/aI agent.png";
import applicationFollowup from "./assets/portfolio/application follow up.png";
import tourReminder from "./assets/portfolio/tour reminder workflow.png";
import nurtureCampaign from "./assets/portfolio/nurture campaign.png";
import aiLeadRescue from "./assets/portfolio/aI lead rescue.png";
import ecersAutomation from "./assets/portfolio/ecers- automation.png";
import itersAutomation from "./assets/portfolio/weekly Iters automation.png";


const email = "akingbadejames2@gmail.com";
const whatsapp = "2348141616160";
const linkedin = "https://www.linkedin.com/in/james-akingbade-8b8554246/";
const bookingUrl = "https://calendly.com/akingbadejames2/30min";

const projects = [
  {
    slug: "phone-system-and-compliance",
    title: "Phone System & Messaging Compliance",
    category: "CRM & Automation",
    description:
      "A look at phone-system configuration and messaging compliance work, including trust-centre settings and registration-related details.",
    tools: ["GoHighLevel", "Phone System", "Messaging Compliance"],
    cover: phoneSystem,
    images: [phoneSystem],
    overview:
      "This project evidence shows phone-system and messaging compliance configuration within a business platform.",
    study: {
      positioning:
        "Phone-system configuration and messaging compliance set up inside a business platform.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "Phone system & compliance" },
      ],
    },
    work: [
      "Reviewed phone-system and trust-centre settings.",
      "Worked with messaging and phone compliance information.",
      "Organised configuration details within the platform.",
    ],
  },
  {
    slug: "ai-agent-analytics",
    title: "AI Agent Analytics",
    category: "CRM & Automation",
    description:
      "An operational view of AI agent activity, logs and conversation analytics.",
    tools: ["GoHighLevel", "AI", "Conversation Analytics"],
    cover: aiAnalytics,
    images: [aiAnalytics],
    overview:
      "This project showcases an AI agent analytics interface and the visibility it provides into agent activity.",
    study: {
      positioning:
        "Visibility into what an AI agent is actually doing, drawn from its logs and conversations.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "AI agent analytics" },
      ],
    },
    work: [
      "Reviewed AI agent activity and logs.",
      "Worked with conversation and performance views.",
      "Used platform analytics to inspect agent interactions.",
    ],
  },
  {
    slug: "application-follow-up",
    title: "Application Follow-up Workflow",
    category: "CRM & Automation",
    description:
      "A workflow example for organising application follow-up and communication steps.",
    tools: ["GoHighLevel", "Workflows", "Automation"],
    cover: applicationFollowup,
    images: [applicationFollowup],
    overview:
      "This workflow evidence illustrates automated follow-up steps connected to an application process.",
    study: {
      positioning:
        "Automated follow-up steps attached to an application process, so nothing sits unanswered.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "Application follow-up" },
      ],
    },
    work: [
      "Structured application follow-up steps.",
      "Organised workflow actions and communication stages.",
      "Used automation to support a more consistent process.",
    ],
  },
  {
    slug: "tour-reminder",
    title: "Tour Reminder Automation",
    category: "CRM & Automation",
    description:
      "A reminder workflow designed to support timely communication around scheduled tours.",
    tools: ["GoHighLevel", "Workflow Automation", "Reminders"],
    cover: tourReminder,
    images: [tourReminder],
    overview:
      "This project showcases a reminder automation built around a scheduled tour process.",
    study: {
      positioning:
        "A reminder sequence built around a scheduled tour, so the visit is not the last contact.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "Tour reminders" },
      ],
    },
    work: [
      "Organised the reminder sequence.",
      "Configured workflow steps around scheduled activity.",
      "Structured communication to support timely follow-up.",
    ],
  },
  {
    slug: "nurture-campaign",
    title: "Lead Nurture Campaign",
    category: "CRM & Automation",
    description:
      "A nurture workflow example for maintaining communication with leads over time.",
    tools: ["GoHighLevel", "Lead Nurturing", "Automation"],
    cover: nurtureCampaign,
    images: [nurtureCampaign],
    overview:
      "This project evidence shows a lead-nurturing workflow designed to support ongoing communication.",
    study: {
      positioning:
        "A nurture sequence for staying in contact with leads who are not ready to buy yet.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "Lead nurturing" },
      ],
    },
    work: [
      "Organised nurture campaign stages.",
      "Structured follow-up actions.",
      "Connected workflow steps to the lead journey.",
    ],
  },
  {
    slug: "ai-lead-rescue",
    title: "AI Lead Rescue Workflow",
    category: "CRM & Automation",
    description:
      "An automation example focused on re-engaging leads through AI-supported follow-up.",
    tools: ["GoHighLevel", "AI", "Lead Follow-up"],
    cover: aiLeadRescue,
    images: [aiLeadRescue],
    overview:
      "This workflow example demonstrates how AI-supported follow-up can be incorporated into a lead-management process.",
    study: {
      positioning:
        "Re-engaging leads that went quiet, with AI-supported follow-up built into the workflow.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "Lead re-engagement" },
      ],
    },
    work: [
      "Structured a lead re-engagement process.",
      "Organised workflow actions for follow-up.",
      "Included AI-supported communication in the process.",
    ],
  },
  {
    slug: "ecers-checklist-automation",
    title: "ECERS Checklist Automation",
    category: "CRM & Automation",
    description:
      "A workflow example involving ECERS checklist processes and organised automation steps.",
    tools: ["GoHighLevel", "Workflow Automation", "ECERS"],
    cover: ecersAutomation,
    images: [ecersAutomation],
    overview:
      "This project evidence shows workflow configuration associated with an ECERS checklist process.",
    study: {
      positioning:
        "Workflow automation built around an ECERS checklist process.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "ECERS checklist" },
      ],
    },
    work: [
      "Organised checklist-related workflow steps.",
      "Structured automation actions.",
      "Worked with a process designed around checklist activities.",
    ],
  },
  {
    slug: "iters-checklist-automation",
    title: "ITERS Checklist Automation",
    category: "CRM & Automation",
    description:
      "A workflow example involving ITERS checklist processes and organised automation steps.",
    tools: ["GoHighLevel", "Workflow Automation", "ITERS"],
    cover: itersAutomation,
    images: [itersAutomation],
    overview:
      "This project evidence shows workflow configuration associated with an ITERS checklist process.",
    study: {
      positioning:
        "Workflow automation built around an ITERS checklist process.",
      facts: [
        { label: "Discipline", value: "CRM & automation" },
        { label: "Built in", value: "GoHighLevel" },
        { label: "Focus", value: "ITERS checklist" },
      ],
    },
    work: [
      "Organised checklist-related workflow steps.",
      "Structured automation actions.",
      "Worked with a process designed around checklist activities.",
    ],
  },
];
const websiteProjects = [
  {
    slug: "bandit-transfers",
    title: "Bandit Transfers",
    cover: "/portfolio/bandit-transfers-website.png",
    category: "Website Design & Redesign",
    description:
      "Website redesign for a transfer service, with a refreshed digital presentation of the business.",
    tools: ["Website Redesign", "Web Design"],
    previewLabel: "BANDIT TRANSFERS",
    previewDescription: "Transfer services",
    liveUrl: "https://bandittransfers.com/",
    overview:
      "A website redesign project for Bandit Transfers. The live website is available to explore.",
    study: {
      positioning: "Custom DTF apparel for brands, businesses and creators.",
      facts: [
        { label: "Sector", value: "Custom apparel & printing" },
        { label: "Based", value: "Pennsauken, New Jersey" },
        { label: "Scope", value: "Website redesign" },
      ],
      brief: [
        "Bandit Transfers prints custom direct-to-film apparel for brands, businesses and creators. The transfers and finished garments are produced in-house in Pennsauken, New Jersey, alongside the vehicle-wrap business the owner has run since 1998.",
        "The work was a redesign of the website: a clearer account of what the business prints, how an order moves from idea to delivered garment, and how a first-time visitor starts one.",
      ],
      siteDoes: [
        {
          title: "A catalogue, not a service list",
          text: "Blank garments are shown as browsable products, so a visitor picks the thing they want printed rather than reading a description of printing.",
        },
        {
          title: "A stated order path",
          text: "Choose, customise, order, receive — the four steps appear on the landing page, so the process is understood before anyone contacts the business.",
        },
        {
          title: "Production credibility up front",
          text: "Where the garments are made, who makes them and how long the business has been trading sit on the front page rather than behind a navigation menu.",
        },
      ],
    },
    work: [
      "Website redesign",
      "Visual presentation and page layout",
      "Digital experience refinement",
    ],
  },
  {
    slug: "west-coast-workwear",
    title: "West Coast Workwear",
    cover: "/portfolio/westcoast-workwear-website.png",
    category: "Website Design & Redesign",
    description:
      "Website redesign for a branded workwear and clothing business.",
    tools: ["Website Redesign", "Web Design"],
    previewLabel: "WEST COAST WORKWEAR",
    previewDescription: "Workwear · Uniforms · PPE",
    liveUrl: "https://www.westcoastworkwear.co.uk/",
    overview:
      "A website redesign project for West Coast Workwear. The live website presents its workwear, uniform and branded clothing offering.",
    study: {
      positioning:
        "Branded workwear and uniforms, embroidered and printed in-house since 1995.",
      facts: [
        { label: "Sector", value: "Workwear, uniforms & PPE" },
        { label: "Based", value: "Southport, England" },
        { label: "Scope", value: "Website redesign" },
      ],
      brief: [
        "West Coast Workwear supplies personalised workwear, PPE, uniforms and promotional clothing across the UK and Europe. Embroidery and printing happen in-house at their Southport factory, and the business has been trading since 1995.",
        "The redesign had to serve two very different buyers from one site: someone ordering a handful of branded items, and an organisation sourcing uniforms across a whole workforce.",
      ],
      siteDoes: [
        {
          title: "Catalogue by garment",
          text: "Sixteen categories, from hoodies and polos through to hi-vis, safety boots and trousers, each leading straight to a shop page.",
        },
        {
          title: "Entry points by sector",
          text: "Workwear, healthcare, corporate, PPE, construction and hospitality are offered as starting points, so a buyer begins from their industry rather than from a product list.",
        },
        {
          title: "A route for trade buyers",
          text: "A staff uniform portal and a quote request sit alongside direct checkout, so a large order does not have to go through the consumer basket.",
        },
      ],
    },
    work: [
      "Website redesign",
      "Visual presentation and page layout",
      "Digital experience refinement",
    ],
  },
  {
    slug: "wishing-aint-doing-enough",
    title: "Wishing Ain't Doing Enough",
    cover: "/portfolio/wade-website.png",
    category: "Website Design & Redesign",
    description:
      "Website redesign for a brand focused on business growth, coaching and development.",
    tools: ["Website Redesign", "Web Design"],
    previewLabel: "W.A.D.E.",
    previewDescription: "Wishing Ain't Doing Enough",
    liveUrl: "https://wishingaintdoingenough.com/",
    overview:
      "A website redesign project for Wishing Ain't Doing Enough. Explore the live website to see the brand's digital presence.",
    study: {
      positioning:
        "William Wade's leadership coaching, consulting and speaking practice.",
      facts: [
        { label: "Sector", value: "Leadership coaching & consulting" },
        { label: "Based", value: "Nashville, Tennessee" },
        { label: "Scope", value: "Website redesign" },
      ],
      brief: [
        "Wishing Ain't Doing Enough — W.A.D.E. — is William Wade's coaching practice and leadership movement. He coaches leaders, works with teams, and offers hands-on AI coaching.",
        "The site had a harder job than most service sites: it had to carry a philosophy as well as an offer, and turn a memorable slogan into something a visitor can actually do next.",
      ],
      siteDoes: [
        {
          title: "Paths rather than pages",
          text: "The homepage routes visitors into four destinations — a seven-day action path, a leadership assessment, a product line, and William's story — instead of one long scroll.",
        },
        {
          title: "A framework that is explained",
          text: "The W.A.D.E. standard is spelled out on the page rather than assumed, so the name carries meaning for someone arriving without context.",
        },
        {
          title: "One next step per section",
          text: "Each section resolves to a single action — work with William, open a path, or register interest — rather than a menu of equally weighted options.",
        },
      ],
    },
    work: [
      "Website redesign",
      "Visual presentation and page layout",
      "Digital experience refinement",
    ],
  },
  {
    slug: "midlife-wellness-alliance",
    title: "Midlife Wellness Alliance",
    category: "Website Design & Redesign",
    description:
      "A verified provider directory and webinar system for a women's health nonprofit — ten templates, a 25-field CMS collection, and an automated registration sequence.",
    tools: ["Wix Studio", "CMS Architecture", "Velo", "Automation"],
    caseStudy: true,
    previewOverline: "SELF-INITIATED DEMONSTRATION",
    previewLabel: "MIDLIFE WELLNESS ALLIANCE",
    previewDescription: "Website · Directory · Automation",
    overview:
      "A self-initiated demonstration project: a ten-template website, a searchable verified provider directory backed by a 25-field CMS collection, and a webinar registration system with a human review gate before anything sends.",
    work: [
      "Website design and responsive page system",
      "CMS collection and dynamic provider profiles",
      "Webinar registration automation and email sequence",
      "Staff documentation and an 18-case QA pass",
    ],
  },
  {
    slug: "flowpilot-ai",
    title: "FlowPilot AI",
    category: "CRM & Automation",
    description:
      "An AI CRM workspace concept for a home-services business — ten views, six workflows and a voice receptionist that books appointments and writes them back to the record.",
    tools: ["GoHighLevel Concept", "Interface Design", "Workflow Logic", "AI Voice"],
    caseStudy: true,
    previewOverline: "SELF-INITIATED DEMONSTRATION",
    previewLabel: "FLOWPILOT AI",
    previewDescription: "CRM · Automations · Voice AI",
    overview:
      "A self-initiated demonstration project: a ten-view CRM workspace with a drag-and-drop pipeline, six lead-handling workflows, an AI receptionist and an agency provisioning console. Every figure is simulated and every integration is designed rather than connected.",
    work: [
      "Workspace interface across ten views",
      "Contact, pipeline and activity data model",
      "Six workflows with retry and review states",
      "Voice agent configuration and call simulation",
      "Provisioning console with idempotency keys",
    ],
  },
  {
    slug: "coaching-membership-system",
    title: "Coaching Membership System",
    cover: "/portfolio/coaching-membership-system-preview.png",
    category: "CRM & Automation",
    description:
      "An automated membership, checkout and client onboarding system for a 90-day coaching programme — agreement, payment, private groups and payment recovery in one journey.",
    tools: ["Circle.so", "Stripe", "Rewardful", "WordPress", "Zapier/Make"],
    caseStudy: true,
    previewOverline: "CLIENT ENGAGEMENT",
    previewLabel: "MEMBERSHIP SYSTEM",
    previewDescription: "Checkout · Onboarding · Recovery",
    overview:
      "A paid membership system for a virtual 90-day coaching programme with more than 150 active clients: two checkout options, agreement acceptance before enrolment, automated onboarding, private cohort groups and a defined route for failed payments.",
    work: [
      "Two Circle checkout options on the client's Stripe account",
      "Membership agreement acceptance before enrolment",
      "Start Here onboarding space and recurring orientation",
      "Private weekly cohort groups with automated assignment",
      "Failed-payment retry, notification and grace-period workflow",
      "End-of-programme completion, renewal and step-down pathways",
      "Rewardful affiliate tracking from landing page to checkout",
    ],
  },
  {
    slug: "fansidea",
    title: "Fansidea",
    cover: "/portfolio/fansidea-website.png",
    category: "Website Design & Redesign",
    description:
      "Website redesign for a sportswear and custom jersey e-commerce brand.",
    tools: ["Website Redesign", "E-commerce Web Design"],
    previewLabel: "FANSIDEA",
    previewDescription: "Custom sportswear",
    liveUrl: "https://www.fansidea.com/",
    overview:
      "A website redesign project for Fansidea, an online sportswear and custom jersey store.",
    study: {
      positioning: "Custom team jerseys, designed online and ordered without a minimum.",
      facts: [
        { label: "Sector", value: "Custom sportswear & team kit" },
        { label: "Store type", value: "Online, direct to teams" },
        { label: "Scope", value: "Website redesign" },
      ],
      brief: [
        "Fansidea sells custom team jerseys and sportswear online. The range covers baseball, football, basketball and soccer kit alongside jackets, sold direct to teams and individuals rather than through a wholesale rep.",
        "The redesign had to make a made-to-order product feel as easy to buy as a stocked one: pick a design, customise it, and check out without a sales conversation or a minimum order.",
      ],
      siteDoes: [
        {
          title: "Design as the entry point",
          text: "Templates and colourways are browsable product, so a visitor starts by choosing a look rather than reading a specification.",
        },
        {
          title: "No minimum order stated early",
          text: "The absence of a minimum is treated as a headline benefit rather than a footnote, because it is the objection a small team arrives with.",
        },
        {
          title: "Sport-by-sport navigation",
          text: "Baseball, football, basketball and soccer each carry their own product path, so a team lands on kit that matches their sport instead of a general catalogue.",
        },
      ],
    },
    work: [
      "Website redesign",
      "Visual presentation and page layout",
      "E-commerce experience refinement",
    ],
  },
];


const creativeProjects = [{"slug": "customer-product-feedback", "title": "Customer & Product Feedback", "category": "Interactive Learning & eLearning", "description": "An interactive customer feedback experience that guides users through product questions and captures their experience.", "tools": ["Genially", "Interactive Design"], "kind": "video", "media": "/portfolio/customer_and_product_feed.mp4", "cover": "/portfolio/customer-product-feedback-preview.jpg", "overview": "A mobile-first feedback experience combining product questions with a structured customer response journey.", "work": ["Customer feedback flow", "Product experience questions", "Structured response journey"]}, {"slug": "customer-management-simulation", "title": "Customer Management Simulation", "category": "Interactive Learning & eLearning", "description": "A scenario-based customer management simulation with decision-making activities and self-assessment.", "tools": ["Genially", "Interactive Learning"], "kind": "video", "media": "/portfolio/Customer_Management_Simul.mp4", "cover": "/portfolio/customer-management-simulation-preview.jpg", "overview": "An interactive learning simulation built around customer scenarios and response choices.", "work": ["Scenario-based learning", "Choose-the-best-response activity", "Self-assessment"]}, {"slug": "soft-skills-development", "title": "Soft Skills Development", "category": "Interactive Learning & eLearning", "description": "A mobile learning experience exploring practical soft skills through short instructional sections.", "tools": ["Genially", "Interactive Learning"], "kind": "video", "media": "/portfolio/Soft_Skills_Development_G.mp4", "cover": "/portfolio/soft-skills-development-preview.jpg", "overview": "A mobile-oriented learning experience covering skills such as conflict resolution, critical thinking and active listening.", "work": ["Conflict resolution content", "Critical thinking activities", "Active listening concepts"]}, {"slug": "becoming-the-goat-curriculum", "title": "Becoming the GOAT Curriculum", "category": "Interactive Learning & eLearning", "description": "An interactive curriculum experience with learning activities, reflection and self-assessment.", "tools": ["Genially", "Interactive Learning"], "kind": "video", "media": "/portfolio/M1_Becoming_the_GOAT_Curr.mp4", "cover": "/portfolio/becoming-the-goat-curriculum-preview.jpg", "overview": "A curriculum-based learning experience combining instructional content with interactive reflection.", "work": ["Interactive learning activities", "Reflection prompts", "Self-assessment and Sphere of Control"]}, {"slug": "foundations-of-becoming", "title": "Foundations of Becoming", "category": "Interactive Learning & eLearning", "description": "A guided learning experience with student activities and reflection prompts.", "tools": ["Genially", "Interactive Learning"], "kind": "video", "media": "/portfolio/M2___Foundations_of_Becom.mp4", "cover": "/portfolio/foundations-of-becoming-preview.jpg", "overview": "An educational experience designed to guide learners through foundational concepts and activities.", "work": ["Student activities", "Reflection prompts", "Structured instructional content"]}, {"slug": "urban-illustrated-presentation", "title": "Urban Illustrated Presentation", "category": "Presentation & Visual Communication", "description": "An illustrated educational presentation using animated scenes and visual storytelling.", "tools": ["PowerPoint", "Canva"], "kind": "video", "media": "/portfolio/Urban_Illustrated_Present.mp4", "cover": "/portfolio/urban-illustrated-presentation-preview.jpg", "overview": "An illustrated presentation that uses character-led scenes and visual sequencing to communicate instructional content.", "work": ["Illustrated visual storytelling", "Animated presentation scenes", "Instructional content"]}, {"slug": "light-invasion", "title": "Light Invasion", "category": "Interactive Learning & eLearning", "description": "An illustrated interactive story built around characters, scenes and a fantasy adventure.", "tools": ["Genially", "Canva"], "kind": "video", "media": "/portfolio/Light_invasion.mp4", "cover": "/portfolio/light-invasion-preview.jpg", "overview": "A story-led digital experience using illustrated characters and scenes to create an engaging narrative.", "work": ["Character-led storytelling", "Illustrated scenes", "Interactive narrative experience"]}, {"slug": "last-mile-delivery-industry", "title": "Die Last-Mile-Delivery-Branche", "category": "Presentation & Visual Communication", "description": "A German-language presentation exploring the last-mile delivery industry, including market context and definitions.", "tools": ["PowerPoint", "Prezi"], "kind": "pdf", "media": "/portfolio/Die Last-Mile-Delivery-Branche.pdf", "cover": "/portfolio/last-mile-delivery-industry-preview.jpg", "overview": "A presentation exploring the last-mile delivery sector in Germany, moving from market overview to core industry definitions.", "work": ["Market overview", "Industry definitions", "German-language presentation"]}, {"slug": "understanding-grade-determination", "title": "Understanding Grade Determination", "category": "Presentation & Visual Communication", "description": "An educational presentation explaining the principles and practices behind academic grading systems.", "tools": ["PowerPoint", "Canva"], "kind": "pdf", "media": "/portfolio/3f533384359ad4cfc60bf9ddbf0.pdf", "cover": "/portfolio/understanding-grade-determination-preview.jpg", "overview": "An educational presentation using diagrams and structured visual explanations to explore grade determination.", "work": ["Academic grading concepts", "Visual explanations and diagrams", "Educational presentation"]}, {"slug": "corporate-history-strategic-resource", "title": "Corporate History as a Strategic Resource", "category": "Presentation & Visual Communication", "description": "A corporate storytelling presentation exploring how organisational history can support brand communication.", "tools": ["PowerPoint", "Canva"], "kind": "pdf", "media": "/portfolio/Trust_.pdf", "cover": "/portfolio/corporate-history-strategic-resource-preview.jpg", "overview": "A visual presentation about the role of corporate history in marketing and brand storytelling.", "work": ["Corporate history narrative", "Brand heritage visuals", "Marketing communication"]}, {"slug": "aac-inclusive-classrooms", "title": "AAC in Inclusive Classrooms", "category": "Presentation & Visual Communication", "description": "A professional development presentation about practical strategies for supporting students with complex communication needs.", "tools": ["PowerPoint", "Canva"], "kind": "pdf", "media": "/portfolio/AAC in Inclusive Classrooms.pdf", "cover": "/portfolio/aac-inclusive-classrooms-preview.jpg", "overview": "A professional development presentation focused on augmentative and alternative communication in inclusive classrooms.", "work": ["AAC concepts and communication rights", "Inclusive classroom strategies", "Professional development content"]}];

const allProjects = [...projects, ...websiteProjects, ...creativeProjects];

const services = [
  {
    icon: Monitor,
    number: "01",
    title: "Website Design & Digital Experiences",
    description:
      "Designing and refining digital experiences that help businesses communicate their value, showcase their offerings and connect with their audiences.",
    items: [
      "Business website design",
      "Website redesign",
      "Landing pages and funnel pages",
      "E-commerce website experiences",
      "Responsive website layouts",
      "Website structure and visual direction",
      "Wix and Wix Studio",
    ],
  },
  {
    icon: Workflow,
    number: "02",
    title: "Business Automation & CRM Systems",
    description:
      "Connecting business tools, customer journeys and workflows to make everyday operations more organised and efficient.",
    items: [
      "GoHighLevel CRM setup and optimisation",
      "CRM pipelines and lead management",
      "Email and SMS automation",
      "Workflow automation",
      "Lead nurturing and follow-up systems",
      "API and third-party integrations",
      "Zapier, Make and n8n automation",
      "AI-supported business workflows",
    ],
  },
  {
    icon: Layers3,
    number: "03",
    title: "Interactive Learning & eLearning",
    description:
      "Creating engaging digital learning experiences, interactive training materials and educational simulations.",
    items: [
      "Genially interactive experiences",
      "Interactive learning simulations",
      "Digital training materials",
      "eLearning content development",
      "Learning activities and assessments",
      "Educational storytelling",
    ],
  },
  {
    icon: Presentation,
    number: "04",
    title: "Presentation & Visual Communication",
    description:
      "Turning ideas and information into clear, engaging visual presentations and communication materials.",
    items: [
      "PowerPoint presentation design",
      "Canva presentation design",
      "Prezi presentations",
      "Educational presentations",
      "Visual storytelling",
      "Illustrated presentation content",
    ],
  },
];

const tools = [
  "GoHighLevel",
  "Wix Studio",
  "Genially",
  "Canva",
  "PowerPoint",
  "Prezi",
  "Zapier",
  "Make",
  "n8n",
  "SharePoint",
  "Power Automate",
  "ComfyUI",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 0.61, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

// Counts up to a site-visible proof number when it scrolls into view.
// Renders the final value first (prerender / no-JS), respects reduced motion.
function Counter({ value }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / 1100, 1);
          setDisplay(Math.round(value * (1 - Math.pow(1 - progress, 3))));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span ref={ref}>{display}</span>;
}

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

const siteMeta = {
  "/": {
    title: "James Akingbade: Websites, CRM Automation and Follow-Up Systems",
    description:
      "James Akingbade is an independent digital specialist who builds websites and follow-up systems that turn enquiries into booked clients.",
  },
  "/industries": {
    title: "Industries: James Akingbade",
    description:
      "See the systems and the work built for each industry: early education, logistics and transport, retail and e-commerce, coaching and consulting.",
  },
  "/work": {
    title: "Selected Work: James Akingbade",
    description:
      "CRM automation, websites, interactive learning and presentation work — selected projects with the detail behind each build.",
  },
  "/about": {
    title: "About James Akingbade",
    description:
      "The thinking behind The Beakon: clarity, purpose and usability applied to technology, systems and digital experiences.",
  },
  "/services": {
    title: "Services: James Akingbade",
    description:
      "Website design, CRM and automation, interactive learning and presentation design for businesses that need systems to work.",
  },
  "/reviews": {
    title: "Client Reviews: James Akingbade",
    description: "Feedback from clients on automation, presentation, learning and website projects.",
  },
  "/contact": {
    title: "Contact James Akingbade",
    description:
      "Tell me about the process that needs improving or the idea you want to build. Remote projects, based in Nigeria.",
  },
  "/insights": {
    title: "Insights: James Akingbade",
    description:
      "Practical writing on enquiries, follow-up, CRM automation and the systems behind a working website.",
  },
  "/vision-studio": {
    title: "Vision Studio: James Akingbade",
    description:
      "Describe your business and receive an initial visual concept. Your business idea, visualised before it's built.",
  },
};

// Single source of truth for per-route head metadata. Shared by the client
// (DocumentMeta) and the build-time prerenderer (src/entry-server.jsx), so
// crawlers that never run JS get the same titles and descriptions users see.
export function resolveSiteMeta(pathname) {
  const industry = pathname.startsWith("/industries/")
    ? getIndustry(pathname.split("/")[2])
    : null;

  const project = pathname.startsWith("/work/")
    ? allProjects.find((item) => item.slug === pathname.split("/")[2])
    : null;

  const article = pathname.startsWith("/insights/")
    ? getArticle(pathname.split("/")[2])
    : null;

  const meta = industry
    ? { title: `${industry.name}: James Akingbade`, description: industry.promise }
    : project
      ? { title: `${project.title}: James Akingbade`, description: project.description }
      : article
        ? { title: `${article.title} — The Beakon`, description: article.excerpt }
        : siteMeta[pathname] || siteMeta["/"];

  return {
    title: meta.title,
    description: meta.description,
    path: pathname,
    type: article ? "article" : "website",
    published: article ? article.published : undefined,
    image: article?.cover?.src,
    article,
    industry,
  };
}

// Every route that should be crawled, used to generate the sitemap and to
// drive the prerender pass.
export function getStaticPaths() {
  return [
    "/",
    "/industries",
    "/work",
    "/services",
    "/about",
    "/reviews",
    "/insights",
    "/vision-studio",
    "/contact",
    ...industries.map((item) => `/industries/${item.slug}`),
    ...allProjects.map((item) => `/work/${item.slug}`),
    ...insights.map((item) => `/insights/${item.slug}`),
  ];
}

function organizationSchema() {
  const url = absUrl("/");
  return {
    "@type": "Organization",
    "@id": url ? `${url}/#organization` : undefined,
    name: "The Beakon",
    description:
      "Enquiry, follow-up and client systems for service businesses, built on strategy, CRM automation and considered web design.",
    url,
    logo: absUrl("/beakon-symbol-gold.png"),
    email,
    founder: { "@type": "Person", name: "James Akingbade" },
    sameAs: [linkedin],
  };
}

function personSchema() {
  const url = absUrl("/about");
  return {
    "@type": "Person",
    "@id": url ? `${url}#person` : undefined,
    name: "James Akingbade",
    jobTitle: "Independent Digital Specialist",
    description:
      "Independent digital specialist building websites, CRM automation and follow-up systems, plus interactive learning and presentations.",
    url,
    email,
    sameAs: [linkedin],
    worksFor: { "@type": "Organization", name: "The Beakon" },
  };
}

// FAQ markup taken from the industry pages' own question-and-answer data, so
// the schema can never drift from what the page actually says.
function faqSchema(industry) {
  if (!industry?.faq?.length) return null;
  return {
    "@type": "FAQPage",
    mainEntity: industry.faq.map((entry) => ({
      "@type": "Question",
      name: entry.q,
      acceptedAnswer: { "@type": "Answer", text: entry.a },
    })),
  };
}

function articleSchema(article) {
  if (!article) return null;
  const url = absUrl(`/insights/${article.slug}`);
  return {
    "@type": "BlogPosting",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.published,
    dateModified: article.updated || article.published,
    author: { "@type": "Person", name: "James Akingbade" },
    publisher: { "@type": "Organization", name: "The Beakon" },
    mainEntityOfPage: url,
    url,
    image: article.cover?.src ? absUrl(article.cover.src) : undefined,
    articleSection: article.category,
    inLanguage: "en",
  };
}

// JSON-LD for a route. Rendered both at build time and on navigation so the
// markup is identical either way.
export function getStructuredData(pathname) {
  const { article, industry } = resolveSiteMeta(pathname);
  const siteUrl = absUrl("/");

  const blocks = [
    organizationSchema(),
    personSchema(),
    {
      "@type": "WebSite",
      "@id": siteUrl ? `${siteUrl}/#website` : undefined,
      name: "The Beakon",
      url: siteUrl,
      description: siteMeta["/"].description,
      publisher: { "@type": "Organization", name: "The Beakon" },
    },
    faqSchema(industry),
    articleSchema(article),
    pathname === "/insights"
      ? {
          "@type": "Blog",
          name: "The Beakon Insights",
          description: siteMeta["/insights"].description,
          url: absUrl("/insights"),
          blogPost: insights.map((entry) => ({
            "@type": "BlogPosting",
            headline: entry.title,
            description: entry.excerpt,
            datePublished: entry.published,
            url: absUrl(`/insights/${entry.slug}`),
          })),
        }
      : null,
  ].filter(Boolean);

  return { "@context": "https://schema.org", "@graph": blocks };
}

function DocumentMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const { title, description, type, published, image } = resolveSiteMeta(pathname);
    applySeo({ title, description, path: pathname, type, published, image });
  }, [pathname]);

  useJsonLd("site", getStructuredData(pathname));

  return null;
}

const industryIcons = {
  cap: GraduationCap,
  truck: Truck,
  bag: ShoppingBag,
  briefcase: Briefcase,
};

function ScrollProgress() {
  const barRef = useRef(null);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.min(progress, 1)})`;
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div ref={barRef} className="v2-scroll-progress" aria-hidden="true" />;
}

function Capabilities() {
  // Homepage teaser only (James, 2026-12-15): two lead services, static.
  // The full list lives on /services; do not reveal everything here.
  const lead = [
    {
      icon: services[1].icon,
      title: "CRM & Automation",
      line: "GoHighLevel pipelines, instant replies, reminders and follow-up so no enquiry goes cold.",
    },
    {
      icon: services[0].icon,
      title: "Websites",
      line: "Clean, conversion-focused websites and redesigns that explain the offer and capture enquiries.",
    },
  ];
  return (
    <section className="v2-caps home-services" id="chapter-capabilities" aria-labelledby="home-services-title">
      <div className="section-wrap">
        <div className="v2-caps-head">
          <div><span className="v2-eyebrow">What I do most</span><h2 className="v2-display" id="home-services-title">The website brings them in. <em>The system follows up.</em></h2><p className="home-section-intro" style={{marginTop:16}}>Most projects start with one of these two. I explain each part in plain language before we start, and you only pay for what you need.</p></div>
        </div>

        <div className="service-teaser">
          {lead.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={index * 0.07}>
              <article className="service-teaser-card">
                <span className="service-teaser-num">{String(index + 1).padStart(2, "0")}</span>
                <span className="service-teaser-icon"><Icon size={20} strokeWidth={1.6} /></span>
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.line}</p>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>

        <p className="service-teaser-more">Also available: interactive learning and presentation design.</p>
        <p className="service-teaser-cta">
          <Link className="button button-navy" to="/services">
            See all services <ArrowRight size={16} />
          </Link>
        </p>
      </div>
    </section>
  );
}

const proofStats = [
  { value: "26", label: "projects listed on this site" },
  { value: "04", label: "live websites linked" },
  { value: "08", label: "published client reviews" },
  { value: "01", label: "specialist you hire directly" },
];

function PainSection({ industry }) {
  return (
    <section className="v2-section" id="chapter-leaks">
      <div className="section-wrap">
        <div className="v2-section-head">
          <div>
            <span className="v2-eyebrow">What goes wrong</span>
            <h2 className="v2-display">
              Three places
              <br />
              <em>it goes wrong.</em>
            </h2>
          </div>
          <div className="v2-head-side">
            <p>
              Before adding anything new, I find where it breaks. These three
              things cost {industry.short.toLowerCase()} teams the most time and
              the most customers.
            </p>
            <Link className="v2-link" to="/contact">
              Get a check-up <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        <div className="v2-pain-grid">
          {industry.pains.map((pain, index) => (
            <article className="v2-pain-card" key={pain.title}>
              <div className="v2-pain-index">
                <span>{String(index + 1).padStart(2, "0")}</span>
              </div>
              <h3>{pain.title}</h3>
              <p>{pain.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SystemsSection({ industry }) {
  const icons = [Workflow, Sparkles, Layers3, Monitor];

  return (
    <section className="v2-section" id="chapter-systems">
      <div className="section-wrap">
        <div className="v2-section-head">
          <div>
            <span className="v2-eyebrow">What I build</span>
            <h2 className="v2-display">
              Three simple systems.
              <br />
              <em>One calm operation.</em>
            </h2>
          </div>
          <div className="v2-head-side">
            <p>
              Each one works on its own. Together, information moves forward
              instead of being retyped, remembered or lost.
            </p>
            <span className="v2-badge">{industry.name}</span>
          </div>
        </div>

        <div className="v2-system-grid">
          {industry.systems.map((system, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article className="v2-system-card" key={system.number}>
                <div className="v2-system-top">
                  <span className="v2-system-number">{system.number}</span>
                  <span className="v2-system-icon">
                    <Icon size={19} strokeWidth={1.5} />
                  </span>
                </div>
                <h3>{system.title}</h3>
                <p>{system.body}</p>
                <div className="v2-chip-row">
                  {system.items.map((item) => (
                    <span className="v2-chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const homepageProjects = [
  "bandit-transfers",
  "tour-reminder",
  "west-coast-workwear",
  "phone-system-and-compliance",
  "coaching-membership-system",
  "fansidea",
  "customer-management-simulation",
  "corporate-history-strategic-resource",
];

// Honest project type, read only from what the record itself states.
function projectType(project) {
  if (project.previewOverline) return project.previewOverline.toLowerCase().replace(/^./, (c) => c.toUpperCase());
  if (project.liveUrl) return "Live website";
  if (project.kind === "video") return "Interactive media piece";
  if (project.kind === "pdf") return "Presentation deck";
  return "Workflow example";
}

// One-line proof/deliverable for the homepage featured three, taken only
// from facts already stated in each project record.
const featuredProof = {
  "bandit-transfers": "Live redesign: browsable garment catalogue and a stated four-step order path.",
  "tour-reminder": "GoHighLevel reminder sequence built around scheduled tours, so visits get timely follow-up.",
  "west-coast-workwear": "Live redesign serving small orders and whole-workforce uniform buyers from one site.",
};

function ProofLinks({ className = "" }) {
  return (
    <div className={`proof-links ${className}`}>
      <a href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
      <a href={bookingUrl} target="_blank" rel="noreferrer">Book a 30-minute call <ArrowUpRight size={14} /></a>
      <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a>
    </div>
  );
}

function WorkCover({ project }) {
  const [failed, setFailed] = useState(false);
  if (!project.cover || failed) {
    return (
      <div className="website-project-preview">
        <span className="website-preview-overline">{project.category}</span>
        <strong>{project.previewLabel || project.title}</strong>
        <span>{project.previewDescription || project.description}</span>
      </div>
    );
  }
  return <img src={project.cover} alt={`${project.title} preview`} loading="lazy" onError={() => setFailed(true)} />;
}

function WorkFeatureRow({ project, index }) {
  return (
    <Reveal delay={0.05}>
      <Link to={`/work/${project.slug}`} className={`work-feature${index % 2 ? " is-flipped" : ""}`}>
        <div className={`work-feature-media${project.tools?.includes("GoHighLevel") ? " is-ui" : ""}`}>
          <WorkCover project={project} />
        </div>
        <div className="work-feature-body">
          <span className="work-feature-cat">{project.category}</span>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          {featuredProof[project.slug] && (
            <p className="work-feature-proof"><CheckCircle2 size={16} /> {featuredProof[project.slug]}</p>
          )}
          {project.tools?.length > 0 && (
            <span className="work-feature-tools">{project.tools.join(" · ")}</span>
          )}
          <span className="v2-link work-feature-link">View case study <ArrowRight size={15} /></span>
        </div>
      </Link>
    </Reveal>
  );
}


function SelectedWork({ industry, limit = 8 }) {
  const work = (industry?.featured ?? homepageProjects)
    .map((slug) => allProjects.find((project) => project.slug === slug))
    .filter(Boolean)
    .slice(0, limit);

  const head = (
    <div className="v2-section-head">
      <div>
        <span className="v2-eyebrow">Portfolio</span>
        <h2 className="v2-display">Selected <em>work.</em></h2>
      </div>
      <div className="v2-head-side">
        <p>
          {industry
            ? `Projects for ${industry.name.toLowerCase()}.`
            : "Live websites, CRM and follow-up workflows, interactive learning and presentation work. Open any project to see what was built."}
        </p>
        {!industry && (
          <Link className="v2-link" to="/work">
            See all work <ArrowUpRight size={14} />
          </Link>
        )}
      </div>
    </div>
  );

  if (industry) {
    return (
      <section className="v2-section" id="chapter-work">
        <div className="section-wrap">
          {head}
          <div className="v2-work-grid">
            {work.map((project, index) => (
              <Reveal key={project.slug} delay={(index % 4) * 0.07} className="home-reveal-fill">
              <Link
                to={`/work/${project.slug}`}
                className={index === 0 ? "v2-work-card is-wide" : "v2-work-card"}
              >
                <div className={`v2-work-media ${project.tools?.includes("GoHighLevel") ? "is-ui" : ""}`}>
                  <span className="v2-work-tag">{project.category}</span>
                  <WorkCover project={project} />
                </div>
                <div className="v2-work-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="v2-work-foot">
                    <span className="v2-link">View project</span>
                    <span className="v2-work-arrow"><ArrowUpRight size={16} /></span>
                  </div>
                </div>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Homepage teaser only (James, v9): three static feature projects,
  // no moving rail. The rest lives on /work.
  const featured = work.slice(0, 3);
  return (
    <section className="v2-section home-work" id="chapter-work">
      <div className="section-wrap">
        {head}
        <div className="work-features">
          {featured.map((project, index) => (
            <WorkFeatureRow key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="home-work-cta">
          <Link className="button button-navy" to="/work">
            See all work <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// Each long-form case study is its own page component; the slug decides which
// one a /work route renders.
const caseStudyComponents = {
  "midlife-wellness-alliance": MidlifeCaseStudy,
  "flowpilot-ai": FlowPilotCaseStudy,
  "coaching-membership-system": CoachingMembershipCaseStudy,
};

function ProcessSection() {
  const steps = [
    {
      title: "Diagnose",
      body: "We map how enquiries, jobs or clients actually move today. No assumptions, no tool-worship — just a clear picture of where value is lost.",
      caption: "Week 1 · Audit & findings",
    },
    {
      title: "Design the system",
      body: "I propose the shortest path from problem to outcome: which systems, which automations, which pages, and what the team will actually have to do.",
      caption: "Week 1–2 · Architecture & agreement",
    },
    {
      title: "Build and connect",
      body: "Workflows, pipelines, pages and messages are built, tested with real scenarios and connected to the tools you already use.",
      caption: "Week 2–4 · Build & integrate",
    },
    {
      title: "Hand over and improve",
      body: "Your team is trained, documentation is left behind, and we review what the system is producing so it keeps getting better.",
      caption: "Week 4+ · Training & review",
    },
  ];

  return (
    <section className="v2-section home-process" id="chapter-process">
      <div className="section-wrap v2-process">
        <div className="v2-process-sticky">
          <span className="v2-eyebrow">The method</span>
          <h2 className="v2-display">
            Calm process.
            <br />
            <em>Measurable progress.</em>
          </h2>
          <p className="v2-lede">
            The work follows four stages. You always know what is happening,
            what is next and what you will receive at the end of each one.
          </p>
        </div>

        <div className="v2-process-list">
          <motion.span className="process-progress" aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.4, ease: [0.22, 0.61, 0.36, 1] }} />
          {steps.map((step, index) => (
            <Reveal className="v2-process-step" key={step.title} delay={index * 0.08}>
              <motion.span className="v2-process-num" initial={{ scale: 0.6, opacity: 0 }} whileInView={{ scale: 1, opacity: 1 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.45, delay: index * 0.12, type: "spring", stiffness: 260, damping: 18 }}>
                {String(index + 1).padStart(2, "0")}
              </motion.span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
                <small>{step.caption}</small>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function PackagesSection({ industry }) {
  return (
    <section className="v2-section" id="chapter-engagements">
      <div className="section-wrap">
        <div className="v2-section-head">
          <div>
            <span className="v2-eyebrow">How to start</span>
            <h2 className="v2-display">
              Start where
              <br />
              <em>you are.</em>
            </h2>
          </div>
          <div className="v2-head-side">
            <p>
              Three ways to start, depending on how much you want handled.
              Scope, timing and price are agreed before anything begins.
            </p>
          </div>
        </div>

        <div className="v2-packages">
          {industry.packages.map((pack) => (
            <article
              className={`v2-package ${pack.featured ? "is-featured" : ""}`}
              key={pack.name}
            >
              {pack.featured && <span className="v2-package-flag">Recommended</span>}
              <span className="v2-package-duration">{pack.duration}</span>
              <h3>{pack.name}</h3>
              <p>{pack.summary}</p>
              <ul>
                {pack.includes.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={14} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link className="v2-link" to="/contact">
                Ask about this <ArrowRight size={14} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function MobileActionBar() {
  return (
    <div className="v2-mobile-cta">
      <div>
        <strong>Want to talk it through?</strong>
        <span>20 minutes · no pitch</span>
      </div>
      <a className="button button-gold" href={bookingUrl} target="_blank" rel="noreferrer">
        Book a call <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

function SiteActionBar() {
  const { pathname } = useLocation();
  if (pathname === "/" || pathname === "/contact") return null;

  return (
    <>
      <div className="v2-cta-spacer" />
      <MobileActionBar />
    </>
  );
}

function FaqSection({ industry }) {
  return (
    <section className="v2-section" id="chapter-questions">
      <div className="section-wrap v2-faq">
        <div>
          <span className="v2-eyebrow">Questions</span>
          <h2 className="v2-display" style={{ fontSize: "clamp(34px, 4.4vw, 54px)", margin: "18px 0 16px" }}>
            The questions
            <br />
            <em>worth asking.</em>
          </h2>
          <p className="v2-lede">
            If something is missing, just ask. A direct answer is faster than a
            sales call.
          </p>
        </div>

        <div className="v2-faq-list">
          {industry.faq.map((item) => (
            <details className="v2-faq-item" key={item.q}>
              <summary>
                {item.q}
                <span className="v2-faq-plus">
                  <Plus size={14} />
                </span>
              </summary>
              <p className="v2-faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}


function Navbar() {
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setWorkOpen(false);
    setStudioOpen(false);
  };

  const workCategories = [
    "CRM & Automation",
    "Website Design & Redesign",
    "Interactive Learning & eLearning",
    "Presentation & Visual Communication",
  ];

  const categoryUrl = (category) =>
    `/work?category=${encodeURIComponent(category)}`;

  return (
    <header className="site-header">
      <style>{`
        .site-header .work-nav-dropdown {
          position: relative;
          display: flex;
          align-items: center;
          height: 100%;
        }

       .site-header .work-nav-trigger {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  padding: 12px 0;
  margin: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: inherit;
  letter-spacing: inherit;
  text-transform: none;
  cursor: pointer;
  white-space: nowrap;
  transition: color .2s ease;
}

        .site-header .work-nav-trigger:hover,
        .site-header .work-nav-trigger[aria-expanded="true"] {
          color: #10203c;
        }

        .site-header .work-nav-menu {
          position: absolute;
          top: 100%;
          left: -18px;
          z-index: 10000;
          width: 330px;
          padding: 9px;
          background: #ffffff;
          border: 1px solid #e3e8f0;
          box-shadow: 0 18px 45px rgba(16,32,60,.14); border-radius: 14px;
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transform: translateY(8px);
          transition: opacity .2s ease, transform .2s ease, visibility .2s ease;
        }

        .site-header .work-nav-menu::before {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          top: -14px;
          height: 14px;
        }

        .site-header .work-nav-dropdown:hover .work-nav-menu,
        .site-header .work-nav-dropdown:focus-within .work-nav-menu,
        .site-header .work-nav-dropdown.menu-open .work-nav-menu {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
          transform: translateY(0);
        }

        .site-header .work-nav-menu a {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          width: 100%;
          min-height: 44px;
          padding: 12px 13px;
          color: #22314e;
          font-size: 12px;
          line-height: 1.45;
          text-decoration: none;
          border-bottom: 1px solid #eef1f6;
          transition: color .2s ease, background .2s ease, padding .2s ease;
        }

        .site-header .work-nav-menu a:last-child {
          border-bottom: 0;
        }

        .site-header .work-nav-menu a:hover,
        .site-header .work-nav-menu a:focus-visible {
          color: #10203c;
          background: #faf6ec;
          padding-left: 17px;
        }

        .site-header .work-nav-menu .work-menu-all {
          color: #b9821e;
          letter-spacing: .08em;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
        }

        @media (max-width: 760px) {
          .site-header .work-nav-dropdown {
            display: block;
            width: 100%;
            height: auto;
          }

         .site-header .work-nav-trigger {
  appearance: none;
  border: 0;
  background: transparent;
  color: inherit;
  padding: 12px 0;
  margin: 0;
  font-family: inherit;
  font-size: 13px;
  font-weight: 400 !important;
  line-height: inherit;
  letter-spacing: inherit;
  text-transform: none;
  cursor: pointer;
  white-space: nowrap;
  transition: color .2s ease;
}

          .site-header .work-nav-menu {
            position: static;
            display: none;
            width: 100%;
            margin: 4px 0 10px;
            padding: 8px;
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: none;
            box-shadow: none;
          }

          .site-header .work-nav-dropdown.menu-open .work-nav-menu {
            display: block;
          }

          .site-header .work-nav-menu::before {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .site-header .work-nav-menu,
          .site-header .work-nav-menu a,
          .site-header .work-nav-trigger {
            transition: none;
          }
        }
      `}</style>

      <nav className="navbar section-wrap">
        <Link className="brand" to="/" onClick={closeMenu}>
          <img src={logo} alt="The Beakon, James Akingbade" />
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={23} /> : <Menu size={23} />}
        </button>

        <div className={`nav-links ${open ? "nav-links-open" : ""}`}>
          <NavLink to="/" end onClick={closeMenu}>Home</NavLink>

          <div
            className={`work-nav-dropdown ${workOpen ? "menu-open" : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setWorkOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setWorkOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="work-nav-trigger"
              aria-expanded={workOpen}
              aria-haspopup="true"
              onClick={() => setWorkOpen((current) => !current)}
            >
              Work
            </button>

            <div className="work-nav-menu">
              <Link className="work-menu-all" to="/work" onClick={closeMenu}>
                View all work <ArrowUpRight size={14} />
              </Link>
              {workCategories.map((category) => (
                <Link
                  key={category}
                  to={categoryUrl(category)}
                  onClick={closeMenu}
                >
                  {category}
                  <ArrowUpRight size={14} />
                </Link>
              ))}
            </div>
          </div>

          <NavLink to="/industries" onClick={closeMenu}>Industries</NavLink>
          <NavLink to="/about" onClick={closeMenu}>About</NavLink>
          <div
            className={`work-nav-dropdown ${studioOpen ? "menu-open" : ""}`}
            onMouseEnter={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setStudioOpen(true);
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
                setStudioOpen(false);
              }
            }}
          >
            <button
              type="button"
              className="work-nav-trigger"
              aria-expanded={studioOpen}
              aria-haspopup="true"
              onClick={() => setStudioOpen((current) => !current)}
            >
              Studio
            </button>

            <div className="work-nav-menu">
              <Link className="work-menu-all" to="/services" onClick={closeMenu}>
                Services <ArrowUpRight size={14} />
              </Link>
              <Link to="/vision-studio" onClick={closeMenu}>
                Vision Studio <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>

          <NavLink to="/insights" onClick={closeMenu}>Insights</NavLink>
          <NavLink to="/reviews" onClick={closeMenu}>Reviews</NavLink>
          <NavLink to="/contact" onClick={closeMenu}>Contact</NavLink>
        </div>

        <Link className="nav-cta" to="/contact">
          Let's talk <ArrowUpRight size={16} />
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="section-wrap footer-inner">
        <Link className="footer-brand" to="/">
          <img src={logo} alt="The Beakon" />
          <span>James Akingbade, independent digital specialist. Based in Nigeria, working globally.</span>
        </Link>

        <div className="footer-links">
          <Link to="/work">Work</Link>
          <Link to="/industries">Industries</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/insights">Insights</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <ProofLinks className="footer-proof" />
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} James Akingbade (The Beakon). All rights reserved.</span>
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}

function PageIntro({ eyebrow, title, description }) {
  return (
    <section className="page-intro section-wrap">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </section>
  );
}


function ProjectCard({ project, index = 0 }) {
  const isWebsite = Boolean(project.liveUrl);
  const [coverFailed, setCoverFailed] = useState(false);

  return (
    <>
      <style>{`
        .project-card-media-preview {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 220px;
          object-fit: cover;
          background: #101b2d;
          border: 0;
        }
        .project-card-pdf-preview {
          pointer-events: none;
          background: #f4f4f4;
        }
        .project-media-fallback {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 24px;
          color: #f3f1e9;
          background: linear-gradient(135deg, #101b2d, #07101f);
          text-align: center;
        }
        .project-media-fallback[hidden] { display: none; }
      `}</style>
    <motion.article
      className={`project-card editorial-project-card ${
        isWebsite ? "website-project-card" : ""
      }`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08 }}
      whileHover={{ y: -7 }}
    >
      <Link
        to={`/work/${project.slug}`}
        className="project-image-link"
        aria-label={`View ${project.title}`}
      >
        <div className={`project-image editorial-project-image ${project.kind ? `project-card-${project.kind}-preview` : ""}`}>
          {project.cover && !coverFailed && (
            <img
              src={project.cover}
              alt={`${project.title} project`}
              loading="lazy"
              onError={() => setCoverFailed(true)}
            />
          )}

          {(!project.cover || coverFailed) && project.kind === "video" && (
            <video
              className="project-card-media-preview"
              playsInline
              controls
              preload="metadata"
              onLoadedMetadata={(event) => {
                event.currentTarget.muted = false;
                event.currentTarget.volume = 1;
              }}
              onClick={(event) => event.stopPropagation()}
            >
              <source src={project.media} type="video/mp4" />
            </video>
          )}

          {(!project.cover || coverFailed) && project.kind === "pdf" && (
            <iframe
              className="project-card-media-preview project-card-pdf-preview"
              src={`${project.media}#toolbar=0&navpanes=0&scrollbar=0`}
              title={`${project.title} PDF preview`}
              loading="lazy"
              tabIndex={-1}
            />
          )}

          {(!project.cover || coverFailed) && !project.kind && (
            <div className="website-project-preview">
              <span className="website-preview-overline">
                {project.previewOverline || "THE BEAKON / WEBSITE REDESIGN"}
              </span>
              <strong>{project.previewLabel || project.title}</strong>
              <span>{project.previewDescription || "Website redesign"}</span>
            </div>
          )}

          <span className="project-image-arrow">
            <ArrowUpRight size={22} />
          </span>
          <span className="project-card-index">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
      </Link>

      <div className="project-info editorial-project-info">
        <div className="project-card-meta">
          <span className="project-type">{project.category}</span>
          {isWebsite && <span className="project-kind">LIVE WEBSITE</span>}
          {project.kind === "video" && <span className="project-kind">VIDEO</span>}
          {project.kind === "pdf" && <span className="project-kind">PDF PREVIEW</span>}
        </div>

        <h3>
          <Link to={`/work/${project.slug}`}>{project.title}</Link>
        </h3>

        <p>{project.description}</p>

        <div className="tag-list">
          {project.tools?.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        <div className="project-card-footer">
          <Link to={`/work/${project.slug}`} className="project-read-more">
            Explore project <ArrowUpRight size={17} />
          </Link>

          {isWebsite && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="project-live-link"
              onClick={(event) => event.stopPropagation()}
            >
              Visit website
            </a>
          )}
        </div>
      </div>
    </motion.article>
    </>
  );
}


function HomeProblems() {
  const problems = [
    ["Enquiries go cold", "Someone fills in your form or sends a message, then waits. By the time anyone replies, they have booked with someone else."],
    ["Follow-up depends on memory", "Reminders, check-ins and review requests live in someone's head or a spreadsheet. Busy weeks are when they get forgotten."],
    ["The website does not convert", "Visitors cannot tell what you offer, who it is for, or what to do next, so good traffic turns into very few enquiries."],
    ["Training nobody finishes", "Long decks and flat documents get skimmed or ignored. Staff and learners need short, clear, interactive material."],
  ];
  return (
    <section className="v2-section home-problems" id="chapter-problems">
      <div className="section-wrap">
        <span className="v2-eyebrow">Sound familiar?</span>
        <h2 className="v2-display">Four leaks that <em>cost you clients.</em></h2>
        <p className="home-section-intro">I start with the leak, not the tool. Once we can see where enquiries, bookings or learners drop off, the fix is usually smaller than people expect.</p>
        <div className="home-grid-4" style={{marginTop:36}}>
          {problems.map(([title, body], i) => (
            <Reveal key={title} delay={i * 0.08} className="home-reveal-fill">
            <article className="home-card">
              <span className="home-card-num">{String(i+1).padStart(2,"0")}</span>
              <h3>{title}</h3><p>{body}</p>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePackages() {
  const packs = [
    ["Check-up", "1 to 2 weeks", "I review your website, enquiry flow and follow-up, then give you a short fix list in priority order.", ["Where enquiries leak", "What to fix first", "Fixed quote for the build"]],
    ["Full build", "3 to 5 weeks", "I build the website, CRM pipeline, reminders and follow-up as one system, test it with real scenarios, and train you to run it.", ["Website or landing pages", "CRM and automation setup", "Handover and training"]],
    ["Ongoing help", "Monthly", "Small fixes, new pages, new workflows and a monthly check that reminders and automations still work.", ["Monthly system check", "Small improvements", "Direct support from me"]],
  ];
  return (
    <section className="v2-section home-packages" id="chapter-start">
      <div className="section-wrap">
        <span className="v2-eyebrow">Ways to start</span>
        <h2 className="v2-display">Start where <em>you are.</em></h2>
        <p className="home-section-intro">Scope, timing and price are agreed in writing before work begins. No surprise invoices, and no paying for parts you do not need.</p>
        <div className="home-grid-3" style={{marginTop:36}}>
          {packs.map(([name, duration, summary, includes], i) => (
            <Reveal key={name} delay={i * 0.08} className="home-reveal-fill">
            <article className={i === 1 ? "home-pack-card is-featured" : "home-pack-card"}>
              <span className="v2-eyebrow">{duration}</span>
              <h3>{name}</h3><p>{summary}</p>
              <ul>{includes.map((item) => <li key={item}>{item}</li>)}</ul>
              <Link className="v2-link" to="/contact">Ask about this <ArrowRight size={14} /></Link>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeAbout() {
  return (
    <section className="v2-section home-about-section" id="chapter-about">
      <div className="section-wrap home-about">
        <img src={aboutPortrait} alt="James Akingbade" loading="lazy" />
        <div>
          <span className="v2-eyebrow">About me</span>
          <h2 className="v2-display">You hire me directly. <em>I do the work.</em></h2>
          <p>I'm James Akingbade, an independent digital specialist based in Nigeria and working with clients internationally. The Beakon is my studio name, not an agency with account managers. When you book a call, you speak to the person who will build your system.</p>
          <p>My background is in English and Literary Studies at Obafemi Awolowo University, which is why clear wording and structure run through everything I build, from a CRM pipeline to a training deck.</p>
          <p><Link className="v2-link" to="/about">More about me <ArrowUpRight size={14} /></Link>{"  "}<a className="v2-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a></p>
        </div>
      </div>
    </section>
  );
}

function HomeFaq() {
  const faqs = [
    ["Do I need GoHighLevel already?", "No. If you already use a CRM, I check whether it can do what you need first. If GoHighLevel is the right fit, I set it up and explain the running costs before you commit."],
    ["Can you redesign my Wix website?", "Yes. Wix and Wix Studio redesigns are a core service, including structure, copy flow, booking and enquiry forms, and connecting the site to your CRM."],
    ["What do you need from me to start?", "A short call, access to the tools we agree to use, and your current website or process. I give you a simple checklist, and I do not need your passwords in chat or email."],
    ["How do time zones work?", "I work from Nigeria (West Africa Time) with clients in other time zones. Calls are booked through my calendar, and most build updates are written, so you can review them in your own time."],
    ["What happens after handover?", "You get training and plain-language notes for the system I built. If you want ongoing help, that is available monthly, but you are not locked in."],
  ];
  return (
    <section className="v2-section home-faq" id="chapter-faq">
      <div className="section-wrap">
        <span className="v2-eyebrow">Questions</span>
        <h2 className="v2-display">Before you <em>book a call.</em></h2>
        <div className="v2-faq-list">
          {faqs.map((item) => (
            <details className="v2-faq-item" key={item[0]}>
              <summary>{item[0]}<span className="v2-faq-plus"><Plus size={14} /></span></summary>
              <p className="v2-faq-answer">{item[1]}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeChecklist() {
  const subject = encodeURIComponent("Send me the enquiry follow-up checklist");
  const body = encodeURIComponent("Hi James,\n\nPlease send me the enquiry follow-up checklist.\n\nMy website is: \nWhat I sell is: \n");
  return (
    <section className="v2-section home-checklist-section" id="chapter-checklist">
      <div className="section-wrap home-checklist">
        <div>
          <span className="v2-eyebrow">Not ready to book?</span>
          <h2 className="v2-display">Check where your enquiries <em>go cold.</em></h2>
          <p>Use this five-minute check on your own business. If you tick two or more, a check-up will probably pay for itself.</p>
          <ul>
            {["Enquiries land in more than one inbox, with no single list.", "The first reply depends on someone being free.", "Booked calls and visits get no automatic reminder.", "No follow-up goes out when someone does not reply.", "Nobody asks happy clients for a review, every time."].map((item) => (
              <li key={item}><CheckCircle2 size={19} color="#e2ae35" />{item}</li>
            ))}
          </ul>
        </div>
        <div className="home-card">
          <h3>Want me to look at yours?</h3>
          <p>Send me your website and I will reply with the first three leaks I can see, in plain language. No pitch deck, no obligation.</p>
          <p style={{marginTop:20}}><a className="button button-navy" href={`mailto:${email}?subject=${subject}&body=${body}`}>Email me for a mini-audit <ArrowUpRight size={16} /></a></p>
          <p className="home-note" style={{marginTop:16}}>This opens your email app with the message prepared. Nothing is submitted or stored on this website, and there is no automatic download yet.</p>
          <p style={{marginTop:18}}><a className="v2-link" href={bookingUrl} target="_blank" rel="noreferrer">Or book a 30-minute intro call <ArrowRight size={14} /></a></p>
        </div>
      </div>
    </section>
  );
}

function Home() {
  const reduceMotion = useReducedMotion();
  const heroParent = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
  };
  const heroChild = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 0.61, 0.36, 1] } },
  };
  return (
    <div className="home-light">
      <ScrollProgress />
      <section className="home-hero" id="chapter-hero">
        <div className="section-wrap home-hero-grid">
          <motion.div
            className="home-hero-copy"
            variants={heroParent}
            initial={reduceMotion ? false : "hidden"}
            animate="visible"
          >
            <motion.p className="home-hero-name" variants={heroChild}>
              <strong>James Akingbade</strong> · Independent digital specialist
            </motion.p>
            <motion.h1 className="v2-display home-hero-title" variants={heroChild}>
              I build the website and follow-up systems that turn enquiries into <em>booked clients.</em>
            </motion.h1>
            <motion.p className="home-hero-desc" variants={heroChild}>
              I help service businesses capture, reply to, and follow up every lead: conversion-focused websites, GoHighLevel CRM automation, and clear visual communication, with interactive learning and presentations when your team or clients need training.
            </motion.p>
            <motion.div className="home-hero-actions" variants={heroChild}>
              <a className="button button-navy" href={bookingUrl} target="_blank" rel="noreferrer">
                Book a 30-minute intro call <ArrowRight size={17} />
              </a>
              <Link className="button button-outline" to="/work">See selected work</Link>
            </motion.div>
            <motion.div className="home-hero-meta" variants={heroChild}>
              <span><MapPin size={15} /> Based in Nigeria, working globally</span>
              <span><CalendarDays size={15} /> Booking intro calls through my calendar</span>
              <span><CheckCircle2 size={15} /> You hire me directly, not an agency</span>
            </motion.div>
            <motion.dl className="home-stats" variants={heroChild} aria-label="Proof at a glance">
              <div><dt><Counter value={26} /></dt><dd>projects listed</dd></div>
              <div><dt><Counter value={4} /></dt><dd>live websites linked</dd></div>
              <div><dt><Counter value={8} /></dt><dd>published client reviews</dd></div>
            </motion.dl>
          </motion.div>
          <motion.div
            className="home-hero-photo"
            initial={reduceMotion ? false : { opacity: 0, scale: 0.97, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: [0.22, 0.61, 0.36, 1] }}
          >
            <img src={portrait} alt="James Akingbade, independent digital specialist" />
            <div className="home-hero-badge">
              <strong>Websites + CRM follow-up</strong>
              <span>One specialist, start to finish</span>
            </div>
          </motion.div>
        </div>
      </section>
      <HomeProblems />
      <Capabilities />
      <SelectedWork />
      <div id="chapter-proof"><HomeReviews eyebrow="Client reviews" /></div>
      <ProcessSection />
      <HomePackages />
      <HomeAbout />
      <HomeFaq />
      <HomeChecklist />
    </div>
  );
}

function Industries() {
  return (
    <>
      <section className="v2-industry-hero">
        <div className="section-wrap">
          <span className="v2-eyebrow">THE BEAKON / INDUSTRY PRACTICE</span>
          <h1 className="v2-display v2-industry-title">
            Different sectors.
            <br />
            <em>The same discipline.</em>
          </h1>

          <div className="v2-industry-hero-grid">
            <div>
              <p className="v2-lede" style={{ maxWidth: "56ch" }}>
                The problems rhyme more than they differ: enquiries lost, follow-up
                forgotten, systems held together by memory. Pick the industry closest
                to your business and see the systems and the work built around it.
              </p>
            </div>

            <aside className="v2-industry-hero-side">
              <span className="v2-badge">04 INDUSTRY LENSES</span>
              <p>
                Every lens is drawn from project work in that sector — not a template
                with the industry name swapped in.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="v2-section">
        <div className="section-wrap">
          <div className="v2-industry-list">
            {industries.map((industry) => {
              const Icon = industryIcons[industry.icon];
              return (
                <Link
                  className="v2-industry-tile"
                  key={industry.slug}
                  to={`/industries/${industry.slug}`}
                >
                  <div className="v2-industry-tile-top">
                    <Icon size={24} strokeWidth={1.4} />
                    <span className="v2-kicker">{industry.short}</span>
                  </div>
                  <h2>{industry.name}</h2>
                  <p>{industry.promise}</p>
                  <span className="v2-link">
                    Open this lens <ArrowUpRight size={14} />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}

function IndustryPage() {
  const { slug } = useParams();
  const industry = getIndustry(slug);

  if (!industry) {
    return (
      <section className="section-wrap not-found">
        <span className="eyebrow">INDUSTRY NOT FOUND</span>
        <h1>That lens doesn't exist yet.</h1>
        <Link className="button button-gold" to="/industries">
          View all industries
        </Link>
      </section>
    );
  }

  const Icon = industryIcons[industry.icon];

  return (
    <>
      <section
        className="v2-industry-hero"
        style={{ "--v2-accent": industry.accent, "--v2-accent-soft": industry.accent }}
      >
        <div className="v2-hero-aurora" aria-hidden="true" />
        <div className="section-wrap">
          <Link className="v2-back" to="/industries">
            <ArrowRight className="back-link-icon" size={14} />
            All industry lenses
          </Link>

          <span className="v2-eyebrow">{industry.eyebrow}</span>

          <h1 className="v2-display v2-industry-title">
            {[0, 2].map((index) => (
              <span key={`${industry.slug}-title-${index}`}>
                {industry.headline[index]}{" "}
                <em>{industry.headline[index + 1]}</em>
              </span>
            ))}
          </h1>

          <div className="v2-industry-hero-grid">
            <div>
              <p className="v2-lede" style={{ maxWidth: "54ch" }}>
                {industry.promise}
              </p>

              <div className="v2-industry-stats">
                {proofStats.map((stat) => (
                  <div className="v2-industry-stat" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <aside className="v2-industry-hero-side">
              <span className="v2-badge">
                <Icon size={12} strokeWidth={1.8} />
                {industry.name}
              </span>
              <p>{industry.lensNote}</p>
              <Link className="v2-link" to="/contact">
                Start with an audit <ArrowUpRight size={14} />
              </Link>
            </aside>
          </div>
        </div>
      </section>

      <PainSection industry={industry} />
      <SystemsSection industry={industry} />
      <SelectedWork industry={industry} />
      <ProcessSection />
      <PackagesSection industry={industry} />
      <FaqSection industry={industry} />
      <ContactBanner />
    </>
  );
}

function Work() {
  const [searchParams, setSearchParams] = useSearchParams();
  const collectionHeadingRef = useRef(null);
  const [filterWasSelected, setFilterWasSelected] = useState(false);
  const requestedCategory = searchParams.get("category");
  const categories = [
    "All",
    ...new Set(allProjects.map((project) => project.category)),
  ];
  const validCategory = categories.includes(requestedCategory)
    ? requestedCategory
    : "All";
  const [filter, setFilter] = useState(validCategory);

  useEffect(() => {
    setFilter(validCategory);
  }, [validCategory]);

  // When a category is opened from the Work dropdown, bring its heading
  // into view immediately so the visitor sees the selected category change.
  useEffect(() => {
    if (validCategory === "All") return;
    collectionHeadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [validCategory]);

  useEffect(() => {
    if (!filterWasSelected) return;
    collectionHeadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    setFilterWasSelected(false);
  }, [filter, filterWasSelected]);

  const visibleProjects =
    filter === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === filter);

  return (
    <>
      <section className="portfolio-hero section-wrap">
        <div className="portfolio-hero-copy">
          <span className="eyebrow">THE BEAKON / SELECTED WORK</span>
          <h1>Ideas made<br /><span>visible.</span></h1>
          <p>
            A collection of digital experiences, business systems,
            automation and creative solutions shaped around real needs.
          </p>
          <div className="portfolio-hero-meta">
            <span>STRATEGY</span><i /><span>SYSTEMS</span><i /><span>DESIGN</span>
          </div>
        </div>
        <div className="portfolio-hero-aside">
          <span className="portfolio-aside-mark">B.</span>
          <p>Every project starts with a question: how can this work better?</p>
          <span className="eyebrow">A THOUGHTFUL APPROACH TO DIGITAL WORK</span>
        </div>
      </section>

      <section className="section-wrap portfolio-redesign">
        <div className="portfolio-toolbar redesign-toolbar">
          <div>
            <span className="eyebrow">THE PROJECT COLLECTION</span>
            <p>{visibleProjects.length} selected projects</p>
          </div>
          <div className="filter-list" aria-label="Filter projects">
            {categories.map((category) => (
              <button
                key={category}
                className={filter === category ? "filter-button active" : "filter-button"}
                aria-pressed={filter === category}
                onClick={() => {
                  if (filter === category) {
                    collectionHeadingRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                    return;
                  }
                  setFilter(category);
                  setFilterWasSelected(true);
                  if (category === "All") setSearchParams({});
                  else setSearchParams({ category });
                }}
                type="button"
              >
                {filter === category && <CheckCircle2 size={14} aria-hidden="true" />}
                {category}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          ref={collectionHeadingRef}
          className="portfolio-collection-heading"
          key={`heading-${filter}`}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          <div>
            <span className="eyebrow">{filter === "All" ? "ALL SELECTED WORK" : "NOW VIEWING / " + filter.toUpperCase()}</span>
            <h2>{filter === "All" ? "Explore the collection." : filter + "."}</h2>
          </div>
          <span>{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span>
        </motion.div>

        <motion.div
          className="project-grid portfolio-editorial-grid"
          key={`projects-${filter}`}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.38, staggerChildren: 0.04 }}
          style={{ scrollMarginTop: "110px" }}
          aria-live="polite"
        >
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </motion.div>

        {visibleProjects.length === 0 && (
          <p className="portfolio-empty-state">No projects are listed in this category yet.</p>
        )}
      </section>
      <ContactBanner />
    </>
  );
}

function ProjectDetails() {
  const { slug } = useParams();
  const collection = allProjects;
  const projectIndex = collection.findIndex(
    (item) => item.slug === slug
  );
  const project = collection[projectIndex];

  if (!project) {
    return (
      <section className="section-wrap not-found">
        <span className="eyebrow">PROJECT NOT FOUND</span>
        <h1>Let's get you back on track.</h1>
        <Link className="button button-gold" to="/work">
          Return to work
        </Link>
      </section>
    );
  }

  if (project.caseStudy) {
    const CaseStudy = caseStudyComponents[project.slug] || MidlifeCaseStudy;

    return (
      <>
        <CaseStudy />
        <ContactBanner />
      </>
    );
  }

  const isWebsite = Boolean(project.liveUrl);
  const study = project.study;

  // Projects without a written study still get the case study hero. These
  // facts are read straight off the project record, so nothing is asserted
  // that the entry does not already say.
  const facts = [
    { label: "Type", value: projectType(project) },
    ...(study?.facts ||
    [
      project.category && { label: "Discipline", value: project.category },
      project.tools?.[0] && { label: "Built with", value: project.tools[0] },
      project.kind === "video" && { label: "Format", value: "Interactive media" },
      project.kind === "pdf" && { label: "Format", value: "Presentation deck" },
    ]).filter(Boolean)];

  const gallery = project.images?.length
    ? project.images
    : project.cover
      ? [project.cover]
      : [];

  const nextProject =
    collection[(projectIndex + 1) % collection.length];

  const previousProject =
    collection[
      (projectIndex - 1 + collection.length) % collection.length
    ];

  const relatedReview = publishedReviews.find((review) =>
    project.category.includes("Presentation")
      ? review.service.toLowerCase().includes("presentation")
      : project.category.includes("Interactive")
        ? review.service.toLowerCase().includes("genially")
        : review.name === "holackary"
  );

  return (
    <>
      <section className="project-detail-hero editorial-detail-hero section-wrap">
        <Link to="/work" className="back-link">
          <ArrowRight className="back-link-icon" size={16} />
          Back to selected work
        </Link>

        <div className="detail-heading-meta">
          <span className="eyebrow">{project.category}</span>
          <span className="detail-project-number">
            PROJECT {String(projectIndex + 1).padStart(2, "0")} /{" "}
            {String(collection.length).padStart(2, "0")}
          </span>
        </div>

        <h1>{project.title}</h1>

        <p className="detail-introduction">
          {study ? study.positioning : project.description}
        </p>
        {project.kind && <span className="project-creator-note">Created by James Akingbade · {project.tools.join(" & ")}</span>}

        {facts.length > 0 && (
          <dl className="cs-facts">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="tag-list detail-tags">
          {project.tools?.map((tool) => (
            <span key={tool}>{tool}</span>
          ))}
        </div>

        {isWebsite && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="button button-gold detail-live-button"
          >
            Visit live website <ArrowUpRight size={17} />
          </a>
        )}
      </section>

      <section className="section-wrap editorial-detail-content">
        <div className={`detail-main-visual ${project.kind ? `detail-${project.kind}-visual` : ""}`}>
          {project.kind === "video" ? (
            <video
              className="portfolio-video"
              controls
              playsInline
              preload="metadata"
              poster={project.cover || undefined}
              onLoadedMetadata={(event) => {
                event.currentTarget.muted = false;
                event.currentTarget.volume = 1;
              }}
            >
              <source src={project.media} type="video/mp4" />
              Your browser does not support HTML video.
            </video>
          ) : project.kind === "pdf" ? (
            <div className="portfolio-document-viewer">
              <iframe src={`${project.media}#toolbar=1&navpanes=0`} title={`${project.title} PDF preview`} loading="lazy" />
              <a className="button button-gold" href={project.media} target="_blank" rel="noreferrer">Open full presentation <ArrowUpRight size={17} /></a>
            </div>
          ) : project.cover ? (
            <img src={project.cover} alt={`${project.title} project preview`} />
          ) : (
            <div className="website-project-preview detail-website-preview">
              <span className="website-preview-overline">
                {project.previewOverline || "THE BEAKON / WEBSITE REDESIGN"}
              </span>
              <strong>{project.previewLabel || project.title}</strong>
              <span>{project.previewDescription || project.description}</span>
            </div>
          )}
        </div>

        <div className="detail-content-grid">
          <div className="detail-section-heading">
            <span className="eyebrow">01 / THE PROBLEM</span>
            <h2>
              {isWebsite ? "What this site had to fix." : project.kind === "video" ? "Watch the experience." : project.kind === "pdf" ? "Explore the presentation." : "The process that needed organising."}
            </h2>
          </div>

          <div className="detail-project-copy">
            <p>{project.overview || project.description}</p>
            {study?.brief?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="cs-section">
          <div className="detail-section-heading">
            <span className="eyebrow">02 / WHAT JAMES BUILT</span>
            <h2>Delivered, in plain terms.</h2>
          </div>
          <div className="detail-project-copy">
            <ul className="project-work-list">
              {(project.work || []).map((item) => (
                <li key={item}>
                  <CheckCircle2 size={17} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            {study?.siteDoes && (
              <ul className="cs-does">
                {study.siteDoes.map((item) => (
                  <li key={item.title}>
                    <strong>{item.title}</strong>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="cs-section">
          <div className="detail-section-heading">
            <span className="eyebrow">03 / MY ROLE</span>
            <h2>You hire me directly.</h2>
          </div>
          <div className="detail-project-copy">
            <p>
              I handled the {project.category.toLowerCase()} work shown on this page
              {project.tools?.length ? ` using ${project.tools.join(", ")}` : ""}, and I explain
              each part in plain language before and during a build, so you always know
              what is being made and why.
            </p>
            <p className="cs-delivered-note">
              <strong>What was delivered:</strong> {(project.work || []).join("; ")}.
              {isWebsite
                ? " The live website is linked on this page so you can explore the finished result yourself."
                : " Results are only stated on this site where a client has approved them; otherwise this page shows the deliverables themselves."}
            </p>
            {isWebsite && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-navy detail-live-button">
                Visit live website <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>

        {relatedReview && (
          <div className="cs-section cs-related-review">
            <div className="detail-section-heading">
              <span className="eyebrow">CLIENT FEEDBACK</span>
              <h2>In a client's own words.</h2>
            </div>
            <div className="detail-project-copy">
              <ReviewCard review={relatedReview} />
              <p><Link className="v2-link" to="/reviews">Read all 8 reviews <ArrowRight size={14} /></Link></p>
            </div>
          </div>
        )}


        {project.kind === "pdf" && (
          <div className="detail-document-action">
            <a className="text-link" href={project.media} target="_blank" rel="noreferrer">Open presentation in a new tab <ArrowUpRight size={17} /></a>
          </div>
        )}

        {!project.kind && gallery.length > 1 && (
          <div className="detail-gallery-section">
            <div className="detail-gallery-heading">
              <div>
                <span className="eyebrow">02 / PROJECT GALLERY</span>
                <h2>More from the project.</h2>
              </div>
              <span>
                {String(gallery.length).padStart(2, "0")} IMAGES
              </span>
            </div>

            <div className="editorial-project-gallery">
              {gallery.map((image, index) => (
                <figure key={`${project.slug}-${index}`}>
                  <img
                    src={image}
                    alt={`${project.title} project evidence ${index + 1}`}
                    loading="lazy"
                  />
                  <figcaption>
                    {String(index + 1).padStart(2, "0")} /{" "}
                    {project.title}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        <div className="detail-tools-section">
          <span className="eyebrow">TOOLS & TECHNOLOGIES</span>
          <div className="detail-tools-list">
            {project.tools?.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>

        <div className="detail-navigation">
          <Link to={`/work/${previousProject.slug}`}>
            <span className="eyebrow">
              <ArrowRight className="detail-prev-icon" size={14} />
              PREVIOUS PROJECT
            </span>
            <strong>{previousProject.title}</strong>
          </Link>

          <Link to={`/work/${nextProject.slug}`}>
            <span className="eyebrow">
              NEXT PROJECT <ArrowUpRight size={14} />
            </span>
            <strong>{nextProject.title}</strong>
          </Link>
        </div>

        <div className="cs-next-cta">
          <div>
            <span className="eyebrow">LIKE WHAT YOU SEE?</span>
            <p>Thirty minutes, no pitch. Bring the problem and I will tell you straight whether I can help.</p>
          </div>
          <a className="button button-navy" href={bookingUrl} target="_blank" rel="noreferrer">
            Book a 30-minute call <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}



function About() {
  const principles = [
    {
      number: "01",
      title: "Clarity",
      description:
        "Make complex ideas easier to understand, communicate and act on.",
      keyword: "SEE THE BIGGER PICTURE",
    },
    {
      number: "02",
      title: "Purpose",
      description:
        "Choose tools and approaches based on the problem they are meant to solve.",
      keyword: "MAKE EVERY CHOICE COUNT",
    },
    {
      number: "03",
      title: "Usability",
      description:
        "Create digital experiences and systems that work for the people using them.",
      keyword: "DESIGN FOR PEOPLE",
    },
  ];

  return (
    <>
      <section className="about-hero section-wrap">
        <div className="about-hero-copy">
          <span className="eyebrow">ABOUT / THE PERSON BEHIND THE BEAKON</span>

          <h1>
            Curious by nature.<br />
            <span>Purposeful by design.</span>
          </h1>

          <p>
            I'm James Akingbade, a Technology & Digital Solutions Consultant
            interested in bringing together business thinking, technology
            and creativity to make useful things happen.
          </p>

          <div className="about-hero-meta">
            <span>TECHNOLOGY</span>
            <i />
            <span>BUSINESS SYSTEMS</span>
            <i />
            <span>DIGITAL EXPERIENCES</span>
          </div>
          <ProofLinks className="about-proof" />
        </div>

        <motion.div
          className="about-hero-image"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={aboutPortrait} alt="James Akingbade" />
          <div className="about-image-caption">
            <span>JAMES AKINGBADE</span>
            <span>THE PERSON BEHIND THE BEAKON</span>
          </div>
        </motion.div>
      </section>

      <section className="about-story-section">
        <div className="section-wrap about-story-grid">
          <Reveal className="about-story-heading">
            <span className="eyebrow">01 / THE STORY</span>
            <h2>
              More than the tools.<br />
              <span>It's about what they make possible.</span>
            </h2>
          </Reveal>

          <Reveal className="about-story-copy">
            <p className="about-story-lead">
              Good solutions begin with understanding.
            </p>

            <p>
              My work sits across CRM systems, business automation, website
              experiences and interactive digital content. I enjoy
              understanding how a business works, identifying where things
              can improve and finding practical ways to make that happen.
            </p>

            <p>
              I believe technology should support people, not make their work
              more complicated. That means paying attention to the details,
              understanding the purpose behind a project and choosing tools
              that serve the bigger picture.
            </p>

            <p>
              I studied English and Literary Studies at Obafemi Awolowo
              University, graduating in 2020. That background continues to
              shape how I think about communication, structure and the way
              people experience information.
            </p>

            <div className="about-education-note">
              <span className="eyebrow">ACADEMIC BACKGROUND</span>
              <strong>Obafemi Awolowo University</strong>
              <span>English and Literary Studies · 2020</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="about-principles about-principles-redesign">
        <div className="section-wrap">
          <Reveal className="about-principles-heading">
            <span className="eyebrow">02 / WHAT GUIDES THE WORK</span>
            <h2>
              Principles behind<br />
              <span>every solution.</span>
            </h2>
            <p>
              The tools may change from project to project. The thinking
              behind the work stays grounded in these principles.
            </p>
          </Reveal>

          <div className="about-principle-grid">
            {principles.map((principle, index) => (
              <Reveal className="about-principle-card" key={principle.number}>
                <span className="about-principle-number">
                  {principle.number}
                </span>
                <div className="about-principle-symbol">
                  {index === 0 && <Layers3 size={25} />}
                  {index === 1 && <Sparkles size={25} />}
                  {index === 2 && <Workflow size={25} />}
                </div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
                <span className="about-principle-keyword">
                  {principle.keyword}
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap toolkit-section about-toolkit-redesign">
        <Reveal className="toolkit-heading">
          <span className="eyebrow">03 / TOOLS & PLATFORMS</span>
          <h2>
            The right tools<br />
            for the <span>right purpose.</span>
          </h2>
          <p>
            My toolkit is flexible. The platforms I use depend on the
            requirements, people and goals of each project.
          </p>
        </Reveal>

        <div className="tool-cloud about-tool-cloud">
          {tools.map((tool, index) => (
            <motion.span
              key={tool}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.035 }}
            >
              {tool}
            </motion.span>
          ))}
        </div>
      </section>

      <ContactBanner />
    </>
  );
}



function Services() {
  return (
    <>
      <section className="services-hero section-wrap">
        <Reveal className="services-hero-copy">
          <span className="eyebrow">
            SERVICES / WHAT I BRING TO THE TABLE
          </span>

          <h1>
            The right solution.
            <br />
            <span>Built around your needs.</span>
          </h1>

          <p>
            Every business has different challenges. I bring together
            technology, systems thinking and creative execution to build
            practical solutions that help businesses work better.
          </p>

          <Link className="services-hero-link" to="/contact">
            Let's discuss your project
            <ArrowRight size={18} />
          </Link>
        </Reveal>

        <motion.div
          className="services-hero-aside"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="services-aside-mark">B.</span>
          <span className="eyebrow">THE BEAKON APPROACH</span>
          <p>
            Understand the challenge.
            <br />
            Find the right approach.
            <br />
            Build with purpose.
          </p>
          <div className="services-aside-line" />
          <span className="services-aside-caption">
            STRATEGY · TECHNOLOGY · EXECUTION
          </span>
        </motion.div>
      </section>

      <section className="services-overview">
        <div className="section-wrap">
          <div className="services-overview-heading">
            <div>
              <span className="eyebrow">01 / AREAS OF EXPERTISE</span>
              <h2>
                What I can help<br />
                <span>you build.</span>
              </h2>
            </div>

            <p>
              Explore the different ways I can support your business,
              from connected systems and digital experiences to
              interactive content and creative solutions.
            </p>
          </div>

          <div className="services-detail-grid">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <Reveal
                  className="services-detail-card"
                  key={service.number}
                >
                  <div className="services-card-top">
                    <span className="services-card-number">
                      {service.number}
                    </span>
                    <div className="services-card-icon">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>
                    <span className="services-card-index">
                      0{index + 1}
                    </span>
                  </div>

                  <h3>{service.title}</h3>

                  <p className="services-card-description">
                    {service.description}
                  </p>

                  <div className="services-card-divider" />

                  <span className="services-includes-label">
                    WHAT THIS CAN INCLUDE
                  </span>

                  <ul className="services-includes-list">
                    {service.items.map((item) => (
                      <li key={item}>
                        <span className="services-list-marker">↗</span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    className="services-card-link"
                    to="/contact"
                  >
                    Discuss this service
                    <ArrowRight size={17} />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="services-process-section">
        <div className="section-wrap services-process-inner">
          <Reveal className="services-process-heading">
            <span className="eyebrow">02 / HOW I WORK</span>
            <h2>
              Thoughtful work.<br />
              <span>Clear process.</span>
            </h2>
            <p>
              The process starts with understanding what you need,
              not simply choosing a tool and hoping it works.
            </p>
          </Reveal>

          <div className="services-process-steps">
            <Reveal className="services-process-step">
              <span>01</span>
              <h3>Understand</h3>
              <p>
                Get clear on your goals, current challenges and
                what a useful solution should achieve.
              </p>
            </Reveal>

            <Reveal className="services-process-step">
              <span>02</span>
              <h3>Design</h3>
              <p>
                Map out the right approach, structure and tools
                for the requirements of your project.
              </p>
            </Reveal>

            <Reveal className="services-process-step">
              <span>03</span>
              <h3>Build</h3>
              <p>
                Bring the solution to life with attention to
                functionality, usability and detail.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}


const clientReviews = [
  {
    name: "ericrichards", service: "PowerPoint presentation",
    rating: "5.0",
    featured: true,
    quote: "Jamie is AMAZING. I recently had the pleasure of working with Jamie on a PowerPoint presentation, and I couldn't be happier! She created a stunning design that exceeded my expectations. Her attention to detail was remarkable, ensuring every slide looked polished and professional. Jamie also went above and beyond, making sure everything was perfect! Her communication was excellent, keeping me updated throughout the process. Plus, the turnaround was incredibly fast. If you need a PowerPoint that stands out, I highly recommend Jamie!",
  },
  {
    name: "ericaglover870", service: "Presentation design",
    rating: "5.0",
    featured: true,
    quote: "Jamie O is a visionary! I gave him something close to a blank canvas and he made my presentation come to life! Very impressive person to work with!",
  },
  {
    name: "holackary", service: "Client project",
    rating: "5.0",
    featured: true,
    quote: "Jamie - was prompt, knowledgeable and easy to work with. He was enthusiastic from the get go and it was a pleasure working with him. He was very helpful in defining the information he needed to get our project done quickly. Highly recommend!",
  },
  {
    name: "rguerra7714", service: "Canva presentation",
    rating: "5.0",
    featured: true,
    quote: "I needed this canva presentation quickly and Jamie delivered! The price was fair for a quick turnaround and the product was exactly what i needed!",
  },
  {
    name: "mslmastery", service: "Complex project delivery",
    rating: "5.0",
    featured: true,
    quote: "I gave him a very complex project and he delivered.",
  },
  { name: "nurjei", service: "Client project", rating: "4.3", quote: "Very great work" },
  { name: "riverstonedl", service: "Client project", rating: "3.7", quote: "Good communication. The work was completed quickly." },
  { name: "mew107", service: "Client project", rating: "4.0", quote: "Happy with the service from Jamie, would use again" },
  { name: "marcel_music85", service: "Genially interactive learning", rating: "5.0", quote: "Jamie is good with Genially and knows what needs to happen technically" },
];

function StarRating({ rating }) {
  const value = Number(rating);
  return (
    <span className="review-rating" aria-label={`${rating} out of 5 stars`}>
      <span className="review-stars" aria-hidden="true">
        ★★★★★
        <span className="review-stars-fill" style={{ width: `${(value / 5) * 100}%` }}>★★★★★</span>
      </span>
      <b>{rating}</b>
    </span>
  );
}

function ReviewCard({ review }) {
  return (
    <article className="review-card">
      <div className="review-card-top"><StarRating rating={review.rating} /></div>
      <blockquote>“{review.quote}”</blockquote>
      <div className="review-card-footer">
        <span className="review-avatar" aria-hidden="true">{review.name.charAt(0).toUpperCase()}</span>
        <div><strong>{review.name}</strong><small className="review-service">{review.service} · Past client review</small></div>
      </div>
    </article>
  );
}

// Reviews page: static masonry columns, each review exactly once.
// No marquee/motion here (James, v8); the homepage teaser keeps moving.
function ReviewGrid({ reviews }) {
  return (
    <div className="section-wrap reviews-masonry">
      {reviews.map((review, index) => (
        <Reveal key={review.name} delay={(index % 3) * 0.07} className="reviews-masonry-item">
          <ReviewCard review={review} />
        </Reveal>
      ))}
    </div>
  );
}

// Moving review marquee: one row scrolling, pausing on hover/touch.
// The duplicated set that makes the loop seamless is aria-hidden so
// it is never read twice. Homepage shows a few reviews only; the
// full set lives on /reviews.
function ReviewMarquee({ reviews }) {
  return (
    <div className="review-marquee">
      <div className="review-marquee-row">
        <div className="review-marquee-track">
          {reviews.map((review) => (
            <ReviewCard key={review.name} review={review} />
          ))}
          {reviews.map((review) => (
            <div key={`dup-${review.name}`} aria-hidden="true" className="review-marquee-dup">
              <ReviewCard review={review} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Eric Richards' long review is intentionally held back from public display for now.
const publishedReviews = clientReviews.filter((review) => review.name !== "ericrichards");

function HomeReviews({ eyebrow = "CLIENT EXPERIENCES" }) {
  return (
    <section className="home-reviews-section">
      <div className="section-wrap">
        <div className="reviews-section-heading">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2>Trusted by founders,<br /><span>agencies & creators.</span></h2>
          </div>
          <div className="home-reviews-intro">
            <p>A few recent reviews, in the clients' own words with the exact rating each client gave. Some reviewers knew me as Jamie.</p>
            <Link className="text-link" to="/reviews">Read all 8 reviews <ArrowRight size={17} /></Link>
          </div>
        </div>
      </div>
      <ReviewMarquee reviews={publishedReviews.slice(0, 4)} />
    </section>
  );
}

function Reviews() {
  return (
    <>
      <section className="reviews-hero section-wrap">
        <span className="eyebrow">THE BEAKON / CLIENT EXPERIENCES</span>
        <h1>Good work.<br /><span>Genuine words.</span></h1>
        <p>Feedback from people I've had the opportunity to work with, shared in their own words and with their exact ratings. Some reviewers knew me as Jamie.</p>
        <div className="reviews-summary">
          <strong>08</strong>
          <span>CLIENT REVIEWS</span>
          <i />
          <span>PAST CLIENT REVIEWS</span>
        </div>
      </section>

      <section className="reviews-page-carousel">
        <div className="section-wrap reviews-section-heading">
          <div>
            <span className="eyebrow">CLIENT FEEDBACK / IN THEIR OWN WORDS</span>
            <h2>Experiences worth<br /><span>sharing.</span></h2>
          </div>
          <p>Every project is a collaboration. These reviews offer a glimpse into the people, ideas and outcomes behind the work.</p>
        </div>
        <div className="section-wrap reviews-proof">
          <div>
            <strong>Client reviews</strong>
            <p>8 published reviews, shown in full with exact ratings. Average rating 4.6 out of 5 across the reviews on this page.</p>
          </div>
          <div className="reviews-proof-actions">
            <span className="reviews-proof-note">Reviewers knew me as Jamie / Jamie O</span>
            <a className="v2-link" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
          </div>
        </div>
        <ReviewGrid reviews={publishedReviews} />
        <div className="section-wrap reviews-page-note">
          <span>PAST CLIENT REVIEWS</span>
          <span>08 REVIEWS, SHOWN IN FULL</span>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}


function BookingSection() {
  return (
    <section className="section-wrap booking-section" id="book">
      <div className="booking-head">
        <span className="eyebrow">BOOK A CALL</span>
        <h2>
          Pick a time that<br />works for <span>you.</span>
        </h2>
        <p>
          Thirty minutes, no pitch. Bring the problem and I will tell you
          straight whether I can help.
        </p>
        <a
          className="booking-out"
          href={bookingUrl}
          target="_blank"
          rel="noreferrer"
        >
          Open the calendar in a new tab <ArrowUpRight size={15} />
        </a>
      </div>

      <div className="booking-frame">
        <iframe
          src={bookingUrl}
          title="Book a 30 minute call with James Akingbade"
          loading="lazy"
        />
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "Website and follow-up system", budget: "Not sure yet", timeline: "Not sure yet", project: "" });

  const submitForm = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Project enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nService: ${form.service}\nBudget range: ${form.budget}\nTimeline: ${form.timeline}\n\nProject details:\n${form.project}`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <PageIntro
        eyebrow="CONTACT / START A CONVERSATION"
        title={<>Let's make the next<br /><span>step a meaningful one.</span></>}
        description="Have a project, a process that needs improving or an idea you'd like to explore? Tell me a little about it."
      />
      <section className="section-wrap contact-page">
        <div className="contact-page-copy">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Good conversations<br />can lead to <span>good work.</span></h2>
          <p>
            Share what you're working on and what is not working as it should. I read every enquiry myself, and if I cannot help, I will say so plainly.
          </p>
          <a className="contact-method" href={`mailto:${email}`}>
            <Mail size={20} /><span><small>EMAIL</small>{email}</span><ArrowUpRight size={17} />
          </a>
          <a className="contact-method" href={`https://wa.me/${whatsapp}`} target="_blank" rel="noreferrer">
            <MessageCircle size={20} /><span><small>WHATSAPP</small>Start a conversation</span><ArrowUpRight size={17} />
          </a>
          <a className="contact-method" href={linkedin} target="_blank" rel="noreferrer">
            <ArrowUpRight size={20} /><span><small>LINKEDIN</small>Connect professionally</span><ArrowUpRight size={17} />
          </a>
          <a className="contact-method" href={bookingUrl} target="_blank" rel="noreferrer">
            <CalendarDays size={20} /><span><small>BOOK A CALL</small>30-minute intro call</span><ArrowUpRight size={17} />
          </a>
          <div className="contact-location"><MapPin size={17} /> Oyo State, Nigeria · Available for remote projects</div>
        </div>

        <form className="contact-form" onSubmit={submitForm}>
          <span className="eyebrow">TELL ME ABOUT YOUR PROJECT</span>
          <label>
            Your name
            <input
              required
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              placeholder="How should I address you?"
            />
          </label>
          <label>
            Your email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              placeholder="you@company.com"
            />
          </label>
          <label>
            What do you need help with?
            <select value={form.service} onChange={(event) => setForm({ ...form, service: event.target.value })}>
              <option>Website and follow-up system</option>
              <option>CRM and automation (GoHighLevel)</option>
              <option>Website design or redesign</option>
              <option>Interactive learning or eLearning</option>
              <option>Presentation design</option>
              <option>Not sure yet</option>
            </select>
          </label>
          <label>
            Budget range
            <select value={form.budget} onChange={(event) => setForm({ ...form, budget: event.target.value })}>
              <option>Not sure yet</option><option>Under $500</option><option>$500 to $1,500</option><option>$1,500 to $3,000</option><option>Over $3,000</option>
            </select>
          </label>
          <label>
            Timeline
            <select value={form.timeline} onChange={(event) => setForm({ ...form, timeline: event.target.value })}>
              <option>Not sure yet</option><option>As soon as possible</option><option>Within a month</option><option>1 to 3 months</option><option>Just researching</option>
            </select>
          </label>
          <label>
            What would you like to work on?
            <textarea
              required
              rows="6"
              value={form.project}
              onChange={(event) => setForm({ ...form, project: event.target.value })}
              placeholder="Tell me a little about your project, goals or challenge..."
            />
          </label>
          <button className="button button-gold" type="submit">
            Prepare email <ArrowUpRight size={17} />
          </button>
          <p className="form-note">
            This form opens your email app with your message prepared. It does
            not send or store your information on this website.
          </p>
        </form>
      </section>

      <BookingSection />
    </>
  );
}

function ContactBanner() {
  return (
    <section className="contact-banner closing-cta">
      <div className="section-wrap closing-cta-inner">
        <Reveal className="closing-cta-copy">
          <span className="eyebrow">THE NEXT STEP</span>

          <h2>
            Have an idea<br />
            worth <span>building?</span>
          </h2>

          <p>
            Whether you're improving a business process, building a digital
            experience or exploring a new idea, let's talk about what
            comes next.
          </p>

          <div className="closing-cta-actions">
            <Link className="button button-gold" to="/contact">
              Start a conversation <ArrowUpRight size={17} />
            </Link>

            <a
              className="closing-booking-link"
              href={bookingUrl}
              target="_blank"
              rel="noreferrer"
            >
              <CalendarDays size={17} />
              Book a 30-minute call
            </a>

            <a
              className="closing-whatsapp-link"
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} />
              Connect on WhatsApp
            </a>
          </div>
        </Reveal>

        <Reveal className="closing-cta-side">
          <span className="closing-cta-mark">B.</span>
          <span className="closing-cta-side-label">
            THE BEAKON
            <i />
            TECHNOLOGY · CREATIVITY · DIRECTION
          </span>
        </Reveal>

        <div className="closing-cta-bottom">
          <span>LET'S MAKE SOMETHING MEANINGFUL.</span>
          <Link to="/work">
            REVISIT SELECTED WORK <ArrowUpRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function NotFound() {
  return (
    <section className="section-wrap not-found">
      <span className="eyebrow">404 / PAGE NOT FOUND</span>
      <h1>This isn't the page<br /><span>you were looking for.</span></h1>
      <Link className="button button-gold" to="/">Back to home</Link>
    </section>
  );
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/work/:slug" element={<ProjectDetails />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/industries/:slug" element={<IndustryPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/insights/:slug" element={<ArticlePage />} />
          <Route path="/vision-studio" element={<VisionStudioPage />} />
          <Route path="/vision-studio/preview" element={<VisionStudioPreview />} />
          <Route path="/vision-studio/success" element={<VisionStudioSuccess />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export function AppShell() {
  return (
    <>
      <ScrollToTop />
      <DocumentMeta />
      <div id="top">
        <Navbar />
        <AnimatedRoutes />
        <Footer />
      </div>
      <SiteActionBar />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;

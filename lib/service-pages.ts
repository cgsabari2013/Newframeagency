/**
 * DEDICATED SERVICE PAGES — /services/<slug>/
 * Each page targets one service and has its own copy. Keep claims factual: no prices,
 * rankings, client names or results unless they are real and verified.
 * Commercial answers (files, revisions, ad spend) must stay in line with app/terms/page.tsx.
 */
import type { ServiceIconKey } from "./services";
import type { Project, VisualKind } from "./projects";
import { serviceLinks, type ServiceLink } from "./service-links";

export type Faq = { q: string; a: string };
export type TitledText = { t: string; d: string };

export type ServicePage = ServiceLink & {
  /** Must match a title in lib/services.ts, because the enquiry form validates against it. */
  enquiryService: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  highlight: string[];
  intro: string;
  icon: ServiceIconKey;
  visual: VisualKind;
  tone: Project["tone"];
  answer: { q: string; a: string[] };
  includes: TitledText[];
  suits: string[];
  needs: string[];
  process: TitledText[];
  cost: { lead: string; factors: TitledText[] };
  faqs: Faq[];
  related: string[];
  updated: string;
};

const UPDATED = "2026-12-16";

const pages: (Omit<ServicePage, "name" | "parent">)[] = [
  {
    slug: "seo",
    enquiryService: "Search Engine Optimisation (SEO)",
    metaTitle: "SEO Services: Technical, On-Page & Local | NewFrame",
    metaDescription: "SEO services covering audits, technical fixes, on-page work, local search and content. See what is included, how we work and how progress is reported.",
    h1: "SEO Services That Make You Easier to Find.",
    highlight: ["Find"],
    intro: "We find what stops search engines and customers from understanding your website, fix it in order of impact, and build the pages your buyers are searching for.",
    icon: "seo",
    visual: "web",
    tone: "sand",
    answer: {
      q: "What does an SEO service do?",
      a: [
        "Search engine optimisation (SEO) helps the right people find your website through unpaid search results. It covers three things: whether search engines can crawl and index your pages, whether each page clearly answers a search, and whether your business is trusted enough to be shown.",
        "The same groundwork supports AI-driven search such as Google AI Overviews, ChatGPT search, Copilot and Perplexity. These tools need pages they can access, clear facts about your business and content worth quoting.",
      ],
    },
    includes: [
      { t: "SEO audit", d: "A prioritised list of what is broken, what is missing and what is already working, with evidence for each point." },
      { t: "Technical SEO", d: "Indexing, sitemaps, canonical URLs, redirects, structured data, speed and mobile usability." },
      { t: "Keyword and page planning", d: "One clear page for each search need, so your own pages do not compete with each other." },
      { t: "On-page SEO", d: "Titles, descriptions, headings, internal links and copy that answers the question behind the search." },
      { t: "Local SEO", d: "Google Business Profile, consistent business details and location content for the areas you really serve." },
      { t: "Content and reporting", d: "Useful articles and service pages, with regular reports based on Search Console and analytics data." },
    ],
    suits: [
      "Businesses whose customers search before they buy or enquire",
      "Websites that get visitors but few enquiries from search",
      "New websites that need a sound structure from the start",
      "Companies planning a redesign that do not want to lose existing rankings",
    ],
    needs: [
      "Access to Google Search Console and Analytics, or permission to set them up",
      "Access to your website or a contact who can publish changes",
      "Your most valuable services, locations and customer questions",
      "Someone who can check technical or industry facts in new content",
    ],
    process: [
      { t: "Audit", d: "We crawl the site, review Search Console data and check how your main pages appear in search." },
      { t: "Prioritise", d: "Fixes are ranked by likely impact and effort, so you can see what we will do first and why." },
      { t: "Implement", d: "We fix technical issues, then improve or create the pages that matter most to your business." },
      { t: "Measure", d: "We track indexing, searches, clicks and enquiries, then adjust the plan." },
    ],
    cost: {
      lead: "SEO is quoted after a first look at your website, because two sites with the same number of pages can need very different work.",
      factors: [
        { t: "Current condition", d: "A site with indexing or migration problems needs technical work before content." },
        { t: "Number of pages", d: "More services, products or locations mean more pages to plan and improve." },
        { t: "Competition", d: "A national or international search usually takes more content than a local one." },
        { t: "Who implements", d: "It matters whether we make the changes or guide your own developer." },
      ],
    },
    faqs: [
      { q: "How long does SEO take to show results?", a: "Technical fixes can be picked up within days or weeks of being crawled. Growth in rankings and enquiries usually takes months, and depends on your competition, the history of your domain and how quickly changes go live. We report progress along the way rather than asking you to wait without information." },
      { q: "Can you guarantee a number one ranking?", a: "No. Search engines decide rankings, and nobody outside them can promise a position. We commit to the work, the reasoning behind it and honest reporting." },
      { q: "What is the difference between SEO and GEO?", a: "SEO aims for visibility in search results. Generative engine optimisation (GEO) aims for your business to be mentioned or cited in AI-generated answers. The foundations are largely the same: accessible pages, clear facts and original content. We treat GEO as part of good SEO, not as a separate trick." },
      { q: "Do you need access to my website?", a: "For implementation, yes. If you would rather not share access, we can write exact instructions for your developer and check the changes once they are live." },
      { q: "Should I choose SEO or paid ads?", a: "Paid ads can bring visitors as soon as a campaign is approved, and stop when the budget stops. SEO takes longer to build but keeps working between campaigns. Many businesses use ads to learn which searches convert, then build SEO pages around them." },
    ],
    related: ["website-design-development", "performance-marketing", "social-media-marketing"],
    updated: UPDATED,
  },
  {
    slug: "ui-ux-design",
    enquiryService: "Website Design & Development",
    metaTitle: "UI/UX Design Agency for Websites & Apps | NewFrame",
    metaDescription: "UI/UX design for websites, apps and digital products: user flows, wireframes, interface design, design systems and clickable prototypes.",
    h1: "UI/UX Design for Products People Enjoy Using.",
    highlight: ["Enjoy"],
    intro: "We design websites, apps and SaaS interfaces around what people are trying to get done, then hand over files your developers can build from.",
    icon: "web",
    visual: "app",
    tone: "charcoal",
    answer: {
      q: "What is UI/UX design?",
      a: [
        "User experience (UX) design decides how a product works: the steps, the structure and the order of information. User interface (UI) design decides how it looks and responds: layout, type, colour, components and motion.",
        "The two belong together. A beautiful screen fails if people cannot find the next step, and a logical flow fails if it looks hard to trust. We work out the flow first, then design the interface on top of it.",
      ],
    },
    includes: [
      { t: "UX review", d: "A walk through your current product to find where people hesitate, get lost or give up." },
      { t: "User flows and site maps", d: "The shortest sensible route from arrival to the action that matters." },
      { t: "Wireframes", d: "Simple layouts that settle content and structure before any visual design begins." },
      { t: "Interface design", d: "High-fidelity screens for mobile, tablet and desktop, including empty, loading and error states." },
      { t: "Design systems", d: "Reusable components, type, colour and spacing rules that keep new screens consistent." },
      { t: "Prototypes and motion", d: "Clickable prototypes, plus transitions and micro-interactions that explain what just happened." },
    ],
    suits: [
      "SaaS and app teams that have features but an interface nobody planned",
      "Founders who need a prototype to show users or investors",
      "Businesses redesigning a website that looks dated or confuses visitors",
      "Development teams that need a designer for screens and handover",
    ],
    needs: [
      "The problem you want solved and who the users are",
      "Any existing product, analytics, feedback or support questions",
      "Your brand assets, or a note that branding is part of the project",
      "One decision-maker who can give combined feedback",
    ],
    process: [
      { t: "Understand", d: "We agree the users, their main tasks and how you will judge success." },
      { t: "Map", d: "Flows and wireframes come first, while changes are still quick to make." },
      { t: "Design", d: "We design key screens, agree the visual direction, then extend it across the product." },
      { t: "Hand over", d: "You receive organised design files, component notes and answers for your developers during the build." },
    ],
    cost: {
      lead: "The number of screens is only part of it. The thinking behind the first few screens usually takes more time than the rest.",
      factors: [
        { t: "Product complexity", d: "User roles, permissions and many states add more work than extra simple pages." },
        { t: "Starting point", d: "Extending an existing design system is quicker than creating one." },
        { t: "Platforms", d: "A responsive website, an iOS app and an Android app each have their own patterns." },
        { t: "Prototype depth", d: "A clickable walk-through takes less time than a prototype with detailed motion." },
      ],
    },
    faqs: [
      { q: "Do you design apps as well as websites?", a: "Yes. The process is the same for websites, mobile apps and web-based software: flows, wireframes, interface design and a prototype. App projects also need more attention to states, permissions and platform conventions." },
      { q: "Can my own developers build the design?", a: "Yes. We organise the files by page and component, document spacing and behaviour, and answer questions during the build. If you would like us to develop the website too, we can quote for both together." },
      { q: "How do you handle accessibility?", a: "We design with readable type sizes, sufficient colour contrast, clear focus states and touch targets that are easy to hit. We also avoid relying on colour alone to carry meaning. If you need to meet a specific standard, tell us at the start so it can shape the design." },
      { q: "Can you improve part of a product without redesigning everything?", a: "Yes, and it is often the better choice. We can focus on one journey, such as sign-up, checkout or booking, and apply the same patterns elsewhere later." },
      { q: "Do I own the design files?", a: "Ownership of the final approved designs passes to you once the project is fully paid. If you need editable working files, we list them in the proposal so there is no confusion later." },
    ],
    related: ["website-design-development", "branding-creative-design", "motion-graphics"],
    updated: UPDATED,
  },
  {
    slug: "website-design-development",
    enquiryService: "Website Design & Development",
    metaTitle: "Website Design & Development Services | NewFrame",
    metaDescription: "Responsive business websites, landing pages and online stores, designed around enquiries and built with speed and search in mind.",
    h1: "Websites Designed to Turn Visitors Into Enquiries.",
    highlight: ["Enquiries"],
    intro: "We plan, design and build responsive websites that load quickly, explain what you do and make the next step obvious.",
    icon: "web",
    visual: "web",
    tone: "peach",
    answer: {
      q: "What does a website project include?",
      a: [
        "A business website project covers planning, copy, design, development, testing and launch. The design is the visible part, but the plan decides whether the site works: which pages you need, what each one must answer and what you want visitors to do next.",
        "We build business websites, landing pages and online stores. Depending on how you want to manage the site, that can mean WordPress, Webflow or a custom build.",
      ],
    },
    includes: [
      { t: "Structure and content plan", d: "A page list based on what customers ask, with a clear purpose for each page." },
      { t: "Responsive design", d: "Layouts designed for phones first, then adapted for tablets and large screens." },
      { t: "Development", d: "WordPress, Webflow or custom builds, chosen for how you will edit and grow the site." },
      { t: "Landing pages", d: "Focused pages for campaigns, with one message and one action." },
      { t: "Search and speed basics", d: "Page titles, headings, sitemap, structured data, compressed images and clean code from day one." },
      { t: "Forms, tracking and care", d: "Enquiry forms, analytics, conversion tracking and ongoing maintenance if you need it." },
    ],
    suits: [
      "Businesses that need a first professional website",
      "Companies whose current site is slow, dated or hard to update",
      "Campaigns that need a landing page rather than a whole website",
      "Shops that want to take orders online",
    ],
    needs: [
      "Your services, prices or products, and the questions customers ask most",
      "Logo, brand colours and any photos you have the right to use",
      "Access to your domain and hosting, if you already have them",
      "Two or three websites you like, with a note on why",
    ],
    process: [
      { t: "Plan", d: "We agree the goal, the pages and the content each page needs." },
      { t: "Design", d: "You review the main pages first, then we extend the approved style to the rest." },
      { t: "Build and test", d: "We develop the site and check forms, links, speed and layouts on real screen sizes." },
      { t: "Launch", d: "We connect the domain, redirect old pages, submit the sitemap and show you how to make edits." },
    ],
    cost: {
      lead: "A landing page and an online store are very different projects, so we quote once the page list and features are clear.",
      factors: [
        { t: "Pages and templates", d: "Ten pages that share one layout take less work than ten unique layouts." },
        { t: "Features", d: "Payments, bookings, logins and integrations each need building and testing." },
        { t: "Content", d: "Writing copy or producing images adds time, but usually improves the result most." },
        { t: "Platform", d: "Hosting, licences and paid plugins are separate running costs." },
      ],
    },
    faqs: [
      { q: "Should I choose WordPress, Webflow or a custom website?", a: "WordPress suits sites with a lot of content and many editors. Webflow suits design-led marketing sites that a small team updates. A custom build suits sites that need speed, unusual features or links to other systems. We recommend one after hearing how you will use the site." },
      { q: "Will my website work on mobile phones?", a: "Yes. We design for small screens first and test the finished pages at common phone, tablet and desktop sizes before launch." },
      { q: "Is SEO included?", a: "The technical basics are part of the build: clean URLs, titles, headings, a sitemap, structured data and fast-loading pages. Ongoing SEO, such as keyword research, new content and local search, is a separate service." },
      { q: "What happens to my old pages and rankings?", a: "Before launch we list your existing URLs and redirect the useful ones to the closest new page. This helps visitors and search engines find the new version, although some movement in rankings is normal after a redesign." },
      { q: "Do I need a cookie banner?", a: "It depends on where your visitors are and which tools you use. If you serve people in the EU or UK and use analytics or advertising cookies, you generally need consent first. We can build the banner so those tools wait for a choice, but your legal adviser should confirm what applies to you." },
    ],
    related: ["ui-ux-design", "seo", "branding-creative-design"],
    updated: UPDATED,
  },
  {
    slug: "motion-graphics",
    enquiryService: "Video Production & Motion Graphics",
    metaTitle: "Motion Graphics & 2D Animation Services | NewFrame",
    metaDescription: "Motion graphics, logo animation, explainers and 2D animation for brands and digital products. See formats, process and what we need to start.",
    h1: "Motion Graphics That Explain, Not Just Decorate.",
    highlight: ["Explain"],
    intro: "We turn ideas, products and data into clear animation for websites, ads, presentations and social media.",
    icon: "video",
    visual: "motion",
    tone: "orange",
    answer: {
      q: "What are motion graphics?",
      a: [
        "Motion graphics are animated design: moving type, shapes, icons, illustrations and interface screens. They work best when something is hard to film or slow to explain, such as software, a process, a set of numbers or an abstract service.",
        "Good motion directs attention. Timing and easing tell viewers what is important, what is connected and what happens next, so the message is understood even with the sound off.",
      ],
    },
    includes: [
      { t: "Explainer videos", d: "Scripted animations that show a problem, your solution and the next step." },
      { t: "Logo animation", d: "A short, repeatable reveal for videos, presentations and apps." },
      { t: "Product and interface animation", d: "Screens brought to life for demos, launches and app store previews." },
      { t: "2D animation", d: "Illustrated scenes and characters for stories, training and education." },
      { t: "Social and ad motion", d: "Short loops, animated posts and ad versions sized for each placement." },
      { t: "Motion guidelines", d: "Rules for timing, easing and transitions, so future videos feel like one brand." },
    ],
    suits: [
      "Software and technology companies with a product that is hard to film",
      "Education and training teams that explain complex topics",
      "Brands that want every video to open, move and close the same way",
      "Agencies that need a motion partner for a campaign or client project",
    ],
    needs: [
      "The one thing viewers should understand or do afterwards",
      "Logo and brand files in a vector format, such as SVG or AI",
      "Product access or screen recordings, for interface animation",
      "Where the video will play, so we can plan sizes and length",
    ],
    process: [
      { t: "Script", d: "We agree the message and write it to a length that fits the platform." },
      { t: "Storyboard", d: "You see the key frames and visual style before anything moves." },
      { t: "Animate", d: "We build the motion, then add sound, captions and voice-over if required." },
      { t: "Deliver", d: "You receive final files in the formats and aspect ratios agreed at the start." },
    ],
    cost: {
      lead: "Length matters, but detail matters more. Thirty seconds of layered character animation can take longer than ninety seconds of moving type.",
      factors: [
        { t: "Style", d: "Type and shapes are quicker to produce than illustrated scenes or characters." },
        { t: "Length and versions", d: "Extra durations, languages and aspect ratios each need layout and timing work." },
        { t: "Assets", d: "Ready vector files and a final script shorten the project." },
        { t: "Sound", d: "Voice-over artists and music licences are usually separate costs." },
      ],
    },
    faqs: [
      { q: "How long should an explainer video be?", a: "Long enough to make one point well. Website explainers often run for 60 to 90 seconds, while social media ads are usually much shorter. We plan the script first, because the number of words sets the real length." },
      { q: "What is the difference between motion graphics and animation?", a: "Motion graphics animate design elements such as type, icons, charts and screens. Animation is the wider term and includes character work and storytelling. Many projects use both." },
      { q: "Do I need to provide a script?", a: "No. Notes, a brochure or a short call are enough for us to draft one. If you already have a script, we will check its timing and suggest cuts before the storyboard." },
      { q: "Which files will I receive?", a: "Usually MP4 files in the sizes agreed at the start. Transparent video, GIF or web animation formats are possible if we plan for them early. Editable project files are supplied only when the proposal includes them." },
      { q: "Can you work with a team outside India?", a: "Yes. Motion projects run well remotely, because scripts, storyboards and drafts can be reviewed online. We can invoice in INR or USD." },
    ],
    related: ["video-editing", "branding-creative-design", "ui-ux-design"],
    updated: UPDATED,
  },
  {
    slug: "video-editing",
    enquiryService: "Video Production & Motion Graphics",
    metaTitle: "Video Editing for Reels, Ads & YouTube | NewFrame",
    metaDescription: "Video editing for Reels, Shorts, YouTube, ads and corporate films, with captions, sound, motion titles and versions for each platform.",
    h1: "Video Editing Built for Where People Watch.",
    highlight: ["Watch"],
    intro: "Send us your footage. We shape it into Reels, Shorts, YouTube videos, ads and company films that hold attention and sound like you.",
    icon: "video",
    visual: "video",
    tone: "charcoal",
    answer: {
      q: "What does a video editing service include?",
      a: [
        "Video editing turns raw footage into a finished video. That means choosing the best takes, cutting for pace, balancing sound and colour, adding captions and titles, and exporting the right version for each platform.",
        "The platform changes the edit. A vertical Reel has to make sense in its first moments and with the sound off. A YouTube video has more time to build, but every section still has to earn its place.",
      ],
    },
    includes: [
      { t: "Reels and Shorts", d: "Vertical 9:16 edits with a clear opening, captions and tight pacing." },
      { t: "YouTube videos", d: "Long-form edits with chapters, supporting visuals and a consistent look." },
      { t: "Ad edits", d: "Several openings, lengths and calls to action, so you can test what works." },
      { t: "Corporate and event films", d: "Interviews, company profiles and event highlights with a clear story." },
      { t: "Captions and titles", d: "Readable captions, lower-thirds and motion titles in your brand style." },
      { t: "Sound and colour", d: "Cleaner dialogue, balanced music and matched colour between shots." },
    ],
    suits: [
      "Creators and founders who record regularly but have no time to edit",
      "Marketing teams that need one shoot turned into many short videos",
      "Course and training providers with long recordings",
      "Businesses running video ads that need fresh versions",
    ],
    needs: [
      "Original footage and audio, shared through a cloud drive",
      "The platform, target length and purpose of each video",
      "Logo, fonts and colours, plus any music you have licensed",
      "One or two reference videos that show the pace you like",
    ],
    process: [
      { t: "Brief", d: "We confirm the platform, audience, length and the one message that matters." },
      { t: "First cut", d: "You review the structure and pacing before we polish details." },
      { t: "Finish", d: "We add captions, titles, sound, colour and any motion graphics." },
      { t: "Export", d: "You receive versions sized and named for each platform." },
    ],
    cost: {
      lead: "Editing is quoted per video, or as a monthly plan if you publish regularly. The amount of raw footage often matters more than the final length.",
      factors: [
        { t: "Footage", d: "Two hours of recording takes far longer to review than ten minutes." },
        { t: "Finish", d: "Simple cuts and captions cost less than custom titles and animation." },
        { t: "Versions", d: "Each extra length, language or aspect ratio adds editing time." },
        { t: "Regularity", d: "A steady monthly schedule lets us reuse templates and work faster." },
      ],
    },
    faqs: [
      { q: "Can you edit videos I record on my phone?", a: "Yes. Phone footage works well for Reels, Shorts and talking-head videos. Good light, a steady phone and a separate microphone make the biggest difference, and we can send simple recording tips before you start." },
      { q: "How do I send my footage?", a: "Share a folder through Google Drive, Dropbox or a similar service. Please send the original files, because videos forwarded through messaging apps are usually compressed and lose quality." },
      { q: "Can you turn one long video into several short ones?", a: "Yes. We pick the moments that make sense on their own, reframe them vertically, add captions and give each one its own opening." },
      { q: "Do you provide music?", a: "We can suggest licensed music that fits the video and its use. Any licence fee is separate. Business accounts and paid ads often cannot use the same trending tracks as personal accounts, so please tell us where the video will run." },
      { q: "How many changes can I ask for?", a: "The number of revision rounds is agreed in your proposal. Combined feedback from one person, with timestamps, keeps the project quick." },
    ],
    related: ["motion-graphics", "social-media-marketing", "performance-marketing"],
    updated: UPDATED,
  },
  {
    slug: "social-media-marketing",
    enquiryService: "Social Media Marketing",
    metaTitle: "Social Media Marketing Services | NewFrame",
    metaDescription: "Social media strategy, content calendars, posts, Reels and community management for Instagram, Facebook, LinkedIn and YouTube.",
    h1: "Social Media Marketing With a Clear Purpose.",
    highlight: ["Purpose"],
    intro: "We plan, design and publish content that shows people what you do, why it matters and how to take the next step.",
    icon: "social",
    visual: "social",
    tone: "peach",
    answer: {
      q: "What is social media marketing?",
      a: [
        "Social media marketing uses platforms such as Instagram, Facebook, LinkedIn and YouTube to build awareness, trust and enquiries. It includes strategy, content, publishing, conversations with your audience and learning from the results.",
        "It is not about posting every day for the sake of it. A smaller number of useful posts, made for one audience and published consistently, is easier to sustain and easier to improve.",
      ],
    },
    includes: [
      { t: "Strategy", d: "Who you are talking to, which platforms deserve your time and what each post should achieve." },
      { t: "Content calendar", d: "A monthly plan of themes, formats and dates that you approve before we produce anything." },
      { t: "Posts and carousels", d: "Designs in your brand style, with captions written to be read and not skimmed past." },
      { t: "Reels and Shorts", d: "Scripts, editing and captions for short vertical video." },
      { t: "Community management", d: "Replies to comments and messages, using guidelines you approve." },
      { t: "Reporting", d: "What people watched, saved, shared and clicked, and what we will change next month." },
    ],
    suits: [
      "Businesses that post irregularly and want a dependable plan",
      "New brands that need a recognisable look from the first post",
      "B2B companies that want to build credibility on LinkedIn",
      "Local businesses whose customers check Instagram before visiting",
    ],
    needs: [
      "Access to your accounts through the platform's business tools, never shared passwords",
      "Brand assets, product details and any offers or dates to plan around",
      "Photos or short videos from your workplace, where possible",
      "One person who can approve the calendar each month",
    ],
    process: [
      { t: "Review", d: "We look at your current accounts, audience and competitors." },
      { t: "Plan", d: "We agree content themes, formats and a realistic posting rhythm." },
      { t: "Create", d: "We design, edit and write the month's content, and you approve it." },
      { t: "Publish and learn", d: "We post, respond, review the numbers and improve the next plan." },
    ],
    cost: {
      lead: "Social media work is usually a monthly plan. The price depends on how much content you need and how it is made.",
      factors: [
        { t: "Platforms", d: "Each extra platform needs its own formats and attention." },
        { t: "Content mix", d: "Video and animation take more production time than static posts." },
        { t: "Community work", d: "Daily replies and message handling add regular hours." },
        { t: "Advertising", d: "Boosted posts and ad budgets are separate from management fees." },
      ],
    },
    faqs: [
      { q: "Which social media platform is right for my business?", a: "Go where your customers already pay attention. Instagram suits visual and local businesses, LinkedIn suits B2B services, and YouTube suits topics that need explaining. Doing one or two platforms well usually beats a thin presence on all of them." },
      { q: "How many posts do I need each month?", a: "There is no magic number. We start with a rhythm you can keep up at good quality, then change it based on what your audience responds to." },
      { q: "Can you guarantee followers or viral posts?", a: "No, and we do not buy followers. Platforms control reach, and bought followers do not become customers. We focus on content quality, consistency and the actions that lead to enquiries." },
      { q: "Who owns the social media accounts?", a: "You do. The accounts stay in your name and we work through the access you give us, which you can remove at any time." },
      { q: "Is advertising included?", a: "No. Organic content and paid advertising are planned together but quoted separately. Ad spend is paid directly to the platform, or as agreed in your proposal." },
    ],
    related: ["video-editing", "performance-marketing", "branding-creative-design"],
    updated: UPDATED,
  },
  {
    slug: "performance-marketing",
    enquiryService: "Performance Marketing & Paid Ads",
    metaTitle: "Performance Marketing: Meta & Google Ads | NewFrame",
    metaDescription: "Meta, Google, YouTube and LinkedIn ad campaigns with creative testing, conversion tracking, remarketing and clear reporting.",
    h1: "Performance Marketing You Can Actually Measure.",
    highlight: ["Measure"],
    intro: "We plan and run paid campaigns on Meta, Google, YouTube and LinkedIn, with tracking in place before the budget is spent.",
    icon: "ads",
    visual: "ads",
    tone: "orange",
    answer: {
      q: "What is performance marketing?",
      a: [
        "Performance marketing is paid advertising managed against a measurable action, such as an enquiry, a booking or a sale. Each decision about audience, message and budget is based on what those actions cost.",
        "Results depend on the whole path, not just the ad. A strong campaign still struggles with a slow landing page, an unclear offer or enquiries that nobody follows up, so we look at each step.",
      ],
    },
    includes: [
      { t: "Meta ads", d: "Facebook and Instagram campaigns for awareness, leads and sales." },
      { t: "Google Ads", d: "Search, Display and YouTube campaigns that match what people are looking for." },
      { t: "LinkedIn ads", d: "B2B campaigns aimed at job roles, industries and company types." },
      { t: "Ad creative testing", d: "Several hooks and formats tested in a structured way, so we learn what works and why." },
      { t: "Conversion tracking", d: "Analytics, tags and lead events set up and checked before launch." },
      { t: "Remarketing and reporting", d: "Follow-up ads for interested visitors, with reports that show cost per result." },
    ],
    suits: [
      "Businesses that need enquiries sooner than SEO can deliver",
      "Companies already spending on ads without knowing what works",
      "Launches, admissions, events and seasonal offers",
      "B2B services that need to reach specific decision-makers",
    ],
    needs: [
      "Access to your ad accounts, analytics and website",
      "Your offer, margins and what a good enquiry looks like",
      "A test budget that can run long enough to learn from",
      "Someone to follow up leads quickly and tell us about their quality",
    ],
    process: [
      { t: "Set up", d: "We check tracking, the landing page and the offer before any ad goes live." },
      { t: "Launch", d: "Campaigns start small, with a few clear differences between ads." },
      { t: "Test", d: "We change one main variable at a time, such as hook, format or audience." },
      { t: "Scale", d: "Budget moves to what brings good enquiries, and weak ads are stopped." },
    ],
    cost: {
      lead: "There are two separate costs: the ad spend you pay to the platform, and our fee for strategy, creative and management.",
      factors: [
        { t: "Platforms and campaigns", d: "More channels and audiences need more setup and monitoring." },
        { t: "Creative volume", d: "Regular new images and videos add production work." },
        { t: "Landing pages", d: "A new page may be needed if the current one does not match the ad." },
        { t: "Tracking", d: "Online stores and linked CRM systems take longer to set up than one form." },
      ],
    },
    faqs: [
      { q: "How much should I spend on ads?", a: "Enough to gather useful data in your market. Click and lead costs vary widely by country, industry and season, so we estimate a test budget after looking at your offer and location. It is better to fund one campaign properly than to split a small budget across five." },
      { q: "Should I use Google Ads or Meta Ads?", a: "Google Search reaches people who are already looking for a solution. Meta introduces your offer to people who match an audience but may not be searching yet. We often start with Google for existing demand and Meta for visual or new products." },
      { q: "How soon will I get leads?", a: "Ads can start bringing visitors soon after approval, but the first weeks are for testing. Expect to learn which message and audience work before costs settle." },
      { q: "Who owns the ad account?", a: "You should. We work inside your account, so your history, audiences and data stay with your business." },
      { q: "Do you guarantee a return on ad spend?", a: "No. Pricing, competition, season and follow-up all affect the return. We show you what was spent, what it produced and what we recommend next." },
    ],
    related: ["seo", "website-design-development", "video-editing"],
    updated: UPDATED,
  },
  {
    slug: "branding-creative-design",
    enquiryService: "Branding & Creative Design",
    metaTitle: "Branding & Logo Design Services | NewFrame",
    metaDescription: "Brand strategy, logo design, visual identity, guidelines, packaging and marketing materials that keep your business consistent everywhere.",
    h1: "Branding That Makes Your Business Easy to Remember.",
    highlight: ["Remember"],
    intro: "We help you decide what your business should stand for, then design a logo, identity and materials that show it the same way everywhere.",
    icon: "brand",
    visual: "brand",
    tone: "burgundy",
    answer: {
      q: "What does a branding agency do?",
      a: [
        "A branding agency helps a business decide how it wants to be seen and turns that into a consistent identity. The work usually covers positioning, name and message, logo, colours, type, images and rules for using them.",
        "A logo is one part of it. Recognition comes from repetition: the same colours, type and tone on your website, packaging, proposals and posts until people know it is you before they read the name.",
      ],
    },
    includes: [
      { t: "Brand strategy", d: "Who you serve, what makes you different and the message you want to be known for." },
      { t: "Logo design", d: "A main logo with versions for small sizes, dark backgrounds and single-colour printing." },
      { t: "Visual identity", d: "Colours, type, icons, image style and layout rules that work together." },
      { t: "Brand guidelines", d: "A clear document your team and suppliers can follow." },
      { t: "Packaging and print", d: "Labels, packs, brochures, catalogues, cards and stationery ready for the printer." },
      { t: "Marketing templates", d: "Social posts, presentations and ad layouts that are easy to reuse." },
    ],
    suits: [
      "New businesses that want to look established from the first day",
      "Growing companies whose materials no longer match each other",
      "Product brands that need packaging to stand out on a shelf",
      "Businesses moving into a new market or audience",
    ],
    needs: [
      "Your story, services and the customers you want more of",
      "Competitors you respect, and those you do not want to resemble",
      "A list of where the brand will appear first",
      "The people who must approve the final direction",
    ],
    process: [
      { t: "Discover", d: "We learn about your business, customers and competitors." },
      { t: "Position", d: "We agree the message and personality before we draw anything." },
      { t: "Design", d: "You see the identity in real use, such as a website, pack or post, not just a logo on white." },
      { t: "Roll out", d: "We prepare the files, guidelines and first materials for launch." },
    ],
    cost: {
      lead: "A logo-only project and a full identity with packaging are priced very differently, so we agree the list of deliverables first.",
      factors: [
        { t: "Depth of strategy", d: "Naming, research and positioning add stages before design." },
        { t: "Deliverables", d: "Each pack, brochure or template needs its own layout and checks." },
        { t: "Languages", d: "Identities in more than one script need extra type and layout work." },
        { t: "Third-party costs", d: "Printing, photography, font licences and trademark filing are separate." },
      ],
    },
    faqs: [
      { q: "What is the difference between a logo and a brand?", a: "A logo is a mark that identifies you. A brand is what people expect from you, built from every contact they have with your business. A visual identity connects the two, so each contact looks and feels consistent." },
      { q: "Can you refresh my brand without starting again?", a: "Yes. If customers already recognise your logo or colours, keeping what works is usually sensible. We can redraw, simplify and extend what you have." },
      { q: "Which logo files will I receive?", a: "You normally receive vector files for print and large sizes, plus PNG and SVG files for websites and documents, in full colour, dark, light and single-colour versions. The exact list is in your proposal." },
      { q: "Do you register trademarks?", a: "No. Trademark searches and registration should be handled by a qualified trademark professional. We recommend a check before you commit to a name or logo." },
      { q: "When do I own the final design?", a: "Ownership of the final approved designs passes to you after full payment. Unused concepts stay with NewFrame unless we agree otherwise in writing." },
    ],
    related: ["ui-ux-design", "motion-graphics", "social-media-marketing"],
    updated: UPDATED,
  },
];

/** Page content joined with its name and parent from service-links.ts, in that file's order. */
export const servicePages: ServicePage[] = serviceLinks.map((l) => {
  const page = pages.find((p) => p.slug === l.slug);
  if (!page) throw new Error(`Missing content for service page "${l.slug}"`);
  return { ...page, ...l };
});

export const getServicePage = (slug: string) => servicePages.find((p) => p.slug === slug);

/* ==========================================================================
   PROJECT PAGES — edit the content here.

   Screenshots: put image files in  assets/projects/<slug>/
   (for example assets/projects/callflow/) and list their file names in
   that project's  shots  line, in the order you want them shown:
       shots: ["1.png", "2.png", "dashboard.jpg"]
   Projects with no screenshots listed show "Screenshot coming soon" tiles.

   live / code: paste a URL to show an "Open live project" / "View code"
   button on the project page. Leave "" to hide the button.
   ========================================================================== */
window.PROJECTS = [
{
  slug: "callflow",
  title: "Call Flow — Calling & Survey Platform",
  short: "Call Flow",
  category: "Calling & Outreach",
  status: "testing", statusText: "Testing on Google Play",
  accent: "#FF7A1A", art: "assets/art-1.webp",
  tagline: "An Android app and web console that run structured phone surveys end to end: in-app VoIP calls, on-screen questionnaires, automatic recording and live response sheets.",
  metrics: [["~10,000", "calls a day, designed capacity"], ["2", "apps: Android and web console"], ["6+", "services wired together"]],
  problem: "Teams making hundreds of follow-up and survey calls a day dialled from personal phones and noted answers in spreadsheets. There was no consistent questionnaire, no recordings to check quality and no live view of progress.",
  solution: "An Android app where callers sign in, take the next person from a managed queue, call over VoIP inside the app and fill the questionnaire on screen. A web console runs campaigns, queues and caller accounts.",
  outcome: "Every call is recorded, structured and published to a live response sheet, with role-based access so only approved callers and admins can use the system.",
  built: [
    "Android app (v2.0) in Kotlin and Jetpack Compose, with caller login and forced password change on first sign-in",
    "In-app VoIP calling and automatic recording through Vobiz",
    "Web admin console: campaigns, a questionnaire builder, call queue with Excel import and priorities, admin and caller management",
    "Recording pipeline: call callbacks to a Node.js server, audio stored in Google Drive, playable link written next to the right response",
    "Per-campaign controls for recording on/off and how long recordings are kept",
    "Audit log of every admin action and one-click Excel export of responses"
  ],
  flow: [["Android app", "Admin console"], ["Vobiz VoIP", "Supabase"], ["Node.js (AWS Lightsail)", "FastAPI (Cloud Run)"], ["Google Drive", "Google Sheets"]],
  stack: ["Kotlin", "Jetpack Compose", "Vobiz VoIP", "Node.js", "AWS Lightsail", "Supabase", "FastAPI", "Cloud Run", "Apps Script", "Cloudflare Pages"],
  role: "Sole designer and developer: product design, Android app, web console, backend services, deployment and Play Store release.",
  next: "Browser-based calling from inside the console, and an iOS version.",
  live: "", code: "",
  shots: []
},
{
  slug: "district-outreach-crm",
  title: "District Outreach CRM and Unit Performance Dashboard",
  short: "Outreach CRM",
  category: "Dashboards",
  status: "dev", statusText: "In development",
  accent: "#B04CFF", art: "assets/art-2.webp", icon: "chart",
  tagline: "A role-based CRM dashboard for identifying and tracking at least 100 key people in every district nationwide, with weekly performance scoring for the organisations they belong to.",
  metrics: [["5 lakh+", "people records managed"], ["25", "iterative releases"], ["5", "weighted scoring pillars"]],
  problem: "Contact data for a national organisation arrived from many sources, each with different columns, spellings and formats. There was no single place to see who had been identified in each district, how far each person had progressed, or how well each affiliated unit was performing.",
  solution: "A secure web dashboard that imports mixed-format data, standardises place names, flags duplicates and name problems, and tracks each person through task-based progress stages. Admins assign members to specific states or districts, and a weekly scoring engine ranks every affiliated unit on a consistent, centrally computed scale.",
  outcome: "All records now sit in one shared system that every user sees the same way, with clear red, yellow and green progress tracking per district. The platform has since been moved to the organisation's own cloud infrastructure with a reviewed release process.",
  built: [
    "Progress matrix showing each person's stage (not contacted, task assigned, overdue, active, confirmed) based on task history",
    "Role-based access (Owner, Admin, Member) with area-limited editing and admin-only sensitive demographic fields",
    "Bulk import with templates, place-name aliases, duplicate flagging and one-click undo of an import batch",
    "Multi-select filtering across more than 20 fields through a single central database function",
    "Unit Performance Matrix: weekly 5-pillar scores using min-max and log scaling, with Strong, Developing and Needs attention bands",
    "Automated Monday snapshots of unit scores, weekly social media reporting, and an in-app help guide"
  ],
  flow: [["React web dashboard"], ["Auth, RPC functions", "Team-management edge function"], ["PostgreSQL with row-level security", "Scheduled weekly snapshots"]],
  stack: ["React", "Vite", "PostgreSQL", "Supabase", "Vercel", "SheetJS"],
  role: "Product owner: defined the requirements, data rules and scoring model, and managed every release from design to deployment.",
  next: "Continued feature development on the organisation's cloud infrastructure under a reviewed release process.",
  live: "", code: "",
  shots: []
},
{
  slug: "calling-queue",
  title: "High Volume Calling Queue",
  short: "Calling Queue",
  category: "Calling & Outreach",
  status: "dev", statusText: "Migrating to v2",
  accent: "#3B6BFF", art: "assets/art-3.webp",
  tagline: "A web app that hands 10–15 simultaneous callers the next number to call from a list of more than 160,000 contacts, without two callers ever getting the same person.",
  metrics: [["163K+", "contacts in the queue"], ["10–15", "callers at the same time"], ["10 min", "reservation lock per number"]],
  problem: "The calling list lived in one huge spreadsheet. With many callers working at once it was slow and error-prone, and two people could pick up the same number.",
  solution: "A caller page that serves the next pending number for a chosen city and reserves it for ten minutes, with an admin page for bulk uploads and a per-caller dashboard.",
  outcome: "Callers work in parallel without collisions, and the move off spreadsheets to a real database removes the slowdowns.",
  built: [
    "Caller page: choose a city and get the next pending number instantly",
    "10-minute reservation lock, so a number given to one caller is hidden from the others",
    "Admin page with CSV and Excel upload to add contacts in bulk",
    "Dashboard of calls per caller with a date selector",
    "Migration from Google Sheets and Apps Script to Turso and a Cloudflare Worker"
  ],
  flow: [["Caller page", "Admin and upload"], ["Cloudflare Worker"], ["Turso database"]],
  stack: ["JavaScript", "Cloudflare Workers", "Turso (libSQL)", "GitHub Pages", "CSV / Excel import"],
  role: "Designed the queue logic and data model, and led the migration off spreadsheets.",
  next: "Bringing the community-groups dashboard into the same admin panel.",
  live: "", code: "",
  shots: []
},
{
  slug: "attendance",
  title: "Geo Fenced Attendance System",
  short: "Attendance System",
  category: "Dashboards",
  status: "live", statusText: "Live",
  accent: "#19D3B5", art: "assets/art-4.webp",
  tagline: "Staff mark attendance from their phone only when they are physically at one of the offices, and admins get a live monthly view with the gaps flagged.",
  metrics: [["73 ms", "per request, down from 1.1 s"], ["15×", "faster after the rebuild"], ["2", "office geofences"]],
  problem: "Attendance had to be tied to being on site, work across two office locations and stay usable on every phone, including iPhones, where the browser kept forgetting registered devices.",
  solution: "A phone page with one-time device registration and GPS-checked check-in, backed by an admin dashboard — then rebuilt from a spreadsheet backend onto a real database at the edge.",
  outcome: "Check-ins are verified by location, iPhone users no longer have to re-register, and each request is about fifteen times faster.",
  built: [
    "Employee page: one-time device registration, then one-tap check-in validated against the GPS geofence of either office",
    "A durable device identity that survives iPhone browsers closing tabs and refreshing",
    "Admin dashboard: monthly attendance grid, plus a list of who hasn't marked attendance on any date, with manual marking",
    "Office coordinates and allowed radius kept in settings, editable without code",
    "Moved from Google Sheets and Apps Script to Turso behind a Cloudflare Worker"
  ],
  flow: [["Employee page", "Admin dashboard"], ["Cloudflare Worker"], ["Turso database"]],
  stack: ["HTML / CSS / JavaScript", "Geolocation API", "Cloudflare Workers", "Turso (libSQL)", "GitHub Pages"],
  role: "Built it from scratch, then re-architected it for speed while keeping the old backend as a fallback during the switch-over.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "view-reader",
  title: "View Reader: Social Media Engagement Tracker",
  short: "View Reader",
  category: "Data & Research",
  status: "testing", statusText: "Testing",
  accent: "#FFC21A", art: "assets/art-5.webp", icon: "chart",
  tagline: "A local application that collects views, likes and comments from YouTube, Instagram, Facebook and X posts in bulk, so a team's content performance can be tracked in one place.",
  metrics: [["4", "platforms supported"], ["100+", "links checked per minute"], ["250", "checks recorded in testing"]],
  problem: "A team's posts were spread across four social platforms, and each one shows engagement differently. Collecting views, likes and comments for hundreds of posts meant opening every link and copying numbers by hand, which was slow and prone to errors.",
  solution: "A browser-based reader was built that opens each link in a real Chrome window, reads the numbers from the page's own data, and saves every check to a results file. A web dashboard lets users paste links with names, choose a pace, and watch each link's progress live.",
  outcome: "Views, likes and comments are now collected automatically for all four platforms, with a history of every check kept so growth can be tracked over time.",
  built: [
    "Readers for each platform that take numbers from the page's own data first and fall back to visible text",
    "Exact Instagram view counts through the media info endpoint, with photo posts detected and labelled",
    "Facebook reel views found by tracing each reel to its owner's Reels tab",
    "Pacing settings that mix platforms and add breaks to avoid triggering site blocks",
    "Clear statuses for each link (ok, partial, failed, login needed, unavailable), with screenshots saved for failures",
    "Live dashboard with summary cards, filters, Indian number formatting and CSV exports",
    "JSON API so external systems can send links and read results"
  ],
  flow: [["Web dashboard", "External systems (API)"], ["Flask API & job runner"], ["Playwright + Chrome"], ["CSV results history"]],
  stack: ["Python", "Flask", "Playwright", "Google Chrome", "HTML/CSS/JavaScript", "CSV"],
  role: "Defined the requirements, directed AI-assisted development, and tested each platform reader against live sites to confirm accuracy.",
  next: "Connecting the tool to a points platform through its API, and possibly moving storage from CSV to a cloud database.",
  live: "", code: "",
  shots: []
},
{
  slug: "election-atlas",
  title: "Election Atlas of India",
  short: "Election Atlas of India",
  category: "Data & Research",
  status: "dev", statusText: "In development",
  accent: "#A35BFF", art: "assets/art-6.webp",
  tagline: "An independent web platform for exploring Indian election results through filters, built on a dataset compiled and standardised from Election Commission data.",
  metrics: [["29.5M+", "data points, standardised"], ["Filters", "no search box needed"], ["Free", "hosting stack"]],
  problem: "Official results are spread across many reports and formats, which makes comparing years and constituencies slow and error-prone.",
  solution: "Compile the results into one standardised dataset, then put a filter-first web app on top so anyone can drill down without knowing what to search for.",
  outcome: "A single, consistent source of results that can be explored in a few clicks. (An independent project, not an official ECI product.)",
  built: [
    "Dataset compiled from Election Commission results and cleaned and standardised in Stata",
    "Filter-first exploration: drill down step by step instead of guessing search terms",
    "Flask web app built in small, testable steps on a free hosting stack"
  ],
  flow: [["ECI results"], ["Stata cleaning"], ["Database"], ["Flask app"]],
  stack: ["Python", "Flask", "Stata", "SQL"],
  role: "Data compilation, cleaning and application development.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "worklog",
  title: "Work-Log Dashboard",
  short: "Work-Log Dashboard",
  category: "Dashboards",
  status: "live", statusText: "Live",
  accent: "#19D3B5", art: "", icon: "chart",
  tagline: "A private, mobile-first dashboard that replaced a task spreadsheet: every task, who asked for it, what was delivered and when, plus every project link in one place.",
  metrics: [["₹0", "running cost"], ["100%", "mobile-first"], ["1", "place for every link"]],
  problem: "Logging work in a spreadsheet was clumsy on a phone and hard to present to others, and links to dozens of sites were scattered across notes.",
  solution: "A password-protected dashboard on Cloudflare with a task log, a links tab and Excel export.",
  outcome: "Work is logged and shown from a phone in seconds, at no running cost.",
  built: [
    "Task log with requester, deliverable, delivered date and notes; any past entry stays editable",
    "Links tab that pulls every URL out of task notes alongside its task, plus a Frequent Links tab",
    "Excel export for sharing",
    "Password login with email reset",
    "Moved from Cloudflare Pages to a Worker when the Pages domain was blocked on office networks"
  ],
  flow: [["Dashboard UI"], ["Cloudflare Worker"], ["Cloudflare D1"]],
  stack: ["Cloudflare Workers", "Cloudflare D1", "JavaScript", "Excel export"],
  role: "Designed and built for daily use.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "hackathon",
  title: "Hackathon Registration Portal",
  short: "Hackathon Portal",
  category: "Web Platforms",
  status: "live", statusText: "Live",
  accent: "#FF7A1A", art: "", icon: "trophy",
  tagline: "The registration portal for a national student hackathon: teams from any college sign up by zone, compete in online rounds, and the finalists meet in person.",
  metrics: [["₹2 lakh", "prize pool"], ["3 + 2", "online rounds, then in-person finals"], ["All India", "open to every college"]],
  problem: "A nationwide competition open to students from every college needed fair zonal rounds and a registration system that scales, on a fixed budget.",
  solution: "A custom registration portal on Cloudflare with a Turso database, plus a competition format of three online zonal rounds followed by an in-person semifinal and final.",
  outcome: "Registrations open nationally, with team data in one place for running the zonal rounds.",
  built: [
    "Team registration by zone, hosted on Cloudflare with data in Turso",
    "Competition design: three online zonal rounds, then semifinal and final in person",
    "Theme: technology for legal aid and emergency support for people in distress",
    "Outreach plan covering IITs, NITs and colleges in every zone"
  ],
  flow: [["Registration site"], ["Turso database"], ["Zonal rounds"], ["Finals"]],
  stack: ["Cloudflare", "Turso (libSQL)", "HTML / CSS / JavaScript"],
  role: "Organiser and builder: event format, budget and the registration portal.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "petition",
  title: "Petition & Certificate Platform",
  short: "Petition Platform",
  category: "Web Platforms",
  status: "live", statusText: "Live",
  accent: "#FF7A1A", art: "", icon: "doc",
  tagline: "A public campaign website where visitors sign a petition and instantly receive a personalised certificate.",
  metrics: [["Instant", "certificate on signing"], ["1", "central signatures sheet"]],
  problem: "A public campaign needed a simple way for people to register their support, and a shareable reward that spreads the word.",
  solution: "A campaign site with a petition form that saves each signature through Apps Script and issues a certificate with the signer's name.",
  outcome: "Signing takes seconds, every signature is recorded centrally, and each signer gets something to share.",
  built: [
    "Campaign website explaining the issue",
    "Petition form saving each signature to a Google Sheet through Apps Script",
    "Instant certificate generated with the signer's name"
  ],
  flow: [["Campaign site"], ["Apps Script"], ["Google Sheet"], ["Certificate"]],
  stack: ["HTML / CSS / JavaScript", "Google Apps Script", "Google Sheets"],
  role: "Designed and built the full site.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "assessment",
  title: "Bilingual Candidate Assessment",
  short: "Candidate Assessment",
  category: "Web Platforms",
  status: "live", statusText: "Live",
  accent: "#FF7A1A", art: "", icon: "check",
  tagline: "A structured interviewer questionnaire in English and everyday Hindi, with every submission recorded in one central sheet.",
  metrics: [["2", "languages"], ["1", "central results sheet"]],
  problem: "Interviewers across regions needed one consistent scoring format in the language they are comfortable with.",
  solution: "A self-contained assessment form with English and simple Hindi versions, saving every submission to Google Sheets.",
  outcome: "Consistent, comparable assessments from every interviewer, collected in one place.",
  built: [
    "English and Hindi versions in simple, everyday language",
    "Structured assessment questions for consistent scoring",
    "Submissions saved to Google Sheets through Apps Script",
    "Packaged as a single page that can be hosted on any domain"
  ],
  flow: [["Assessment form"], ["Apps Script"], ["Google Sheet"]],
  stack: ["HTML / CSS / JavaScript", "Google Apps Script", "Google Sheets"],
  role: "Designed and built the form and its backend.",
  next: "",
  live: "", code: "",
  shots: []
},
{
  slug: "police-directory",
  title: "Police Station Directory",
  short: "Police Station Directory",
  category: "Data & Research",
  status: "dev", statusText: "In development",
  accent: "#9A7AFF", art: "", icon: "building",
  tagline: "A State and UT-wise dataset of India's police stations with addresses and station heads, built state by state.",
  metrics: [["Delhi", "pilot complete"], ["36", "States and UTs to cover"]],
  problem: "There is no single, clean, state-wise directory of police stations with their contact details.",
  solution: "Collect from public sources state by state into one standard format, starting with Delhi as the pilot.",
  outcome: "A reliable, consistent directory that grows one state at a time.",
  built: [
    "Delhi completed as the pilot",
    "One standard format for every state: station, address and station head",
    "Expanding state by state"
  ],
  flow: [["Public sources"], ["Cleaning"], ["Directory"]],
  stack: ["Data collection", "Data cleaning", "Excel"],
  role: "Research and data engineering.",
  next: "",
  live: "", code: "",
  shots: []
}
];

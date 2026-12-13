import { config } from "../config/config";

export type Experience = {
	slug: string;
	company: string;
	/** Full legal name on the resume, if different. */
	legalName?: string;
	logo?: string;
	current: boolean;
	period: string;
	/** Short line for "other experience" lists. */
	short: string;
	/** Home page row. */
	homeLine?: string;
	/** Shorter home-page line for tablet ([md]) and phone ([sm]) layouts, as in Figma. */
	homeLineMd?: string;
	homeLineSm?: string;
	/** Home page tag: employment type, plus years for past roles. The current role also gets a blue dot. */
	homeTag?: string;
	/** Resume row. */
	roleLine: string;
	resumeSummary: string;
	tech: string[];
	/** Experience page. */
	intro: string;
	facts: { label: string; value: string }[];
	links: { label: string; href: string; internal?: boolean }[];
	workedOnTitle: string;
	workedOn: string[];
	responsibilities: string[];
	/** Blog slugs written from this role. */
	posts?: string[];
};

export const experience: Experience[] = [
	{
		slug: "avenue-ticketing",
		company: "Avenue Ticketing",
		legalName: "Avenue Ticketing, Inc.",
		logo: "https://cdn.ayushchugh.com/logos/avenue.jpeg",
		current: true,
		period: "Apr 2025 – Present",
		short: "Team lead, ticketing platform",
		homeLine:
			"Team lead. Leading developers on a ticketing platform for organisers and attendees.",
		homeLineMd: "Team lead on a ticketing platform for organisers and attendees.",
		homeLineSm: "Team lead on a ticketing platform for organisers and attendees.",
		homeTag: "Full-time",
		roleLine: "Team lead since Aug 2025 · Full-time · Remote",
		resumeSummary:
			"Lead the team building a ticketing platform. Payments, event management, authentication and DevOps.",
		tech: ["Node.js", "TypeScript", "PostgreSQL", "AWS", "Stripe"],
		intro:
			"I lead the team building a ticketing platform for event organisers and attendees. I joined as a part-time full-stack developer and became team lead in August 2025.",
		facts: [
			{ label: "Role", value: "Team lead · was full-stack developer" },
			{ label: "Period", value: "Apr 2025 – Present" },
			{ label: "Type", value: "Full-time · Remote" },
			{
				label: "Stack",
				value: "Node.js, TypeScript, PostgreSQL, AWS, Stripe, Docker, Railway",
			},
		],
		links: [
			{
				label: "Visit avenueticket.com",
				href: config.companies.avenueTicketing,
			},
			{ label: "Download resume", href: "/resume", internal: true },
		],
		workedOnTitle: "What I work on",
		workedOn: [
			"End-to-end features: payments, event management and authentication",
			"TypeScript modules for ticket validation and pricing logic",
			"Error handling and data validation across the whole stack",
			"Reusable components and utilities for state and API integrations",
			"Monitoring and logging so issues show up early",
		],
		responsibilities: [
			"Lead the development team and plan the work with them",
			"Own CI/CD pipelines and cloud deployments",
			"Keep the platform fast and stable during high-traffic on-sales",
			"Plan database scaling and backups",
			"Rewrite legacy code and keep the codebase documented",
		],
		posts: [
			"how-i-built-in-app-notifications-in-avenue",
			"token-based-rate-limiting-email-sms",
			"tap-to-pay-stripe",
		],
	},
	{
		slug: "vibranium-soft",
		company: "Vibranium Soft",
		logo: "https://cdn.ayushchugh.com/logos/vibraniumsoft.jpeg",
		current: false,
		period: "Dec 2023 – Jul 2025",
		short: "Frontend developer, B2B flight booking",
		homeLine: "Built a B2B flight booking platform for the travel industry.",
		homeLineMd: "Built a B2B flight booking platform.",
		homeLineSm: "B2B flight booking platform.",
		homeTag: "Freelance · 2023–25",
		roleLine: "Frontend developer · Freelance · Remote",
		resumeSummary:
			"Led the frontend of Worldtravels, a B2B flight booking platform with 2k+ daily active users.",
		tech: ["Next.js", "Redux", "TypeScript", "Tailwind", "MUI"],
		intro:
			"Frontend developer on Worldtravels, a B2B flight booking platform for travel agencies. I led the frontend for the whole product.",
		facts: [
			{ label: "Role", value: "Frontend developer" },
			{ label: "Period", value: "Dec 2023 – Jul 2025" },
			{ label: "Type", value: "Freelance · Remote" },
			{ label: "Stack", value: "Next.js, Redux, TypeScript, Tailwind, MUI" },
		],
		links: [
			{
				label: "See the Worldtravels project →",
				href: "/projects/worldtravels",
				internal: true,
			},
			{
				label: "Vibranium Soft on LinkedIn",
				href: config.companies.vibraniumSoft,
			},
		],
		workedOnTitle: "What I worked on",
		workedOn: [
			"Flight search, booking management and agency onboarding",
			"Responsive layouts for every screen size",
			"Server-side rendering for faster loads and better SEO",
		],
		responsibilities: [
			"Led frontend development for the whole product",
			"Worked with cross-functional teams on what to build",
			"Improved performance with polling and caching",
		],
	},
	{
		slug: "keizer-works",
		company: "Keizer Works",
		logo: "https://cdn.ayushchugh.com/logos/keizer.svg",
		current: false,
		period: "Nov 2024 – Apr 2025",
		short: "SDE, client work and open source",
		roleLine: "SDE · Freelance · Remote",
		resumeSummary:
			"Client projects, internal products and open source at a small startup.",
		tech: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
		intro:
			"Software engineer at a small startup, on client projects, internal products and open source.",
		facts: [
			{ label: "Role", value: "SDE" },
			{ label: "Period", value: "Nov 2024 – Apr 2025" },
			{ label: "Type", value: "Freelance · Remote" },
			{
				label: "Stack",
				value: "Next.js, TypeScript, Tailwind, Node.js, PostgreSQL, shadcn/ui",
			},
		],
		links: [
			{ label: "Visit keizerworks.com", href: config.companies.keizerWorks },
		],
		workedOnTitle: "What I worked on",
		workedOn: [
			"Open-source projects, maintained and contributed to",
			"Applications for external clients",
			"Internal products for the startup",
		],
		responsibilities: [
			"Helped run projects from start to delivery, on time and to standard",
			"Streamlined workflows and took part in decisions as the startup grew",
		],
	},
	{
		slug: "tap-invest",
		company: "Tap Invest",
		logo: "https://cdn.ayushchugh.com/logos/tapico.png",
		current: false,
		period: "Apr 2024 – Nov 2024",
		short: "Frontend developer, internal dashboards",
		homeLine:
			"Internal dashboard tools and landing pages for an investment platform.",
		homeLineMd: "Internal dashboards and landing pages.",
		homeLineSm: "Internal dashboards and landing pages.",
		homeTag: "Contract · 2024",
		roleLine: "Frontend developer · Contract (hourly) · Remote",
		resumeSummary:
			"Internal dashboard tools and landing pages for an investment platform.",
		tech: ["Next.js", "React", "TypeScript", "MUI"],
		intro:
			"Frontend developer on an hourly contract, building internal tools and landing pages for an investment platform.",
		facts: [
			{ label: "Role", value: "Frontend developer" },
			{ label: "Period", value: "Apr 2024 – Nov 2024" },
			{ label: "Type", value: "Contract (hourly) · Remote" },
			{ label: "Stack", value: "Next.js, React, TypeScript, MUI, Tailwind" },
		],
		links: [{ label: "Visit tapinvest.in", href: config.companies.tapInvest }],
		workedOnTitle: "What I worked on",
		workedOn: [
			"Internal dashboard tools for the operations team",
			"Landing pages for the investment platform",
			"Reusable components shared across the product",
		],
		responsibilities: [
			"Turned designs into responsive web apps",
			"Kept pages fast and accessible",
		],
	},
	{
		slug: "shri-property",
		company: "Shri Property",
		logo: "https://cdn.ayushchugh.com/logos/shriProperty.png",
		current: false,
		period: "Dec 2021 – May 2023",
		short: "Full-stack developer, real estate platform",
		roleLine: "Full-stack developer · Freelance · Remote",
		resumeSummary:
			"A real estate platform with an admin dashboard and listing review.",
		tech: ["React", "Node.js", "MongoDB", "Express"],
		intro:
			"Full-stack developer on a real estate platform for finding and listing properties, built for my family’s business.",
		facts: [
			{ label: "Role", value: "Full-stack developer" },
			{ label: "Period", value: "Dec 2021 – May 2023" },
			{ label: "Type", value: "Freelance · Remote" },
			{ label: "Stack", value: "React, Node.js, Express, MongoDB, TypeScript" },
		],
		links: [
			{ label: "Visit shriproperty.com", href: config.companies.shriProperty },
			{
				label: "See the project →",
				href: "/projects/shriproperty",
				internal: true,
			},
		],
		workedOnTitle: "What I worked on",
		workedOn: [
			"Public site to search and list properties",
			"Admin dashboard for operations and management",
			"A review step before any listing goes public",
		],
		responsibilities: [
			"Led the build from UI and UX design to backend integrations",
			"Worked with the operations team on how listings are checked",
		],
	},
	{
		slug: "a2infinite",
		company: "A2INFINITE",
		logo: "https://cdn.ayushchugh.com/logos/a2infinite.png",
		current: false,
		period: "Feb 2021 – May 2021",
		short: "Frontend developer, worksheets platform",
		roleLine: "Frontend developer · Freelance · Remote",
		resumeSummary:
			"Downloadable and printable practice worksheets for students.",
		tech: ["HTML", "CSS", "JavaScript", "SCSS"],
		intro:
			"Frontend developer on a platform for downloadable and printable practice worksheets. My first real project.",
		facts: [
			{ label: "Role", value: "Frontend developer" },
			{ label: "Period", value: "Feb 2021 – May 2021" },
			{ label: "Type", value: "Freelance · Remote" },
			{ label: "Stack", value: "HTML, CSS, SCSS, JavaScript" },
		],
		links: [
			{ label: "Visit a2infinite.com", href: config.companies.a2infinite },
			{
				label: "See the project →",
				href: "/projects/a2infinite",
				internal: true,
			},
		],
		workedOnTitle: "What I worked on",
		workedOn: [
			"Worksheet pages to browse, download and print",
			"Responsive pages for students, parents and schools",
		],
		responsibilities: [
			"Built and maintained the frontend",
			"Worked with the design and backend teams on the user experience",
		],
	},
];

export function getExperience(slug: string) {
	return experience.find((e) => e.slug === slug);
}

export const education = [
	{
		institution: "Chandigarh Group of Colleges, Landran",
		degree: "B.Tech (lateral entry), Computer Science and Engineering",
		period: "Jul 2025 – May 2028",
		location: "Chandigarh, India",
		url: config.education.cgcLandran,
	},
	{
		institution: "Chandigarh College of Engineering & Technology",
		degree: "Diploma, Computer Science and Engineering",
		period: "Oct 2022 – May 2025",
		location: "Chandigarh, India",
	},
	{
		institution: "Govt Model School, Sector 35D, Chandigarh",
		degree: "10th",
		period: "2021 – 2022",
		location: "Chandigarh, India",
	},
];

export const volunteering = [
	{
		organization: "Hack With India, CEC-CGC chapter",
		role: "Technical lead",
		location: "Chandigarh",
		period: "Aug 2025 – Present",
		url: config.volunteering.hackWithIndia,
	},
	{
		organization: "Innovation Club, CCET",
		role: "Team lead",
		location: "Chandigarh",
		period: "Oct 2023 – Nov 2024",
	},
];

export const skills = [
	"React",
	"Next.js",
	"TypeScript",
	"Node.js",
	"PostgreSQL",
	"AWS",
	"Docker",
	"Stripe",
	"Redux",
	"Tailwind",
	"Railway",
	"MongoDB",
];

const CDN = "https://cdn.ayushchugh.com/portfolio/projects";

export type ProjectKind = "Client" | "Personal";
export type ProjectArea = "Frontend" | "Backend" | "Full stack" | "Tools";

export type Project = {
	slug: string;
	name: string;
	area: ProjectArea;
	kind: ProjectKind;
	/** Shown on cards. */
	summary: string;
	/** Shown under the title on the project page. */
	intro: string;
	tech: string[];
	/** Four facts under the intro: ROLE, BUILT AT/TYPE, TIMELINE/STATUS, STACK. */
	facts: { label: string; value: string }[];
	links: { label: string; href: string }[];
	/** Main link for cards and the arrow. */
	website: string;
	/** Private products get a video walkthrough instead of a live link. */
	video?: { youtubeId: string; title: string; note: string };
	workedOn: string[];
	responsibilities: string[];
	screens: { src: string; alt: string }[];
	logo?: string;
};

export const projects: Project[] = [
	{
		slug: "skills",
		name: "Skills",
		area: "Tools",
		kind: "Personal",
		summary:
			"The agent skills I use on real products, published as @aayushchugh/skills.",
		intro:
			"The agent skills I use on real products. Each one is a SKILL.md file that gives a coding agent a repeatable workflow.",
		tech: ["Next.js", "TypeScript", "Tailwind"],
		facts: [
			{ label: "Role", value: "Author" },
			{ label: "Type", value: "Personal · open source" },
			{ label: "Status", value: "Live · @aayushchugh/skills on npm" },
			{ label: "Stack", value: "Next.js, TypeScript, Tailwind" },
		],
		links: [
			{
				label: "Visit skills.ayushchugh.com",
				href: "https://skills.ayushchugh.com",
			},
			{
				label: "npm package",
				href: "https://www.npmjs.com/package/@aayushchugh/skills",
			},
		],
		website: "https://skills.ayushchugh.com",
		workedOn: [
			"Red pen: reviews diffs and pull requests",
			"The cause: finds the root cause of a bug or failure",
			"The map: system design, architecture and scale reviews",
			"Plain paper: drafts PRDs, specs, guides, runbooks and READMEs",
			"Go or stop: a ship or don’t-ship call on a change",
			"Six more, plus Which skill to pick between them",
		],
		responsibilities: [
			"Wrote every skill and keep them updated as better practices come up",
			"Published the package so one command syncs the skills into your agent",
			"Built the docs site in Next.js and Tailwind",
		],
		screens: [
			{
				src: `${CDN}/skills/screen-1.webp`,
				alt: "Skills docs site on desktop",
			},
			{ src: `${CDN}/skills/screen-2.webp`, alt: "Skills docs site on mobile" },
		],
	},
	{
		slug: "worldtravels",
		name: "Worldtravels",
		area: "Frontend",
		kind: "Client",
		summary:
			"A B2B flight booking platform for travel agencies to manage bookings and payments.",
		intro:
			"A B2B flight booking platform for travel agencies to manage bookings and payments, with 2k+ daily active users. I built the whole frontend.",
		tech: ["React", "Next.js", "TypeScript", "Redux"],
		facts: [
			{ label: "Role", value: "Frontend lead" },
			{ label: "Built at", value: "Vibranium Soft" },
			{ label: "Timeline", value: "Dec 2023 – Jul 2025" },
			{
				label: "Stack",
				value: "React, Next.js, TypeScript, Redux, MUI, Tailwind",
			},
		],
		links: [
			{
				label: "Vibranium Soft",
				href: "https://www.linkedin.com/company/vibraniumsoft/posts/?feedView=all",
			},
		],
		website: "https://youtu.be/XcARLd-Qfsg",
		video: {
			youtubeId: "XcARLd-Qfsg",
			title: "World Travels Online, product demo",
			note: "Worldtravels is only open to registered travel agencies, so the video below shows it in use.",
		},
		workedOn: [
			"Flight search with filters, fares and results",
			"Booking management for agencies, from search to ticket",
			"Onboarding for new travel agencies",
			"Responsive layouts for desktop, tablet and phone",
			"Server-side rendering for faster first loads and better SEO",
		],
		responsibilities: [
			"Led frontend development for the whole product",
			"Worked with the backend and business teams on what to build",
			"Improved load times with polling and caching",
			"Kept the interface simple for agents booking all day",
		],
		screens: [
			{
				src: `${CDN}/worldtravels/screen-1.webp`,
				alt: "Worldtravels bookings screen",
			},
			{
				src: `${CDN}/worldtravels/screen-2.webp`,
				alt: "Worldtravels flight search results",
			},
		],
		logo: "https://cdn.ayushchugh.com/logos/worldtravels.png",
	},
	{
		slug: "repo-command",
		name: "Repo Command",
		area: "Backend",
		kind: "Personal",
		summary:
			"A GitHub app that automates triage with labels and slash commands.",
		intro:
			"A GitHub app that takes care of triage, so maintainers can label, approve and merge right from a comment.",
		tech: ["Node.js", "TypeScript", "Probot"],
		facts: [
			{ label: "Role", value: "Solo, backend" },
			{ label: "Type", value: "Personal · open source" },
			{ label: "Status", value: "Live on GitHub Marketplace" },
			{ label: "Stack", value: "Node.js, TypeScript, Probot, WebSockets" },
		],
		links: [
			{
				label: "GitHub Marketplace",
				href: "https://github.com/marketplace/repo-command",
			},
		],
		website: "https://github.com/marketplace/repo-command",
		workedOn: [
			"Slash commands in comments, like a CLI for your repository",
			"Asks for more info when an issue is missing details",
			"Adds labels and other info to pull requests automatically",
			"Approve or merge a pull request from a comment",
		],
		responsibilities: [
			"Designed and built the app on Probot and Node.js",
			"Published and maintain the Marketplace listing",
		],
		screens: [
			{
				src: `${CDN}/repo-command/screen-1.webp`,
				alt: "Repo Command asking for more information on an issue",
			},
			{
				src: `${CDN}/repo-command/screen-2.webp`,
				alt: "Repo Command handling a pull request",
			},
		],
		logo: "https://cdn.ayushchugh.com/logos/repository-commander.svg",
	},
	{
		slug: "ejs-snippets",
		name: "EJS Snippets for VS Code",
		area: "Tools",
		kind: "Personal",
		summary: "Snippets and colour highlighting for EJS templates in VS Code.",
		intro:
			"A VS Code extension that adds snippets and syntax colours for EJS templates. 7k+ downloads.",
		tech: ["JavaScript", "vsce"],
		facts: [
			{ label: "Role", value: "Author" },
			{ label: "Type", value: "Personal · open source" },
			{ label: "Status", value: "Live on VS Code Marketplace" },
			{ label: "Stack", value: "JavaScript, vsce" },
		],
		links: [
			{
				label: "VS Code Marketplace",
				href: "https://marketplace.visualstudio.com/items/?itemName=AyushChugh.ejs-snippets-and-color-highlighting",
			},
		],
		website:
			"https://marketplace.visualstudio.com/items/?itemName=AyushChugh.ejs-snippets-and-color-highlighting",
		workedOn: [
			"13 snippets for output tags, includes, loops and conditionals",
			"Syntax colours that make EJS easier to read",
			"Setup notes for file associations and Emmet",
		],
		responsibilities: [
			"Built, published and maintain the extension",
			"Answer issues and feature requests",
		],
		screens: [
			{
				src: `${CDN}/ejs-snippets/screen-1.webp`,
				alt: "EJS snippets in the VS Code editor",
			},
			{
				src: `${CDN}/ejs-snippets/screen-2.webp`,
				alt: "EJS syntax highlighting in VS Code",
			},
		],
		logo: "https://cdn.ayushchugh.com/logos/ejs-language-snippets-and-color-highlighting-vscode.png",
	},
	{
		slug: "invoicen",
		name: "Invoicen",
		area: "Full stack",
		kind: "Personal",
		summary:
			"A simple invoice generator for freelancers, businesses and enterprises.",
		intro:
			"A simple invoice generator for freelancers, businesses and enterprises. Create, manage and send professional invoices in minutes.",
		tech: ["Next.js", "TypeScript", "shadcn", "Tailwind"],
		facts: [
			{ label: "Role", value: "Solo, full stack" },
			{ label: "Type", value: "Personal project" },
			{ label: "Status", value: "Live" },
			{ label: "Stack", value: "Next.js, TypeScript, shadcn, Tailwind" },
		],
		links: [
			{
				label: "Visit invoicen.ayushchugh.com",
				href: "https://invoicen.ayushchugh.com",
			},
		],
		website: "https://invoicen.ayushchugh.com",
		workedOn: [
			"An invoice builder to create, manage and send professional invoices",
			"PDF download for every invoice",
			"Multiple currencies, with a quick currency switch",
			"Light and dark themes",
			"Self-hostable, so teams can run it on their own servers",
		],
		responsibilities: [
			"Designed and built it end to end",
			"Kept it free to try and easy to self-host",
		],
		screens: [
			{
				src: `${CDN}/invoicen/screen-1.webp`,
				alt: "Invoicen landing page on desktop",
			},
			{ src: `${CDN}/invoicen/screen-2.webp`, alt: "Invoicen on mobile" },
		],
		logo: "https://cdn.ayushchugh.com/logos/invoicen-icon.png",
	},
	{
		slug: "shriproperty",
		name: "Shriproperty",
		area: "Full stack",
		kind: "Client",
		summary: "A real estate platform for finding and listing properties.",
		intro:
			"A real estate platform for finding, renting and listing properties in Chandigarh and Mohali.",
		tech: ["React", "Node.js", "Express", "MongoDB"],
		facts: [
			{ label: "Role", value: "Full-stack developer" },
			{ label: "Built for", value: "Shri Property" },
			{ label: "Timeline", value: "Dec 2021 – May 2023" },
			{ label: "Stack", value: "React, Node.js, Express, MongoDB, TypeScript" },
		],
		links: [
			{ label: "Visit shriproperty.com", href: "https://www.shriproperty.com" },
		],
		website: "https://www.shriproperty.com",
		workedOn: [
			"Public site to search and list properties for sale and rent",
			"Admin dashboard for operations and management",
			"A review step so every listing is checked before it goes public",
		],
		responsibilities: [
			"Led the whole build, from UI and UX design to backend integrations",
			"Designed the review workflow with the operations team",
		],
		screens: [
			{
				src: `${CDN}/shriproperty/screen-1.webp`,
				alt: "Shriproperty home page on desktop",
			},
			{
				src: `${CDN}/shriproperty/screen-2.webp`,
				alt: "Shriproperty on mobile",
			},
		],
		logo: "https://cdn.ayushchugh.com/logos/shriProperty.png",
	},
	{
		slug: "a2infinite",
		name: "A2INFINITE",
		area: "Frontend",
		kind: "Client",
		summary: "Downloadable and printable practice worksheets for students.",
		intro:
			"A learning platform where students, parents and schools download and print practice worksheets. My first real project, built with my cousin.",
		tech: ["HTML", "CSS", "JavaScript"],
		facts: [
			{ label: "Role", value: "Frontend developer" },
			{ label: "Built for", value: "A2INFINITE" },
			{ label: "Timeline", value: "Feb 2021 – May 2021" },
			{ label: "Stack", value: "HTML, CSS, SCSS, JavaScript" },
		],
		links: [{ label: "Visit a2infinite.com", href: "https://a2infinite.com" }],
		website: "https://a2infinite.com",
		workedOn: [
			"Worksheet library pages to browse, download and print",
			"Responsive pages for students, parents and schools",
		],
		responsibilities: [
			"Built and maintained the frontend",
			"Worked with the design and backend teams on the user experience",
		],
		screens: [
			{
				src: `${CDN}/a2infinite/screen-1.webp`,
				alt: "A2INFINITE home page on desktop",
			},
			{ src: `${CDN}/a2infinite/screen-2.webp`, alt: "A2INFINITE on mobile" },
		],
		logo: "https://cdn.ayushchugh.com/logos/a2infinite.png",
	},
	{
		slug: "fliptimer",
		name: "FlipTimer",
		area: "Frontend",
		kind: "Personal",
		summary: "A countdown to any date, from months down to seconds.",
		intro:
			"A countdown to any date you pick, shown in months, weeks, days, hours, minutes and seconds.",
		tech: ["Next.js", "TypeScript", "Motion"],
		facts: [
			{ label: "Role", value: "Solo, frontend" },
			{ label: "Type", value: "Personal project" },
			{ label: "Status", value: "Live" },
			{ label: "Stack", value: "Next.js, TypeScript, shadcn, Motion" },
		],
		links: [
			{
				label: "Visit fliptimer.ayushchugh.com",
				href: "https://fliptimer.ayushchugh.com",
			},
		],
		website: "https://fliptimer.ayushchugh.com",
		workedOn: [
			"Pick any target date and see the time left",
			"Flip animations for each unit, built with Motion",
			"Six units, from months down to seconds",
		],
		responsibilities: ["Designed and built it end to end"],
		screens: [
			{
				src: `${CDN}/fliptimer/screen-1.webp`,
				alt: "FlipTimer countdown on desktop",
			},
			{ src: `${CDN}/fliptimer/screen-2.webp`, alt: "FlipTimer on mobile" },
		],
	},
	{
		slug: "sky-at-night",
		name: "Sky At Night",
		area: "Tools",
		kind: "Personal",
		summary: "A dark theme for VS Code.",
		intro:
			"A dark theme for VS Code, inspired by the colour of the sky at night.",
		tech: ["JavaScript", "vsce"],
		facts: [
			{ label: "Role", value: "Author" },
			{ label: "Type", value: "Personal · open source" },
			{ label: "Status", value: "Live on VS Code Marketplace" },
			{ label: "Stack", value: "JavaScript, vsce" },
		],
		links: [
			{
				label: "VS Code Marketplace",
				href: "https://marketplace.visualstudio.com/items?itemName=AyushChugh.sky-at-night",
			},
		],
		website:
			"https://marketplace.visualstudio.com/items?itemName=AyushChugh.sky-at-night",
		workedOn: [
			"Two variants, Dusk and Night",
			"Night builds on One Dark Pro",
			"Language tweaks on request through GitHub issues",
		],
		responsibilities: ["Designed the colours and maintain the theme"],
		screens: [
			{
				src: `${CDN}/sky-at-night/screen-1.webp`,
				alt: "Sky At Night, Dusk variant",
			},
			{
				src: `${CDN}/sky-at-night/screen-2.webp`,
				alt: "Sky At Night, Night variant",
			},
		],
		logo: "https://cdn.ayushchugh.com/logos/sky-at-night.png",
	},
];

/** Order of the cards on the home page (Figma: 02 / PROJECTS). */
export const featuredProjectSlugs = [
	"worldtravels",
	"repo-command",
	"invoicen",
	"fliptimer",
];

export function getProject(slug: string) {
	return projects.find((p) => p.slug === slug);
}

/** Next project, wrapping around (Sky At Night → Skills). */
export function getNextProject(slug: string) {
	const i = projects.findIndex((p) => p.slug === slug);
	return projects[(i + 1) % projects.length];
}

export function projectLabel(p: Project) {
	return `${p.area} · ${p.kind}${p.video ? " · Video" : ""}`;
}

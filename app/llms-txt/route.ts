import { config } from "../config/config";
import { getBlogPosts } from "../db/blog";
import { projects as projectList } from "../data/projects";
import {
	education as educationList,
	experience,
	volunteering as volunteeringList,
} from "../data/resume";

const SITE = "https://ayushchugh.com";

function link(name: string, url: string, note: string) {
	return `- [${name}](${url}): ${note}`;
}

function mdxToMarkdown(content: string) {
	return content
		.replace(/<Image\b[\s\S]*?\/>/g, (tag) => {
			const src = /src=\{?["']([^"']+)["']\}?/.exec(tag)?.[1];
			const alt = /alt=\{?["']([^"']*)["']\}?/.exec(tag)?.[1] ?? "";
			return src ? `![${alt}](${src})` : "";
		})
		.replace(/<Video\b[\s\S]*?\/>/g, (tag) => {
			const src = /src=\{?["']([^"']+)["']\}?/.exec(tag)?.[1];
			const caption =
				/caption=\{?["']([^"']*)["']\}?/.exec(tag)?.[1] ?? "Video";
			return src ? `[${caption}](${src})` : "";
		})
		.replace(/\n{3,}/g, "\n\n")
		.trim();
}

function pages() {
	return [
		link(
			"Home",
			`${SITE}/`,
			"Software engineer in Chandigarh, India. Team Lead at Avenue Ticketing, building a ticketing platform. Previously built a B2B flight booking platform at Vibranium Soft and internal tools on contract at Tap Invest. Stack: React, Next.js, TypeScript, Node.js, PostgreSQL, AWS. Email hey@ayushchugh.com. GitHub aayushchugh.",
		),
		link(
			"Story",
			`${SITE}/story`,
			"Grew up in Jalalabad, Fazilka, Punjab, wanted to be an IPS officer, and studied at DAV Public School. Started coding at 13 during COVID lockdown after Turbo C didn't stick and a brother opened VS Code. Learned HTML and CSS in about a week on a second-hand HP laptop after the family moved to Chandigarh in 9th grade. No roadmap: JavaScript, Git, then SCSS, mostly from Stack Overflow, GitHub issues, and Discord. First shipped project was a2infinite (Feb 2021) with a cousin. Later owned Shri Property end to end for family, then worldtravelsonline.in at Vibranium Soft. Joined Avenue Ticketing part-time, became team lead in August 2025. Still in college (third year), codes after class. Writes to check that he understands something.",
		),
		link(
			"Projects",
			`${SITE}/projects`,
			"Client and personal work: Skills, Worldtravels, Repo Command, an EJS VS Code extension, Invoicen, Shriproperty, A2INFINITE, FlipTimer, and the Sky At Night VS Code theme. Each project is listed below with its stack and URL.",
		),
		link(
			"Resume",
			`${SITE}/resume`,
			"Work history from 2021 to present, education, and volunteering. Roles, dates, stacks, and responsibilities are listed in Work, Education, and Volunteering below.",
		),
		link(
			"Blog",
			`${SITE}/blog`,
			"Essays on systems, web engineering, and things built in production. Each post below includes the full article text.",
		),
		link(
			"Community",
			`${SITE}/community`,
			`Ravix Studio Discord (${config.socials.discord}). Direct access to Ayush and other developers, open-source and SaaS collaboration, and project updates.`,
		),
		link(
			"Contact",
			`${SITE}/contact`,
			`Collaboration, questions, or jobs. Email ${config.socials.email}. Book a 1:1: ${config.socials.booking}.`,
		),
	].join("\n");
}

function work() {
	return experience
		.map((job) => {
			const facts = job.facts.map((f) => `${f.label}: ${f.value}.`).join(" ");
			const duties = [...job.workedOn, ...job.responsibilities].join(". ");
			return link(
				job.legalName ?? job.company,
				`${SITE}/resume/${job.slug}`,
				`${job.intro} ${facts} ${duties}.`,
			);
		})
		.join("\n");
}

function projects() {
	return projectList
		.map((project) => {
			const facts = project.facts
				.map((f) => `${f.label}: ${f.value}.`)
				.join(" ");
			const link2 = project.video
				? ` Demo video: https://youtu.be/${project.video.youtubeId}.`
				: ` Live: ${project.website}.`;
			return link(
				project.name,
				`${SITE}/projects/${project.slug}`,
				`${project.intro} ${facts}${link2}`,
			);
		})
		.join("\n");
}

function education() {
	return educationList
		.map((edu) =>
			link(
				edu.institution,
				edu.url ?? `${SITE}/resume`,
				`${edu.degree}. ${edu.period}. ${edu.location}.`,
			),
		)
		.join("\n");
}

function volunteering() {
	return volunteeringList
		.map((item) =>
			link(
				item.organization,
				item.url ?? `${SITE}/resume`,
				`${item.role}, ${item.period}, ${item.location}.`,
			),
		)
		.join("\n");
}

function blog() {
	const posts = getBlogPosts().sort(
		(a, b) =>
			new Date(b.metadata.publishedAt).getTime() -
			new Date(a.metadata.publishedAt).getTime(),
	);

	const index = posts
		.map((post) =>
			link(
				post.metadata.title,
				`${SITE}/blog/${post.slug}`,
				`Published ${post.metadata.publishedAt.slice(0, 10)}. ${post.metadata.summary}`,
			),
		)
		.join("\n");

	const articles = posts
		.map((post) => {
			const body = mdxToMarkdown(post.content);
			return `### [${post.metadata.title}](${SITE}/blog/${post.slug})

Published: ${post.metadata.publishedAt.slice(0, 10)}

${post.metadata.summary}

${body}`;
		})
		.join("\n\n");

	return `${index}\n\n${articles}`;
}

function llmsTxt() {
	return `# Ayush Chugh

> Software engineer from Chandigarh, India. Team Lead at Avenue Ticketing. This site is his portfolio, story, resume, projects, and blog on web engineering and systems.

Ayush Chugh writes production web software with React, Next.js, TypeScript, and Node.js, and has shipped on PostgreSQL, MongoDB, AWS, Docker, Railway, and Stripe. He started coding in 2020, started professional work in 2021. He takes ownership of the product, not only the code, and uses AI with review and architectural oversight.

This file is the map. Work, projects, education, and volunteering repeat the facts on the site. The blog section lists every post, then includes the full article text so you can quote it without rendering the HTML pages.

## Pages

${pages()}

## Work

${work()}

## Projects

${projects()}

## Education

${education()}

## Volunteering

${volunteering()}

## Blog

${blog()}

## Optional

${link("RSS", `${SITE}/rss`, "Blog feed.")}
${link("Sitemap", `${SITE}/sitemap.xml`, "Every indexable URL on this site.")}
${link("GitHub", config.socials.github, "Code and open source. Username aayushchugh.")}
${link("X", config.socials.twitter, "Short updates. @aayushchugh.")}
${link("LinkedIn", config.socials.linkedin, "Work history and contact.")}
${link("Discord", config.socials.discord, "Ravix Studio community.")}
${link("Book a 1:1", config.socials.booking, "Google Calendar booking page.")}
${link("Email", `mailto:${config.socials.email}`, config.socials.email)}
`;
}

export function GET() {
	return new Response(llmsTxt(), {
		headers: {
			"Content-Type": "text/markdown; charset=utf-8",
		},
	});
}

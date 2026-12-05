import type { Metadata } from "next";
import Link from "next/link";
import ChapterNav from "../components/chapter-nav";
import { Container, PageIntro, SectionLabel } from "../components/ui";
import { generateBreadcrumbJsonLd } from "../utils/jsonLd";

const storyDescription =
	"From Jalalabad, Punjab to Team Lead at Avenue Ticketing — Ayush Chugh on learning to code at 13 during COVID, building side projects, and supporting his family.";

const ogImage = {
	url: "https://cdn.ayushchugh.com/portfolio/og/default.png",
	width: 1200,
	height: 630,
	alt: "Ayush Chugh — Software Engineer and Team Lead",
};

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "My Story",
	description: storyDescription,
	keywords: [
		"Ayush Chugh",
		"Ayush Chugh Story",
		"Ayush Chugh Biography",
		"Self-taught Developer India",
		"Developer from Punjab",
		"Chandigarh Developer",
		"Learn to Code Story",
		"Software Engineer Journey",
		"Team Lead Developer India",
		"Avenue Ticketing",
		"Software Engineer Biography",
	],
	alternates: {
		canonical: "/story",
	},
	openGraph: {
		type: "article",
		locale: "en_US",
		url: "https://ayushchugh.com/story",
		title: "My Story · Ayush Chugh",
		siteName: "Ayush Chugh's Portfolio",
		description: storyDescription,
		images: [ogImage],
	},
	twitter: {
		card: "summary_large_image",
		title: "My Story · Ayush Chugh",
		description: storyDescription,
		images: [ogImage],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
};

const chapters = [
	{
		id: "origin",
		title: "Origin",
		body: "I grew up in Jalalabad, Punjab. The plan was to become an IPS officer, and I studied hard for it.",
	},
	{
		id: "where-it-started",
		title: "Where it started",
		body: "Then the COVID lockdown left a lot of empty time. My brother showed me VS Code, and within a week I had learned enough HTML and CSS to build a page. After we moved to Chandigarh, I kept going on a secondhand laptop.",
	},
	{
		id: "learning-by-building",
		title: "Learning by building",
		body: "There was no ChatGPT then. I learned from Stack Overflow, GitHub issues and Discord, which also became where my friends were. In February 2021 I shipped my first real project, A2INFINITE, with my cousin.",
	},
	{
		id: "owning-outcomes",
		title: "From writing code to owning outcomes",
		short: "Writing code to owning outcomes",
		body: "By 2022 I was building things people used. First Shri Property for my family, then Worldtravels for Vibranium Soft. I joined Avenue Ticketing part-time in April 2025 and became team lead that August. I’m still in college through all of it.",
	},
	{
		id: "sharing-what-i-learn",
		title: "Sharing what I learn",
		body: "The internet taught me for free, so I write about what I build and what I get wrong, here and in the Ravix Studio community.",
	},
	{
		id: "whats-next",
		title: "What’s next",
		body: "Keep building things that support my family, and keep shipping open-source side projects.",
	},
];

export default function StoryPage() {
	const breadcrumb = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Story", url: "https://ayushchugh.com/story" },
	]);

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
			/>
			<PageIntro label="Story" title="My story">
				<p className="text-body text-muted md:text-title">
					From a lockdown and a secondhand laptop to leading a team. Six short
					chapters.
				</p>
			</PageIntro>

			<section className="border-t border-line pb-14 pt-10 md:pb-20 md:pt-12 xl:pb-24 xl:pt-16">
				<Container className="grid gap-10 lg:grid-cols-[220px_1fr] xl:grid-cols-[296px_1fr] xl:gap-8">
					<ChapterNav
						chapters={chapters.map((c) => ({
							id: c.id,
							title: c.title,
							short: "short" in c ? c.short : undefined,
						}))}
					/>
					<div className="space-y-12 xl:space-y-16">
						{chapters.map((c, i) => (
							<article key={c.id} id={c.id} className="scroll-mt-28">
								<p className="font-mono text-label uppercase text-muted">
									Chapter {String(i + 1).padStart(2, "0")}
								</p>
								<h2 className="mt-4 text-headline text-fg">
									{c.title}
								</h2>
								<p className="mt-4 text-body text-fg md:text-title">
									{c.body}
								</p>
							</article>
						))}
					</div>
				</Container>
			</section>

			<section className="border-t border-line pb-10 pt-10 md:pb-[55px] md:pt-12 xl:pb-[71px] xl:pt-16">
				<Container>
					<SectionLabel>Next</SectionLabel>
					<ul className="mt-2.5 border-t border-line">
						{[
							{ href: "/projects", title: "Projects I’ve built" },
							{ href: "/resume", title: "Resume" },
						].map((l) => (
							<li key={l.href} className="border-b border-line">
								<Link
									href={l.href}
									className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-7 md:grid-cols-[176px_1fr_auto] md:gap-6"
								>
									<span className="font-mono text-label uppercase text-muted">
										Read
									</span>
									<span className="text-[15px] font-medium text-fg md:text-title">
										<span className="draw-underline">{l.title}</span>
									</span>
									<span
										aria-hidden="true"
										className="text-title text-muted transition-[transform,color] duration-200 group-hover:translate-x-1 group-hover:text-accent"
									>
										→
									</span>
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>
		</>
	);
}

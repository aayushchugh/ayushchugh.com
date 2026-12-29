import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { config } from "./config/config";
import { experience } from "./data/resume";
import { featuredProjectSlugs, getProject } from "./data/projects";
import { getSortedBlogPosts } from "./db/blog";
import AccentArc from "./components/accent-arc";
import ContactBand from "./components/contact-band";
import Contributions from "./components/contributions";
import DotField from "./components/dot-field";
import PostRow from "./components/post-row";
import ProjectCard from "./components/project-card";
import { ButtonLink, Container, Responsive, SectionLabel } from "./components/ui";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Ayush Chugh · Software Engineer and Team Lead, India",
	description:
		"Ayush Chugh is a Software Engineer from Chandigarh, India specializing in React, Next.js, TypeScript & Node.js. Team Lead at Avenue Ticketing.",
	keywords: [
		"Ayush Chugh",
		"Software Engineer",
		"Web Developer",
		"React Developer",
		"Next.js Developer",
		"TypeScript Developer",
		"Node.js Developer",
		"India Developer",
		"Chandigarh Developer",
		"Portfolio",
	],
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title: "Ayush Chugh · Software Engineer and Team Lead, India",
		description:
			"Software Engineer from Chandigarh, India specializing in React, Next.js, TypeScript & Node.js. Team Lead at Avenue Ticketing.",
		url: "https://ayushchugh.com",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/home.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh - Software Engineer Portfolio",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Ayush Chugh · Software Engineer and Team Lead, India",
		description:
			"Software Engineer from Chandigarh, India specializing in React, Next.js, TypeScript & Node.js. Team Lead at Avenue Ticketing.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/home.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

/** Card copy on the home page, per breakpoint (desktop, tablet, phone), as in Figma. */
const homeCopy: Record<
	string,
	{ summary: [string, string, string?]; tech: [string, string, string?] }
> = {
	worldtravels: {
		summary: [
			"A B2B flight booking platform for travel agencies to manage bookings and payments.",
			"A B2B flight booking platform for travel agencies.",
		],
		tech: [
			"React · Redux · TypeScript · Next.js",
			"React · Redux · TypeScript",
			"React · Redux · TypeScript",
		],
	},
	"repo-command": {
		summary: [
			"A GitHub app that automates pull requests with labels and slash commands in comments.",
			"A GitHub app that automates pull requests.",
			"A GitHub app that automates pull requests with labels and slash commands.",
		],
		tech: ["Node.js · TypeScript · Probot", "Node.js · Probot"],
	},
	invoicen: {
		summary: [
			"A simple invoice generator for freelancers and businesses.",
			"A simple invoice generator for freelancers.",
		],
		tech: ["Next.js · shadcn · TypeScript · Tailwind", "Next.js · Tailwind"],
	},
	fliptimer: {
		summary: [
			"A countdown to any date, in months down to seconds.",
			"A countdown to any date, down to the second.",
		],
		tech: ["Next.js · TypeScript · framer-motion", "Next.js · framer-motion"],
	},
};

export default function Page() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Person",
		name: "Ayush Chugh",
		url: "https://ayushchugh.com",
		image:
			"https://cdn.ayushchugh.com/portfolio/profile/profile-photo-800.webp",
		jobTitle: "Software Engineer",
		worksFor: [
			{
				"@type": "Organization",
				name: "Avenue Ticketing",
				url: config.companies.avenueTicketing,
			},
		],
		sameAs: [
			config.socials.github,
			config.socials.twitter,
			config.socials.linkedin,
		],
		knowsAbout: [
			"Full Stack Development",
			"React",
			"Next.js",
			"TypeScript",
			"Node.js",
			"Web Development",
		],
		address: {
			"@type": "PostalAddress",
			addressLocality: "Chandigarh",
			addressCountry: "India",
		},
	};

	const latestPosts = getSortedBlogPosts().slice(0, 3);
	const roles = experience.filter((e) => e.homeLine);
	const featured = featuredProjectSlugs.flatMap((s) => getProject(s) ?? []);

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>

			{/* 00 / HELLO */}
			<section className="relative isolate -mt-[68px] overflow-hidden pt-[68px]">
				<DotField live />
				<AccentArc className="-right-[240px] top-[520px] size-[640px] max-lg:-right-[360px] max-lg:top-[560px] max-md:-right-[460px] max-md:top-[480px]" />
				<Container className="grid items-center gap-10 pb-24 pt-10 md:pb-[73px] md:pt-16 lg:grid-cols-[1fr_auto] lg:pb-[49px] lg:pt-[152px]">
					<div className="order-2 lg:order-1">
						<SectionLabel className="rise-in">00 / Hello</SectionLabel>
						<h1 className="mt-5 text-display text-fg md:mt-6 xl:mt-7">
							<span className="rise-in block" style={{ ["--i" as string]: 1 }}>
								Building.
							</span>
							<span className="rise-in block" style={{ ["--i" as string]: 2 }}>
								Shipping.
							</span>
							<span className="rise-in block" style={{ ["--i" as string]: 3 }}>
								Learning.
							</span>
						</h1>
						<p
							className="rise-in mt-5 md:mt-6 xl:mt-7 text-[20px] font-medium leading-[1.3] tracking-[-0.01em] text-fg md:text-title"
							style={{ ["--i" as string]: 4 }}
						>
							{config.headline}
						</p>
						<p
							className="rise-in mt-5 md:mt-6 xl:mt-7 max-w-[560px] text-base leading-[1.5] text-muted md:text-body"
							style={{ ["--i" as string]: 5 }}
						>
							{config.intro}
						</p>
						<div
							className="rise-in mt-5 md:mt-6 xl:mt-7 flex flex-wrap gap-3"
							style={{ ["--i" as string]: 6 }}
						>
							<ButtonLink href={config.socials.booking}>Book a 1:1</ButtonLink>
							<ButtonLink href="/story" variant="secondary">
								Read my story
							</ButtonLink>
						</div>
					</div>
					<div className="rise-in order-1 md:justify-self-end lg:order-2 lg:mr-[48px] lg:-mt-[80px]">
						<div className="size-[96px] rounded-full border border-ring bg-bg p-1 md:size-[180px] md:p-2 lg:size-[344px] lg:p-4">
							<Image
								src="https://cdn.ayushchugh.com/portfolio/profile/profile-photo-800.webp"
								alt="Ayush Chugh"
								width={312}
								height={312}
								priority
								sizes="(min-width: 1024px) 312px, (min-width: 768px) 164px, 88px"
								className="size-full rounded-full object-cover"
							/>
						</div>
					</div>
				</Container>
			</section>

			{/* 01 / NOW */}
			<section className="border-t border-line bg-bg py-[72px] md:py-24 xl:py-[120px]">
				<Container>
					<SectionLabel>01 / Now</SectionLabel>
					<h2 className="mt-6 max-w-[760px] text-headline text-fg md:mt-8 xl:mt-10">
						Where I work<span className="hidden md:inline"> and what I’ve worked on</span>.
					</h2>
					<ul className="mt-6 md:mt-8 xl:mt-10">
						{roles.map((role) => (
							<li
								key={role.slug}
								className="border-t border-line max-md:mt-6 max-md:first:mt-0"
							>
								<Link
									href={`/resume/${role.slug}`}
									className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-1.5 py-4 md:grid-cols-[180px_minmax(0,1fr)_160px] md:items-start md:gap-6 md:py-5 lg:grid-cols-[368px_minmax(0,1fr)_200px] lg:items-center lg:gap-8 lg:py-6"
								>
									<span className="text-[18px] font-medium text-fg md:text-[15px] lg:text-title">
										<span className="draw-underline">{role.company}</span>
									</span>
									<span className="col-span-2 row-start-2 text-body-sm text-muted md:col-span-1 md:col-start-2 md:row-start-1 md:max-w-[600px] lg:text-body">
										<Responsive
											lg={role.homeLine}
											md={role.homeLineMd}
											sm={role.homeLineSm}
										/>
									</span>
									<span className={`inline-flex items-center justify-end gap-2 whitespace-nowrap font-mono text-label uppercase md:justify-start ${role.current ? "text-fg" : "text-muted"} md:text-caption lg:text-label`}>
										{role.current && (
											<span
												aria-label="Current role"
												className="size-1.5 shrink-0 rounded-full bg-accent"
											/>
										)}
										{role.homeTag}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 02 / PROJECTS */}
			<section className="border-t border-line bg-bg py-[72px] md:py-24 xl:py-[120px]">
				<Container>
					<SectionLabel>02 / Projects</SectionLabel>
					<div className="mt-6 flex flex-wrap items-end justify-between gap-6 md:mt-8 xl:mt-10">
						<h2 className="text-headline text-fg md:max-w-[400px] lg:max-w-none">
							Things I’ve built and shipped.
						</h2>
						<ButtonLink
							href="/projects"
							variant="secondary"
							className="max-md:hidden"
						>
							All projects <span aria-hidden="true">→</span>
						</ButtonLink>
					</div>
					<div className="mt-6 grid gap-6 md:mt-8 md:grid-cols-2 xl:mt-10 xl:gap-8">
						{featured.map((p, i) => (
							<div key={p.slug} className={i > 1 ? "max-md:hidden md:contents" : "contents"}>
								<ProjectCard
									project={p}
									priority={i < 2}
									summaryClassName="text-body md:text-body-sm lg:text-body"
									summary={
										homeCopy[p.slug] && (
											<Responsive
												lg={homeCopy[p.slug].summary[0]}
												md={homeCopy[p.slug].summary[1]}
												sm={homeCopy[p.slug].summary[2]}
											/>
										)
									}
									tech={
										homeCopy[p.slug] && (
											<Responsive
												lg={homeCopy[p.slug].tech[0]}
												md={homeCopy[p.slug].tech[1]}
												sm={homeCopy[p.slug].tech[2]}
											/>
										)
									}
								/>
							</div>
						))}
					</div>
					<ButtonLink
						href="/projects"
						variant="secondary"
						className="mt-6 md:hidden"
					>
						All projects <span aria-hidden="true">→</span>
					</ButtonLink>
				</Container>
			</section>

			{/* 03 / WRITING */}
			<section className="border-t border-line bg-bg py-[72px] md:py-24 xl:py-[120px]">
				<Container>
					<SectionLabel>03 / Writing</SectionLabel>
					<div className="mt-6 flex flex-wrap items-end justify-between gap-6 md:mt-8 xl:mt-10">
						<h2 className="max-w-[760px] text-headline text-fg">
							Notes on what I build, what breaks and what I learn.
						</h2>
						<ButtonLink
							href="/blog"
							variant="secondary"
							className="max-lg:hidden"
						>
							All posts <span aria-hidden="true">→</span>
						</ButtonLink>
					</div>
					<ul className="mt-6 md:mt-8 xl:mt-10">
						{latestPosts.map((post) => (
							<PostRow
								key={post.slug}
								className="max-md:mt-6 max-md:border-b-0 max-md:border-t max-md:first:mt-0"
								slug={post.slug}
								title={post.metadata.title}
								date={post.metadata.publishedAt}
							/>
						))}
					</ul>
					<ButtonLink
						href="/blog"
						variant="secondary"
						className="mt-8 max-md:hidden lg:hidden"
					>
						All posts <span aria-hidden="true">→</span>
					</ButtonLink>
				</Container>
			</section>

			{/* 04 / GITHUB */}
			<section className="border-t border-line bg-bg py-[72px] md:py-24 xl:py-[120px]">
				<Container>
					<SectionLabel>04 / GitHub</SectionLabel>
					<h2 className="mb-6 mt-6 text-headline text-fg md:mb-8 md:mt-8 xl:mb-10 xl:mt-10">
						Shipping, week by week.
					</h2>
					<Contributions username="aayushchugh" />
				</Container>
			</section>

			{/* 05 / CONTACT */}
			<ContactBand label="05 / Contact" large>
				Freelance or contract work, questions, or a 1:1 chat. Email me or book a
				time.
			</ContactBand>
		</>
	);
}

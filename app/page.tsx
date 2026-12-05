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
import { ButtonLink, Container, SectionLabel } from "./components/ui";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Ayush Chugh · Building. Shipping. Learning.",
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
		title: "Ayush Chugh · Building. Shipping. Learning.",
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
		title: "Ayush Chugh · Building. Shipping. Learning.",
		description:
			"Software Engineer from Chandigarh, India specializing in React, Next.js, TypeScript & Node.js. Team Lead at Avenue Ticketing.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/home.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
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
				<Container className="grid items-center gap-10 pb-24 pt-10 md:pb-28 md:pt-16 lg:grid-cols-[1fr_auto] lg:pb-[49px] lg:pt-[152px]">
					<div className="order-2 lg:order-1">
						<SectionLabel className="rise-in">00 / Hello</SectionLabel>
						<h1 className="mt-7 text-display text-fg">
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
							className="rise-in mt-7 text-title text-fg"
							style={{ ["--i" as string]: 4 }}
						>
							{config.headline}
						</p>
						<p
							className="rise-in mt-7 max-w-[560px] text-body text-muted"
							style={{ ["--i" as string]: 5 }}
						>
							{config.intro}
						</p>
						<div
							className="rise-in mt-7 flex flex-wrap gap-3"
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
			<section className="border-t border-line bg-bg py-20 md:py-[120px]">
				<Container>
					<SectionLabel>01 / Now</SectionLabel>
					<h2 className="mt-10 max-w-[760px] text-headline text-fg">
						Where I work<span className="hidden md:inline"> and what I’ve worked on</span>.
					</h2>
					<ul className="mt-10 border-t border-line">
						{roles.map((role) => (
							<li key={role.slug} className="border-b border-line">
								<Link
									href={`/resume/${role.slug}`}
									className="group grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 gap-y-2 py-6 md:grid-cols-[200px_minmax(0,1fr)_auto] md:items-center md:gap-8 lg:grid-cols-[368px_minmax(0,1fr)_auto]"
								>
									<span className="text-body font-medium text-fg lg:text-title lg:font-normal">
										<span className="draw-underline">{role.company}</span>
									</span>
									<span className="col-span-2 row-start-2 text-body-sm text-muted md:col-span-1 md:col-start-2 md:row-start-1 md:max-w-[600px]">
										{role.homeLine}
									</span>
									<span className="text-right font-mono text-caption uppercase text-fg lg:w-[200px]">
										{role.homeTag}
									</span>
								</Link>
							</li>
						))}
					</ul>
				</Container>
			</section>

			{/* 02 / PROJECTS */}
			<section className="border-t border-line bg-bg py-20 md:py-[120px]">
				<Container>
					<SectionLabel>02 / Projects</SectionLabel>
					<div className="mt-10 flex flex-wrap items-end justify-between gap-6">
						<h2 className="text-headline text-fg">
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
					<div className="mt-10 grid gap-8 md:grid-cols-2">
						{featured.map((p, i) => (
							<div key={p.slug} className={i > 1 ? "max-md:hidden md:contents" : "contents"}>
								<ProjectCard project={p} priority={i < 2} />
							</div>
						))}
					</div>
					<ButtonLink
						href="/projects"
						variant="secondary"
						className="mt-8 md:hidden"
					>
						All projects <span aria-hidden="true">→</span>
					</ButtonLink>
				</Container>
			</section>

			{/* 03 / WRITING */}
			<section className="border-t border-line bg-bg py-20 md:py-[120px]">
				<Container>
					<SectionLabel>03 / Writing</SectionLabel>
					<div className="mt-10 flex flex-wrap items-end justify-between gap-6">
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
					<ul className="mt-10">
						{latestPosts.map((post) => (
							<PostRow
								key={post.slug}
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
			<section className="border-t border-line bg-bg py-20 md:py-[120px]">
				<Container>
					<SectionLabel>04 / GitHub</SectionLabel>
					<h2 className="mb-10 mt-10 text-headline text-fg">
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

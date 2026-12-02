import Link from "next/link";
import Image from "next/image";
import Badge from "./components/Badge";
import ArrowIcon from "./components/ArrowIcon";
import type { Metadata } from "next";
import Separator from "./components/separator";
import GitHubCalendar from "react-github-calendar";
import { config } from "./config/config";
import { getBlogPosts } from "./db/blog";
import { format } from "date-fns";
import ExperienceCounter from "./components/experience-counter";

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
				url: "https://cdn.ayushchugh.com/open-graph/v2/home.png",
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
		images: ["https://cdn.ayushchugh.com/open-graph/v2/home.png"],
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
		image: "https://cdn.ayushchugh.com/open-graph/v2/home.png",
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

	const latestPosts = getBlogPosts()
		.sort(
			(a, b) =>
				new Date(b.metadata.publishedAt).getTime() -
				new Date(a.metadata.publishedAt).getTime()
		)
		.slice(0, 3);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<header className="relative mb-8 pt-2">
				<div
					aria-hidden="true"
					className="dot-grid pointer-events-none absolute -inset-x-10 -top-28 -bottom-6 -z-10"
				/>
				<p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-neutral-500 dark:text-neutral-400">
					<span
						className="h-1.5 w-1.5 rounded-full bg-accent"
						aria-hidden="true"
					/>
					{config.tagline}
				</p>
				<h1 className="mt-4 text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl dark:text-neutral-100">
					Ayush Chugh
				</h1>
				<p className="mt-3 text-xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100">
					{config.headline}
				</p>
				<p className="mt-3 text-lg leading-relaxed text-neutral-600 dark:text-neutral-400">
					I'm a software engineer from Chandigarh, India, with{" "}
					<ExperienceCounter />, trying to make the internet a bit cooler one
					website at a time.
				</p>
				<div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
					<Link
						href="/story"
						className="rounded-full bg-neutral-900 px-4 py-2 font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-ink dark:hover:bg-neutral-200"
					>
						Read my story
					</Link>
					<a
						href={config.socials.booking}
						target="_blank"
						rel="noopener noreferrer"
						className="rounded-full border border-neutral-200 px-4 py-2 font-medium text-neutral-900 transition-colors hover:border-neutral-400 dark:border-neutral-800 dark:text-neutral-100 dark:hover:border-neutral-600"
					>
						Book a 1:1
					</a>
				</div>
			</header>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>Professional work</h2>
				<p>
					I specialize in creating user-friendly digital experiences. Currently,
					I'm a <strong>Team Lead</strong> at{" "}
					<span className="not-prose">
						<Badge href={config.companies.avenueTicketing}>
							<Image
								src={"https://cdn.ayushchugh.com/logos/avenue.jpeg"}
								alt="Avenue Ticketing"
								height={16}
								width={16}
								className={"pr-1"}
							/>
							Avenue Ticketing
						</Badge>
					</span>
					where I lead a team of
					developers building a ticketing platform for event organizers and
					attendees. From Nov 2025 to March 2026 I was also the{" "}
					<strong>Co-founder & CTO</strong> at{" "}
					<span className="not-prose">
						<Badge href={config.companies.ravixStudio}>
							<Image
								src={"https://cdn.ayushchugh.com/logos/ravix-dark.png"}
								alt="Ravix Studio"
								height={16}
								width={16}
								className={"pr-1"}
							/>
							Ravix Studio
						</Badge>
					</span>
					, a startup building SAAS products, which is currently paused.
				</p>
				<p>
					Previously, I worked with{" "}
					<span className="not-prose">
						<Badge href={config.companies.vibraniumSoft}>
							<Image
								src={"https://cdn.ayushchugh.com/logos/vibraniumsoft.jpeg"}
								alt="Vibranium Soft"
								height={16}
								width={16}
								className={"pr-1"}
							/>
							Vibranium Soft
						</Badge>
					</span>{" "}
					where we built a B2B flight booking platform for the travel industry,{" "}
					<span className="not-prose">
						<Badge href={config.companies.tapInvest}>
							<Image
								src={"https://cdn.ayushchugh.com/logos/tapico.png"}
								alt="Tap Invest"
								height={16}
								width={16}
								className={"pr-1"}
							/>
							Tap Invest
						</Badge>
					</span>
					, where I developed internal dashboard tools and created landing pages
					for their investment platform. For more details about my experience,
					check out my <Link href="/resume">resume</Link>.
				</p>
			</div>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>What makes me different</h2>
				<p>
					I'm not just another developer. I take full ownership of every project
					I work on, which is how I became team leader at Avenue
					Ticketing. I approach problems with both a technical and business
					mindset—I understand that great code means nothing if it doesn't solve
					real problems.
				</p>
				<p>
					While I embrace AI-assisted development, I do it differently. I
					leverage AI to build powerful systems faster, but always with proper
					supervision, code review, and architectural oversight. This allows me
					to maintain quality while maximizing productivity—the best of both
					worlds.
				</p>
			</div>

			<Separator />

			{/* <div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>Leadership & Community</h2>
				<p>
					As the Team Lead at the Innovation Club of{" "}
					<a href="https://ccetdiploma.edu.in/" target="_blank">
						CCET College
					</a>
					, I've learned how to lead a team and stay organized. I also assist in{" "}
					<a href="https://chdtechnicaleducation.gov.in/" target="_blank">
						ICT
					</a>{" "}
					training sessions, teaching government employees essential computer
					skills. Additionally, I help organize the <i>Talent Hunt</i> cultural
					program and serve as the student coordinator for <i>Jhalak</i>, our
					college's digital newsletter.
				</p>
			</div>

			<Separator /> */}

			{/* <div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>Personal Interests</h2>
				<p>
					Outside of work, I enjoy exploring Vedic astrology, playing the
					guitar, and spending time with friends. I'm also pursuing a diploma in
					Computer Science Engineering (CSE).
				</p>
			</div>

			<Separator /> */}

			<div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>GitHub contributions</h2>
				<div className="not-prose text-neutral-600 dark:text-neutral-400">
					<GitHubCalendar
						username="aayushchugh"
						fontSize={12}
						blockSize={10}
						theme={{
							light: ["#f5f5f5", "#d4d4d4", "#a3a3a3", "#525252", "#111010"],
							dark: ["#1c1b1b", "#333232", "#525252", "#a3a3a3", "#ffffff"],
						}}
					/>
				</div>
			</div>

			<Separator />

			<div className="mb-8 prose prose-neutral dark:prose-invert prose-h2:mb-4 prose-h2:mt-0 prose-h2:font-mono prose-h2:text-xs prose-h2:font-normal prose-h2:uppercase prose-h2:tracking-[0.14em] prose-h2:text-neutral-500 dark:prose-h2:text-neutral-400">
				<h2>Writing</h2>
				<p>
					I write about engineering, systems, and lessons from building real
					products. Explore my <Link href="/blog">blog</Link>.
				</p>
			</div>
			<ul className="mb-8 -mt-4 space-y-1">
				{latestPosts.map(post => (
					<li key={post.slug}>
						<Link
							href={`/blog/${post.slug}`}
							className="group flex flex-col gap-0.5 py-1.5 sm:flex-row sm:items-baseline sm:gap-6"
						>
							<time
								dateTime={post.metadata.publishedAt}
								className="w-24 shrink-0 font-mono text-xs tabular-nums text-neutral-500 dark:text-neutral-400"
							>
								{format(new Date(post.metadata.publishedAt), "MMM d, yyyy")}
							</time>
							<span className="text-neutral-900 underline-offset-4 group-hover:underline group-hover:decoration-accent dark:text-neutral-100">
								{post.metadata.title}
							</span>
						</Link>
					</li>
				))}
			</ul>

			<div className="prose prose-neutral dark:prose-invert">
				<article className="text-xs sm:hidden lg:block">
					Press ⌘+K to navigate with your keyboard.
				</article>
			</div>

			<nav aria-label="Quick links to connect with Ayush Chugh">
				<h2 className="sr-only">Get in Touch</h2>
				<ul className="flex flex-col md:flex-row mt-8 space-x-0 md:space-x-4 space-y-2 md:space-y-0 font-sm text-neutral-600 dark:text-neutral-300">
					<li>
						<a
							className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all"
							rel="noopener noreferrer"
							target="_blank"
							href={config.socials.booking}
						>
							<ArrowIcon />
							<p className="h-7 ml-2">Book a 1:1</p>
						</a>
					</li>
					<li>
						<a
							className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all"
							rel="noopener noreferrer"
							target="_blank"
							href={config.socials.twitter}
						>
							<ArrowIcon />
							<p className="h-7 ml-2">Follow me</p>
						</a>
					</li>
				</ul>

				<div>
					<a
						className="flex items-center hover:text-neutral-800 dark:hover:text-neutral-100 transition-all text-neutral-600 dark:text-neutral-300 mt-3"
						rel="noopener noreferrer"
						target="_blank"
						href={`mailto:${config.socials.email}?subject=Hello Ayush!`}
					>
						<p className="h-7">
							<span className="mr-2 text-neutral-600">📧</span>
							{config.socials.email}
						</p>
						<span className="sr-only">Send an email to Ayush Chugh</span>
					</a>
				</div>
			</nav>
		</section>
	);
}

import type { Metadata } from "next";
import Link from "next/link";
import { format } from "date-fns";
import BlogList from "../components/blog-list";
import ContactBand from "../components/contact-band";
import CopyButton from "../components/copy-button";
import DotField from "../components/dot-field";
import { Container, Mono, PageIntro, SectionLabel } from "../components/ui";
import { getSortedBlogPosts, readingMinutes } from "../db/blog";
import { generateBreadcrumbJsonLd } from "../utils/jsonLd";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Blog",
	description:
		"Read Ayush Chugh's blog on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices.",
	keywords: [
		"Ayush Chugh Blog",
		"Web Development Blog",
		"Programming Blog",
		"Tech Blog",
		"JavaScript",
		"React",
		"Next.js",
		"TypeScript",
		"Node.js",
		"Software Engineering",
		"Software Engineer Blog",
	],
	alternates: {
		canonical: "/blog",
	},
	openGraph: {
		title: "Blog · Ayush Chugh",
		description:
			"Read articles on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices by Ayush Chugh.",
		url: "https://ayushchugh.com/blog",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/blogs.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh's Web Development Blog",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Blog · Ayush Chugh",
		description:
			"Read articles on web development, React, Next.js, TypeScript, Node.js, and software engineering best practices by Ayush Chugh.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/blogs.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

export default function BlogPage() {
	const posts = getSortedBlogPosts();
	const latest = posts[0];

	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Blog", url: "https://ayushchugh.com/blog" },
	]);

	const items = posts.map((p) => ({
		slug: p.slug,
		title: p.metadata.title,
		date: p.metadata.publishedAt,
		minutes: readingMinutes(p.content),
		excerpt: p.metadata.excerpt ?? p.metadata.summary,
		category: p.metadata.category ?? "Engineering",
	}));

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
			/>
			<PageIntro label="Writing" title="Writing" className="pb-0 md:pb-0">
				<p className="text-[20px] leading-[1.5] text-muted md:text-[22px]">
					What I build, what breaks and what I learn. I try to write from time
					to time.
				</p>
			</PageIntro>

			<BlogList posts={items} latestSlug={latest?.slug}>
				{latest && (
					<section className="border-t border-line py-14 md:py-16">
						<Container>
							<SectionLabel track={false}>Latest</SectionLabel>
							<Link
								href={`/blog/${latest.slug}`}
								className="group relative isolate mt-6 grid overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-150 hover:border-muted md:grid-cols-2"
							>
								<div
									aria-hidden="true"
									className="relative min-h-[180px] md:min-h-[232px]"
								>
									<DotField className="m-6 [mask-image:linear-gradient(to_right,#000,transparent)]" />
								</div>
								<div className="p-7 md:py-14 md:pl-0 md:pr-8">
									<Mono as="p" className="text-caption">
										{format(
											new Date(latest.metadata.publishedAt),
											"MMM d, yyyy",
										)}{" "}
										· {readingMinutes(latest.content)} min read
									</Mono>
									<h2 className="mt-4 text-[28px] font-semibold leading-tight tracking-[-0.03em] text-fg md:text-[32px]">
										{latest.metadata.title}
									</h2>
									<p className="mt-3 text-body-sm text-muted">
										{latest.metadata.excerpt ?? latest.metadata.summary}
									</p>
									<span className="mt-5 inline-flex rounded-full border border-line bg-bg px-4 py-2.5 text-[14px] font-medium leading-none text-fg transition-colors group-hover:border-muted/60">
										Read post
									</span>
								</div>
							</Link>
						</Container>
					</section>
				)}
			</BlogList>

			<ContactBand
				label="Follow"
				title="Follow new posts with RSS."
				actions={
					<CopyButton
						text="https://ayushchugh.com/rss"
						message="RSS link copied"
					>
						Copy RSS link
					</CopyButton>
				}
			/>
		</>
	);
}

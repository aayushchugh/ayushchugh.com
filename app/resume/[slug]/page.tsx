import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "../../components/contact-band";
import {
	ButtonLink,
	Container,
	External,
	Facts,
	NumberedList,
	PageIntro,
	SplitSection,
} from "../../components/ui";
import { experience, getExperience } from "../../data/resume";
import { getBlogPosts, readingMinutes } from "../../db/blog";
import { generateBreadcrumbJsonLd } from "../../utils/jsonLd";

export function generateStaticParams() {
	return experience.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({
	params,
}: { params: { slug: string } }): Metadata {
	const job = getExperience(params.slug);
	if (!job) return {};
	const image = "https://cdn.ayushchugh.com/portfolio/og/resume.png";
	return {
		metadataBase: new URL("https://ayushchugh.com"),
		title: `${job.company} · Experience`,
		description: job.intro,
		alternates: { canonical: `/resume/${job.slug}` },
		openGraph: {
			title: `${job.company} · Ayush Chugh`,
			description: job.intro,
			url: `https://ayushchugh.com/resume/${job.slug}`,
			siteName: "Ayush Chugh's Portfolio",
			images: [
				{
					url: image,
					width: 1200,
					height: 630,
					alt: `Ayush Chugh at ${job.company}`,
				},
			],
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title: `${job.company} · Ayush Chugh`,
			description: job.intro,
			images: [image],
			creator: "@aayushchugh",
			site: "@aayushchugh",
		},
	};
}

export default function ExperiencePage({
	params,
}: { params: { slug: string } }) {
	const job = getExperience(params.slug);
	if (!job) notFound();

	const allPosts = getBlogPosts();
	const posts = (job.posts ?? []).flatMap(
		(slug) => allPosts.find((p) => p.slug === slug) ?? [],
	);
	const others = experience.filter((e) => e.slug !== job.slug);
	let n = 0;
	const label = (s: string) => `${String(++n).padStart(2, "0")} / ${s}`;

	const breadcrumb = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Resume", url: "https://ayushchugh.com/resume" },
		{ name: job.company, url: `https://ayushchugh.com/resume/${job.slug}` },
	]);

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
			/>
			<Container className="pt-[41px] md:pt-[65px] xl:pt-[91px]">
				<Link
					href="/resume"
					className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
				>
					← Resume
				</Link>
			</Container>
			<PageIntro
				label={`Experience · ${job.current ? "Now" : "Past"}`}
				title={job.company}
				top="pt-[18px] md:pt-6"
			>
				<p className="text-body text-muted md:text-title">
					{job.intro}
				</p>
			</PageIntro>

			<Container className="-mt-8 pb-[38px] md:pb-[40px] xl:pb-[37px]">
				<Facts facts={job.facts} />
				<div className="mt-[42px] flex flex-wrap gap-3 md:mt-[37px]">
					{job.links.map((l, i) => (
						<ButtonLink
							key={l.href}
							href={l.href}
							variant={i === 0 ? "primary" : "secondary"}
						>
							{l.label}{" "}
							{!l.internal && <External />}
						</ButtonLink>
					))}
				</div>
			</Container>

			<SplitSection label={label(job.workedOnTitle)} title={job.workedOnTitle}>
				<NumberedList items={job.workedOn} />
			</SplitSection>

			<SplitSection
				label={label("Responsibilities")}
				title="My responsibilities"
			>
				<NumberedList items={job.responsibilities} />
			</SplitSection>

			{posts.length > 0 && (
				<SplitSection
					label={label("Writing from this role")}
					title="Notes from the work"
				>
					<ul className="border-t border-line">
						{posts.map((p) => (
							<li key={p.slug} className="border-b border-line">
								<Link
									href={`/blog/${p.slug}`}
									className="group grid gap-1 py-6 md:grid-cols-[212px_1fr_auto] md:items-center md:gap-8 xl:grid-cols-[312px_1fr_auto] xl:py-[27px]"
								>
									<span className="text-[15px] font-medium leading-snug text-fg md:text-title">
										<span className="draw-underline">{p.metadata.title}</span>
									</span>
									<span className="text-body-sm text-muted md:text-body">
										{p.metadata.excerpt ?? p.metadata.summary}
									</span>
									<span className="font-mono text-label uppercase text-muted">
										{readingMinutes(p.content)} min
									</span>
								</Link>
							</li>
						))}
					</ul>
				</SplitSection>
			)}

			<SplitSection label={label("Other experience")}>
				<ul className="border-t border-line">
					{others.map((o) => (
						<li key={o.slug} className="border-b border-line">
							<Link
								href={`/resume/${o.slug}`}
								className="group grid gap-1 py-[31px] md:grid-cols-[212px_1fr_auto] md:items-center md:gap-8 md:py-[30px] xl:grid-cols-[312px_1fr_auto] xl:py-7"
							>
								<span className="text-[15px] font-medium text-fg md:text-title">
									<span className="draw-underline">{o.company}</span>
								</span>
								<span className="text-body-sm text-muted md:text-body">{o.short}</span>
								<span className="font-mono text-label uppercase text-muted">
									{o.current ? o.period.replace("Present", "Now") : o.period}
								</span>
							</Link>
						</li>
					))}
				</ul>
			</SplitSection>

			<ContactBand />
		</>
	);
}

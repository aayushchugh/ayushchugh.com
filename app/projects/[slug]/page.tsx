import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactBand from "../../components/contact-band";
import YouTubeEmbed from "../../components/youtube-embed";
import {
	ButtonLink,
	Container,
	External,
	Facts,
	NumberedList,
	PageIntro,
	SectionLabel,
	SplitSection,
} from "../../components/ui";
import { getNextProject, getProject, projects } from "../../data/projects";
import { generateBreadcrumbJsonLd } from "../../utils/jsonLd";

export function generateStaticParams() {
	return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
	params,
}: { params: { slug: string } }): Metadata {
	const project = getProject(params.slug);
	if (!project) return {};
	const title = `${project.name}`;
	const description = project.intro;
	const image = project.video
		? `${"https://cdn.ayushchugh.com/portfolio/projects"}/${project.slug}/video-poster.webp`
		: project.screens[0].src;
	return {
		metadataBase: new URL("https://ayushchugh.com"),
		title,
		description,
		alternates: { canonical: `/projects/${project.slug}` },
		openGraph: {
			title: `${title} · Ayush Chugh`,
			description,
			url: `https://ayushchugh.com/projects/${project.slug}`,
			siteName: "Ayush Chugh's Portfolio",
			images: [{ url: image, alt: project.name }],
			type: "website",
		},
		twitter: {
			card: "summary_large_image",
			title: `${title} · Ayush Chugh`,
			description,
			images: [image],
			creator: "@aayushchugh",
			site: "@aayushchugh",
		},
	};
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
	const project = getProject(params.slug);
	if (!project) notFound();
	const next = getNextProject(project.slug);
	const kind = project.kind === "Client" ? "Client work" : "Personal";

	const breadcrumb = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Projects", url: "https://ayushchugh.com/projects" },
		{
			name: project.name,
			url: `https://ayushchugh.com/projects/${project.slug}`,
		},
	]);

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
			/>
			<Container className="pt-[41px] md:pt-[65px] xl:pt-[91px]">
				<Link
					href="/projects"
					className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
				>
					← All projects
				</Link>
			</Container>
			<PageIntro
				label={`Project · ${kind}`}
				title={project.name}
				top="pt-[18px] md:pt-6"
			>
				<p className="text-body text-muted md:text-title">
					{project.intro}
				</p>
			</PageIntro>

			<Container className="-mt-8 pb-[28px] md:pb-[52px] xl:pb-[50px]">
				<Facts facts={project.facts} />
				<div className="mt-6 flex flex-wrap gap-3">
					{project.video ? (
						<ButtonLink href="#demo">
							<span aria-hidden="true">▶</span>&nbsp;Watch the demo
						</ButtonLink>
					) : null}
					{project.links.map((l, i) => (
						<ButtonLink
							key={l.href}
							href={l.href}
							variant={project.video || i > 0 ? "secondary" : "primary"}
						>
							{l.label} <External />
						</ButtonLink>
					))}
				</div>

				{project.video && (
					<div id="demo" className="mb-6 scroll-mt-24 xl:mb-7">
						<p className="mt-6 text-body-sm text-muted">{project.video.note}</p>
						<YouTubeEmbed
							id={project.video.youtubeId}
							title={project.video.title}
							poster={`https://cdn.ayushchugh.com/portfolio/projects/${project.slug}/video-poster.webp`}
							className="mt-4"
						/>
					</div>
				)}
			</Container>

			<SplitSection label="01 / What I worked on" title="What I worked on">
				<NumberedList items={project.workedOn} />
			</SplitSection>

			<SplitSection label="02 / Responsibilities" title="My responsibilities">
				<NumberedList items={project.responsibilities} />
			</SplitSection>

			<SplitSection label="03 / Screens">
				<div className="grid gap-6 sm:grid-cols-2">
					{project.screens.map((s) => (
						<figure
							key={s.src}
							className="relative aspect-[16/10] overflow-hidden rounded-xl border border-line bg-surface"
						>
							<Image
								src={s.src}
								alt={s.alt}
								fill
								sizes="(min-width: 1024px) 460px, 90vw"
								className="object-cover object-top"
							/>
						</figure>
					))}
				</div>
			</SplitSection>

			<section className="border-t border-line pb-[45px] pt-[47px] md:pb-[58px] md:pt-[74px] xl:py-20">
				<Container>
					<SectionLabel track={false}>Next project</SectionLabel>
					<Link
						href={`/projects/${next.slug}`}
						className="group mt-4 inline-flex items-center gap-2 text-headline text-fg"
					>
						<span className="draw-underline">{next.name}</span>
						<span
							aria-hidden="true"
							className="transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent"
						>
							→
						</span>
					</Link>
				</Container>
			</section>

			<ContactBand />
		</>
	);
}

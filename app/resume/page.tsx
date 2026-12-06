import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import ContactBand from "../components/contact-band";
import PrintButton from "../components/print-button";
import { ButtonLink, Chip, PageIntro, SplitSection } from "../components/ui";
import { config } from "../config/config";
import { education, experience, skills, volunteering } from "../data/resume";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Resume",
	description:
		"Ayush Chugh's resume: Team Lead at Avenue Ticketing. Software Engineer experienced in React, Next.js, TypeScript & Node.js.",
	keywords: [
		"Ayush Chugh Resume",
		"Software Engineer Resume",
		"Web Developer CV",
		"React Developer Resume",
		"Work Experience",
		"Hire Developer India",
		"TypeScript Developer Resume",
	],
	alternates: {
		canonical: "/resume",
	},
	openGraph: {
		type: "article",
		url: "https://ayushchugh.com/resume",
		title: "Resume · Ayush Chugh",
		siteName: "Ayush Chugh's Portfolio",
		description:
			"Team Lead at Avenue Ticketing. Software Engineer experienced in React, Next.js, TypeScript & Node.js.",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/resume.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh's Software Engineer Resume",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Resume · Ayush Chugh",
		description:
			"Team Lead at Avenue Ticketing. Software Engineer experienced in React, Next.js, TypeScript & Node.js.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/resume.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

function Row({
	period,
	children,
}: {
	period: string;
	children: ReactNode;
}) {
	return (
		<li className="grid gap-2.5 border-b border-line py-7 lg:grid-cols-[200px_1fr] lg:gap-8 xl:grid-cols-[220px_1fr]">
			<p className="font-mono text-label uppercase text-muted">
				{period}
			</p>
			<div className="min-w-0">{children}</div>
		</li>
	);
}

export default function ResumePage() {
	return (
		<>
			<PageIntro
				label="Resume"
				title="Resume"
				bottom="pb-[38px] md:pb-[39px] xl:pb-[37px]"
			>
				<p className="text-body text-muted md:text-title">
					Full-stack engineer. Team lead at Avenue Ticketing. Open to contract
					and freelance work, remote.
				</p>
				<div className="no-print mt-9 flex flex-wrap gap-3">
					{config.resumePdf ? (
						<ButtonLink href={config.resumePdf}>Download PDF</ButtonLink>
					) : (
						<PrintButton>Download PDF</PrintButton>
					)}
					<PrintButton variant="secondary">Print</PrintButton>
				</div>
			</PageIntro>

			<SplitSection label="01 / Experience" title="Work experience">
				<ul className="mt-2.5 border-t border-line">
					{experience.map((job) => (
						<Row key={job.slug} period={job.period}>
							<div className="flex items-start justify-between gap-4">
								<h3 className="text-[15px] font-medium text-fg md:text-title">
									<Link
										href={`/resume/${job.slug}`}
										className="hover:underline hover:decoration-accent hover:underline-offset-4"
									>
										{job.legalName ?? job.company}
									</Link>
								</h3>
								<Link
									href={`/resume/${job.slug}`}
									className="no-print shrink-0 pt-1.5 font-mono text-label uppercase text-muted transition-colors hover:text-fg"
									aria-label={`Details about ${job.company}`}
								>
									Details →
								</Link>
							</div>
							<p className="mt-2 text-body-sm text-fg md:text-body">{job.roleLine}</p>
							<p className="mt-2 text-body-sm text-muted md:text-body">
								{job.resumeSummary}
							</p>
							<p className="mt-2 font-mono text-caption uppercase text-muted">
								{job.tech.join(" · ")}
							</p>
						</Row>
					))}
				</ul>
			</SplitSection>

			<SplitSection label="02 / Education" title="Education">
				<ul className="mt-2.5 border-t border-line">
					{education.map((e) => (
						<Row key={e.institution} period={e.period}>
							<h3 className="text-[15px] font-medium text-fg md:text-title">
								{e.institution}
							</h3>
							<p className="mt-2 text-body-sm text-fg md:text-body">{e.degree}</p>
						</Row>
					))}
				</ul>
			</SplitSection>

			<SplitSection label="03 / Volunteering" title="Volunteering">
				<ul className="mt-2.5 border-t border-line">
					{volunteering.map((v) => (
						<Row key={v.organization} period={v.period}>
							<h3 className="text-[15px] font-medium text-fg md:text-title">
								{v.organization}
							</h3>
							<p className="mt-2 text-body-sm text-fg md:text-body">
								{v.role} · {v.location}
							</p>
						</Row>
					))}
				</ul>
			</SplitSection>

			<SplitSection label="04 / Skills" title="Skills">
				<ul className="flex flex-wrap gap-2">
					{skills.map((s) => (
						<li key={s}>
							<Chip>{s}</Chip>
						</li>
					))}
				</ul>
			</SplitSection>

			<ContactBand />
		</>
	);
}

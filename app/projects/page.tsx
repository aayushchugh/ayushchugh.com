import type { Metadata } from "next";
import ContactBand from "../components/contact-band";
import ProjectFilter from "../components/project-filter";
import { Chip, PageIntro, SplitSection } from "../components/ui";
import { projects } from "../data/projects";
import { skills } from "../data/resume";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Projects",
	description:
		"Explore projects by Ayush Chugh: Skills, Worldtravels (2k+ daily users), Invoicen, and more. Full stack web apps built with React, Next.js & Node.js.",
	keywords: [
		"Ayush Chugh Projects",
		"Web Development Projects",
		"React Projects",
		"Next.js Projects",
		"Open Source",
		"Portfolio",
		"Software Projects",
		"Full Stack Projects",
		"TypeScript Projects",
	],
	alternates: {
		canonical: "/projects",
	},
	openGraph: {
		title: "Projects · Ayush Chugh",
		description:
			"Explore projects by Ayush Chugh: Skills, Worldtravels (2k+ daily users), Invoicen, and more. Full stack web apps built with React, Next.js & Node.js.",
		url: "https://ayushchugh.com/projects",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/projects.png",
				width: 1200,
				height: 630,
				alt: "Ayush Chugh's Full Stack Projects Portfolio",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Projects · Ayush Chugh",
		description:
			"Explore projects by Ayush Chugh: Skills, Worldtravels (2k+ daily users), Invoicen, and more. Full stack web apps built with React, Next.js & Node.js.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/projects.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

export default function ProjectsPage() {
	return (
		<>
			<PageIntro
				label="Projects"
				title="Things I’ve built and shipped."
				titleClassName="xl:whitespace-nowrap"
				bottom="pb-[26px] md:pb-8"
			>
				<p className="text-body text-muted md:text-title">
					Client work, personal products and small tools. Private client
					projects have a video walkthrough instead of a live link.
				</p>
			</PageIntro>

			<ProjectFilter projects={projects} />

			<SplitSection
				label="Stack"
				title="What I build with"
				className="mt-[50px] md:mt-[67px] xl:mt-[81px]"
			>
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

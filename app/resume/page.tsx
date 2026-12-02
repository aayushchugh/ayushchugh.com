import type { Metadata } from "next";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import WorkExperienceItem from "../components/work-experience-item";
import EducationItem from "../components/education-item";
import VolunteeringItem from "../components/volunteer-item";
import { config } from "../config/config";
import { resumeData } from "../data/resume";
import PageHeader from "app/components/page-header";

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
				url: "https://cdn.ayushchugh.com/open-graph/v2/resume.png",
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
		images: ["https://cdn.ayushchugh.com/open-graph/v2/resume.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

export default function WorkPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Resume", url: "https://ayushchugh.com/resume" },
	]);

	const profileJsonLd = {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		mainEntity: {
			"@type": "Person",
			name: "Ayush Chugh",
			url: "https://ayushchugh.com",
			jobTitle: "Software Engineer",
			worksFor: [
				{
					"@type": "Organization",
					name: "Avenue Ticketing",
					url: config.companies.avenueTicketing,
				},
			],
			alumniOf: [
				{
					"@type": "EducationalOrganization",
					name: "Chandigarh Group of Colleges, Landran",
				},
				{
					"@type": "EducationalOrganization",
					name: "Chandigarh College of Engineering & Technology",
				},
			],
			knowsAbout: [
				"React",
				"Next.js",
				"TypeScript",
				"Node.js",
				"PostgreSQL",
				"AWS",
				"Docker",
			],
		},
	};

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(profileJsonLd),
				}}
			/>
			<PageHeader title="My Resume" />

			{/* Work Section */}
			<div className="prose prose-neutral dark:prose-invert">
				<h2 className="not-prose mb-4 mt-8 font-mono text-sm font-normal uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400">Work Experience</h2>
				{resumeData.workExperience.map((job, index) => (
					<WorkExperienceItem key={index} job={job} />
				))}
			</div>

			<hr className="my-6 border-neutral-100 dark:border-neutral-800" />

			{/* Education Section */}
			<div className="prose prose-neutral dark:prose-invert">
				<h2 className="not-prose mb-4 mt-8 font-mono text-sm font-normal uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400">Education</h2>
				{resumeData.education.map((edu, index) => (
					<EducationItem key={index} edu={edu} />
				))}
			</div>

			<hr className="my-6 border-neutral-100 dark:border-neutral-800" />

			{/* Volunteering Section */}
			<div className="prose prose-neutral dark:prose-invert">
				<h2 className="not-prose mb-4 mt-8 font-mono text-sm font-normal uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400">Volunteering</h2>
				{resumeData.volunteering.map((volunteer, index) => (
					<VolunteeringItem key={index} volunteer={volunteer} />
				))}
			</div>
		</section>
	);
}

// pages/ContactPage.tsx

import type { Metadata } from "next";
import { generateBreadcrumbJsonLd } from "app/utils/jsonLd";
import Image from "next/image";
import Section from "../components/section";
import { EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { config } from "../config/config";
import PageHeader from "app/components/page-header";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Contact",
	description:
		"Get in touch with Ayush Chugh about collaborations, questions, or job opportunities. Reach out via email or schedule a 1:1 meeting.",
	keywords: [
		"Contact Ayush Chugh",
		"Schedule Meeting Developer",
		"Web Developer for Hire",
	],
	alternates: {
		canonical: "/contact",
	},
	openGraph: {
		title: "Contact · Ayush Chugh",
		description:
			"Get in touch with Ayush Chugh about collaborations, questions, or job opportunities. Reach out via email or schedule a 1:1 meeting.",
		url: "https://ayushchugh.com/contact",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/open-graph/v2/contact.png",
				width: 1200,
				height: 630,
				alt: "Contact Ayush Chugh - Software Engineer",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Contact · Ayush Chugh",
		description:
			"Get in touch with Ayush Chugh about collaborations, questions, or job opportunities. Reach out via email or schedule a 1:1 meeting.",
		images: ["https://cdn.ayushchugh.com/open-graph/v2/contact.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

export default function ContactPage() {
	const breadcrumbJsonLd = generateBreadcrumbJsonLd([
		{ name: "Home", url: "https://ayushchugh.com" },
		{ name: "Contact", url: "https://ayushchugh.com/contact" },
	]);

	return (
		<section>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(breadcrumbJsonLd),
				}}
			/>
			<PageHeader title="Contact" />

			<div className="space-y-10">
				<Section label="Email">
					<p className="max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
						Feel free to reach out to me via email:
					</p>
					<a
						href={`mailto:${config.socials.email}`}
						className="mt-3 inline-flex items-center gap-2 text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-accent dark:text-neutral-100 dark:decoration-neutral-700"
					>
						<EnvelopeSimple size={20} aria-hidden="true" />
						{config.socials.email}
					</a>
				</Section>

				<Section label="Want to chat? Book a 1:1">
					<p className="max-w-2xl text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
						Book a time that works for you on my calendar:
					</p>
					<a
						href={config.socials.booking}
						target="_blank"
						rel="noopener noreferrer"
						className="mt-4 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-ink dark:hover:bg-neutral-200"
					>
						Schedule a meeting →
					</a>
				</Section>
			</div>
		</section>
	);
}

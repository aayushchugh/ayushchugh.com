import type { Metadata } from "next";
import ContactBand from "../components/contact-band";
import {
	ButtonLink,
	Container,
	External,
	PageIntro,
	SectionLabel,
} from "../components/ui";
import { config } from "../config/config";

export const metadata: Metadata = {
	metadataBase: new URL("https://ayushchugh.com"),
	title: "Community",
	description:
		"Join the Ravix Studio Discord community. Collaborate on open-source projects, share ideas, and connect with developers led by Ayush Chugh.",
	keywords: [
		"Ravix Studio Community",
		"Developer Discord",
		"Open Source Community",
		"Ayush Chugh Discord",
		"Web Developer Community India",
		"Collaborate on Projects",
	],
	alternates: {
		canonical: "/community",
	},
	openGraph: {
		title: "Community · Ayush Chugh",
		description:
			"Collaborate on open-source projects, share ideas, and connect with developers led by Ayush Chugh on Discord.",
		url: "https://ayushchugh.com/community",
		siteName: "Ayush Chugh's Portfolio",
		images: [
			{
				url: "https://cdn.ayushchugh.com/portfolio/og/default.png",
				width: 1200,
				height: 630,
				alt: "Ravix Studio Developer Community",
			},
		],
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "Community · Ayush Chugh",
		description:
			"Collaborate on open-source projects, share ideas, and connect with developers led by Ayush Chugh on Discord.",
		images: ["https://cdn.ayushchugh.com/portfolio/og/default.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

const inside = [
	{
		title: "Direct access",
		body: "Talk to me and other developers in real time.",
	},
	{
		title: "Collaboration",
		body: "Contribute to open projects and SaaS products.",
	},
	{
		title: "Knowledge sharing",
		body: "Learn from developers who have been there, and share what you know.",
	},
	{
		title: "Project updates",
		body: "See what Ravix Studio is building as it happens.",
	},
];

export default function CommunityPage() {
	return (
		<>
			<PageIntro label="Community" title="Build with others.">
				<p className="text-[20px] leading-[1.5] text-muted md:text-[22px]">
					The Ravix Studio Discord: open-source web development with React,
					Next.js, TypeScript and Node.js, and the people building with them.
				</p>
			</PageIntro>

			<section className="border-t border-line py-16 md:py-20">
				<Container>
					<SectionLabel>Inside</SectionLabel>
					<ul className="mt-6 grid gap-5 md:grid-cols-2 md:gap-8">
						{inside.map((item, i) => (
							<li
								key={item.title}
								className="rounded-xl border border-line bg-surface p-6"
							>
								<p className="font-mono text-caption text-muted">
									{String(i + 1).padStart(2, "0")}
								</p>
								<h2 className="mt-4 text-[22px] font-medium tracking-[-0.01em] text-fg">
									{item.title}
								</h2>
								<p className="mt-2 text-body-sm text-muted">{item.body}</p>
							</li>
						))}
					</ul>
				</Container>
			</section>

			<ContactBand
				label="Join"
				title="Ready to join?"
				actions={
					<>
						<ButtonLink href={config.socials.discord}>
							Join the Discord community
						</ButtonLink>
						<ButtonLink href={config.community.website} variant="secondary">
							Visit ravixstudio.com <External />
						</ButtonLink>
					</>
				}
			/>
		</>
	);
}

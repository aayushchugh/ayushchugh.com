import type { Metadata } from "next";
import ContactBand from "../components/contact-band";
import CopyButton from "../components/copy-button";
import {
	ButtonLink,
	Container,
	PageIntro,
	SectionLabel,
} from "../components/ui";
import { config } from "../config/config";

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
				url: "https://cdn.ayushchugh.com/portfolio/og/contact.png",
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
		images: ["https://cdn.ayushchugh.com/portfolio/og/contact.png"],
		creator: "@aayushchugh",
		site: "@aayushchugh",
	},
};

const ways = [
	{
		label: "Email",
		value: config.socials.email,
		href: `mailto:${config.socials.email}`,
	},
	{
		label: "1:1 call",
		value: "Pick a time on my calendar",
		href: config.socials.booking,
	},
	{ label: "LinkedIn", value: "in/aayushchugh", href: config.socials.linkedin },
	{ label: "X", value: "@aayushchugh", href: config.socials.twitter },
	{ label: "GitHub", value: "aayushchugh", href: config.socials.github },
	{
		label: "Discord",
		value: "Ravix Studio community",
		href: config.socials.discord,
	},
];

export default function ContactPage() {
	return (
		<>
			<PageIntro label="Contact" title="Say hello.">
				<p className="text-body text-muted md:text-title">
					For freelance or contract work, a question about something I wrote, or
					just to chat.
				</p>
			</PageIntro>

			<section className="border-t border-line py-10 md:py-12 xl:py-16">
				<Container>
					<SectionLabel>Ways to reach me</SectionLabel>
					<ul className="mt-6 border-t border-line">
						{ways.map((w) => (
							<li key={w.label} className="border-b border-line">
								<a
									href={w.href}
									{...(w.href.startsWith("http")
										? { target: "_blank", rel: "noopener noreferrer" }
										: {})}
									className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 md:grid-cols-[160px_1fr_auto]"
								>
									<span className="font-mono text-label uppercase text-muted">
										{w.label}
									</span>
									<span className="truncate text-[15px] font-medium text-fg md:text-title">
										<span className="draw-underline">{w.value}</span>
									</span>
									<span
										aria-hidden="true"
										className="text-title text-muted transition-[transform,color] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
									>
										↗
									</span>
								</a>
							</li>
						))}
					</ul>
				</Container>
			</section>

			<ContactBand
				bottom="pb-10 md:pb-14 xl:pb-16"
				label="1:1"
				title="Want to chat? Book a 1:1 on my calendar."
				actions={
					<>
						<ButtonLink href={config.socials.booking}>Book a 1:1</ButtonLink>
						<CopyButton
							text={config.socials.email}
							message="Email copied"
							variant="secondary"
						>
							Copy email
						</CopyButton>
					</>
				}
			/>
		</>
	);
}

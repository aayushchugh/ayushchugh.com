import {
	CalendarBlank,
	EnvelopeSimple,
	GithubLogo,
	LinkedinLogo,
	RssSimple,
	XLogo,
} from "@phosphor-icons/react/dist/ssr";
import type { FC } from "react";
import { config } from "../config/config";
import Mark from "./mark";

const socialLinks = [
	{
		name: "Email",
		url: `mailto:${config.socials.email}`,
		logo: EnvelopeSimple,
	},
	{
		name: "GitHub",
		url: config.socials.github,
		logo: GithubLogo,
	},
	{
		name: "X",
		url: config.socials.twitter,
		logo: XLogo,
	},
	{
		name: "LinkedIn",
		url: config.socials.linkedin,
		logo: LinkedinLogo,
	},
	{
		name: "Book a 1:1",
		url: config.socials.booking,
		logo: CalendarBlank,
	},
	{
		name: "RSS Feed",
		url: "/rss",
		logo: RssSimple,
	},
];

const Footer: FC = () => {
	return (
		<footer
			className="mt-16 border-t border-neutral-200 pt-8 dark:border-neutral-800"
			aria-label="Footer"
		>
			<h2 className="sr-only">Connect with Ayush Chugh</h2>
			<nav aria-label="Social media links" className="flex justify-center">
				<ul className="flex gap-2">
					{socialLinks.map(social => (
						<li key={social.name}>
							<a
								href={social.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={social.name}
								title={social.name}
								className="inline-block rounded-full p-2 text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
							>
								<social.logo size={22} aria-hidden="true" />
							</a>
						</li>
					))}
				</ul>
			</nav>
			<p className="mt-4 flex items-center justify-center gap-2 text-neutral-500 dark:text-neutral-400">
				<Mark size={18} />
				<span className="font-mono text-xs tracking-wide">
					{config.tagline}
				</span>
			</p>
		</footer>
	);
};

export default Footer;

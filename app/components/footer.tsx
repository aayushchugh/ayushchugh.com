import { config } from "../config/config";
import { Container } from "./ui";

const links = [
	{ name: "GitHub", href: config.socials.github },
	{ name: "X", href: config.socials.twitter },
	{ name: "LinkedIn", href: config.socials.linkedin },
	{ name: "RSS", href: "/rss" },
];

/** Footer row: tagline, socials, copyright. Sits on the surface band above it. */
export default function Footer() {
	return (
		<footer className="no-print bg-surface" aria-label="Footer">
			<Container className="flex flex-col gap-3 border-t border-line pb-8 pt-6 font-mono text-label uppercase text-muted md:flex-row md:items-center md:justify-between">
				<p>{config.tagline}</p>
				<ul className="flex gap-5 text-fg">
					{links.map((l) => (
						<li key={l.name}>
							<a
								href={l.href}
								{...(l.href.startsWith("http")
									? { target: "_blank", rel: "noopener noreferrer" }
									: {})}
								className="transition-colors duration-150 hover:text-accent"
							>
								{l.name}
							</a>
						</li>
					))}
				</ul>
				<p className="max-lg:hidden">
					© {new Date().getFullYear()} Ayush Chugh
				</p>
			</Container>
		</footer>
	);
}

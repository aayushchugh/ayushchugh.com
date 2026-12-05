import type { ReactNode } from "react";
import { config } from "../config/config";
import AccentArc from "./accent-arc";
import DotField from "./dot-field";
import { ButtonLink, Container, SectionLabel, cx } from "./ui";

/**
 * "Let's talk." band that closes most pages: surface background, dot field and
 * the blue arc. Home uses the big version with a sentence under it.
 */
export default function ContactBand({
	label = "Contact",
	title = "Let’s talk.",
	children,
	large = false,
	actions,
}: {
	label?: string;
	title?: string;
	children?: ReactNode;
	large?: boolean;
	actions?: ReactNode;
}) {
	return (
		<section className="no-print relative isolate overflow-hidden border-t border-line bg-surface">
			<DotField className="opacity-70" />
			<AccentArc
				className={cx(
					large
						? "-right-[280px] top-[120px] size-[720px] max-md:-right-[420px]"
						: "-right-[200px] top-[30px] size-[560px] max-md:-right-[380px]",
				)}
				opacity={large ? 1 : 0.6}
			/>
			<Container
				className={cx(
					large ? "pb-20 pt-24 md:pb-24 md:pt-40" : "py-16 md:py-20",
				)}
			>
				<SectionLabel>{label}</SectionLabel>
				<h2
					className={cx(
						"mt-6 text-fg",
						large ? "text-display" : "text-headline",
					)}
				>
					{title}
				</h2>
				{children && (
					<div className="mt-6 max-w-[625px] text-body text-muted">
						{children}
					</div>
				)}
				<div className="mt-7 flex flex-wrap gap-3">
					{actions ?? (
						<>
							<ButtonLink href={config.socials.booking}>Book a 1:1</ButtonLink>
							<ButtonLink
								href={`mailto:${config.socials.email}`}
								variant="secondary"
							>
								{config.socials.email}
							</ButtonLink>
						</>
					)}
				</div>
			</Container>
		</section>
	);
}

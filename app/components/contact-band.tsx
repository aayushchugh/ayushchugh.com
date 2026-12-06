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
	bottom = "pb-14 xl:pb-[88px]",
}: {
	bottom?: string;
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
					large
						? "pb-14 pt-24 md:pb-20 md:pt-[120px] xl:pb-28 xl:pt-40"
						: cx("pt-16 md:pt-[66px] xl:pt-24", bottom),
				)}
			>
				<SectionLabel>{label}</SectionLabel>
				<h2
					className={cx(
						large ? "mt-5 text-fg md:mt-6 xl:mt-7" : "mt-5 text-fg",
						large ? "text-display" : "text-headline",
					)}
				>
					{title}
				</h2>
				{children && (
					<div
						className={cx(
							"max-w-[640px] text-muted",
							large ? "mt-5 md:mt-6 xl:mt-7" : "mt-6",
							large ? "text-base leading-[1.5] md:text-body" : "text-body",
						)}
					>
						{children}
					</div>
				)}
				<div
					className={cx(
						"flex flex-wrap gap-3",
						large
							? "mt-5 w-[200px] flex-col gap-2.5 md:mt-6 md:w-auto md:flex-row md:gap-3 xl:mt-7"
							: "mt-8",
					)}
				>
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

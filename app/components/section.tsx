import type { FC, ReactNode } from "react";

interface SectionProps {
	children: ReactNode;
	className?: string;
	/** Mono label shown at the top, like the brand kit's section labels. */
	label?: string;
}

/** An open page section: a hairline on top, a mono label, then the content on the page background. */
const Section: FC<SectionProps> = ({ children, className = "", label }) => {
	return (
		<section
			className={`border-t border-neutral-200 pt-8 dark:border-neutral-800 ${className}`}
		>
			{label && <SectionLabel>{label}</SectionLabel>}
			{children}
		</section>
	);
};

export const SectionLabel: FC<{ children: ReactNode; as?: "h1" | "h2" | "p" }> = ({
	children,
	as: Tag = "h2",
}) => (
	<Tag className="mb-4 font-mono text-sm uppercase tracking-[0.08em] text-neutral-600 dark:text-neutral-400">
		{children}
	</Tag>
);

export default Section;

import type { FC, ReactNode } from "react";

interface CardProps {
	children: ReactNode;
	className?: string;
	/** Mono label shown at the top, like the brand kit's section labels. */
	label?: string;
	as?: "div" | "section" | "article";
}

/** Brand kit surface card: #FAFAFA / #171717, #E5E5E5 / #262626 border, 16px radius, 24px padding. */
const Card: FC<CardProps> = ({ children, className = "", label, as: Tag = "section" }) => {
	return (
		<Tag
			className={`rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900 ${className}`}
		>
			{label && <SectionLabel>{label}</SectionLabel>}
			{children}
		</Tag>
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

export default Card;

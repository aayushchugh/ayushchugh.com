import type { FC, ReactNode } from "react";
import GridCard from "./grid-card";

interface PageHeaderProps {
	title: string;
	children?: ReactNode;
}

/** Page title on a small grid card, in the brand kit's share-image style. */
const PageHeader: FC<PageHeaderProps> = ({ title, children }) => {
	return (
		<GridCard as="header" ring className="mb-6 px-6 pb-8 pt-16 sm:px-8">
			<h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
				{title}
			</h1>
			{children && (
				<p className="mt-3 max-w-md text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
					{children}
				</p>
			)}
		</GridCard>
	);
};

export default PageHeader;

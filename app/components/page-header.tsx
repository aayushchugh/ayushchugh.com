import type { FC, ReactNode } from "react";

interface PageHeaderProps {
	title: string;
	children?: ReactNode;
}

/** Page title in plain type, with the brand kit dot grid fading in behind it from the top right. */
const PageHeader: FC<PageHeaderProps> = ({ title, children }) => {
	return (
		<header className="relative isolate mb-10 pt-10">
			<div
				aria-hidden="true"
				className="title-dots pointer-events-none absolute -top-6 -right-4 -z-10 h-44 w-3/4"
			/>
			<h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-white">
				{title}
			</h1>
			{children && (
				<p className="mt-3 max-w-md text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
					{children}
				</p>
			)}
		</header>
	);
};

export default PageHeader;

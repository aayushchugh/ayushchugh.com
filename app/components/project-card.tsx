import type { FC } from "react";
import Image from "next/image";
import Link from "next/link";
import Chip from "./chip";

interface ProjectCardProps {
	title: string;
	logo?: string;
	description: string;
	technologies: string[];
	website: string;
	category?: string;
	workType?: string;
}

const ProjectCard: FC<ProjectCardProps> = ({
	title,
	logo,
	description,
	technologies,
	website,
	category,
	workType,
}) => {
	return (
		<article className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
			<div className="flex items-center mb-2">
				{logo ? (
					<Image
						src={logo}
						alt={title}
						width={24}
						height={24}
						className="mr-3 rounded-md"
					/>
				) : (
					<span className="mr-3 h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
				)}
				<h3 className="text-lg font-medium tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
					<Link href={website} target="_blank" rel="noopener noreferrer" className="underline-offset-4 decoration-accent hover:underline">
						{title}
					</Link>
				</h3>
			</div>
			{(category || workType) && (
				<p className="mb-2 font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
					{category && workType
						? `${category} · ${workType}`
						: category || workType}
				</p>
			)}
			<p className="text-base leading-relaxed text-neutral-600 dark:text-neutral-400">
				{description}
			</p>
			<div className="mt-4 flex flex-wrap gap-2">
				{technologies.map((tech, idx) => (
					<Chip key={idx} tech={tech} />
				))}
			</div>
		</article>
	);
};

export default ProjectCard;

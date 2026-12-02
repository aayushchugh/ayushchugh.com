import Image from "next/image";
import type { FC } from "react";
import Chip from "./chip";

interface Position {
	role: string;
	period: string;
	workType?: string;
	technologies?: string[];
	responsibilities: string[];
}

interface WorkExperienceItemProps {
	job: {
		company: string;
		logo: string;
		location: string;
		website?: string;
		positions: Position[];
	};
}

const WorkExperienceItem: FC<WorkExperienceItemProps> = ({ job }) => {
	return (
		<div className="not-prose mb-3 rounded-2xl border border-neutral-200 bg-neutral-50 p-6 dark:border-neutral-800 dark:bg-neutral-900">
			<h3 className="mb-2 flex items-center text-lg font-medium tracking-[-0.01em] text-neutral-900 dark:text-neutral-100">
				<Image
					src={job.logo}
					alt={job.company}
					width={20}
					height={20}
					className="mr-1 rounded-md"
				/>
				<a
					target="_blank"
					rel="noopener noreferrer"
					className="ml-2 underline-offset-4 decoration-accent hover:underline"
					href={job.website}
				>
					{job.company}
				</a>
			</h3>

			{/* Render each position */}
			{job.positions.length === 1 ? (
				// Single position - no timeline
				job.positions.map((position, posIndex) => (
					<div key={posIndex} className="mb-4">
						<p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
							{position.role} · {position.period}
							{position.workType && ` · ${position.workType}`}
							{` · ${job.location}`}
						</p>

						{/* Technologies with Chip components */}
						{position.technologies && (
							<div className="flex gap-2 flex-wrap mt-2">
								{position.technologies.map((tech, index) => (
									<Chip key={index} tech={tech} />
								))}
							</div>
						)}

						<ul className="mt-3 list-disc space-y-1 pl-5 marker:text-neutral-400">
							{position.responsibilities.map((responsibility, rIndex) => (
								<li key={rIndex} className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
									{responsibility}
								</li>
							))}
						</ul>
					</div>
				))
			) : (
				// Multiple positions - with timeline
				<div className="relative">
					{job.positions.map((position, posIndex) => (
						<div key={posIndex} className="relative">
							{/* Timeline line */}
							{posIndex < job.positions.length - 1 && (
								<div className="absolute left-3 top-8 w-0.5 h-full bg-neutral-200 dark:bg-neutral-800"></div>
							)}

							{/* Timeline dot */}
							<div className="absolute left-2.5 top-2 w-2 h-2 bg-accent rounded-full"></div>

							{/* Position content */}
							<div className="ml-8 mb-4">
								<p className="font-mono text-xs uppercase tracking-[0.08em] text-neutral-500 dark:text-neutral-400">
									{position.role} · {position.period}
									{position.workType && ` · ${position.workType}`}
									{` · ${job.location}`}
								</p>

								{/* Technologies with Chip components */}
								{position.technologies && (
									<div className="flex gap-2 flex-wrap mt-2">
										{position.technologies.map((tech, index) => (
											<Chip key={index} tech={tech} />
										))}
									</div>
								)}

								<ul className="mt-3 list-disc space-y-1 pl-5 marker:text-neutral-400">
									{position.responsibilities.map((responsibility, rIndex) => (
										<li key={rIndex} className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
											{responsibility}
										</li>
									))}
								</ul>
							</div>
						</div>
					))}
				</div>
			)}
		</div>
	);
};

export default WorkExperienceItem;

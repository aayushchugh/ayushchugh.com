import Image from "next/image";
import Link from "next/link";
import type { Project } from "../data/projects";
import { cx } from "./ui";

/**
 * Project card. Hover: border darkens, the screenshot lifts and grows about 6%
 * on a spring, and the arrow fades in as the one blue element (Motion M5).
 */
export default function ProjectCard({
	project,
	showVideoTag = false,
	priority = false,
	compact = false,
}: {
	project: Project;
	showVideoTag?: boolean;
	priority?: boolean;
	compact?: boolean;
}) {
	const label = `${project.area} · ${project.kind}${showVideoTag && project.video ? " · Video" : ""}`;
	return (
		<Link
			href={`/projects/${project.slug}`}
			className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-bg transition-colors duration-150 hover:border-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
		>
			<div
				className={cx(
					"relative overflow-hidden bg-surface",
					compact ? "h-[200px] md:h-[240px]" : "h-[320px]",
				)}
			>
				<div aria-hidden="true" className="dot-field absolute inset-0" />
				<div
					className={cx(
						"absolute bottom-0 overflow-hidden",
						compact
							? "inset-x-[8%] top-[11%]"
							: "inset-x-[19%] top-[54px] md:inset-x-[8%] md:top-[11%]",
						" rounded-t-[10px] border border-b-0 border-fg/10 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.15)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.06]",
					)}
					style={{
						transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
						transformOrigin: "50% 100%",
					}}
				>
					<Image
						src={project.screens[0].src}
						alt={`${project.name} screenshot`}
						fill
						sizes="(min-width: 1024px) 520px, 90vw"
						className="object-cover object-top"
						priority={priority}
					/>
				</div>
			</div>
			<div className="flex flex-1 flex-col gap-2.5 px-6 pb-7 pt-6 md:px-7">
				<p className="font-mono text-label uppercase text-muted">{label}</p>
				<div className="flex items-center justify-between gap-4">
					<h3 className="text-title text-fg">{project.name}</h3>
					<span
						aria-hidden="true"
						className="text-[22px] font-medium text-accent opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
					>
						↗
					</span>
				</div>
				<p className="text-body text-muted">{project.summary}</p>
				<p className="mt-auto pt-1 font-mono text-label text-muted/80">
					{project.tech.join(" · ")}
				</p>
			</div>
		</Link>
	);
}

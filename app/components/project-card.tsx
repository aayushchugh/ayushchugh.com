import Image from "next/image";
import type { ReactNode } from "react";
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
	summary,
	tech,
	summaryClassName = "text-body-sm lg:text-body",
}: {
	summary?: ReactNode;
	tech?: ReactNode;
	summaryClassName?: string;
	project: Project;
	showVideoTag?: boolean;
	priority?: boolean;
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
					// Below xl the frame keeps the screenshot's own 16:10 ratio so
					// nothing is cropped; at xl it matches the Figma 320px band.
					"px-6 pt-8 md:px-8 md:pt-10 xl:h-[320px] xl:p-0",
				)}
			>
				<div aria-hidden="true" className="dot-field absolute inset-0" />
				<div
					className={cx(
						"relative aspect-[16/10] overflow-hidden xl:absolute xl:inset-x-16 xl:bottom-0 xl:top-[54px] xl:aspect-auto",
						"rounded-t-[10px] border border-b-0 border-fg/10 shadow-[0_8px_24px_-8px_rgb(0_0_0/0.15)] transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:scale-[1.06]",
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
						sizes="(min-width: 1280px) 520px, (min-width: 768px) 45vw, 90vw"
						className="object-cover object-top"
						priority={priority}
					/>
				</div>
			</div>
			<div className="flex flex-1 flex-col gap-2.5 pb-7 pl-7 pr-[26px] pt-6">
				<p className="font-mono text-label uppercase text-muted">{label}</p>
				<div className="flex items-center justify-between gap-4">
					<h3 className="text-title text-fg">{project.name}</h3>
					<span
						aria-hidden="true"
						className="text-[22px] font-medium leading-none text-muted transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-accent group-focus-visible:text-accent"
					>
						↗
					</span>
				</div>
				<p className={cx("text-muted", summaryClassName)}>
					{summary || project.summary}
				</p>
				<p className="mt-auto font-mono text-label text-muted">
					{tech || project.tech.join(" · ")}
				</p>
			</div>
		</Link>
	);
}

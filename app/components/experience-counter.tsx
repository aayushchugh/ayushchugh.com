import { config } from "../config/config";

const MS_PER_YEAR = 1000 * 60 * 60 * 24 * 365.25;

function yearsSince(date: string) {
	return Math.floor((Date.now() - new Date(date).getTime()) / MS_PER_YEAR);
}

export default function ExperienceCounter() {
	const codingYears = yearsSince(config.profile.codingStartDate);
	const professionalYears = yearsSince(config.profile.professionalStartDate);

	return (
		<span className="font-medium text-neutral-800 dark:text-neutral-200">
			{codingYears}+ years of coding and {professionalYears}+ years of professional experience
		</span>
	);
}

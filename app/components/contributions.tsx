import ContributionDots from "./contribution-dots";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

/**
 * Last year of GitHub contributions, fetched at build time and refreshed daily.
 * Same public API react-github-calendar used before.
 */
async function getContributions(username: string) {
	try {
		const res = await fetch(
			`https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
			{
				next: { revalidate: 60 * 60 * 24 },
			},
		);
		if (!res.ok) return null;
		const data = (await res.json()) as {
			total: Record<string, number>;
			contributions: Day[];
		};
		return {
			total:
				data.total?.lastYear ??
				data.contributions.reduce((s, d) => s + d.count, 0),
			days: data.contributions,
		};
	} catch {
		return null;
	}
}

export default async function Contributions({
	username,
}: { username: string }) {
	const data = await getContributions(username);
	if (!data) {
		return (
			<a
				href={`https://github.com/${username}`}
				target="_blank"
				rel="noopener noreferrer"
				className="font-mono text-label uppercase text-muted transition-colors hover:text-fg"
			>
				github.com/{username} ↗
			</a>
		);
	}

	// Columns are weeks (Sunday first), rows are days, like GitHub.
	const weeks: (Day | null)[][] = [];
	const first = new Date(data.days[0]?.date ?? Date.now()).getUTCDay();
	let week: (Day | null)[] = Array.from({ length: first }, () => null);
	for (const day of data.days) {
		week.push(day);
		if (week.length === 7) {
			weeks.push(week);
			week = [];
		}
	}
	if (week.length) weeks.push(week);

	return (
		<ContributionDots
			weeks={weeks.map((w) => w.map((d) => (d ? d.level : -1)))}
			total={data.total}
			username={username}
		/>
	);
}

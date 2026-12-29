export const config = {
	profile: {
		codingStartDate: "2020-01-01", // When you started coding
		professionalStartDate: "2022-01-01", // When you started working on production apps
		availableForFreelance: false,
	},
	/** Desktop nav (Figma: Nav / Desktop). */
	navigation: [
		{ path: "/projects", name: "Work" },
		{ path: "/blog", name: "Writing" },
		{ path: "/story", name: "Story" },
		{ path: "/resume", name: "Resume" },
		{ path: "/contact", name: "Contact" },
	],
	/** Full list, used by the mobile menu, ⌘K and the 404 page. */
	pages: [
		{ path: "/", name: "Home" },
		{ path: "/story", name: "Story" },
		{ path: "/projects", name: "Projects" },
		{ path: "/resume", name: "Resume" },
		{ path: "/blog", name: "Writing" },
		{ path: "/community", name: "Community" },
		{ path: "/contact", name: "Contact" },
	],
	tagline: "Building. Shipping. Learning.",
	headline: "Software engineer. Team lead at Avenue Ticketing.",
	intro:
		"I’m Ayush Chugh, from Chandigarh, India. I lead a team of developers building a ticketing platform for event organisers and attendees.",
	cdn: "https://cdn.ayushchugh.com/portfolio",
	/** Set to a hosted PDF to make "Download PDF" a direct download; otherwise it opens the print dialog. */
	resumePdf: "" as string,
	companies: {
		avenueTicketing: "https://avenueticket.com/",
		vibraniumSoft:
			"https://www.linkedin.com/company/vibraniumsoft/posts/?feedView=all",
		keizerWorks: "https://keizerworks.com/",
		tapInvest: "https://tapinvest.in/",
		shriProperty: "https://shriproperty.com",
		a2infinite: "https://a2infinite.com",
	},
	education: {
		cgcLandran: "https://www.cgc.edu.in/",
	},
	volunteering: {
		hackWithIndia: "https://hackwithindia.in/",
	},
	community: {
		website: "https://ravixstudio.com/",
	},
	socials: {
		email: "hey@ayushchugh.com",
		github: "https://github.com/aayushchugh",
		twitter: "https://x.com/aayushchugh",
		linkedin: "https://www.linkedin.com/in/aayushchugh/",
		discord: "https://discord.gg/wydHwZNu8W",
		community: "/community",
		booking: "https://calendar.app.google/K55EsPyATUMtqyeq6",
	},
};

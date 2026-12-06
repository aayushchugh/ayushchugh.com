const ContentSecurityPolicy = `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' www.googletagmanager.com www.google-analytics.com cdn.vercel-insights.com vercel.live va.vercel-scripts.com;
    style-src 'self' 'unsafe-inline';
    img-src * blob: data:;
    media-src 'self' https://cdn.ayushchugh.com;
    connect-src * www.google-analytics.com;
    font-src 'self' data:;
    frame-src 'self' platform.twitter.com https://www.youtube-nocookie.com https://www.youtube.com;
`;

const securityHeaders = [
	{
		key: "Content-Security-Policy",
		value: ContentSecurityPolicy.replace(/\n/g, "").replace(/\s+/g, " ").trim(),
	},
	{
		key: "Referrer-Policy",
		value: "strict-origin-when-cross-origin",
	},
	{
		key: "X-Frame-Options",
		value: "DENY",
	},
	{
		key: "X-Content-Type-Options",
		value: "nosniff",
	},
	{
		key: "X-DNS-Prefetch-Control",
		value: "on",
	},
	{
		key: "Strict-Transport-Security",
		value: "max-age=31536000; includeSubDomains; preload",
	},
	{
		key: "Permissions-Policy",
		value: "camera=(), microphone=(), geolocation=()",
	},
];

const nextConfig = {
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "cdn.ayushchugh.com",
				port: "",
				pathname: "/**",
			},
		],
	},
	trailingSlash: false,

	async redirects() {
		return [
			{
				source: "/writing",
				destination: "/blog",
				permanent: true,
			},
			{
				source: "/writings",
				destination: "/blog",
				permanent: true,
			},
			{
				source: "/blog/you-don't-need-more-tutorials-you-need-enginnering-skills",
				destination: "/blog/you-don't-need-more-tutorials-you-need-engineering-skills",
				permanent: true,
			},
			{
				source: "/blog/what-is-a-system-and-how-enginners-think-about-systems",
				destination: "/blog/what-is-a-system-and-how-engineers-think-about-systems",
				permanent: true,
			},
			{
				source: "/blog/why-govt-websitesh-have-bad-design",
				destination: "/blog/why-govt-websites-have-bad-design",
				permanent: true,
			},
		];
	},
	async rewrites() {
		return [
			{
				source: "/llms.txt",
				destination: "/llms-txt",
			},
		];
	},
	headers() {
		return [
			{
				source: "/(.*)",
				headers: securityHeaders,
			},
		];
	},
};

export default nextConfig;

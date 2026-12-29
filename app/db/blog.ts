import fs from "fs";
import path from "path";

type Metadata = {
	title: string;
	publishedAt: string;
	/** Set when a post changes in a way readers should know about. Falls back to publishedAt. */
	updatedAt?: string;
	summary: string;
	/** Short one-liner for lists. Falls back to summary. */
	excerpt?: string;
	/** Filter group on /blog: Engineering, Leadership or Tools. */
	category?: string;
	/** Label above the post title, e.g. Backend. */
	topic?: string;
	coverImage?: string;
	ogImage?: string;
};

export type BlogPost = {
	metadata: Metadata;
	slug: string;
	tweetIds: string[];
	content: string;
};

function parseFrontmatter(fileContent: string) {
	const frontmatterRegex = /---\s*([\s\S]*?)\s*---/;
	const match = frontmatterRegex.exec(fileContent);

	if (!match) {
		throw new Error("Frontmatter block not found in the file content");
	}

	const frontMatterBlock = match[1];
	const content = fileContent.replace(frontmatterRegex, "").trim();
	const frontMatterLines = frontMatterBlock.trim().split("\n");
	const metadata: Partial<Metadata> = {};

	for (const line of frontMatterLines) {
		const [key, ...valueArr] = line.split(": ");
		let value = valueArr.join(": ").trim();
		value = value.replace(/^['"](.*)['"]$/, "$1"); // Remove quotes
		metadata[key.trim() as keyof Metadata] = value;
	}

	return { metadata: metadata as Metadata, content };
}

function getMDXFiles(dir: string) {
	return fs.readdirSync(dir).filter((file) => path.extname(file) === ".mdx");
}

function readMDXFile(filePath: string) {
	const rawContent = fs.readFileSync(filePath, "utf-8");
	return parseFrontmatter(rawContent);
}

function extractTweetIds(content: string) {
	const tweetMatches = content.match(/<StaticTweet\sid="[0-9]+"\s\/>/g);
	return tweetMatches?.map((tweet) => tweet.match(/[0-9]+/g)?.[0] ?? "") || [];
}

function getMDXData(dir: string): BlogPost[] {
	const mdxFiles = getMDXFiles(dir);
	return mdxFiles.map((file) => {
		const { metadata, content } = readMDXFile(path.join(dir, file));
		const slug = path.basename(file, path.extname(file));
		const tweetIds = extractTweetIds(content);
		return {
			metadata,
			slug,
			tweetIds,
			content,
		};
	});
}

export function getBlogPosts() {
	return getMDXData(path.join(process.cwd(), "content"));
}

/** True for a slug that has a post in /content. Takes the slug as written in a URL. */
export function isPublishedPost(slug: string) {
	const file = `${decodeURIComponent(slug)}.mdx`;
	return getMDXFiles(path.join(process.cwd(), "content")).includes(file);
}

/** Newest first. */
export function getSortedBlogPosts() {
	return getBlogPosts().sort(
		(a, b) =>
			new Date(b.metadata.publishedAt).getTime() -
			new Date(a.metadata.publishedAt).getTime(),
	);
}

/** Minutes, rounded up, at 200 words a minute. */
export function readingMinutes(content: string) {
	return Math.max(1, Math.ceil(content.split(" ").length / 200));
}

export function slugify(str: string) {
	return str
		.toString()
		.toLowerCase()
		.trim()
		.replace(/\s+/g, "-")
		.replace(/&/g, "-and-")
		.replace(/[^\w\-]+/g, "")
		.replace(/\-\-+/g, "-");
}

/** h2 headings, for the "On this page" list. Skips fenced code blocks. */
export function getHeadings(content: string) {
	const withoutCode = content.replace(/```[\s\S]*?```/g, "");
	return Array.from(withoutCode.matchAll(/^##\s+(.+)$/gm)).map((m) => {
		const text = m[1].replace(/[*_`]/g, "").trim();
		return { text, id: slugify(text) };
	});
}

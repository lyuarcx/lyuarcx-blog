import fs from "node:fs";
import path from "node:path";

export type PostMeta = {
	slug: string;
	title: string;
	description: string;
	date: string;
	updated?: string;
	tags?: string[];
	category?: string;
	author?: string;
	draft?: boolean;
};

const CONTENT_DIR = path.join(process.cwd(), "content/blog");

/**
 * Automatically retrieve all articles slug
 */
export function getAllPostSlugs(): string[] {
	return fs
		.readdirSync(CONTENT_DIR)
		.filter((file) => /\.mdx?$/.test(file))
		.map((file) => file.replace(/\.mdx?$/, ""));
}

function findPostSlug(slug: string, slugs: string[]): string | null {
	if (slugs.includes(slug)) return slug;

	try {
		const decodedSlug = decodeURIComponent(slug);
		return slugs.includes(decodedSlug) ? decodedSlug : null;
	} catch (error) {
		if (error instanceof URIError) return null;
		throw error;
	}
}

/**
 * Retrieve all article metadata
 */
export async function getAllPosts(): Promise<PostMeta[]> {
	"use cache";

	const slugs = getAllPostSlugs();

	const posts = await Promise.all(
		slugs.map(async (slug) => {
			const mod = await import(`@/content/blog/${slug}.mdx`);

			return {
				slug,
				title: mod.metadata?.title ?? "未命名",
				description: mod.metadata?.description ?? "",
				date: mod.metadata?.date ?? new Date().toISOString(), // Or use a specific default date
				updated: mod.metadata?.updated,
				tags: mod.metadata?.tags,
				category: mod.metadata?.category,
				author: mod.metadata?.author,
				draft: mod.metadata?.draft ?? false,
			};
		}),
	);

	return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

/**
 * Retrieve a single article by its slug
 */
export async function getPostBySlug(slug: string) {
	const postSlug = findPostSlug(slug, getAllPostSlugs());
	if (!postSlug) return null;

	const mod = await import(`@/content/blog/${postSlug}.mdx`);

	return {
		slug: postSlug,
		metadata: mod.metadata as PostMeta,
		Content: mod.default,
	};
}

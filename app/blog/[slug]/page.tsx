import { RiTimeLine, RiUserLine } from "@remixicon/react";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { getAllPostSlugs, getPostBySlug } from "@/lib/blog";

export async function generateStaticParams() {
	return getAllPostSlugs().map((slug) => ({
		slug,
	}));
}

function BlogPostSkeleton() {
	return (
		<article className="mx-auto max-w-3xl animate-pulse">
			<div className="mb-4 h-10 w-3/4 rounded bg-muted" />
			<div className="mb-10 h-5 w-1/2 rounded bg-muted" />
			<div className="space-y-4">
				<div className="h-4 w-full rounded bg-muted" />
				<div className="h-4 w-full rounded bg-muted" />
				<div className="h-4 w-2/3 rounded bg-muted" />
			</div>
		</article>
	);
}

async function BlogPostContent({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;

	const post = await getPostBySlug(slug);

	if (!post) {
		notFound();
	}

	const Content = post.Content;

	return (
		<article>
			<header className="mt-10 mb-10">
				<h1 className="text-4xl font-bold tracking-tight">
					{post.metadata.title}
				</h1>
				<div className="flex flex-wrap items-center mt-6 gap-2 text-sm text-muted-foreground">
					<div>
						<Badge variant="secondary">
							<RiTimeLine size={16} />
							<time>{post.metadata.date}</time>
						</Badge>
					</div>

					{post.metadata.updated && (
						<Badge variant="secondary">修改于 {post.metadata.updated}</Badge>
					)}

					<Badge variant="secondary">
						<RiUserLine size={16} />
						{post.metadata.author}
					</Badge>

					<div className="flex flex-wrap gap-2">
						{post.metadata.tags?.map((tag) => (
							<Badge
								key={tag}
								className="bg-sky-50 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
							>
								{tag}
							</Badge>
						))}
					</div>
				</div>

				<p className="mt-8 text-muted-foreground">
					{post.metadata.description}
				</p>
			</header>
			<div className="typeset typeset-docs">
				<Content />
			</div>
		</article>
	);
}

export default function BlogPostPage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	return (
		<Suspense fallback={<BlogPostSkeleton />}>
			<BlogPostContent params={params} />
		</Suspense>
	);
}

"use client";

import { RiTimeLine } from "@remixicon/react";
import { motion, type Variants } from "motion/react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { PostMeta } from "@/lib/blog";

type Props = {
	posts: PostMeta[];
};
export default function BlogSection({ posts }: Props) {
	const containerVariants: Variants = {
		hidden: { opacity: 0 },
		visible: {
			opacity: 1,
			transition: { staggerChildren: 0.1 },
		},
	};

	const itemVariants: Variants = {
		hidden: { opacity: 0, y: 30, scale: 0.95 },
		visible: {
			opacity: 1,
			y: 0,
			scale: 1,
			transition: { duration: 0.5, ease: "easeOut" },
		},
	};

	return (
		<section className="bg-background px-4 py-20 md:py-24">
			<div className="mx-auto max-w-7xl">
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6 }}
					className="mb-12 text-center md:mb-16"
				>
					<Badge className="mb-4" variant="secondary">
						My Blogs
					</Badge>
					<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
						Latest Blog Posts
					</h2>
					<p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
						Documenting development insights, technical explorations, and
						reflections.
					</p>
				</motion.div>

				<motion.div
					variants={containerVariants}
					initial="hidden"
					whileInView="visible"
					viewport={{ once: true }}
					className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
				>
					{posts.map((post) => (
						<motion.div key={post.slug} variants={itemVariants}>
							<Card className="group relative flex h-full flex-col border-2 p-6 transition-all hover:border-primary hover:shadow-xl">
								<h3 className="mb-2 text-xl font-semibold">{post.title}</h3>

								<p className="mb-4 line-clamp-3 text-muted-foreground">
									{post.description}
								</p>

								<div className=" mt-auto">
									<div className="mb-4 flex flex-wrap gap-2">
										{post.tags?.map((tag) => (
											<Badge key={tag} variant="ghost" className="text-xs ">
												{tag}
											</Badge>
										))}
									</div>

									<div className="flex items-center justify-between">
										<div className="flex items-center gap-2 text-sm text-muted-foreground">
											<RiTimeLine className="h-4 w-4" />
											<time>{post.date}</time>
										</div>

										<Link href={`/blog/${post.slug}`}>
											<Button variant="ghost" size="sm" className="group/btn">
												阅读全文
												<motion.span
													className="ml-1 inline-block"
													whileHover={{ x: 5 }}
												>
													→
												</motion.span>
											</Button>
										</Link>
									</div>
								</div>
							</Card>
						</motion.div>
					))}
				</motion.div>
			</div>
		</section>
	);
}

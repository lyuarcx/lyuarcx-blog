"use client";

import { RiGithubLine, RiLink } from "@remixicon/react";
import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export type Project = {
	slug: string;
	name: string;
	description: string;
	technologies: string[];
	stars: string;
	github: string;
	demo: string | null;
	category: string;
};

export const AllProjects: Project[] = [
	{
		slug: "portfolio",
		name: "Personal Portfolio",
		description:
			"A modern personal portfolio built with Next.js, featuring responsive layouts, animations, and dark mode support.",
		technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
		stars: "1.2k",
		github: "https://github.com/username/portfolio",
		demo: "https://example.com",
		category: "Frontend",
	},
	{
		slug: "AI Chat",
		name: "AI Chat Application",

		description:
			"An intelligent AI chat application with streaming responses, conversation history, and a modern user interface.",

		technologies: ["Next.js", "OpenAI API", "Prisma"],

		stars: "0.8k",

		github: "https://github.com/username/ai-chat",

		demo: "https://example.com",

		category: "Full Stack",
	},
	{
		slug: "Dashboard",
		name: "Developer Dashboard",

		description:
			"A responsive dashboard for monitoring application metrics, visualizing data, and managing projects.",

		technologies: ["React", "TypeScript", "Recharts"],

		stars: "10k",

		github: "https://github.com/username/dashboard",

		demo: null,

		category: "Dashboard",
	},
	{
		slug: "ecommerce",
		name: "E-Commerce Platform",
		description:
			"A full-featured e-commerce platform with product management, cart, checkout, and order tracking capabilities.",
		technologies: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
		stars: "15k",
		github: "https://github.com/username/ecommerce",
		demo: "https://example.com/ecommerce",
		category: "Full Stack",
	},
	{
		slug: "blog-engine",
		name: "Blog Engine",
		description:
			"A markdown-based blog engine with syntax highlighting, tags, RSS feed, and SEO optimization out of the box.",
		technologies: ["Next.js", "MDX", "Tailwind CSS"],
		stars: "300",
		github: "https://github.com/username/blog-engine",
		demo: "https://example.com/blog",
		category: "Frontend",
	},
	{
		slug: "task-manager",
		name: "Task Manager",
		description:
			"A collaborative task management app with drag-and-drop boards, real-time updates, and team workspaces.",
		technologies: ["React", "TypeScript", "Supabase", "Zustand"],
		stars: "73",
		github: "https://github.com/username/task-manager",
		demo: null,
		category: "Full Stack",
	},
	{
		slug: "weather-app",
		name: "Weather App",
		description:
			"A clean weather application showing current conditions, hourly forecasts, and location-based alerts.",
		technologies: ["React", "TypeScript", "OpenWeather API"],
		stars: "45",
		github: "https://github.com/username/weather-app",
		demo: "https://example.com/weather",
		category: "Frontend",
	},
	{
		slug: "api-gateway",
		name: "API Gateway",
		description:
			"A lightweight API gateway with request routing, rate limiting, authentication, and usage analytics.",
		technologies: ["Node.js", "Fastify", "Redis", "Docker"],
		stars: "156",
		github: "https://github.com/username/api-gateway",
		demo: null,
		category: "Backend",
	},
	{
		slug: "ui-kit",
		name: "UI Component Kit",
		description:
			"A collection of accessible, customizable React components built with Tailwind CSS and Radix UI primitives.",
		technologies: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
		stars: "302",
		github: "https://github.com/username/ui-kit",
		demo: "https://example.com/ui-kit",
		category: "Frontend",
	},
];

type ProjectsBlockProps = {
	slugs?: string[];
	title?: string;
	description?: string;
};
export default function ProjectsBlock({
	slugs,
	title = "Featured Projects",
	description = "A collection of projects I have built, explored, and contributed to using modern technologies.",
}: ProjectsBlockProps) {
	const projects = slugs
		? AllProjects.filter((p) => slugs.includes(p.slug))
		: AllProjects;
	return (
		<section className="w-full bg-background px-4 py-16 md:py-24">
			<div className="mx-auto max-w-7xl">
				{/* Header */}
				<motion.div
					initial={{ opacity: 0, y: -20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
					className="mb-12 text-center md:mb-16"
				>
					<Badge className="mb-4" variant="secondary">
						My Projects
					</Badge>
					<h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl">
						{title}
					</h2>
					<p className="mx-auto max-w-2xl text-base text-muted-foreground md:text-lg">
						{description}
					</p>
				</motion.div>

				{/* projects Grid */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 md:gap-6">
					{projects.map((project, index) => {
						return (
							<motion.div
								key={project.name}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: index * 0.1, duration: 0.5 }}
								whileHover={{ y: -5 }}
							>
								<Card className="group relative h-full overflow-hidden border-border/50 bg-card p-4 transition-all hover:border-primary/50 hover:shadow-xl md:p-6">
									{/* Project Header */}
									<div className="flex justify-between items-center">
										<Badge variant="outline">{project.category}</Badge>
									</div>
									{/* Project Content */}
									<div className="flex-1">
										<h3 className="mb-3 text-xl font-semibold">
											{project.name}
										</h3>

										<p className="mb-5 text-sm leading-6 text-muted-foreground">
											{project.description}
										</p>

										{/* Technologies */}
										<div className="mb-5 flex flex-wrap gap-2">
											{project.technologies.map((tech) => (
												<Badge
													key={tech}
													variant="secondary"
													className="text-xs font-normal"
												>
													{tech}
												</Badge>
											))}
										</div>
									</div>

									{/* Actions */}
									<div className="flex gap-2">
										<Button
											render={
												<a
													href={project.github}
													target="_blank"
													rel="noopener noreferrer"
												>
													<RiGithubLine className="mr-2 h-4 w-4" />
													GitHub
												</a>
											}
											nativeButton={false}
											variant="outline"
											className="flex-1"
											size="sm"
										></Button>

										{project.demo !== null && (
											<Button
												render={
													<a
														href={project.demo}
														target="_blank"
														rel="noopener noreferrer"
													>
														<RiLink className="mr-2 h-4 w-4" />
														Live Demo
													</a>
												}
												nativeButton={false}
												className="flex-1"
												size="sm"
											></Button>
										)}
									</div>
								</Card>
							</motion.div>
						);
					})}
				</div>

				{/* Bottom CTA */}
				{/* <motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ delay: 0.5, duration: 0.5 }}
					className="mt-12 text-center md:mt-16"
				>
					<p className="mb-4 text-sm text-muted-foreground">
						Explore More Projects
					</p>
					<Button>
						<Link href="/projects" className="flex items-center gap-1">
							<RiGithubLine className="mr-2 h-5 w-5" />
							View All Projects
						</Link>
					</Button>
				</motion.div> */}
			</div>
		</section>
	);
}

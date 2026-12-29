"use client";

import { RiGithubLine } from "@remixicon/react";
import { motion } from "motion/react";
import ProjectsBlock from "@/components/sections/project";
import { Button } from "@/components/ui/button";

export default function projectsGridBlock() {
	return (
		<div>
			<ProjectsBlock title="All Projects" />
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 0.5, duration: 0.5 }}
				className="mt-12 text-center  p-6 md:p-8 md:mt-16"
			>
				<p className="mb-4 text-sm text-muted-foreground">
					Want to explore more of my work?
				</p>

				<Button
					render={
						<a
							href="https://github.com/username"
							target="_blank"
							rel="noopener noreferrer"
						/>
					}
					nativeButton={false}
					variant="outline"
					size="lg"
				>
					<RiGithubLine className="mr-2 h-5 w-5" />
					View All Projects
				</Button>
			</motion.div>
		</div>
	);
}

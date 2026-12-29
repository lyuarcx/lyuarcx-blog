import BlogSection from "@/components/sections/blog";
import HeroBlock from "@/components/sections/hero";
import ProjectsBlock from "@/components/sections/project";
import { getAllPosts } from "@/lib/blog";

export default async function Page() {
	const posts = await getAllPosts();
	return (
		<div className="flex flex-col min-h-screen">
			<HeroBlock />
			<BlogSection posts={posts} />
			<ProjectsBlock
				slugs={["portfolio", "AI Chat", "task-manager"]} // Specify the projects to display via the `slugs` array.
				title="Selected Work"
				description="A few projects I'm especially proud of."
			/>
		</div>
	);
}

import BlogSection from "@/components/sections/blog";
import { getAllPosts } from "@/lib/blog";

export default async function BlogListPage() {
	const posts = await getAllPosts();
	return <BlogSection posts={posts} />;
}

import createMDX from "@next/mdx";

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	reactCompiler: true,
	cacheComponents: true,
	partialPrefetching: true,
	pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],
};

const options = {
	keepBackground: false, // To apply a custom background instead of inheriting the background from the theme.
	theme: {
		dark: "min-dark",
		light: "min-light",
	},
};

const withMDX = createMDX({
	extension: /\.mdx$/,
	options: {
		remarkPlugins: ["remark-gfm", "remark-math"],
		rehypePlugins: ["rehype-katex", ["rehype-pretty-code", options]],
	},
});

export default withMDX(nextConfig);

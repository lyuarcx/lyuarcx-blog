import "katex/dist/katex.min.css";

export default function MdxLayout({ children }: { children: React.ReactNode }) {
	// Create any shared layout or styles here
	return (
		<div className="mx-auto w-full max-w-[42em] px-4 py-10">{children}</div>
	);
}

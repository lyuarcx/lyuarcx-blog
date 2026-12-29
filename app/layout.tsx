import { Geist, Geist_Mono, Inter } from "next/font/google";

import "./globals.css";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const fontMono = Geist_Mono({
	subsets: ["latin"],
	variable: "--font-mono",
});

const geist = Geist({
	subsets: ["latin"],
	variable: "--font-geist",
});
export const metadata = {
	title: "Lyuarcx",
	description: "My Website.",
};
export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			suppressHydrationWarning
			className={cn(
				"antialiased",
				geist.variable,
				fontMono.variable,
				"font-sans",
				inter.variable,
			)}
		>
			<body>
				<ThemeProvider>
					<div className="relative flex min-h-svh flex-col">
						<Navbar />
						<main className="flex  flex-1 flex-col ">{children}</main>
						<Footer />
					</div>
				</ThemeProvider>
			</body>
		</html>
	);
}

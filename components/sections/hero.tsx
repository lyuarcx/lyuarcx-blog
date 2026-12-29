"use client";

import {
	RiArrowDownLine,
	RiArrowRightLine,
	RiFilePdf2Line,
	RiGithubLine,
	RiLinkedinLine,
	RiMailLine,
} from "@remixicon/react";
import { motion } from "motion/react";
import Link from "next/link";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const HERO_DATA = {
	avatar: {
		src: "https://avatars.githubusercontent.com/u/355906843?v=4",
		fallback: "LS",
	},
	title: "Full Stack Developer",
	subtitle:
		"Crafting beautiful, performant web applications with modern technologies. Passionate about clean code and exceptional user experiences.",
	PDFUrl: "/example.pdf",
	socials: [
		{
			icon: RiGithubLine,
			href: "https://github.com/username",
			label: "GitHub",
		},
		{
			icon: RiLinkedinLine,
			href: "https://linkedin.com/in/username",
			label: "LinkedIn",
		},
		{ icon: RiMailLine, href: "mailto:you@example.com", label: "Email" },
	],
};
export default function HeroBlock() {
	return (
		<section className="relative flex items-center justify-center overflow-hidden bg-background min-h-screen w-full">
			{/* Animated background grid */}
			<div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]" />

			<div className="relative z-10 mx-auto max-w-5xl text-center">
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.6 }}
				>
					<motion.div
						initial={{ scale: 0 }}
						animate={{ scale: 1 }}
						transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
						className="mb-6 inline-block"
					>
						<Avatar className="mx-auto h-24 w-24 rounded-full border-4 border-background bg-linear-to-br from-primary to-muted shadow-lg">
							<AvatarImage src={HERO_DATA.avatar.src} />
							<AvatarFallback>{HERO_DATA.avatar.fallback}</AvatarFallback>
						</Avatar>
					</motion.div>

					<motion.h1
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.3, duration: 0.6 }}
						className="mb-6 text-5xl font-bold text-foreground md:text-7xl"
					>
						{HERO_DATA.title}
					</motion.h1>

					<motion.p
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.4, duration: 0.6 }}
						className="mx-auto mb-8 max-w-3xl text-xl text-muted-foreground md:text-2xl"
					>
						{HERO_DATA.subtitle}
					</motion.p>

					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ delay: 0.5, duration: 0.6 }}
						className="mb-12 flex flex-wrap justify-center gap-4"
					>
						<Button
							size="lg"
							nativeButton={false}
							className="gap-2"
							render={
								<a
									href={HERO_DATA.PDFUrl}
									target="_blank"
									rel="noopener noreferrer"
								></a>
							}
						>
							<RiFilePdf2Line className="h-4 w-4" />
							View PDF
						</Button>
						<Button
							render={<Link href="/projects"></Link>}
							nativeButton={false}
							size="lg"
							variant="outline"
							className="gap-2"
						>
							View Projects
							<RiArrowRightLine className="h-4 w-4" />
						</Button>
					</motion.div>

					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ delay: 0.6, duration: 0.6 }}
						className="flex justify-center gap-4"
					>
						{HERO_DATA.socials.map((social) => (
							<motion.a
								key={social.href}
								href={social.href}
								aria-label={social.label}
								whileHover={{ scale: 1.1, y: -2 }}
								whileTap={{ scale: 0.95 }}
								className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
							>
								<social.icon className="h-5 w-5" />
							</motion.a>
						))}
					</motion.div>
				</motion.div>
			</div>

			{/* Scroll indicator */}
			<motion.div
				initial={{ opacity: 0 }}
				animate={{ opacity: 1, y: [0, 10, 0] }}
				transition={{
					opacity: { delay: 1, duration: 0.6 },
					y: { delay: 1.5, duration: 1.5, repeat: Infinity },
				}}
				className="absolute bottom-8 left-1/2 -translate-x-1/2 transform"
			>
				<RiArrowDownLine className="h-6 w-6 text-muted-foreground" />
			</motion.div>
		</section>
	);
}

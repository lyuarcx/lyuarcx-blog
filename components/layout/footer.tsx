"use client";

import {
	RiArrowUpLine,
	RiFacebookLine,
	RiGithubLine,
	RiInstagramLine,
	RiLinkedinLine,
	RiMailLine,
	RiTwitterXLine,
} from "@remixicon/react";
import { motion, useReducedMotion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const socialLinks = [
	{ icon: RiTwitterXLine, label: "Twitter", href: "#" },
	{ icon: RiGithubLine, label: "GitHub", href: "#" },
	{ icon: RiLinkedinLine, label: "LinkedIn", href: "#" },
	{ icon: RiFacebookLine, label: "Facebook", href: "#" },
	{ icon: RiInstagramLine, label: "Instagram", href: "#" },
	{ icon: RiMailLine, label: "Mail", href: "mailto:you@example.com" },
];

export function Footer() {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	const shouldReduceMotion = useReducedMotion();

	return (
		<footer className="relative w-full overflow-hidden border-t border-border bg-card/90 backdrop-blur-xl">
			{/* Main Footer Content */}
			<div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
				{/* Bottom Bar */}
				<div className="flex flex-col items-center justify-between gap-4 md:flex-row">
					{/* Social Links */}
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{ delay: 0.5 }}
						className="flex gap-2"
					>
						{socialLinks.map((social, index) => (
							<motion.div
								key={social.label}
								initial={{ scale: 0 }}
								whileInView={{ scale: 1 }}
								viewport={{ once: true }}
								transition={{
									type: "spring",
									stiffness: 300,
									damping: 20,
									delay: 0.6 + index * 0.05,
								}}
							>
								<Button
									size="icon"
									variant="ghost"
									className="h-9 w-9 rounded-full border border-border/60 bg-white/5 text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
									aria-label={social.label}
								>
									<motion.div
										transition={{ duration: shouldReduceMotion ? 0.25 : 0.3 }}
									>
										<social.icon className="h-4 w-4" aria-hidden />
									</motion.div>
								</Button>
							</motion.div>
						))}
					</motion.div>

					{/* Copyright */}
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{ delay: 0.6 }}
						className="flex items-center gap-2 text-sm text-muted-foreground"
					>
						<span>© 2026 Lyuarcx. All rights reserved.</span>
						<Badge variant="outline" className="text-xs">
							v1.0.0
						</Badge>
					</motion.div>

					{/* Scroll to Top */}
					<motion.div
						initial={{ opacity: 0 }}
						whileInView={{ opacity: 1 }}
						viewport={{ once: true }}
						transition={{ delay: 0.7 }}
					>
						<Button
							size="icon"
							variant="outline"
							className="h-9 w-9 rounded-full border-border/60"
							onClick={scrollToTop}
						>
							<motion.div
								animate={shouldReduceMotion ? undefined : { y: [0, -3, 0] }}
								transition={
									shouldReduceMotion
										? undefined
										: { repeat: Infinity, duration: 1.5 }
								}
							>
								<RiArrowUpLine className="h-4 w-4" aria-hidden />
							</motion.div>
						</Button>
					</motion.div>
				</div>
			</div>
		</footer>
	);
}

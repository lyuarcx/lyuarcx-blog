"use client";

import { RiArrowLeftLine, RiHome4Line } from "@remixicon/react";
import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
	const router = useRouter();

	return (
		<section className="relative flex flex-1 items-center justify-center overflow-hidden bg-background px-6">
			<div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center text-center">
				<motion.h1
					initial={{ opacity: 0, scale: 0.85, y: 20 }}
					animate={{ opacity: 1, scale: 1, y: 0 }}
					transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
					className="text-9xl font-bold tracking-tight text-foreground"
				>
					404
				</motion.h1>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3, duration: 0.6 }}
					className="mt-8 space-y-3"
				>
					<h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
						Page not found
					</h2>

					<p className="mx-auto max-w-sm text-sm leading-6 text-muted-foreground sm:text-base">
						The page you are looking for doesn't exist or has been moved. Let's
						get you back on track.
					</p>
				</motion.div>

				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.5, duration: 0.6 }}
					className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
				>
					<Button
						variant="outline"
						size="lg"
						onClick={() => router.back()}
						className="h-11 gap-2 rounded-xl px-6"
					>
						<RiArrowLeftLine className="h-4 w-4" />
						Go Back
					</Button>

					<Button
						size="lg"
						onClick={() => router.push("/")}
						className="h-11 gap-2 rounded-xl px-6 shadow-md shadow-primary/20"
					>
						<RiHome4Line className="h-4 w-4" />
						Back to Home
					</Button>
				</motion.div>
			</div>
		</section>
	);
}

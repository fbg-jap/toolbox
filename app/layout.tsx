import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import { StackProvider } from "@stackframe/stack";
import { stackServerApp } from "@/config/env/stack/server";
import { ThemeProvider } from "@/providers/theme-provider";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
	title: {
		default: "FBG Toolbox",
		template: "%s | FBG Toolbox",
	},
	description:
		"A set of internal tools for FBG employees to use in their work.",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="da" className={figtree.variable} suppressHydrationWarning>
			<body className="antialiased">
				<StackProvider app={stackServerApp}>
					<ThemeProvider
						attribute="class"
						defaultTheme="system"
						disableTransitionOnChange
					>
						{children}
					</ThemeProvider>
				</StackProvider>
			</body>
		</html>
	);
}

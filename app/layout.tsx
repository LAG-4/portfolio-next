import type { Metadata } from "next";
import "./globals.css";
import { ClientLayoutWrapper } from "@/components/client-layout";

export const metadata: Metadata = {
  title: {
    default: "Aryan Gupta — Software Engineer · AI Tools & Mobile Apps",
    template: "%s — Aryan Gupta",
  },
  description:
    "Hyderabad-based software engineer building Doer, LearnAI, Littlewish and LiftMaxx. OpenCode contributor and Smart India Hackathon 2023 national winner.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ClientLayoutWrapper>{children}</ClientLayoutWrapper>
      </body>
    </html>
  );
}

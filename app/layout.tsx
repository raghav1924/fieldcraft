import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FieldCraft — CSS field-sizing, :user-valid & :has() Form Studio",
  description:
    "Interactive TypeScript studio for native CSS field-sizing: content, :user-valid / :user-invalid ergonomics, and zero-JS form UX.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="apple-font min-h-screen antialiased selection:bg-emerald-500/20">
        {children}
      </body>
    </html>
  );
}

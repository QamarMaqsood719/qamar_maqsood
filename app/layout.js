import "./globals.css";
import { Toaster } from "react-hot-toast";
import ThemeScript from "@/components/ThemeScript";

export const metadata = {
  title: "Qamar Maqsood | MERN Stack Developer",
  description:
    "Full-Stack MERN Developer portfolio — building modern web applications with React, Node.js, Express & MongoDB.",
  keywords: ["MERN Stack", "React Developer", "Node.js", "Web Developer", "Portfolio"],
  authors: [{ name: "Qamar Maqsood" }],
  openGraph: {
    title: "Qamar Maqsood | MERN Stack Developer",
    description: "Full-Stack MERN Developer Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="font-body antialiased">
        {/* Inline script — runs BEFORE paint, prevents theme flash */}
        <ThemeScript />
        <Toaster
          position="top-right"
          toastOptions={{
            className: "!font-body !text-sm",
            style: {
              background: "var(--toast-bg)",
              color: "var(--toast-color)",
              border: "1px solid var(--toast-border)",
              borderRadius: "12px",
            },
          }}
        />
        {children}
      </body>
    </html>
  );
}

import { Raleway } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "react-hot-toast";

const raleway = Raleway({
  subsets: ["latin"],
});

export const metadata = {
  title: "IdeaVault - Share and discover ideas",
  description: "Share an idea, get feedback, and explore what others are working on.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${raleway.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-(--bg-primary) text-(--text-primary)">
        <ThemeProvider>
          <Navbar />
          {children}

          <Footer />

          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}

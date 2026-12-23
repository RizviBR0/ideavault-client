import Image from "next/image";
import Link from "next/link";
import logo from "../assets/footer_logo.svg";

export default function Footer() {
  const platformLinks = [
    { name: "Ideas", href: "/ideas" },
    { name: "Share an idea", href: "/add-idea" },
    { name: "My Ideas", href: "/my-ideas" },
    { name: "My Interactions", href: "/my-interactions" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#how" },
    { name: "FAQ", href: "/#faq" },
  ];

  const socialLinks = [
    { name: "Facebook", href: "https://facebook.com" },
    { name: "LinkedIn", href: "https://linkedin.com" },
    { name: "Instagram", href: "https://instagram.com" },
  ];

  return (
    <footer className="bg-linear-to-b from-[#caebff] to-[#eeeaff] dark:from-[#0d2438] dark:to-(--bg-primary)">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="max-w-3xl mx-auto mb-10">
          <Image
            src={logo}
            alt="IdeaVault"
            width={760}
            height={180}
            className="h-auto w-full object-contain"
          />
        </div>

        <div className="grid gap-10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-5 text-2xl font-black tracking-[-0.04em] text-[#063f49] dark:text-teal-400">
              IdeaVault
            </h3>
            <p className="max-w-sm text-sm leading-7 text-slate-700 dark:text-slate-400">
              Share startup ideas, discover opportunities, and interact with a
              community built for creators, students, and founders.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black text-slate-950 dark:text-slate-200">
              Platform
            </h4>
            <div className="flex flex-col gap-3">
              {platformLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-slate-700 dark:text-slate-400 transition hover:text-[#063f49] dark:hover:text-teal-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black text-slate-950 dark:text-slate-200">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-slate-700 dark:text-slate-400 transition hover:text-[#063f49] dark:hover:text-teal-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-lg font-black text-slate-950 dark:text-slate-200">
              Contact
            </h4>
            <div className="space-y-3 text-sm font-semibold text-slate-700 dark:text-slate-400">
              <p>Email: support@ideavault.com</p>
              <p>Phone: +880 1700 000000</p>
              <p>Location: Dhaka, Bangladesh</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-4">
              {socialLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  className="text-sm font-bold text-slate-900 dark:text-slate-300 transition hover:text-[#063f49] dark:hover:text-teal-400"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-sm font-semibold text-slate-700 dark:text-slate-400 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#063f49] dark:hover:text-teal-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-[#063f49] dark:hover:text-teal-400"
            >
              Terms & Conditions
            </Link>
          </div>

          <p>© {new Date().getFullYear()} IdeaVault. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

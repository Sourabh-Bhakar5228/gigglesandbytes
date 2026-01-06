import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "SnapShopHub Blogs",
  description: "Read expert blogs on healthcare, wellness & medical devices",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="">
        {/* Navbar */}
        <header className=" border-b mb-10">
          <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="text-xl font-bold text-green-600">
              SnapShopHub
            </Link>

            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-green-600">
                Home
              </Link>
              <Link href="/blogs" className="hover:text-green-600">
                Blogs
              </Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className=" border-t mt-16">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-500">
            © {new Date().getFullYear()} SnapShopHub. All rights reserved.
          </div>
        </footer>
      </body>
    </html>
  );
}

import Link from "next/link";

export default function HomePage() {
  return (
    <section className="container mx-auto px-4 py-16">
      {/* Hero */}
      <div className="max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
          Trusted Blogs on{" "}
          <span className="text-blue-600">Health, Wellness</span> & Medical
          Devices
        </h1>

        <p className="text-gray-600 text-lg mb-8">
          Read expert-written articles on Ayurvedic supplements, healthcare
          devices, and medical technology to make informed decisions.
        </p>
        <p className="text-gray-600 text-lg mb-8">
          Create a blog listing page at /blogs/page.tsx that displays all blogs
          in a card layout using Tailwind CSS. <br /> • Each blog card should
          show an optimized image using Next.js Image, blog title, short
          description, comment count, and link to the detail page. <br /> • Use
          Next.js Link for navigation from the blog list page to the blog detail
          page. <br /> • Create a blog detail page at /[blog]/page.tsx using
          Server-Side Rendering (SSR). <br /> • Fetch blog data using the slug
          from route params and render the correct blog. <br /> • Display blog
          title, optimized banner image, blog HTML content, keywords, and
          comments section. <br /> • Use Next.js Image component for all images
          (do not use img tags). <br /> • Style pages using Tailwind CSS with
          responsive layouts and clean typography. <br /> • Handle invalid blog
          slugs using notFound(). <br />• Ensure data fetching for blog details
          happens on the server for SEO and performance.
        </p>

        <div className="flex gap-4">
          <Link
            href="/blogs"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
          >
            Explore Blogs
          </Link>

          <Link
            href="/blogs"
            className="border border-gray-300 px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition"
          >
            Latest Articles
          </Link>
        </div>
      </div>
    </section>
  );
}

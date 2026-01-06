import Image from "next/image";
import Link from "next/link";
import { getAllBlogs } from "../lib/blogs";

export default async function BlogsPage() {
  const blogs = await getAllBlogs();

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Blogs</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((blog: any) => (
          <div key={blog.id} className="">
            <Image
              src={blog.image}
              alt={blog.title}
              width={400}
              height={250}
              className="rounded-t-xl object-cover"
            />

            <div className="p-4">
              <h2 className="text-lg font-semibold mb-2">{blog.title}</h2>

              <p className="text-sm text-gray-600 mb-4">{blog.description}</p>

              <div className="flex justify-between items-center text-sm">
                <span>💬 {blog.comments}</span>

                <Link
                  href={`/blogs/${blog.slug}`}
                  className="text-blue-600 hover:underline"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

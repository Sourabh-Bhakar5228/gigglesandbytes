import Image from "next/image";
import { getBlogBySlug } from "@/app/lib/blogs";
import { notFound } from "next/navigation";

export default async function BlogDetail({
  params,
}: {
  params: Promise<{ blog: string }>;
}) {
  // 🔹 Next.js 16 fix
  const { blog } = await params;

  const blogData = await getBlogBySlug(blog);

  if (!blogData) {
    notFound();
  }

  return (
    <article className="container mx-auto px-4 py-10 max-w-4xl">
      {/* Title */}
      <h1 className="text-3xl md:text-4xl font-bold mb-4">{blogData.title}</h1>

      {/* Date */}
      <p className="text-sm text-gray-500 mb-6">
        Updated on {new Date(blogData.updated_at).toLocaleDateString()}
      </p>

      {/* Banner Image */}
      <Image
        src={blogData.image}
        alt={blogData.title}
        width={1200}
        height={500}
        priority
        className="rounded-xl mb-8"
      />

      {/* HTML Content */}
      <div
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: blogData.content }}
      />

      {/* Keywords */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold mb-3">Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {blogData.keywords.map((key: string) => (
            <span
              key={key}
              className="px-3 py-1 text-sm bg-gray-100 text-gray-800 rounded-full"
            >
              #{key}
            </span>
          ))}
        </div>
      </div>

      {/* Comments Section */}
      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-4">
          Comments ({blogData.comments})
        </h3>

        <div className="space-y-4">
          {blogData.comments_list.map(
            (
              item: {
                user: string;
                comment: string;
                date: string;
              },
              index: number
            ) => (
              <div key={index} className="border rounded-lg p-4 bg-gray-500">
                <p className="font-medium">{item.user}</p>
                <p className="text-gray-700 mt-1">{item.comment}</p>
                <p className="text-xs text-gray-500 mt-2">{item.date}</p>
              </div>
            )
          )}
        </div>
      </div>
    </article>
  );
}

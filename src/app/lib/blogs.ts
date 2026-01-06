import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "app", "data", "blogs.json");

export async function getAllBlogs() {
  const data = fs.readFileSync(filePath, "utf-8");
  const json = JSON.parse(data);
  return json.blogs;
}

export async function getBlogBySlug(slug: string) {
  const blogs = await getAllBlogs();
  return blogs.find((blog: any) => blog.slug === slug);
}

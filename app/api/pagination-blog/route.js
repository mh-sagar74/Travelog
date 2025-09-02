import getAllBlogs from "@/lib/getAllBlogs";

export async function GET({ searchParams }) {
  const page = Number(searchParams.get("page")) || 1;
  console.log("page = ", page);

  try {
    await getAllBlogs(page);
  } catch (err) {
    console.log(err);
  }
}

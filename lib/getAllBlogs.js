export default async function getAllBlogs(page) {
  const res = await fetch(`http://localhost:8080/api/blog?page=${page}`, {
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });
  return await res.json();
}

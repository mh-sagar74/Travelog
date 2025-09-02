export default async function getSelectedBlog(id) {
  const res = await fetch(`http://localhost:8080/api/blog/${id}`, {
    method: "GET",
    headers: {
      "x-api-key": process.env.API_KEY,
    },
  });
  return await res.json();
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const body = await request.json();

  try {
    const res = await fetch(`http://localhost:8080/api/blog/${id}`, {
      method: "PUT",
      headers: {
        "x-api-key": process.env.API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return Response.json(data);
  } catch (err) {
    console.log(err);
  }
}

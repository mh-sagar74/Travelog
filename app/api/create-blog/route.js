export async function POST(request) {
  const body = await request.json();

  try {
    const res = await fetch("http://localhost:8080/api/blog", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.API_KEY,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    return Response.json(data);
  } catch (err) {
    console.log(err);
  }
}

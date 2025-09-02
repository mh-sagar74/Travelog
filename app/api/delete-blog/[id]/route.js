export async function DELETE(_, { params }) {
  const { id } = await params;
  try {
    await fetch(`http://localhost:8080/api/blog/${id}`, {
      method: "DELETE",
      headers: {
        "x-api-key": process.env.API_KEY,
        "Content-Type": "application/json",
      },
    });
  } catch (err) {
    console.log(err);
  }
}

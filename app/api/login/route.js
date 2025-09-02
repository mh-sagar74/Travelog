import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  try {
    const res = await fetch("http://localhost:8080/api/user/login", {
      method: "POST",
      headers: {
        "x-api-key": process.env.API_KEY,
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error("Couldn't send login data to backend");
    }

    await res.json();
    const setCookie = res.headers.get("set-cookie");
    const response = NextResponse.redirect(new URL("/", request.url));

    if (setCookie) {
      response.headers.set("Set-Cookie", setCookie);
    }

    return response;
  } catch (err) {
    console.error("Error in POST /api/login:", err);
    return NextResponse.json(
      { status: "failed", message: "Internal server error" },
      { status: 500 }
    );
  }
}

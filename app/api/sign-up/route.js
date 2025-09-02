import { NextResponse } from "next/server";

export async function POST(request) {
  const body = await request.json();

  try {
    const res = await fetch("http://localhost:8080/api/user/sign-up", {
      method: "POST",
      headers: {
        "x-api-key": process.env.API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      throw new Error("Couldn't send sign-up data to backend");
    }

    await res.json();

    const setCookie = res.headers.get("set-cookie");
    const response = NextResponse.redirect(new URL("/", request.url));

    if (setCookie) {
      response.headers.set("Set-Cookie", setCookie);
    }

    return response;
  } catch (err) {
    console.log(err);
  }
}

import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const res = await fetch("http://localhost:8080/api/user/logout", {
      method: "GET",
      headers: {
        "x-api-key": process.env.API_KEY,
      },
      credentials: "include",
    });

    if (!res.ok) {
      console.log("There is some error in api/logout route");
    }

    const response = NextResponse.redirect(new URL("/", req.url));
    response.cookies.set("connect.sid", "", {
      path: "/",
      expires: new Date(0),
    });

    return response;
  } catch (err) {
    console.log(err);
    return null;
  }
}

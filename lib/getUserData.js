import { cookies } from "next/headers";

export async function userData() {
  const storeCookie = cookies();
  const sessionCookie = (await storeCookie).get("connect.sid");

  try {
    const res = await fetch("http://localhost:8080/api/user", {
      method: "GET",
      headers: {
        "x-api-key": process.env.API_KEY,
        cookie: `connect.sid=${sessionCookie?.value}`,
      },
      cache: "no-store",
      credentials: "include",
    });

    if (!res.ok) {
      console.log("Backend response status:", res.status);
      return null;
    }

    const user = await res.json();

    return user;
  } catch (err) {
    console.log("Error fetching user data:", err);
    return null;
  }
}

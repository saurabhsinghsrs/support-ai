// import { scalekit } from "@/app/lib/scaleKit";
// import { NextRequest, NextResponse } from "next/server";

// //  my code
// export async function GET(req: NextRequest) {
//   const { searchParams } = new URL(req.url);
//   const code = searchParams.get("code");
//   const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;
//   if (!code) {
//     return NextResponse.json({ message: "code is not found" }, { status: 400 });
//   }
//   const session = await scalekit.authenticateWithCode(code, redirectUri);
//   console.log(session);
//   const response = NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}`);
//   response.cookies.set("access_token", session.accessToken, {
//     httpOnly: true,
//     maxAge: 24 * 60 * 60 * 1000,
//     secure: false,
//     path: "/",
//   });
//   return response;
// }

// chatgpt ka code nihe hai

import { NextRequest, NextResponse } from "next/server";
import { scalekit } from "@/app/lib/scaleKit";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const redirectUri = `${process.env.NEXT_PUBLIC_APP_URL}/api/auth/callback`;

  if (!code) {
    return NextResponse.json({ message: "code is not found" }, { status: 400 });
  }

  try {
    const session = await scalekit.authenticateWithCode(code, redirectUri);

    if (!session?.accessToken) {
      return NextResponse.json({ message: "Invalid session" }, { status: 401 });
    }

    const response = NextResponse.redirect(
      `${process.env.NEXT_PUBLIC_APP_URL}`,
    );

    response.cookies.set("access_token", session.accessToken, {
      httpOnly: true,
      maxAge: 24 * 60 * 60,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
    });

    return response;
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Authentication failed" },
      { status: 500 },
    );
  }
}

//  cHATgpt code
import { cookies } from "next/headers";
import { scalekit } from "./scaleKit";

export async function getSession() {
  const session = cookies();
  const token = (await session).get("access_token")?.value;

  if (!token) {
    return null;
  }

  try {
    const result: { sub: string } = await scalekit.validateToken(token);

    const user = await scalekit.user.getUser(result.sub);

    return user;
  } catch (error) {
    console.error("Session validation error:", error);
    return null;
  }
}

// my code
// import { cookies } from "next/headers";
// import { scalekit } from "./scaleKit";

// export async function getSession() {
//   const session = await cookies();
//   const token = session.get("access_token")?.value;
//   if (!token) {
//     return null;
//   }
//   try {
//     const result: { sub: string } = await scalekit.validateToken(token);
//     // console.log(result);
//     const user = await scalekit.user.getUser(result.sub);
//     return user;
//   } catch (error) {
//     console.log(error);
//   }
// }

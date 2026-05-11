// chatgpt code
import connectDb from "@/app/lib/DB";
import Settings from "@/model/Settings.model";
import { NextResponse } from "next/server";
import { getSession } from "@/app/lib/getSession";

export async function GET() {
  try {
    const user = await getSession();

    if (!user) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDb();

    const userSettings = await Settings.findOne({ ownerId: user.id }).lean();

    if (!userSettings) {
      return NextResponse.json(
        { message: "Settings not found" },
        { status: 404 },
      );
    }

    return NextResponse.json(userSettings);
  } catch (error) {
    console.error("Get settings error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

//  my code
// import connectDb from "@/app/lib/DB";
// import Settings from "@/model/Settings.model";
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   try {
//     const { ownerId } = await req.json();

//     if (!ownerId) {
//       return NextResponse.json(
//         { message: "owner id is required" },
//         { status: 400 },
//       );
//     }
//     await connectDb();
//     const userSettings = await Settings.findOne({ ownerId });
//     return NextResponse.json(userSettings);
//   } catch (error) {
//     return NextResponse.json(
//       { message: ` get setting error ${error}` },
//       { status: 500 },
//     );
//   }
// }

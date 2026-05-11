import connectDb from "@/app/lib/DB";
import Settings from "@/model/Settings.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { ownerId, businessName, supportEmail, knowledge } = await req.json();

    // Validation
    if (!ownerId || !businessName || !supportEmail) {
      return NextResponse.json(
        { message: "Missing required fields" },
        { status: 400 },
      );
    }

    await connectDb();

    const settings = await Settings.findOneAndUpdate(
      { ownerId },
      {
        ownerId,
        businessName,
        supportEmail,
        knowledge,
      },
      {
        new: true,
        upsert: true,
      },
    );

    return NextResponse.json(settings);
  } catch (error) {
    console.error("Settings API Error:", error);

    return NextResponse.json(
      { message: "Internal server error" },
      { status: 500 },
    );
  }
}

// import connectDb from "@/app/lib/DB";
// // import Settings from "@/model/Settings.model";
// import Settings from "@/model/Settings.model";
// import { NextRequest, NextResponse } from "next/server";

// export async function POST(req: NextRequest) {
//   try {
//     const { ownerId, businessName, supportEmail, knowledge } = await req.json();
//     if (!ownerId || !businessName || !supportEmail) {
//       return NextResponse.json(
//         { message: "Missing required fields" },
//         { status: 400 },
//       );

// if (!ownerId) {
//   return NextResponse.json(
//     { message: "owner id is required" },
//     { status: 400 },
//   );
//     }
//     await connectDb();
//     const settings = await Settings.findOneAndUpdate(
//       { ownerId },
//       { ownerId, businessName, supportEmail, knowledge },
//       { new: true, upsert: true },
//     );
//     return NextResponse.json(settings);
//   } catch (error) {
//     return NextResponse.json(
//       { message: `settings error ${error}` },
//       { status: 500 },
//     );
//   }
// }

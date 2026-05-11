import React from "react";
import { getSession } from "../lib/getSession";
import DashboardClient from "../components/DashboardClient";

async function page() {
  const session = await getSession();

  if (!session?.user?.id) {
    return (
      <div className="max-w-6xl mx-auto ">
        😆😆Unauthorized good try but you need to login first to access the
        dashboard
      </div>
    );
    // return NextResponse.redirect(`${process.env.NEXT_PUBLIC_APP_URL}`);
  }

  return (
    <>
      <DashboardClient ownerId={session.user.id} />
    </>
  );
}

export default page;

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const session = await auth.api.getSession({
    headers: await headers()
  })

  console.log("Session:", session);

  // FIX: Changed !session to session. 
  // Logic: If a user is ALREADY logged in (session exists), we redirect them to the dashboard so they don't see the login page again.
  // If you use !session here, it will redirect logged-out users to the dashboard, and the dashboard will send them back here, creating an infinite loop.
  if (session) { 
    return (
      redirect("/dashboard")
    );
  }

  return (
    <div className="min-h-screen"> {/* FIX: Added opening div to replace the stray closing </div> in your snippet */}
        {children}
    </div> 
  );
}
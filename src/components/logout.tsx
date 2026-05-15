"use client";

import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";

export default function Logout() {

    async function handleLogout() {
        await authClient.signOut({
  fetchOptions: {
    onSuccess: () => {
      redirect("/auth/signin");
    },
  },
});
    }

    return (
        <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
}
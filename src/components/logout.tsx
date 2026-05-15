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
        <button 
            onClick={handleLogout}
            className="text-sm font-black uppercase tracking-widest text-[#a3b18a] hover:text-[#8a9675] transition-colors"
        >
            Logout
        </button>
    );
}
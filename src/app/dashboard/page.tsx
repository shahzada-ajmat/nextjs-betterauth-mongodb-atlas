import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  })

  console.log("Session:", session);

  if (!session) {
    return (
      redirect("/auth/signin")
    );
  }

 return (
    <div className="flex-1 flex flex-col p-8 md:p-12 bg-transparent">
      <div className="max-w-5xl mx-auto w-full">
        <header className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1c1f1c]">
            Welcome back, {session.user.name.split(" ")[0]} 👋
          </h1>
          <p className="text-[#848d84] font-medium mt-2">
            Everything is running smoothly with your Billin.in account today.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 bg-white border border-[#e2e8e2]/60 p-8 rounded-4xl shadow-[0_20px_40px_-12px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#a3b18a] rounded-2xl flex items-center justify-center text-white font-bold text-xl">
                {session.user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h2 className="text-lg font-bold text-[#1c1f1c]">Profile Overview</h2>
                <p className="text-xs text-[#848d84] font-semibold uppercase tracking-wider">Account Verified</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4 pb-6 border-b border-[#f0f0ee]">
                <div>
                  <span className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest block mb-1">Registered Name</span>
                  <span className="text-md font-bold text-[#2d362d]">{session.user.name}</span>
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest block mb-1">Account ID</span>
                  <span className="text-md font-bold text-[#2d362d]">#7392-BILLIN</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest">Primary Email</span>
                <span className="text-md font-bold text-[#2d362d]">{session.user.email}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <div className="bg-[#2d362d] p-8 rounded-4xl text-white shadow-xl shadow-[#2d362d]/10">
              <h3 className="text-sm font-bold opacity-70 uppercase tracking-widest mb-4">Quick Insights</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-xs opacity-60">Status</span>
                  <span className="text-xs font-bold px-2 py-1 bg-white/10 rounded-md">Live</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs opacity-60">Inventory Access</span>
                  <span className="text-xs font-bold px-2 py-1 bg-white/10 rounded-md">Enabled</span>
                </div>
              </div>
            </div>

            <div className="bg-[#a3b18a]/10 border border-[#a3b18a]/20 p-8 rounded-4xl">
              <h3 className="text-[#6b7e5f] text-sm font-bold mb-2">Next Steps</h3>
              <p className="text-[#6b7e5f] text-xs leading-relaxed font-medium">
                Start by creating your first digital invoice or managing your warehouse items.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
import Link from "next/link";

export default function Navigation() {
  return (
    <nav>
      <ul className="flex items-center gap-8">
        <li>
            <Link href="/" className="text-sm font-bold tracking-wide text-[#4b524b] hover:text-[#a3b18a] transition-colors">
              Home
            </Link>
        </li>
        <li>
            <Link href="/dashboard" className="text-sm font-bold tracking-wide text-[#4b524b] hover:text-[#a3b18a] transition-colors">
              Dashboard
            </Link>
        </li>
        <li>
            <Link href="/auth/signin" className="text-sm font-bold tracking-wide text-[#4b524b] hover:text-[#a3b18a] transition-colors">
                Sign In
            </Link>
        </li>
        <li>
            <Link href="/auth/signup" className="px-5 py-2.5 bg-[#a3b18a]/10 text-[#6b7e5f] text-sm font-bold rounded-xl hover:bg-[#a3b18a]/20 transition-all">
                Sign Up
            </Link>
        </li>
      </ul>
    </nav>
  );
}
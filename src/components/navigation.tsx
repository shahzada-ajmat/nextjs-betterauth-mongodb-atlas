import Link from "next/link";

export default function Navigation() {
  return (
    <nav className="bg-zinc-100 dark:bg-gray-800 p-4">
      <ul className="flex space-x-4">
        <li>
            <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Home
            </Link>
        </li>
        <li>
            <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
              Dashboard
            </Link>
        </li>
        <li>
            <Link href="/auth/signin" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Sign In
            </Link>
        </li>
        <li>
            <Link href="/auth/signup" className="text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white">
                Sign Up
            </Link>
        </li>
      </ul>
    </nav>
  );
}
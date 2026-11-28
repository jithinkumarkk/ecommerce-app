
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-5 text-center">
      <h1 className="text-8xl font-bold text-gray-200">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Oops! Page not found
      </h2>

      <p className="mt-3 text-gray-500">
        The page you're looking for doesn't exist or may have been moved.
      </p>

      <Link
        href="/"
        className="mt-7 rounded-md bg-black px-8 py-3 text-white! hover:bg-gray-800 animate-press"
      >
        Continue Shopping
      </Link>
    </main>
  );
}

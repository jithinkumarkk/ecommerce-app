import Link from "next/link";

export default function NotFound() {
    return (
        <div className="h-full">
        <div className="h-99 flex flex-col items-center justify-center text-center">
          <p className="text-xl font-semibold uppercase tracking-wide">404 Error</p>
          <h1 className="mt-2 text-xl font-bold tracking-tight text-gray-900 sm:text-5xl">Page not available</h1>
          <p className="mt-4 text-base text-gray-600">Sorry, the resource or page you are looking for doesn't exist or is currently unavailable.</p>
          <div className="mt-6">
            <Link href="/admin" className="inline-flex items-center rounded-md bg-black px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-gray-600 text-white!">
              Go back home
            </Link>
          </div>
        </div> 
      </div> 
    );
}
import { Link, useRouteError } from "react-router-dom";

export default function NotFound() {
  const error = useRouteError();

  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <h1 className="text-5xl font-bold text-red-600 mb-4">404</h1>
      <p className="text-lg mb-2">Oops! Page not found.</p>
      {error && (
        <p className="text-gray-600 mb-4">
          {error.statusText || error.message}
        </p>
      )}
      <Link
        to="/"
        className="px-6 py-2 rounded-2xl bg-blue-600 text-white hover:bg-blue-700 transition"
      >
        Back to Home
      </Link>
    </div>
  );
}

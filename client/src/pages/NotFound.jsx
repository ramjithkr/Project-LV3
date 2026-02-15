import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        {/* Error Code */}
        <h1 className="text-6xl font-extrabold text-gray-900">404</h1>

        {/* Message */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Page Not Found
        </h2>
        <p className="mt-2 text-gray-600">
          Sorry, the page you’re looking for doesn’t exist or was moved.
        </p>

        {/* Action */}
        <Link
          to="/"
          className="mt-6 inline-block rounded-lg bg-black px-6 py-2 text-white transition hover:bg-gray-800"
        >
          Go back home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;

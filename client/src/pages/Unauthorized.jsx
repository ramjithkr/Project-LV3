import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
        {/* Error Code */}
        <h1 className="text-6xl font-extrabold text-red-600">403</h1>

        {/* Message */}
        <h2 className="mt-4 text-2xl font-semibold text-gray-800">
          Access Denied
        </h2>
        <p className="mt-2 text-gray-600">
          Sorry, you don’t have permission to view this page.
        </p>

        {/* Actions */}
        <div className="mt-6 flex flex-col gap-3">
          <Link
            to="/"
            className="rounded-lg bg-pink-500 px-4 py-2 text-white transition hover:bg-pink-700"
          >
            Go to Home
          </Link>

          <Link
            to="/login"
            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 transition hover:bg-gray-100"
          >
            Login with another account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;

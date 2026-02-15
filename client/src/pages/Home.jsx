import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 via-rose-50 to-red-50">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center px-4 py-24 text-center">
        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
          Project LV3 💖
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-gray-700">
          A private space made with love — for Valentine’s Day, sweet messages,
          and memories that matter ❤️
        </p>

        <p className="mt-2 text-sm text-gray-500 italic">
          Built especially for someone very special ✨
        </p>

        <div className="mt-8 flex gap-4">
          <Link
            to="/login"
            className="rounded-full bg-rose-600 px-8 py-3 text-white font-medium transition hover:bg-rose-700 shadow"
          >
            Enter My World 💌
          </Link>

          <Link
            to="/register"
            className="rounded-full border border-rose-300 px-8 py-3 text-rose-700 font-medium transition hover:bg-rose-100"
          >
            Join My Heart 💕
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="mb-10 text-center text-3xl font-bold text-gray-800">
          What’s Inside 💝
        </h2>

        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {/* Valentine Special */}
          <div className="rounded-2xl bg-rose-50 p-6 shadow-lg border border-rose-200">
            <h3 className="text-lg font-semibold text-rose-700">
              💖 Valentine Special
            </h3>
            <p className="mt-2 text-gray-700">
              A private space filled with love messages, surprises, and moments
              — made just for this Valentine’s Day 💌
            </p>
          </div>

          {/* Private Chats */}
          <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-rose-600">
              💬 Private Chats
            </h3>
            <p className="mt-2 text-gray-600">
              Sweet conversations and special messages — just for us.
            </p>
          </div>

          {/* Love Notes */}
          <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-rose-600">
              📒 Love Notes
            </h3>
            <p className="mt-2 text-gray-600">
              A digital notepad full of love, feelings, and promises.
            </p>
          </div>

          {/* Birthday Wishes - Coming Soon */}
          <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg transition relative">
            <span className="absolute top-2 right-2 rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-medium text-yellow-700">
              Coming Soon ⏳
            </span>

            <h3 className="text-lg font-semibold text-rose-600">
              🎂 Birthday Wishes
            </h3>

            <p className="mt-2 text-gray-600">
              Store every birthday wish, surprise notes, and special messages —
              coming soon 💫
            </p>
          </div>

          {/* Secure Access */}
          <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-rose-600">
              🔐 Private & Secure
            </h3>
            <p className="mt-2 text-gray-600">
              Secure login — because our memories are private.
            </p>
          </div>

          {/* Forever Memories */}
          <div className="rounded-2xl bg-white p-6 shadow hover:shadow-lg transition">
            <h3 className="text-lg font-semibold text-rose-600">
              🌸 Forever Memories
            </h3>
            <p className="mt-2 text-gray-600">
              Everything saved, everything remembered — forever.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-sm text-gray-500">
        Made with ❤️ by Ramjith — For someone who means everything
      </footer>
    </div>
  );
};

export default Home;

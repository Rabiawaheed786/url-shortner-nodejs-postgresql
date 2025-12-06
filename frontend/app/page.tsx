import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to URL Shortener</h1>
      <p className="text-lg mb-8">
        The easiest way to shorten your long URLs.
      </p>
      <div className="space-x-4">
        <Link href="/pages/login">
          <a className="bg-indigo-600 text-white px-6 py-2 rounded-md hover:bg-indigo-700">
            Login
          </a>
        </Link>
        <Link href="/pages/signup">
          <a className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400">
            Signup
          </a>
        </Link>
        <Link href="/pages/dashboard">
          <a className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md hover:bg-gray-400">
            Dashboard
          </a>
        </Link>
      </div>
    </div>
  );
}

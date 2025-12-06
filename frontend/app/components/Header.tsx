import Link from 'next/link';

const Header = ({ isAuthenticated }: { isAuthenticated: boolean }) => {
  return (
    <header className="bg-gray-800 text-white p-4">
      <div className="container mx-auto flex justify-between">
        <Link href="/">
          <a className="text-xl font-bold">URL Shortener</a>
        </Link>
        <nav>
          <ul className="flex space-x-4">
            {!isAuthenticated ? (
              <>
                <li>
                  <Link href="/pages/login">
                    <a className="hover:text-gray-300">Login</a>
                  </Link>
                </li>
                <li>
                  <Link href="/pages/signup">
                    <a className="hover:text-gray-300">Signup</a>
                  </Link>
                </li>
              </>
            ) : (
              <li>
                <Link href="/pages/dashboard">
                  <a className="hover:text-gray-300">Dashboard</a>
                </Link>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;

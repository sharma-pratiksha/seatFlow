import { Link } from "react-router-dom";

const MinimalFooter = () => {
  return (
    <footer className="mt-10 border-t border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 sm:flex-row">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} SeatFlow. All rights reserved.
        </p>

        <div className="flex gap-5 text-sm">
          <Link
            to="/"
            className="text-gray-500 no-underline hover:text-blue-600"
          >
            Help
          </Link>

          <Link
            to="/"
            className="text-gray-500 no-underline hover:text-blue-600"
          >
            Privacy
          </Link>

          <Link
            to="/"
            className="text-gray-500 no-underline hover:text-blue-600"
          >
            Terms
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default MinimalFooter;
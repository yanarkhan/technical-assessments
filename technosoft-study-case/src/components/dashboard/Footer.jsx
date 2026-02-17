import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="px-4 sm:px-6 py-4 bg-white border-t">
      <div className="flex flex-col sm:flex-row items-center justify-start gap-2 text-sm text-gray-500">
        <span className="font-semibold text-center sm:text-left">
          © 2025 MKASIR
        </span>

        <div className="flex flex-wrap justify-center sm:justify-end gap-4">
          <Link to="#" className="hover:text-gray-700 transition-colors">
            Privacy Policy
          </Link>
          <Link to="#" className="hover:text-gray-700 transition-colors">
            Terms and Conditions
          </Link>
          <Link to="#" className="hover:text-gray-700 transition-colors">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}

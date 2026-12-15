import { Link } from "react-router-dom";

export function Footer() {
  return (
    <footer className="px-6 py-12 dark:border-gray-800">
      <div className="mx-auto max-w-4xl space-y-8">
        {/* Contact */}
        <section id="contact" className="space-y-3">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            함께 이야기해요.
          </h2>

          <p className="text-sm text-gray-600 dark:text-gray-400">
            프로젝트나 개발 관련 문의는 아래 연락처를 이용해 주세요.
          </p>

          <div className="flex flex-wrap gap-4 text-sm">
            <Link
              to="/contact"
              className="text-violet-600 hover:underline dark:text-violet-400"
            >
              Email
            </Link>
            <Link
              to="https://github.com/Ivex0002"
              target="_blank"
              rel="noopener noreferrer"
              className="text-violet-600 hover:underline dark:text-violet-400"
            >
              GitHub
            </Link>
          </div>
        </section>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-6 text-sm text-gray-500 dark:border-gray-300 dark:text-gray-400">
          © {new Date().getFullYear()} Ivex0002. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

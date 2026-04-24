import { Link } from "react-router";

export default function Footer() {
  return (
    <footer className="bg-black border-t-4 border-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-10 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <Link to="/">
          <img
            src="/hey-logo.png"
            alt="HEY!"
            className="h-[28px] w-auto object-contain"
          />
        </Link>

        {/* Copyright */}
        <p className="label-bold text-hey-text-primary text-center">
          &copy; 2024 HEY! ALL RIGHTS RESERVED.
        </p>

        {/* Social */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.instagram.com/hey.comms/"
            target="_blank"
            rel="noopener noreferrer"
            className="label-bold text-white hover:text-hey-fuchsia hover:line-through transition-colors"
          >
            INSTAGRAM
          </a>
          <a
            href="https://www.linkedin.com/company/hey-communications/"
            target="_blank"
            rel="noopener noreferrer"
            className="label-bold text-white hover:text-hey-fuchsia hover:line-through transition-colors"
          >
            LINKEDIN
          </a>
        </div>
      </div>
    </footer>
  );
}

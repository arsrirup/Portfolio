import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa"
import top from "../assets/top.png"

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between py-4 sm:py-6 md:py-8">
      {/* Logo Section */}
      <div className="flex flex-shrink-0 items-center">
        <a href="/" aria-label="Home">
          <img
            src={top}
            className="mx-1 w-12 sm:w-14 md:w-16 lg:w-20" // Responsive width for the logo
            alt="top"
          />
        </a>
      </div>

      {/* Social Media Icons Section */}
      <div className="flex items-center justify-center gap-1 sm:gap-2 md:gap-3 text-xl sm:text-2xl lg:text-3xl"> {/* Responsive gap and text size */}
        <a
          href="https://www.linkedin.com/in/srirup-saha-862a04281/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-stone-300 hover:text-blue-600 transition-colors duration-200" // Added hover effects
        >
          <FaLinkedin />
        </a>

        <a
          href="https://github.com/arsrirup"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-stone-300 hover:text-gray-400 transition-colors duration-200" // Added hover effects
        >
          <FaGithub />
        </a>

        <a
          href="https://www.instagram.com/_.srirup_"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-stone-300 hover:text-pink-500 transition-colors duration-200" // Added hover effects
        >
          <FaInstagram />
        </a>
      </div>
    </nav>
  )
}

export default Navbar
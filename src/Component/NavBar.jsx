import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaTwitterSquare } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";

const NavBar = () => {
  return (
    <>
      <nav className="mb-20 flex items-center justify-between py-6">
        <div className="p-[2px] rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-spin-slow">
          <div className="w-11 h-11 rounded-full bg-black flex items-center justify-center">
            <span className="text-white font-bold text-base">RS</span>
          </div>
        </div>

        <div className="m-8 flex items-center justify-center gap-4 text-2xl">
          <a
            href="https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3Bc0GdGrs5SuWFGwu%2BuuJWUw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/rabin-codes
"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3Bc0GdGrs5SuWFGwu%2BuuJWUw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaTwitterSquare />
          </a>
          <a
            href="https://www.instagram.com/rabinarayan_swain4?igsh=MTFjcWc4cXlzNGR4cw=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-500 transition"
          >
            <FaInstagram />
          </a>
        </div>
      </nav>
    </>
  );
};

export default NavBar;

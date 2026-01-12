import profilePic from "../assets/profile.webp";
import { motion } from "framer-motion";

const container = (delay) => ({
  hidden: { x: -100, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.5, delay: delay },
  },
});
const Hero = () => {
  return (
    <div className="border-b border-neutral-900 pb-4 lg:mb-35">
      <div className="flex flex-wrap">
        <div className="w-full lg:w-1/2">
          <div className="flex flex-col items-center lg:items-start">
            <motion.h1
              variants={container(0)}
              initial="hidden"
              animate="visible"
              className="pb-16 text-6xl font-thin tracking-tight lg:mt-16 lg:text-8xl"
            >
              Rabinarayan Swain
            </motion.h1>
            <motion.span
              variants={container(0.5)}
              initial="hidden"
              animate="visible"
              className="bg-gradient-to-r from-pink-300 via-slate-500
            to-purple-500 bg-clip-text text-3xl tracking-tight text-transparent"
            >
              Fullstack Developer
            </motion.span>
            <motion.p
              variants={container(1)}
              initial="hidden"
              animate="visible"
              className="my-2 max-w-xl py-6 font-light tracking-tighter"
            >
              This portfolio project showcases my skills as a Full Stack
              Developer, where I have designed and developed a complete web
              application using modern technologies. The project includes a
              responsive front-end built with React, styled for a smooth user
              experience, and a robust back-end developed using Java and Spring
              Boot. It features secure authentication, CRUD operations, RESTful
              APIs, and database integration. Through this project, I
              demonstrate my ability to handle both client-side and server-side
              development, follow best coding practices, and build scalable,
              real-world applications.
            </motion.p>
          </div>
        </div>
        <div className="w-full lg:w-1/2 lg:p-8">
          <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-slate-900 to-black relative overflow-hidden">
            <div className="absolute w-[350px] h-[350px] bg-indigo-600/30 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="p-1 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-pulse">
                <div className="p-1 rounded-full bg-black">
                  <motion.img
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    src={profilePic}
                    alt="Rabinarayan Swain"
                    className="w-56 h-56 md:w-64 md:h-64 rounded-full object-cover shadow-2xl transition duration-500 hover:scale-105"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

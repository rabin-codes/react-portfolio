import aboutImg from "../assets/about.jpg";
import { motion } from "framer-motion";
const About = () => {
  return (
    <div className="border-b border-neutral-900 pb-4">
      <h1 className="my-20 text-center text-4xl">
        About <span className="text-neutral-500">Me</span>
      </h1>
      <div className="flex flex-wrap">
        <motion.div
        whileInView={{opacity:1,x:0}}
        initial={{opacity:0,x:-100}}
        transition={{duration:0.5}}
        className="w-full lg:w-1/2 lg:p-8">
          <div className="flex items-center justify-center">
            <img className="rounded-2xl" src={aboutImg} alt="about" />
          </div>
        </motion.div>
        <motion.div 
        whileInView={{opacity:1,x:0}}
        initial={{opacity:0,x:100}}
        transition={{duration:0.5}}
        className="w-full lg:w-1/2">
          <div className="flex justify-center lg:justify-start">
            <p className="my-2 max-w-xl py-6">
              I am a passionate Full Stack Developer with a strong interest in
              building responsive and user-friendly web applications. I have
              experience working with front-end technologies like React, HTML,
              CSS, and JavaScript, as well as back-end technologies such as
              Java, Spring Boot, and databases. I enjoy learning new
              technologies, solving real-world problems through code, and
              continuously improving my development skills. I am motivated to
              grow as a developer and contribute to impactful software projects.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;

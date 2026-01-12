import { motion } from "framer-motion";
export default function Projects() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-black text-white px-6 md:px-16 py-20">
      <header className="text-center mb-16">
        <motion.h1
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -100 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold tracking-wide"
        >
          My <span className="text-indigo-500">Projects</span>
        </motion.h1>
        <motion.p
          whileInView={{ opacity: 1, x: 0 }}
          initial={{ opacity: 0, x: -100 }}
          transition={{ duration: 1.5 }}
          className="text-gray-400 mt-4 max-w-2xl mx-auto"
        >
          A collection of projects showcasing my skills in frontend, backend,
          and full-stack development.
        </motion.p>
      </header>

      <motion.div
        whileInView={{ opacity: 1, y: 0 }}
        initial={{ opacity: 0, y: -100 }}
        transition={{ duration: 0.5 }}
        className="grid gap-10 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      >
        <article className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition duration-500 shadow-xl">
          <h2 className="text-2xl font-semibold mb-3">Portfolio Website</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Designed and developed a personal portfolio website to showcase
            projects, skills, and achievements. Built with a modern and
            responsive UI focusing on clean design and smooth user experience.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="badge">HTML</span>
            <span className="badge">CSS</span>
            <span className="badge">React</span>
            <span className="badge">Tailwind</span>
          </div>
        </article>

        <article className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition duration-500 shadow-xl">
          <h2 className="text-2xl font-semibold mb-3">E-Commerce Website</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Developed a responsive e-commerce web application using React
            featuring product listings, cart management, secure checkout flow,
            and search/filter functionality.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="badge">HTML</span>
            <span className="badge">CSS</span>
            <span className="badge">React</span>
          </div>
        </article>

        <article className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition duration-500 shadow-xl">
          <h2 className="text-2xl font-semibold mb-3">Movie Website</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Built a responsive movie website using real-time API data. Includes
            search, trending movies, ratings, trailers, and dynamic UI
            rendering.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="badge">HTML</span>
            <span className="badge">CSS</span>
            <span className="badge">React</span>
            <span className="badge">Node.js</span>
          </div>
        </article>

        <article className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 hover:scale-105 transition duration-500 shadow-xl">
          <h2 className="text-2xl font-semibold mb-3">
            Student Management App
          </h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Developed a Student Management System using Spring Boot to manage
            student records. Supports CRUD operations, role-based access, and
            secure REST APIs.
          </p>

          <div className="flex flex-wrap gap-2 mt-4">
            <span className="badge">HTML</span>
            <span className="badge">CSS</span>
            <span className="badge">React</span>
            <span className="badge">Spring Boot</span>
            <span className="badge">MySQL</span>
          </div>
        </article>
      </motion.div>
    </section>
  );
}

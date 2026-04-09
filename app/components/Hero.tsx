import { personalInfo } from "@/data/portfolioData";
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin } from "react-icons/fi";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 pb-16"
    >
      <div className="max-w-4xl mx-auto text-center px-4 animate-fade-in-up">
        <div className="inline-block mb-4 px-3 py-1 rounded-full bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-sm font-medium">
          👋 Open to Senior Software Developer Roles
        </div>
        <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight">
          <span className="gradient-text">{personalInfo.name}</span>
        </h1>
        <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mt-4">
          {personalInfo.title}
        </p>
        <p className="mt-6 text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed">
          {personalInfo.summary}
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-5 text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <FiMapPin size={18} /> <span>{personalInfo.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <FiMail size={18} />{" "}
            <a href={`mailto:${personalInfo.email}`} className="hover:text-indigo-600">
              {personalInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-2">
            <FiPhone size={18} /> <span>{personalInfo.phone}</span>
          </div>
        </div>

        <div className="mt-10 flex justify-center gap-4 flex-wrap">
          <Link
            href={personalInfo.linkedin}
            target="_blank"
            className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full flex items-center gap-2 hover:scale-105 transition-transform duration-200 shadow-lg"
          >
            <FiLinkedin size={18} /> LinkedIn
          </Link>
          <Link
            href={personalInfo.github}
            target="_blank"
            className="border border-gray-300 dark:border-gray-700 px-6 py-3 rounded-full flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800 transition"
          >
            <FiGithub size={18} /> GitHub
          </Link>
        </div>
      </div>
    </section>
  );
}
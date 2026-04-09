import { skills, education } from "@/data/portfolioData";
import { FiCode, FiDatabase, FiCloud } from "react-icons/fi";
import { FaGraduationCap, FaFlask, FaBrain } from "react-icons/fa";

const skillIcons = {
  frontend: <FiCode size={18} />,
  backend: <FiDatabase size={18} />,
  testing: <FaFlask size={18} />,
  devops: <FiCloud size={18} />,
  aiTools: <FaBrain size={18} />,
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-linear-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-3xl my-8">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Technical Arsenal</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">Tools & technologies I master</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">
        <div className="space-y-6">
          {/* Frontend */}
          <div className="bg-white/50 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-indigo-600 mb-4">
              {skillIcons.frontend} <h3 className="text-xl font-bold">Frontend</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.frontend.map((skill) => (
                <span key={skill} className="bg-linear-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 text-indigo-700 dark:text-indigo-300 px-3 py-1.5 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Backend */}
          <div className="bg-white/50 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-green-600 mb-4">
              {skillIcons.backend} <h3 className="text-xl font-bold">Backend & DB</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.backend.map((skill) => (
                <span key={skill} className="bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 px-3 py-1.5 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Testing */}
          <div className="bg-white/50 dark:bg-gray-800/30 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-2 text-orange-600 mb-4">
              {skillIcons.testing} <h3 className="text-xl font-bold">Testing & DevOps</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.testing.map((skill) => (
                <span key={skill} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
              {skills.devops.map((skill) => (
                <span key={skill} className="bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1.5 rounded-full text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* AI Tools (new section) */}
          <div className="bg-white/50 dark:bg-gray-800/30 p-6 rounded-2xl border border-purple-200 dark:border-purple-800">
            <div className="flex items-center gap-2 text-purple-600 mb-4">
              {skillIcons.aiTools} <h3 className="text-xl font-bold">AI-Assisted Development</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.aiTools.map((tool) => (
                <span key={tool} className="bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-3 py-1.5 rounded-full text-sm font-medium">
                  {tool}
                </span>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-linear-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 p-6 rounded-2xl border border-indigo-200 dark:border-indigo-800">
            <div className="flex items-center gap-2 text-indigo-700 dark:text-indigo-300 mb-4">
              <FaGraduationCap size={22} /> <h3 className="text-xl font-bold">Education</h3>
            </div>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-indigo-300 pl-4">
                  <p className="font-bold text-gray-900 dark:text-white">{edu.degree}</p>
                  <p className="text-gray-600 dark:text-gray-300">{edu.institution}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{edu.period}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
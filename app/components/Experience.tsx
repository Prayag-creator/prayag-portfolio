import { experiences } from "@/data/portfolioData";
import { FiBriefcase } from "react-icons/fi";

export default function Experience() {
  return (
    <section id="experience" className="py-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Work Experience</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-2">7+ years of full-stack impact</p>
      </div>

      <div className="relative">
        {/* Vertical timeline line (hidden on mobile) */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-indigo-300 to-purple-300 hidden md:block"></div>

        <div className="space-y-12">
          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`relative md:flex items-start ${
                idx % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              } group`}
            >
              <div className="md:w-1/2 md:px-8">
                <div className="bg-white dark:bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                  <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-2">
                    <FiBriefcase size={18} />
                    <span className="text-sm font-semibold uppercase tracking-wide">
                      {exp.period}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {exp.role}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium">
                    {exp.company} • {exp.location}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((point, i) => (
                      <li key={i} className="flex gap-2 text-gray-600 dark:text-gray-300 text-sm">
                        <span className="text-indigo-500 mt-1">▹</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-500 ring-4 ring-white dark:ring-gray-900"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
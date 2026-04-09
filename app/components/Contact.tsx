import { personalInfo } from "@/data/portfolioData";
import { FiMail, FiPhone, FiMapPin, FiLink2, FiSend } from "react-icons/fi";
import Link from "next/link";

export default function Contact() {
  return (
    <section id="contact" className="py-20">
      <div className="max-w-3xl mx-auto text-center bg-white dark:bg-gray-800/30 rounded-3xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
        <h2 className="text-3xl font-bold gradient-text">Let’s Build Something Great</h2>
        <p className="text-gray-600 dark:text-gray-300 mt-2">
          I'm actively looking for Senior Frontend roles — reach out anytime.
        </p>

        <div className="mt-8 grid sm:grid-cols-2 gap-4 text-left">
          <div className="flex items-center gap-3">
            <FiMail className="text-indigo-500" size={20} />
            <a href={`mailto:${personalInfo.email}`} className="hover:text-indigo-600 break-all">
              {personalInfo.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <FiPhone className="text-indigo-500" size={20} />
            <span>{personalInfo.phone}</span>
          </div>
          <div className="flex items-center gap-3">
            <FiMapPin className="text-indigo-500" size={20} />
            <span>{personalInfo.location}</span>
          </div>
          <div className="flex items-center gap-3">
            <FiLink2 className="text-indigo-500" size={20} />
            <Link href={personalInfo.linkedin} target="_blank" className="hover:text-indigo-600">
              LinkedIn Profile
            </Link>
          </div>
        </div>

        <div className="mt-8">
          <a
            href={`mailto:${personalInfo.email}?subject=Senior Frontend Opportunity`}
            className="inline-flex items-center gap-2 bg-linear-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full hover:shadow-lg transition-all duration-200"
          >
            <FiSend size={18} /> Send a Message
          </a>
        </div>
      </div>
    </section>
  );
}
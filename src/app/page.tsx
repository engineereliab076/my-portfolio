

import Link from "next/link";
import Image from "next/image";

const contactLinks = [
  { icon: "🐦", label: "Twitter/X", href: "https://twitter.com/eliabujohnmpuya" },
  { icon: "✉️", label: "Email", href: "mailto:eliabujohnmpuya@gmail.com" },
  { icon: "💻", label: "GitHub", href: "https://github.com/engineereliab076" },
  { icon: "📱", label: "WhatsApp", href: "https://wa.me/255769665240" },
];

const timelineNodes = [
  {
    title: "2021–2022",
    description: "Started self-learning programming using freeCodeCamp (HTML, CSS)",
  },
  {
    title: "2022–2025",
    description: "Discovered machine learning engineering\nLearned Python (W3Schools, YouTube, Kaggle)\nBuilt and trained ML models and uploaded projects on GitHub",
  },
  {
    title: "2025–Now",
    description: "Shifted focus to AI engineering\nStudying NLP and deep learning deeply\nWorking toward becoming an AI / NLP research scientist\nFocusing on understanding models from the ground up (math + architecture, especially transformers)",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen px-4">
      {/* HERO */}
      <section className="w-full max-w-[800px] mx-auto py-24 flex flex-col items-center">
        <Image
          src="/profile.jpg"
          width={120}
          height={120}
          alt="Profile"
          className="w-30 h-30 rounded-full border border-gray-200 dark:border-gray-700 shadow-md object-cover mb-6"
        />

        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          Eliabu Mpuya
        </h1>

        <p className="text-base text-gray-600 dark:text-gray-400 mb-4 text-center">
          AI Engineer • ML Engineer • Data Engineer • MLOps Engineer • Software Engineer
        </p>

        <p className="text-lg text-gray-500 dark:text-gray-500 mb-8">
          I love computers 💻⚙️🧠🔥
        </p>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          {contactLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex items-center gap-2 px-5 py-3 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 hover:scale-[1.02] hover:shadow-md transition-all duration-200"
            >
              <span className="text-xl">{link.icon}</span>
              <span className="text-gray-700 dark:text-gray-300 font-medium">{link.label}</span>
            </Link>
          ))}
        </div>
      </section>

{/* ABOUT */}
        <section className="w-full max-w-[800px] mx-auto py-24 text-left">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            About Me
          </h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed max-w-[800px]">
            I'm a developer interested in AI systems, machine learning, and building software that solves real
            problems.
            I enjoy learning by building and breaking things. My focus is understanding how intelligent systems work
            under the hood.
          </p>
        </section>

        {/* TIMELINE */}
        <section className="w-full max-w-[800px] mx-auto py-24">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 text-left">
            Timeline
          </h2>
          <div className="relative">
            <div className="absolute left-[11px] top-2 bottom-2 w-px bg-gray-300 dark:bg-gray-700" />
            <div className="space-y-12">
              {timelineNodes.map((node) => (
                <div key={node.title} className="relative flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-gray-500 dark:bg-gray-400 mt-[7px] shrink-0" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-semibold text-gray-900 dark:text-white tracking-wide">
                      {node.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mt-2 leading-relaxed whitespace-pre-line">
                      {node.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="w-full max-w-[800px] mx-auto py-24">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 text-left">
            Skills
          </h2>
          <div className="space-y-12">
           {/* DATA */}
           <div>
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
               DATA
             </h3>
             <div className="flex flex-wrap gap-3">
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Python
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Pandas
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 NumPy
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 SQL
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Power BI
               </span>
             </div>
           </div>

           {/* AI / MACHINE LEARNING */}
           <div>
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
               AI / MACHINE LEARNING
             </h3>
             <div className="flex flex-wrap gap-3">
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Scikit-learn
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Machine Learning
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Data Visualization
               </span>
             </div>
           </div>

           {/* SOFTWARE DEVELOPMENT */}
           <div>
             <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
               SOFTWARE DEVELOPMENT
             </h3>
             <div className="flex flex-wrap gap-3">
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Next.js
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 React
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 Git
               </span>
               <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-800 dark:text-gray-200">
                 GitHub
               </span>
             </div>
           </div>
         </div>
        </section>

{/* PROJECTS */}
         <section className="w-full max-w-[800px] mx-auto py-24">
           <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-12 text-left">
             Projects
           </h2>
           <div className="border border-gray-200 dark:border-gray-700 rounded-xl p-8">
             <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
               East Africa Skin Health Research and Innovation Workshop (EASHRW) 2026
             </h3>
             <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
               Designed, developed, and deployed the official conference website for the East Africa Skin Health Research and Innovation Workshop 2026.
               The platform serves as the primary information hub for researchers, healthcare professionals, institutions, and stakeholders participating in the workshop.
               Built a modern, responsive web application with a focus on usability, accessibility, and performance.
             </p>
             <ul className="space-y-2 mb-6 text-gray-700 dark:text-gray-300">
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Full conference website architecture and implementation</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Registration and abstract submission workflows</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Programme and venue information pages</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>SEO optimization (metadata, sitemap, robots.txt)</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Responsive design and accessibility compliance</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Production deployment using GitHub and Vercel</span>
               </li>
               <li className="flex items-start gap-2">
                 <span className="w-1 h-1 bg-gray-400 rounded-full mt-2 shrink-0"></span>
                 <span>Iterative development with stakeholder feedback</span>
               </li>
             </ul>
             <p className="text-gray-500 dark:text-gray-400 text-sm font-mono mb-6">
               Next.js • React • TypeScript • Tailwind CSS • Git • GitHub • Vercel
             </p>
             <Link
               href="https://east-africa-skin-workshop.vercel.app/"
               target="_blank"
               rel="noopener noreferrer"
               className="inline-block px-6 py-2 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-lg font-medium text-sm hover:opacity-90 transition-opacity"
             >
               View Live Site
             </Link>
           </div>
         </section>
       </div>
     );
   }
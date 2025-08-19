"use client";

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export function ExperienceSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const experiences = [
    {
      title: "Software Developer",
      company: "Boerm Bruckmeier Infotech India Pvt. Ltd.",
      period: "Aug 2023 – Present",
      location: "Pune, Maharashtra",
      type: "Full-time",
      achievements: [
        "Delivered performant and maintainable backend features by implementing Express.js routing and middleware, which improved application scalability",
        "Engineered secure and modular RESTful APIs and callback services to ensure smooth data exchange and robust integration between systems",
        "Enhanced data reliability by designing Mongoose schemas with validations in MongoDB, reducing data anomalies by over 30%",
        "Optimized React components using React Hooks, Context API, and memoization techniques, which reduced unnecessary re-renders and improved performance",
        "Implemented server-side rendering and static site generation using Next.js, improving SEO and initial page load time by 40%",
        "Built mobile-first, responsive UIs using Tailwind CSS and React.js, resulting in cross-device compatible interfaces with improved accessibility",
        "Transformed design prototypes from Figma into functional UI components with pixel-perfect accuracy, reducing UI inconsistencies by 35%"
      ]
    },
    {
      title: "Software Developer Intern",
      company: "Boerm Bruckmeier Infotech India Pvt. Ltd.",
      period: "Mar 2023 – Jun 2023",
      location: "Pune, Maharashtra",
      type: "Internship",
      achievements: [
        "Developed responsive user interfaces using HTML5, CSS3, and advanced JavaScript (ES6+), improving usability across devices",
        "Strengthened programming foundations by completing a structured Data Structures and Algorithms (DSA) course, enhancing logical thinking and problem-solving",
        "Architected frontend modules following MVC design principles, improving code readability and maintainability across features",
        "Created interactive components such as modals, forms, and tables with real-time validations using native JavaScript and jQuery",
        "Contributed to internal tools by writing clean, modular, and scalable JavaScript code, receiving positive peer feedback"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 relative bg-gray-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Work <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            My professional journey in software development, building scalable applications and delivering impactful solutions.
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-2xl p-8 hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
                        <Briefcase className="w-5 h-5 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {exp.title}
                      </h3>
                    </div>
                    <h4 className="text-xl text-blue-600 dark:text-blue-400 font-semibold mb-3">{exp.company}</h4>
                    <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-2 sm:space-y-0 text-gray-600 dark:text-gray-400">
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-4 h-4" />
                        <span>{exp.location}</span>
                      </div>
                      <div className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full text-sm">
                        {exp.type}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  {exp.achievements.map((achievement, achIndex) => (
                    <motion.div
                      key={achIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                      transition={{ duration: 0.4, delay: (index * 0.2) + (achIndex * 0.05) }}
                      className="flex items-start space-x-3"
                    >
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{achievement}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
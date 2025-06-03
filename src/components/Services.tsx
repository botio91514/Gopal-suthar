import React from 'react';

const skills = [
  { name: 'HTML', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'Tailwind', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original-wordmark.svg', darkBg: true },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', alwaysSpin: true },
  { name: 'Next.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-line.svg', darkBg: true },
  { name: 'Redux', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg' },
  { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', alwaysSpin: true },
  { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', darkBg: true },
  { name: 'Laravel', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg', darkBg: true },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
];

const Skills = () => (
  <section id="skills" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-2 text-white">My Skills</h2>
        <div className="text-3xl md:text-4xl font-semibold text-green-400 mb-4">------ What I Know ------</div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 justify-items-center">
        {skills.map((skill, idx) => (
          <div
            key={skill.name}
            className="border-2 border-green-400 rounded-lg flex flex-col items-center p-6 bg-black/40 shadow-lg transition-transform duration-300 group opacity-0 translate-y-8 animate-fade-in-up hover:scale-110 hover:shadow-green-400/40 hover:border-green-300"
            style={{ animationDelay: `${idx * 0.08 + 0.1}s`, animationFillMode: 'forwards' }}
          >
            <div className={`w-16 h-16 mb-4 flex items-center justify-center ${skill.darkBg ? 'bg-[#222] rounded' : ''}`}>
              <img
                src={skill.icon}
                alt={skill.name}
                className={`w-12 h-12 transition-transform duration-500 
                  ${skill.alwaysSpin ? 'animate-spin-slow' : ''} 
                  group-hover:animate-spin-slow group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(34,197,94,0.7)]`}
                style={skill.name === 'Next.js' || skill.name === 'Express.js' ? { filter: 'invert(1)' } : {}}
              />
            </div>
            <span className="text-green-300 font-semibold text-lg transition-colors duration-300 group-hover:text-green-200 group-hover:drop-shadow-[0_0_6px_rgba(34,197,94,0.7)]">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
      {/* Animation keyframes for fade-in-up and slow spin */}
      <style>{`
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(32px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @keyframes spin-slow {
          100% { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 2.5s linear infinite;
        }
      `}</style>
    </div>
  </section>
);

export default Skills;

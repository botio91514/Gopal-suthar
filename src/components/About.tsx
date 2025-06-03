
import { Code, Palette, Zap, Users } from 'lucide-react';

const About = () => {
  const skills = [
    { name: 'JavaScript', level: 95 },
    { name: 'React', level: 90 },
    { name: 'TypeScript', level: 88 },
    { name: 'CSS/SCSS', level: 92 },
    { name: 'Node.js', level: 85 },
    { name: 'Python', level: 80 }
  ];

  const stats = [
    { number: '10+', label: 'Projects Completed' },
    { number: '2+', label: 'Years Experience' },
    { number: '10+', label: 'Happy Clients' },
    { number: '100%', label: 'Client Satisfaction' }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">About Me</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Get to know more about my background, skills, and what drives my passion for development
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold mb-6 text-white">My Story</h3>
            <p className="text-gray-400 mb-6 leading-relaxed text-lg">
              I'm a passionate frontend developer with a keen eye for design and a love for creating 
              exceptional user experiences. My journey in web development started 3 years ago, and 
              since then, I've been dedicated to crafting beautiful, functional websites and applications.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed text-lg">
              I specialize in React, JavaScript, and modern web technologies. I believe in writing 
              clean, maintainable code and staying up-to-date with the latest industry trends and 
              best practices.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={stat.label} className="text-center p-4 bg-gradient-to-br from-gray-800 to-gray-700 rounded-lg border border-gray-600/50 hover:border-purple-500/50 transition-all duration-300">
                  <div className="text-3xl font-bold text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text mb-2">{stat.number}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="animate-slide-in-right">
            <h3 className="text-3xl font-bold mb-6 text-white">Skills & Expertise</h3>
            <div className="space-y-6">
              {skills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 font-medium">{skill.name}</span>
                    <span className="text-purple-400 font-semibold">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-3">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-blue-500 h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              icon: <Code className="w-8 h-8 text-purple-400" />,
              title: 'Clean Code',
              description: 'Writing maintainable, scalable, and efficient code following best practices.'
            },
            {
              icon: <Palette className="w-8 h-8 text-pink-400" />,
              title: 'Modern Design',
              description: 'Creating beautiful, responsive designs with attention to user experience.'
            },
            {
              icon: <Zap className="w-8 h-8 text-yellow-400" />,
              title: 'Performance',
              description: 'Building fast, optimized applications that deliver exceptional performance.'
            },
            {
              icon: <Users className="w-8 h-8 text-blue-400" />,
              title: 'Collaboration',
              description: 'Working effectively with teams and clients to deliver successful projects.'
            }
          ].map((feature, index) => (
            <div 
              key={feature.title}
              className="bg-gradient-to-br from-gray-800 to-gray-700 p-8 rounded-xl shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2 border border-gray-600/50 hover:border-purple-500/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">{feature.icon}</div>
              <h4 className="text-xl font-bold mb-3 text-white">{feature.title}</h4>
              <p className="text-gray-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;

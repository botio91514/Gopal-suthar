
import { ExternalLink, Github, Eye } from 'lucide-react';

const Portfolio = () => {
  const projects = [
    {
      title: 'Car Website - Rb motors ', 
      description: 'Built a responsive front-end for a car dealership site with car browsing, filtering, and location integration. Focused on clean UI/UX and implemented Google Maps and a contact form for better user interaction.',
      image: '/p1.png',
      technologies: ['Html', 'Css', 'Javascript', 'Bootstrap', 'Google Maps API', 'Contact Form 7'],
      github: '#',
      demo: 'https://rbmotorsanand.netlify.app/',
      category: 'Web Development'
    },
    {
      title: 'Gym Management Web App',
      description: 'A collaborative project management tool with real-time updates, team collaboration, and advanced filtering capabilities.',
      image: '/p2.png',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'JWT'],
      github: '#',
      demo: 'https://goldgympetlad.netlify.app/',
      category: 'Web Development'
    },
    {
      title: 'Travel Booking Website',
      description: 'Created a full-stack travel platform for booking trips, transport, and accommodations. Included user and admin dashboards to manage bookings, updates, and trip data.',
      image: '/p3.png',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind', 'JWT'],
      github: '#',
      demo: 'https://travel-booking-website.000webhostapp.com/',
      category: 'Web Development'
    },
    {
      title: 'E-commerce Website for price comparision ',
      description: 'A full-stack e-commerce platform for price comparison with admin dashboard for managing products and orders.',
      image: '/p4.png',
      technologies: ['React', 'Tailwind', 'nodejs', 'express', 'mongodb'],
      github: '#',
      demo: 'https://ecommerce-website.000webhostapp.com/',
      category: 'Web Development'
    },
    {
      title: 'Digital Marketing Website',
      description: 'A digital marketing website with a modern design and a clean user interface.',
      image: '/p5.png',
      technologies: ['React', 'Tailwind', 'googleapi'],
      github: '#',
      demo: 'https://gatistwam.netlify.app/',
      category: 'Web Development'
    },
    {
      title: 'Gym Trainer Portfolio',
      description: 'Elite trainer portfolio showcasing transformation stories, training highlights, and proven results. Includes client testimonials, gallery, and contact information for personal training and nutrition guidance.',
      image: '/gymtrainer.png',
      technologies: ['React', 'Tailwind', 'Fitness Portfolio', 'Gallery', 'Contact'],
      github: '#',
      demo: 'https://maulin-christian.netlify.app/',
      category: 'Portfolio'
    },
    {
      title: 'Sharable Notes (Next Gen Notes)',
      description: 'A modern notes application enabling real-time collaboration, sharing, and advanced organization features. Built for productivity and seamless teamwork.',
      image: '/sharablenotes.png',
      technologies: ['React', 'Node.js', 'Socket.io', 'MongoDB', 'Tailwind'],
      github: '#',
      demo: 'https://nextgennotes.netlify.app/',
      category: 'Web App'
    },
    {
      title: 'Prompt Quest (Prompt Engineering)',
      description: 'A platform for exploring, testing, and sharing AI prompts. Includes prompt templates, community sharing, and analytics for prompt effectiveness.',
      image: '/promptquest.png',
      technologies: ['React', 'Next.js', 'OpenAI API', 'Tailwind'],
      github: '#',
      demo: 'https://promptquestt.netlify.app/',
      category: 'AI Tools'
    },
    {
      title: 'Pet Shop Website',
      description: 'An e-commerce site for pet products featuring product browsing, secure checkout, and user reviews. Designed for a delightful shopping experience.',
      image: '/petshop.png',
      technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind'],
      github: '#',
      demo: 'https://petsspot1.netlify.app/',
      category: 'E-commerce'
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">Portfolio</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A showcase of my recent work and creative projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div 
              key={project.title}
              className="bg-gradient-to-br from-gray-800/50 to-gray-700/50 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-2 group border border-gray-600/50 hover:border-purple-500/50"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex space-x-4">
                    <a 
                      href={project.github}
                      className="p-3 bg-gray-800/80 backdrop-blur-sm rounded-full hover:bg-purple-600/80 transition-colors"
                    >
                      <Github size={20} className="text-white" />
                    </a>
                    <a 
                      href={project.demo}
                      className="p-3 bg-purple-600/80 backdrop-blur-sm rounded-full hover:bg-blue-600/80 transition-colors"
                    >
                      <ExternalLink size={20} className="text-white" />
                    </a>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2 py-1 bg-gray-700/50 text-gray-300 rounded text-xs border border-gray-600/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <a 
                    href={project.demo}
                    className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors"
                  >
                    <Eye size={16} />
                    <span className="text-sm font-medium">View Project</span>
                  </a>
                  <a 
                    href={project.github}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    <Github size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;

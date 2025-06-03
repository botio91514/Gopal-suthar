import { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission

    // Prepare data for Google Apps Script (URL-encoded)
    const formDataEncoded = new URLSearchParams();
    for (const key in formData) {
      formDataEncoded.append(key, formData[key as keyof typeof formData]);
    }

    try {
      // Send data to Google Apps Script web app
      const response = await fetch(
        'https://script.google.com/macros/s/AKfycbwlRtl5Y2G9FVYQvV0wDJHa2_z_n39kVXBWOqbrDGmYceHAFWSXU7Q2tkKsnPbA8GPm/exec', // Your Web App URL
        {
          method: 'POST',
          mode: 'no-cors', // Required for Google Apps Script web apps from frontend fetch
          cache: 'no-cache',
          headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: formDataEncoded,
        }
      );

      // Note: With mode: 'no-cors', response.ok will always be true, and we cannot read the response body.
      // Success is inferred if the fetch completes without a network error.

      console.log('Form submitted successfully (via fetch).');
      alert('Thank you for your message! I\'ll get back to you soon.');

      // Clear the form
      setFormData({ name: '', email: '', subject: '', message: '' });

    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error sending your message. Please try again later.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-purple-400" />,
      title: 'Email',
      value: 'rcperson4@gmail.com',
      link: 'mailto:rcperson4@gmail.com'
    },
    {
      icon: <Phone className="w-6 h-6 text-blue-400" />,
      title: 'Phone',
      value: '+91 9106611945',
      link: 'tel:+919106611945'
    },
    {
      icon: <MapPin className="w-6 h-6 text-pink-400" />,
      title: 'Location',
      value: 'Anand, Gujarat, India',
      link: '#'
    }
  ];

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-gray-800 to-gray-900">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text">Get In Touch</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can bring your ideas to life
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <div className="animate-slide-in-left">
            <h3 className="text-3xl font-bold mb-8 text-white">Let's Work Together</h3>
            <p className="text-gray-400 mb-8 text-lg leading-relaxed">
              I'm always excited to take on new challenges and collaborate on innovative projects. 
              Whether you need a website, mobile app, or just want to discuss your ideas, I'm here to help.
            </p>
            
            <div className="space-y-6 mb-8">
              {contactInfo.map((info) => (
                <a
                  key={info.title}
                  href={info.link}
                  className="flex items-center space-x-4 p-4 bg-gradient-to-br from-gray-700/50 to-gray-800/50 backdrop-blur-sm rounded-lg shadow-md hover:shadow-purple-500/20 transition-all duration-300 transform hover:-translate-y-1 border border-gray-600/50 hover:border-purple-500/50"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-600 to-gray-700 rounded-lg flex items-center justify-center">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{info.title}</p>
                    <p className="text-white font-semibold">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="flex space-x-4">
              <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-purple-500/25">
                <MessageCircle size={20} />
                <span>Schedule a Call</span>
              </button>
            </div>
          </div>

          <div className="animate-slide-in-right">
            <div className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 backdrop-blur-sm p-8 rounded-xl shadow-lg border border-gray-600/50">
              <h4 className="text-2xl font-bold mb-6 text-white">Send Message</h4>
              <form onSubmit={handleSubmit} className="space-y-6" method="POST" action="https://script.google.com/macros/s/AKfycbwlRtl5Y2G9FVYQvV0wDJHa2_z_n39kVXBWOqbrDGmYceHAFWSXU7Q2tkKsnPbA8GPm/exec">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                      placeholder="Your name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-white placeholder-gray-400"
                    placeholder="Project subject"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none text-white placeholder-gray-400"
                    placeholder="Tell me about your project..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 shadow-lg shadow-purple-500/25"
                >
                  <Send size={20} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

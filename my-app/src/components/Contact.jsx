import React, { useState, useRef } from 'react';
import { 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt, 
  FaPaperPlane, 
  FaLinkedin, 
  FaGithub,
  FaCheckCircle,
  FaSpinner
} from 'react-icons/fa';

export default function Contact() {
  const formRef = useRef();
  
  const [selectedSubject, setSelectedSubject] = useState('Full-Stack Dev');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null); // 'success' | 'error' | null

  const subjects = ['Full-Stack Dev', 'React / Front-End', 'Laravel / Node.js', 'Other Inquiry'];

  const contactCards = [
    {
      title: 'Direct Email',
      value: 'elhaddiouinouhaila@gmail.com',
      icon: <FaEnvelope className="text-purple-400" />,
      link: 'mailto:elhaddiouinouhaila@gmail.com'
    },
    {
      title: 'Phone Number',
      value: '+212 627-419601',
      icon: <FaPhone className="text-purple-400" />,
      link: 'tel:+212 627-419601'
    },
    {
      title: 'Current Location',
      value: 'Marrakech, Morocco',
      icon: <FaMapMarkerAlt className="text-purple-400" />,
      link: null
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatusMessage(null);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: selectedSubject,
          message: formData.message,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setLoading(false);
        setStatusMessage('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        throw new Error(data.error || 'Failed to send message');
      }
    } catch (err) {
      console.error('FAILED...', err);
      setLoading(false);
      setStatusMessage('error');
    }
  };

  return (
    <section id="contact" className="min-h-screen w-full relative z-10 flex items-center justify-center px-4 sm:px-8 lg:px-16 py-12 sm:py-20 text-white">
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        
        {/* 👈 1. Form Card */}
        <div className="lg:col-span-7 order-2 lg:order-1">
          <form 
            ref={formRef}
            onSubmit={handleSubmit}
            className="p-6 sm:p-8 md:p-10 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl space-y-6 hover:border-purple-500/40 transition-all duration-300"
          >
            <div className="border-b border-white/10 pb-4 mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Send a Direct Message
              </h3>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                Fill out the form below and I'll respond within 24 hours.
              </p>
            </div>

            {/* Notification Messages */}
            {statusMessage === 'success' && (
              <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-xs sm:text-sm flex items-center gap-2">
                <FaCheckCircle className="text-base flex-shrink-0" />
                <span>Message sent successfully! I'll get back to you soon.</span>
              </div>
            )}

            {statusMessage === 'error' && (
              <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs sm:text-sm">
                <span>Failed to send the message. Please try again or reach out directly via email.</span>
              </div>
            )}

            {/* Inputs Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase tracking-wider">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 uppercase tracking-wider">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300"
                />
              </div>
            </div>

            {/* Interactive Subject Chips */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-400 uppercase tracking-wider">Subject</label>
              <div className="flex flex-wrap gap-2 pt-1">
                {subjects.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSelectedSubject(sub)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all duration-300 border ${
                      selectedSubject === sub
                        ? 'bg-purple-500/20 border-purple-500 text-purple-300 shadow-[0_0_10px_rgba(168,85,247,0.3)]'
                        : 'bg-black/30 border-white/10 text-gray-400 hover:border-purple-500/40 hover:text-gray-200'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            {/* Message Box */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-gray-400 uppercase tracking-wider">Your Message</label>
              <textarea
                rows="4"
                required
                placeholder="Briefly describe your project or request..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all duration-300 resize-none"
              ></textarea>
            </div>

            {/* Action Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:text-white transition-all duration-300 flex items-center justify-center gap-2 text-sm shadow-lg hover:shadow-[0_0_25px_rgba(168,85,247,0.5)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <FaSpinner className="animate-spin text-base" />
                  <span>SENDING...</span>
                </>
              ) : (
                <>
                  <FaPaperPlane className="text-xs" />
                  <span>SEND MESSAGE</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* 👉 2. Info Grid */}
        <div className="lg:col-span-5 order-1 lg:order-2 space-y-8">
          
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Have an Idea? <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                Let’s Build It.
              </span>
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Available for freelance work and collaborations.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 gap-4">
            {contactCards.map((card, idx) => (
              <div 
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-between hover:border-purple-500/40 transition duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-lg group-hover:scale-110 transition duration-300">
                    {card.icon}
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-mono">{card.title}</div>
                    <div className="text-xs sm:text-sm font-semibold text-white mt-0.5">{card.value}</div>
                  </div>
                </div>
                {card.link && (
                  <a 
                    href={card.link} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="text-xs text-purple-400 font-mono opacity-0 group-hover:opacity-100 transition px-2.5 py-1 rounded-lg bg-purple-500/10 border border-purple-500/20"
                  >
                    Connect →
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Social Links Row */}
          <div className="pt-4 border-t border-white/10 flex items-center gap-4">
            <span className="text-xs text-gray-400 font-mono">SOCIALS:</span>
            <a
              href="https://www.linkedin.com/in/nouhaila-el-haddioui/"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500 hover:bg-purple-500/10 text-xs font-medium flex items-center gap-2 transition duration-300"
            >
              <FaLinkedin className="text-purple-400 text-sm" /> LinkedIn
            </a>
            <a
              href="https://github.com/Nouhailacodes"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-purple-500 hover:bg-purple-500/10 text-xs font-medium flex items-center gap-2 transition duration-300"
            >
              <FaGithub className="text-purple-400 text-sm" /> GitHub
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
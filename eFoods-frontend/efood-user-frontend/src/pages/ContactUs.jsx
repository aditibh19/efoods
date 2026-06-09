import React, { useState } from 'react';
import { motion } from 'framer-motion';

import UserNavBar from '../components/userNavBar';
import Footer from '../components/Footer';

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    error: false,
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setFormStatus({
      submitted: true,
      error: false,
      message: 'Thank you for your message! We will get back to you soon.',
    });

    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="relative bg-[#18230F] min-h-screen text-white py-0 overflow-hidden">
      <UserNavBar />

      {/* Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#1F7D53] blur-3xl transform translate-x-1/3 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#255F38] blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="container mx-auto px-4 md:px-8 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#1F7D53] to-[#255F38] bg-clip-text text-transparent py-10">
            Get In Touch
          </h1>
          <div className="h-1 w-24 bg-[#1F7D53] rounded-full mx-auto mt-4"></div>
          <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
            Have questions about our services? We'd love to hear from you!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CONTACT INFO (UNCHANGED) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="lg:col-span-1"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#27391C] to-[#18230F] shadow-xl border border-[#255F38]/20 h-full">
              <h2 className="text-2xl font-semibold mb-8 text-[#1F7D53]">Contact Information</h2>

              <div className="space-y-6">
                <p className="text-gray-300">📞 +94 76 123 4567</p>
                <p className="text-gray-300">📧 info@efoods.com</p>
                <p className="text-gray-300">📍 Colombo 05, Sri Lanka</p>
              </div>
            </div>
          </motion.div>

          {/* FORM */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#27391C] to-[#18230F] shadow-xl border border-[#255F38]/20">

              <h2 className="text-2xl font-semibold mb-8 text-[#1F7D53]">Send Us a Message</h2>

              {formStatus.submitted ? (
                <div className="p-4 rounded-lg bg-[#1F7D53]/20 border border-[#1F7D53] text-center">
                  <p>{formStatus.message}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <input
                    className="w-full mb-4 p-3 bg-[#18230F] border border-[#255F38]/30 rounded"
                    placeholder="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />

                  <input
                    className="w-full mb-4 p-3 bg-[#18230F] border border-[#255F38]/30 rounded"
                    placeholder="Email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />

                  <input
                    className="w-full mb-4 p-3 bg-[#18230F] border border-[#255F38]/30 rounded"
                    placeholder="Subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                  />

                  <textarea
                    className="w-full mb-4 p-3 bg-[#18230F] border border-[#255F38]/30 rounded"
                    placeholder="Message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                  />

                  <button className="px-6 py-3 bg-[#1F7D53] rounded">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* MAP SECTION (FIXED) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16"
        >
          <div className="rounded-2xl overflow-hidden shadow-xl border border-[#255F38]/20 h-80">

            <iframe
              title="eFoods Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.603686!2d79.773803!3d6.921837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593a0d0b0d0b%3A0x1c0b0b0b0b0b0b0b!2sColombo!5e0!3m2!1sen!2slk!4v1714360000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            ></iframe>

          </div>
        </motion.div>

      </div>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default ContactUs;
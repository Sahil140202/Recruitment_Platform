'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  
  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };
  
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  // Role data for the feature tabs
  const roles = [
    {
      title: "Employers",
      icon: "building",
      description: "Post jobs, set screening questions, and manage applicants with ease. Define custom commission structures and track recruiter performance.",
      features: ["Post & manage jobs", "Set screening questions", "Define commissions", "Review applicants"]
    },
    {
      title: "Recruiters",
      icon: "user-tie",
      description: "Access job listings, submit candidates, and track submission statuses in real-time. Get notified of new opportunities matching your expertise.",
      features: ["View available jobs", "Upload resumes", "Track submissions", "Get real-time updates"]
    }
  ];

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFeature((prev) => (prev + 1) % roles.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">SS</span>
                </div>
                <span className="ml-3 text-xl font-bold text-gray-800 dark:text-white">SourcingScreen</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#about" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">About Us</Link>
              <Link href="#how-it-works" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">How It Works</Link>
              <Link href="#why-choose-us" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">Why Choose Us</Link>
              <Link href="#testimonials" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">Testimonials</Link>
              <Link href="/login" className="bg-indigo-100 text-indigo-600 hover:bg-indigo-200 dark:bg-gray-700 dark:text-indigo-400 dark:hover:bg-gray-600 px-4 py-2 rounded-md font-medium text-sm">Log In</Link>
              <Link href="/register" className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-md font-medium text-sm">Sign Up</Link>
            </div>
            <div className="flex md:hidden items-center">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white dark:bg-gray-900 shadow-lg">
              <Link href="#about" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">About Us</Link>
              <Link href="#how-it-works" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">How It Works</Link>
              <Link href="#why-choose-us" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Why Choose Us</Link>
              <Link href="#testimonials" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Testimonials</Link>
              <Link href="/login" className="block px-3 py-2 text-base font-medium text-indigo-600 hover:bg-indigo-100 dark:text-indigo-400 dark:hover:bg-gray-700">Log In</Link>
              <Link href="/register" className="block px-3 py-2 text-base font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-md">Sign Up</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={fadeIn}
              className="text-center md:text-left"
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Streamline Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-blue-500">Recruitment</span> Process
              </h1>
              <p className="mt-6 text-xl text-gray-600 dark:text-gray-300">
                A comprehensive platform to manage recruitment vendors, streamline hiring workflows, and find the best talent efficiently.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center md:justify-start space-y-4 sm:space-y-0 sm:space-x-4">
                <Link href="/signup" className="px-8 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700 text-white font-medium rounded-md shadow-lg hover:shadow-xl transition duration-300 text-center">
                  Get Started
                </Link>
                <Link href="#how-it-works" className="px-8 py-3 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 font-medium rounded-md shadow-md hover:shadow-lg transition duration-300 border border-gray-200 dark:border-gray-700 text-center">
                  Learn More
                </Link>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full h-[400px] md:h-[450px] shadow-2xl rounded-lg overflow-hidden">
                <Image
                  src="/api/placeholder/800/600"
                  alt="SourcingScreen Dashboard Preview"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 dark:bg-gray-800/90 p-4 rounded-lg shadow-lg">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    <p className="text-sm text-gray-800 dark:text-gray-200 font-medium">12 New Applications Today</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg transform rotate-12">
                <span className="font-bold text-gray-900">NEW</span>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-300 dark:bg-indigo-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-300 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-pink-300 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-gray-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            <motion.div variants={fadeIn} className="p-6">
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">98%</p>
              <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">Client Satisfaction</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-6">
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">5K+</p>
              <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">Job Placements</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-6">
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">2K+</p>
              <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">Companies</p>
            </motion.div>
            <motion.div variants={fadeIn} className="p-6">
              <p className="text-4xl md:text-5xl font-bold text-indigo-600 dark:text-indigo-400">60%</p>
              <p className="mt-2 text-sm md:text-base text-gray-600 dark:text-gray-300">Time Saved</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              About SourcingScreen
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We're on a mission to transform the recruitment industry through technology and transparency.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <div className="relative w-full h-[400px] rounded-lg overflow-hidden shadow-lg">
                <Image
                  src="/api/placeholder/800/600"
                  alt="SourcingScreen Team"
                  fill
                  className="object-cover"
                />
              </div>
            </motion.div>
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Our Story</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Founded in 2023, SourcingScreen was born from the frustration experienced by both employers and recruiters in the traditional recruitment process. We identified key pain points including lack of transparency, delayed communications, and inefficient workflows.
              </p>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Our team of HR experts and software engineers collaborated to build a platform that bridges the gap between companies and recruitment agencies, creating a seamless ecosystem where both parties can thrive.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Our Vision</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">To revolutionize recruitment through technology and transparency.</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Our Values</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">Trust, Innovation, Efficiency, and Collaboration.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Role Features Section */}
      <section className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Tailored For Each Role
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our platform provides specific tools and features for employers and recruiters.
            </p>
          </motion.div>

          <div className="mt-12">
            {/* Feature tabs */}
            <div className="flex flex-wrap justify-center mb-8">
              {roles.map((role, index) => (
                <button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`m-2 px-6 py-3 rounded-full font-medium text-sm md:text-base transition-all duration-300 ${
                    activeFeature === index
                      ? 'bg-indigo-600 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <i className={`fas fa-${role.icon} mr-2`}></i>
                  {role.title}
                </button>
              ))}
            </div>

            {/* Feature content */}
            <motion.div 
              key={activeFeature}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="p-8 md:p-12">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    <i className={`fas fa-${roles[activeFeature].icon} text-indigo-600 dark:text-indigo-400 mr-3`}></i>
                    For {roles[activeFeature].title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">
                    {roles[activeFeature].description}
                  </p>
                  <ul className="space-y-4">
                    {roles[activeFeature].features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span className="ml-3 text-gray-600 dark:text-gray-300">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8">
                    <Link href="/signup" className="inline-flex items-center text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                      Learn more about {roles[activeFeature].title} features
                      <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                      </svg>
                    </Link>
                  </div>
                </div>
                <div className="bg-indigo-50 dark:bg-gray-700 p-6 flex items-center justify-center">
                  <div className="relative w-full h-64 md:h-full max-h-80">
                    <Image
                      src="/api/placeholder/600/400"
                      alt={`${roles[activeFeature].title} Dashboard`}
                      fill
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      
      {/* How It Works Section */}
      <section id="how-it-works" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              How SourcingScreen Works
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              A simple, efficient process that connects employers with top recruiters and candidates.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="relative"
          >
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-indigo-200 dark:bg-gray-700"></div>
            
            {/* Steps */}
            <div className="space-y-12 md:space-y-0">
              {/* Step 1 */}
              <motion.div variants={fadeIn} className="relative md:grid md:grid-cols-2 md:gap-8 md:items-center">
                <div className="md:col-start-1">
                  <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg md:mr-12">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-gray-600 flex items-center justify-center mb-4">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">1</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Employers Post Jobs</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Companies create detailed job listings with custom screening questions and commission structures.
                    </p>
                  </div>
                </div>
                <div className="hidden md:block md:col-start-2">
                  <div className="h-0 md:h-auto"></div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-800"></div>
                </div>
              </motion.div>

              {/* Step 2 */}
              <motion.div variants={fadeIn} className="relative md:grid md:grid-cols-2 md:gap-8 md:items-center">
                <div className="md:col-start-2">
                  <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg md:ml-12">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-gray-600 flex items-center justify-center mb-4">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">2</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Recruiters Submit Candidates</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Recruiters browse available positions and submit qualified candidates with detailed profiles.
                    </p>
                  </div>
                </div>
                <div className="hidden md:block md:col-start-1">
                  <div className="h-0 md:h-auto"></div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-800"></div>
                </div>
              </motion.div>

              {/* Step 3 */}
              <motion.div variants={fadeIn} className="relative md:grid md:grid-cols-2 md:gap-8 md:items-center">
                <div className="md:col-start-1">
                  <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg md:mr-12">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-gray-600 flex items-center justify-center mb-4">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">3</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Review and Selection</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Employers review submissions, shortlist candidates, and schedule interviews through the platform.
                    </p>
                  </div>
                </div>
                <div className="hidden md:block md:col-start-2">
                  <div className="h-0 md:h-auto"></div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-800"></div>
                </div>
              </motion.div>

              {/* Step 4 */}
              <motion.div variants={fadeIn} className="relative md:grid md:grid-cols-2 md:gap-8 md:items-center">
                <div className="md:col-start-2">
                  <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg md:ml-12">
                    <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-gray-600 flex items-center justify-center mb-4">
                      <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xl">4</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Hire and Reward</h3>
                    <p className="text-gray-600 dark:text-gray-300">
                      Once hired, recruiters earn their commission and the platform tracks success metrics for all parties.
                    </p>
                  </div>
                </div>
                <div className="hidden md:block md:col-start-1">
                  <div className="h-0 md:h-auto"></div>
                </div>
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-indigo-600 border-4 border-white dark:border-gray-800"></div>
                </div>
              </motion.div>
            </div>
          </motion.div>
          
          {/* Know More Button */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="flex justify-center mt-12"
          >
            <a 
              href="/howItWorks" 
              className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 shadow hover:shadow-lg"
            >
              <span>Know More</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="transition-transform duration-300 group-hover:transform group-hover:translate-x-1"
              >
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us Section */}
<section id="why-choose-us" className="py-16 bg-white dark:bg-gray-800">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={fadeIn}
      className="text-center mb-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
        Why Choose SourcingScreen
      </h2>
      <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
        See how we transform the traditional recruitment experience
      </p>
    </motion.div>

    <motion.div 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={staggerContainer}
      className="grid grid-cols-1 lg:grid-cols-3 gap-10"
    >
      {/* Comparison Cards */}
      <motion.div variants={fadeIn} className="col-span-1 lg:col-span-3 mb-8">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-gray-700 dark:to-gray-800 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-bold text-center text-indigo-600 dark:text-indigo-400 mb-8">
          SourcingScreen vs. Traditional Recruitment
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Time Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30">
                    <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-center text-gray-900 dark:text-white">Time to Fill</h4>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">SourcingScreen:</p>
                    <p className="ml-auto text-green-600 dark:text-green-400 font-medium">2-3 weeks</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">Traditional:</p>
                    <p className="ml-auto text-red-500 dark:text-red-400 font-medium">6-8 weeks</p>
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 bg-indigo-50 dark:bg-gray-700">
                <p className="text-sm text-center text-indigo-700 dark:text-indigo-300 font-medium">
                  60% faster hiring process
                </p>
              </div>
            </div>
            
            {/* Transparency Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30">
                    <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-center text-gray-900 dark:text-white">Transparency</h4>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">SourcingScreen:</p>
                    <p className="ml-auto text-green-600 dark:text-green-400 font-medium">Full visibility</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">Traditional:</p>
                    <p className="ml-auto text-red-500 dark:text-red-400 font-medium">Limited visibility</p>
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 bg-indigo-50 dark:bg-gray-700">
                <p className="text-sm text-center text-indigo-700 dark:text-indigo-300 font-medium">
                  Real-time status updates
                </p>
              </div>
            </div>
            
            {/* Cost Card */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-transform hover:scale-105">
              <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                <div className="flex items-center justify-center mb-4">
                  <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/30">
                    <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                  </div>
                </div>
                <h4 className="text-xl font-semibold text-center text-gray-900 dark:text-white">Cost Structure</h4>
              </div>
              <div className="p-5">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-green-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">SourcingScreen:</p>
                    <p className="ml-auto text-green-600 dark:text-green-400 font-medium">Transparent fees</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 rounded-full bg-red-500 mr-2"></div>
                    <p className="font-medium text-gray-900 dark:text-white">Traditional:</p>
                    <p className="ml-auto text-red-500 dark:text-red-400 font-medium">Hidden costs</p>
                  </div>
                </div>
              </div>
              <div className="px-5 py-3 bg-indigo-50 dark:bg-gray-700">
                <p className="text-sm text-center text-indigo-700 dark:text-indigo-300 font-medium">
                  25-40% cost savings
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      
      {/* Additional Benefits */}
      <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-t-4 border-indigo-500">
        <div className="flex items-center justify-center mb-6">
          <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/50">
            <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-4">Security & Compliance</h3>
        <ul className="space-y-3">
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">GDPR Compliant</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Data Encryption</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Regular Security Audits</span>
          </li>
        </ul>
      </motion.div>
      
      <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-t-4 border-indigo-500">
        <div className="flex items-center justify-center mb-6">
          <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/50">
            <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-4">Advanced Features</h3>
        <ul className="space-y-3">
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">AI-Powered Matching</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Custom Workflows</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Advanced Analytics</span>
          </li>
        </ul>
      </motion.div>
      
      <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border-t-4 border-indigo-500">
        <div className="flex items-center justify-center mb-6">
          <div className="p-3 rounded-full bg-indigo-100 dark:bg-indigo-900/50">
            <svg className="w-8 h-8 text-indigo-600 dark:text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
        </div>
        <h3 className="text-xl font-bold text-center text-gray-900 dark:text-white mb-4">Dedicated Support</h3>
        <ul className="space-y-3">
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">24/7 Customer Support</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Dedicated Account Manager</span>
          </li>
          <li className="flex items-center">
            <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span className="text-gray-700 dark:text-gray-300">Training & Onboarding</span>
          </li>
        </ul>
      </motion.div>
    </motion.div>
    
    
  </div>
</section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              What Our Users Say
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Hear from employers and recruiters who have transformed their hiring process.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Sarah Johnson</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">HR Director, TechCorp</p>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "SourcingScreen has reduced our time-to-hire by 60%. The platform's transparency and ease of use have made managing recruiters a breeze."
              </p>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Michael Chen</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Founder, Elite Recruiting</p>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "As a recruiter, SourcingScreen has opened doors to new clients I couldn't reach before. The automated updates and clear commission structures make my job easier."
              </p>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Emma Rodriguez</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">VP of Talent, GrowthCo</p>
                </div>
              </div>
              <div className="mb-4">
                <div className="flex text-yellow-400">
                  {[...Array(4)].map((_, i) => (
                    <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                    </svg>
                  ))}
                  <svg className="w-5 h-5 text-gray-300 dark:text-gray-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "The analytics and reporting features give us insights we never had before. We've improved our hiring process and reduced costs significantly."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Recruitment Process?
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
              Join thousands of companies and recruiters already using SourcingScreen to streamline their hiring process.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/signup" className="px-8 py-3 bg-white text-indigo-600 font-medium rounded-md shadow-lg hover:shadow-xl transition duration-300">
                Get Started for Free
              </Link>
              <Link href="/contact" className="px-8 py-3 bg-transparent text-white font-medium rounded-md border border-white hover:bg-white hover:bg-opacity-10 transition duration-300">
                Contact Sales
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">SS</span>
                </div>
                <span className="ml-3 text-xl font-bold">SourcingScreen</span>
              </div>
              <p className="text-gray-400 mb-6">
                Transforming recruitment through technology and transparency.
              </p>
              <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">X</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white">Features</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Pricing</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Case Studies</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Documentation</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2">
                <li><Link href="#" className="text-gray-400 hover:text-white">About</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Blog</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Careers</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Legal</h3>
              <ul className="space-y-2">
              <li><Link href="/privacyPolicy" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/termsAndConditions" className="text-gray-400 hover:text-white">Terms and Conditions</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">Cookie Policy</Link></li>
                <li><Link href="#" className="text-gray-400 hover:text-white">GDPR</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} SourcingScreen. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
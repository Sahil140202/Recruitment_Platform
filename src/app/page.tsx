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
    },
    {
      title: "Admin",
      icon: "shield-alt",
      description: "Full platform control with comprehensive management tools. Monitor activities, customize settings, and generate detailed reports.",
      features: ["Manage all users", "Customize platform", "Access analytics", "Generate reports"]
    },
    {
      title: "Support Team",
      icon: "headset",
      description: "Internal tools for operations and support roles. Help manage job posts, update statuses, and moderate content across the platform.",
      features: ["Manage content", "Update statuses", "Support users", "Moderate uploads"]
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
                  <span className="text-white font-bold text-lg">RH</span>
                </div>
                <span className="ml-3 text-xl font-bold text-gray-800 dark:text-white">RecruitHub</span>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">Features</Link>
              <Link href="#how-it-works" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">How It Works</Link>
              <Link href="#testimonials" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">Testimonials</Link>
              <Link href="#pricing" className="text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400 px-3 py-2 font-medium text-sm">Pricing</Link>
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
              <Link href="#features" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Features</Link>
              <Link href="#how-it-works" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">How It Works</Link>
              <Link href="#testimonials" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Testimonials</Link>
              <Link href="#pricing" className="block px-3 py-2 text-base font-medium text-gray-600 hover:text-indigo-600 dark:text-gray-300 dark:hover:text-indigo-400">Pricing</Link>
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
                  alt="RecruitHub Dashboard Preview"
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

      {/* Features Section */}
      <section id="features" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Tailored For Each Role in the Recruitment Process
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our platform provides specific tools and features for employers, recruiters, admins, and support teams.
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
      <section id="how-it-works" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              How RecruitHub Works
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
        </div>
      </section>

      {/* Testimonials */}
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
              Trusted by Companies and Recruiters
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              See what our users have to say about their experience with RecruitHub.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Testimonial 1 */}
            <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Sarah Johnson</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">HR Director at TechCorp</p>
                </div>
              </div>
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "RecruitHub has transformed our hiring process. We've reduced time-to-hire by 40% and the quality of candidates has improved significantly."
              </p>
            </motion.div>

            {/* Testimonial 2 */}
            <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Michael Chang</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Independent Recruiter</p>
                </div>
              </div>
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "As a recruiter, this platform has opened up new opportunities for me. The tracking features and transparent commission structure make my work so much more efficient."
              </p>
            </motion.div>

            {/* Testimonial 3 */}
            <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8">
              <div className="flex items-center mb-6">
                <div className="h-12 w-12 rounded-full bg-gray-200 dark:bg-gray-700"></div>
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900 dark:text-white">Priya Sharma</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Operations Manager</p>
                </div>
              </div>
              <div className="mb-4 flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="h-5 w-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                "The platform's admin tools make managing our entire recruitment process a breeze. The analytics and reporting features help us make data-driven decisions."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-16 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
              Simple, Transparent Pricing
            </h2>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Choose the plan that works best for your recruitment needs.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {/* Basic Plan */}
            <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden">
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Starter</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">Perfect for small businesses and independent recruiters.</p>
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">$49</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Up to 5 active jobs</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">10 recruiter connections</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Basic analytics</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Email support</span>
                  </li>
                </ul>
              </div>
              <div className="px-8 pb-8">
                <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md shadow transition duration-300">
                  Get Started
                </button>
              </div>
            </motion.div>

            {/* Pro Plan */}
            <motion.div 
              variants={fadeIn}
              className="bg-gradient-to-br from-indigo-600 to-blue-600 rounded-xl shadow-xl transform md:-translate-y-4 scale-105 overflow-hidden"
            >
              <div className="p-1">
                <div className="bg-white dark:bg-gray-800 rounded-lg p-8">
                  <div className="bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase px-3 py-1 rounded-full inline-block mb-4">
                    Most Popular
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Professional</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6">Ideal for growing companies and active recruiters.</p>
                  <div className="flex items-baseline mb-8">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">$99</span>
                    <span className="text-gray-500 dark:text-gray-400 ml-2">/month</span>
                  </div>
                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">Up to 20 active jobs</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">Unlimited recruiter connections</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">Advanced analytics & reporting</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">Priority support</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                      <span className="ml-3 text-gray-600 dark:text-gray-300">Custom screening questions</span>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="px-8 pb-8 bg-white dark:bg-gray-800">
                <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md shadow-lg transition duration-300">
                  Get Started
                </button>
              </div>
            </motion.div>

            {/* Enterprise Plan */}
            <motion.div variants={fadeIn} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg overflow-hidden">
              <div className="p-8">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Enterprise</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">For large organizations with complex recruitment needs.</p>
                <div className="flex items-baseline mb-8">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">$249</span>
                  <span className="text-gray-500 dark:text-gray-400 ml-2">/month</span>
                </div>
                <ul className="space-y-4 mb-8">
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Unlimited active jobs</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Unlimited recruiter connections</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Custom reporting & API access</span>
                  </li>
                  <li className="flex items-start">
                    <svg className="h-6 w-6 text-green-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="ml-3 text-gray-600 dark:text-gray-300">Dedicated account manager</span>
                  </li>
                </ul>
              </div>
              <div className="px-8 pb-8">
                <button className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md shadow transition duration-300">
                  Contact Sales
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Recruitment Process?
            </h2>
            <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
              Join thousands of companies and recruiters who are already benefiting from our platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <Link href="/signup" className="px-8 py-3 bg-white text-indigo-600 font-medium rounded-md shadow-lg hover:bg-gray-100 transition duration-300 text-center">
                Get Started Free
              </Link>
              <Link href="/demo" className="px-8 py-3 bg-transparent border-2 border-white text-white font-medium rounded-md hover:bg-white/10 transition duration-300 text-center">
                Request Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-blue-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">RH</span>
                </div>
                <span className="ml-3 text-xl font-bold">RecruitHub</span>
              </div>
              <p className="text-gray-400 mb-6">
                Streamlining recruitment vendor management for businesses of all sizes.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"></path>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                  </svg>
                </a>
                <a href="#" className="text-gray-400 hover:text-white">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd"></path>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Platform</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Features</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">How it works</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Pricing</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Company</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">About</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Blog</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-medium mb-4">Legal</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white">Privacy</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Terms</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">Security</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white">GDPR</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} RecruitHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
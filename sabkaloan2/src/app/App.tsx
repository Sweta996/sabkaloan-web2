import { useState, useRef } from 'react';
import { motion } from 'motion/react';

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
  });
  
  const [loanAmount, setLoanAmount] = useState(10000);
  
  // Refs for smooth scrolling
  const homeRef = useRef<HTMLElement>(null);
  const aboutRef = useRef<HTMLElement>(null);
  const productsRef = useRef<HTMLElement>(null);
  const contactRef = useRef<HTMLElement>(null);

  // Calculate EMI
  const calculateEMI = (amount: number) => {
    const monthlyBase = amount / 12;
    const interest = monthlyBase * 0.15;
    return Math.round(monthlyBase + interest);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', { ...formData, loanAmount, emi: calculateEMI(loanAmount) });
    alert('Thank you! We will check your loan offer shortly.');
    setFormData({ name: '', email: '', phone: '' });
    setLoanAmount(10000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  
  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };
  
  const scrollToSection = (ref: React.RefObject<HTMLElement>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Animation variants
  const fadeInUp = {
    initial: { opacity: 0, y: 60 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const fadeInLeft = {
    initial: { opacity: 0, x: -60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 }
  };

  const fadeInRight = {
    initial: { opacity: 0, x: 60 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.6 }
  };

  const stagger = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  // Wobble animation
  const wobble = {
    rotate: [0, -5, 5, -5, 5, 0],
    transition: {
      duration: 0.5,
      ease: "easeInOut"
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-100 via-gray-50 to-blue-50">
      {/* Large Rupee Symbols Background */}
      <motion.div 
        className="absolute text-[400px] font-extrabold opacity-[0.03] -z-20 select-none pointer-events-none"
        style={{ 
          color: 'var(--primary-blue)',
          top: '100px',
          right: '5%',
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        ₹
      </motion.div>
      
      <motion.div 
        className="absolute text-[500px] font-extrabold opacity-[0.04] -z-20 select-none pointer-events-none"
        style={{ 
          color: 'var(--accent-pink)',
          bottom: '10%',
          left: '3%',
        }}
        animate={{
          rotate: [360, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        ₹
      </motion.div>
      
      <motion.div 
        className="absolute text-[350px] font-extrabold opacity-[0.035] -z-20 select-none pointer-events-none"
        style={{ 
          color: 'var(--accent-purple)',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }}
        animate={{
          rotate: [0, -360],
          scale: [1, 1.15, 1],
          opacity: [0.035, 0.05, 0.035],
        }}
        transition={{
          duration: 45,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        ₹
      </motion.div>

      {/* Animated Background Blobs */}
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-15 -z-10 blur-[100px]"
        style={{ 
          background: 'linear-gradient(135deg, var(--accent-pink) 0%, var(--accent-purple) 100%)',
          top: '-150px',
          right: '-150px',
        }}
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, 120, 0],
          x: [0, 50, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        className="absolute w-[600px] h-[600px] rounded-full opacity-15 -z-10 blur-[100px]"
        style={{ 
          background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-orange) 100%)',
          bottom: '-150px',
          left: '-150px',
        }}
        animate={{
          scale: [1, 1.4, 1],
          rotate: [0, -120, 0],
          x: [0, -50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Navigation */}
      <motion.nav 
        className="sticky top-0 z-[1000] flex justify-between items-center px-[8%] py-5 bg-white/90 backdrop-blur-[15px] border-b-2 border-sky-200 shadow-lg shadow-sky-100/50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div 
          className="text-2xl font-extrabold bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 bg-clip-text text-transparent" 
          whileHover={{ scale: 1.1, rotate: [0, -5, 5, -5, 0] }}
          whileTap={{ scale: 0.95 }}
          transition={{ type: "spring", stiffness: 400 }}
        >
          SabkaLoan
        </motion.div>
        
        <ul className="flex gap-8 list-none">
          {[
            { name: 'Home', ref: homeRef },
            { name: 'About Us', ref: aboutRef },
            { name: 'Products', ref: productsRef },
            { name: 'Repay Loan', ref: null },
            { name: 'Contact Us', ref: contactRef }
          ].map((item, index) => (
            <motion.li 
              key={item.name}
              className="font-semibold cursor-pointer transition-colors duration-300 relative group" 
              style={{ color: 'var(--text-muted)' }}
              onClick={() => item.ref && scrollToSection(item.ref)}
              whileHover={{ 
                y: -3,
                scale: 1.05,
                color: 'var(--accent-purple)',
                ...wobble
              }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {item.name}
              <motion.span 
                className="absolute bottom-[-8px] left-0 w-0 h-[3px] rounded-full group-hover:w-full transition-all duration-300" 
                style={{ background: 'linear-gradient(90deg, var(--accent-pink) 0%, var(--accent-purple) 100%)' }} 
              />
            </motion.li>
          ))}
        </ul>

        <motion.button 
          className="px-6 py-3 rounded-xl font-bold text-white border-none cursor-pointer shadow-lg"
          style={{ background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-purple) 100%)' }}
          whileHover={{ 
            scale: 1.08,
            boxShadow: '0 15px 30px rgba(14, 165, 233, 0.4)',
            ...wobble
          }}
          whileTap={{ scale: 0.95 }}
        >
          Download App
        </motion.button>
      </motion.nav>

      {/* Hero Section */}
      <section ref={homeRef} className="flex items-center justify-between px-[8%] py-[100px] min-h-[80vh]">
        {/* Hero Content */}
        <motion.div 
          className="max-w-[50%]"
          initial="initial"
          animate="animate"
          variants={stagger}
        >
          <motion.h1 
            className="text-[56px] leading-[1.2] mb-5 font-extrabold" 
            style={{ color: 'var(--text-dark)' }}
            variants={fadeInLeft}
          >
            Sabka Loan{' '}
            <motion.span 
              className="px-3 py-1 inline-block rounded-xl" 
              style={{ 
                background: 'linear-gradient(120deg, #BAE6FD 0%, #FBCFE8 50%, #DDD6FE 100%)',
                color: 'var(--accent-purple)',
              }}
              animate={{
                scale: [1, 1.08, 1],
                rotate: [-2, 2, -2],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -8, 8, -8, 0],
                transition: { duration: 0.5 }
              }}
            >
              Aapki Sabhi
            </motion.span>
            {' '}Jaruraton ke Liye
          </motion.h1>
          
          <motion.p 
            className="text-lg mb-10" 
            style={{ color: 'var(--text-muted)' }}
            variants={fadeInLeft}
          >
            100% Digital Process. Disbursal in 30 Minutes. RBI Registered NBFC.
          </motion.p>

          <motion.div 
            className="flex gap-4"
            variants={fadeInLeft}
          >
            <motion.button 
              className="px-9 py-4 rounded-xl text-lg font-bold text-white border-none cursor-pointer shadow-xl"
              style={{ background: 'linear-gradient(135deg, var(--accent-pink) 0%, var(--accent-purple) 100%)' }}
              whileHover={{ 
                scale: 1.08,
                boxShadow: '0 20px 40px rgba(236, 72, 153, 0.5)',
                rotate: [0, -3, 3, -3, 0],
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              Apply Now
            </motion.button>
            <motion.button 
              className="px-9 py-4 rounded-xl text-lg font-bold cursor-pointer shadow-lg"
              style={{ 
                border: '3px solid var(--primary-blue)',
                color: 'var(--primary-blue)',
                backgroundColor: '#FFFFFF'
              }}
              whileHover={{ 
                scale: 1.08,
                backgroundColor: '#0EA5E9',
                color: '#FFFFFF',
                rotate: [0, 3, -3, 3, 0],
                boxShadow: '0 15px 30px rgba(14, 165, 233, 0.3)',
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              Check Eligibility
            </motion.button>
          </motion.div>

          {/* Floating Features */}
          <motion.div 
            className="flex gap-6 mt-12"
            variants={fadeInLeft}
          >
            {[
              { icon: '⚡', text: 'Instant Approval', color: 'from-yellow-400 to-orange-500' },
              { icon: '🔒', text: 'Secure & Safe', color: 'from-green-400 to-emerald-500' },
              { icon: '💰', text: 'Low Interest', color: 'from-blue-400 to-sky-500' }
            ].map((feature, index) => (
              <motion.div
                key={feature.text}
                className={`flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r ${feature.color} text-white shadow-lg`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1 + index * 0.2 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.1,
                  rotate: [0, -5, 5, -5, 0],
                  transition: { duration: 0.5 }
                }}
              >
                <motion.span 
                  className="text-2xl"
                  animate={{
                    rotate: [0, -10, 10, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    delay: index * 0.3
                  }}
                >
                  {feature.icon}
                </motion.span>
                <span className="font-bold">
                  {feature.text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Hero Form */}
        <motion.div 
          className="w-[400px] p-10 rounded-3xl shadow-2xl relative overflow-hidden border-2 border-sky-200"
          style={{ 
            background: 'linear-gradient(135deg, #FFFFFF 0%, #F0F9FF 100%)',
          }}
          variants={fadeInRight}
          initial="initial"
          animate="animate"
          whileHover={{ 
            scale: 1.02,
            rotate: [0, -1, 1, -1, 0],
            transition: { duration: 0.5 }
          }}
        >
          {/* Animated gradient overlay */}
          <motion.div
            className="absolute inset-0 opacity-10 -z-10"
            style={{
              background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-pink) 50%, var(--accent-purple) 100%)'
            }}
            animate={{
              scale: [1, 1.3, 1],
              rotate: [0, 360],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "linear"
            }}
          />

          <motion.h3 
            className="mb-6 bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent" 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{
              scale: 1.05,
              rotate: [0, -2, 2, -2, 0],
              transition: { duration: 0.5 }
            }}
          >
            Check Loan Offer
          </motion.h3>

          <form onSubmit={handleSubmit}>
            <motion.input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded-xl border-2 transition-all duration-300"
              style={{ 
                background: 'var(--light-blue)',
                border: '2px solid #BAE6FD'
              }}
              whileFocus={{ 
                scale: 1.02,
                borderColor: 'var(--primary-blue)',
                boxShadow: '0 0 0 4px rgba(14, 165, 233, 0.2)',
                rotate: [0, -1, 1, 0],
                transition: { duration: 0.3 }
              }}
              required
            />
            <motion.input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded-xl border-2 transition-all duration-300"
              style={{ 
                background: 'var(--light-blue)',
                border: '2px solid #BAE6FD'
              }}
              whileFocus={{ 
                scale: 1.02,
                borderColor: 'var(--accent-purple)',
                boxShadow: '0 0 0 4px rgba(139, 92, 246, 0.2)',
                rotate: [0, -1, 1, 0],
                transition: { duration: 0.3 }
              }}
              required
            />
            <motion.input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-3 mb-4 rounded-xl border-2 transition-all duration-300"
              style={{ 
                background: 'var(--light-blue)',
                border: '2px solid #BAE6FD'
              }}
              whileFocus={{ 
                scale: 1.02,
                borderColor: 'var(--accent-pink)',
                boxShadow: '0 0 0 4px rgba(236, 72, 153, 0.2)',
                rotate: [0, -1, 1, 0],
                transition: { duration: 0.3 }
              }}
              required
            />
            
            {/* Loan Amount Slider with EMI Display */}
            <motion.div 
              className="mb-4 p-5 rounded-xl border-2 border-purple-200"
              style={{ background: 'linear-gradient(135deg, #E0F2FE 0%, #F3E8FF 100%)' }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              whileHover={{
                scale: 1.02,
                borderColor: 'var(--accent-purple)',
                transition: { duration: 0.3 }
              }}
            >
              <label className="block mb-3 font-bold" style={{ color: 'var(--text-dark)' }}>
                Loan Amount: 
                <motion.span 
                  className="ml-2 bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent"
                  key={loanAmount}
                  initial={{ scale: 1.5, rotate: -10 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 500 }}
                >
                  {formatAmount(loanAmount)}
                </motion.span>
              </label>
              <input
                type="range"
                min="1000"
                max="100000"
                step="1000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full h-3 rounded-lg appearance-none cursor-pointer slider-thumb"
                style={{
                  background: `linear-gradient(to right, #0EA5E9 0%, #8B5CF6 ${((loanAmount - 1000) / (100000 - 1000)) * 100}%, #E2E8F0 ${((loanAmount - 1000) / (100000 - 1000)) * 100}%, #E2E8F0 100%)`
                }}
              />
              
              {/* EMI Result */}
              <motion.div 
                className="mt-5 p-4 rounded-xl text-center shadow-xl"
                style={{ 
                  background: 'linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 50%, #EC4899 100%)',
                  color: 'white'
                }}
                animate={{
                  boxShadow: [
                    '0 0 30px rgba(14, 165, 233, 0.4)',
                    '0 0 40px rgba(236, 72, 153, 0.4)',
                    '0 0 30px rgba(139, 92, 246, 0.4)',
                    '0 0 30px rgba(14, 165, 233, 0.4)',
                  ]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                whileHover={{
                  scale: 1.05,
                  rotate: [0, -2, 2, -2, 0],
                  transition: { duration: 0.5 }
                }}
              >
                <motion.div 
                  className="text-sm opacity-90 mb-1 font-semibold"
                  animate={{
                    scale: [1, 1.05, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                >
                  Monthly EMI
                </motion.div>
                <motion.div 
                  className="text-3xl font-extrabold"
                  key={calculateEMI(loanAmount)}
                  initial={{ scale: 1.5, opacity: 0, rotate: -15 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 10 }}
                >
                  {formatAmount(calculateEMI(loanAmount))}
                </motion.div>
              </motion.div>
            </motion.div>
            
            <motion.button
              type="submit"
              className="w-full py-4 mt-2.5 rounded-xl text-white border-none font-bold cursor-pointer shadow-xl"
              style={{ background: 'linear-gradient(135deg, var(--primary-blue) 0%, var(--accent-purple) 100%)' }}
              whileHover={{ 
                scale: 1.03,
                boxShadow: '0 15px 35px rgba(14, 165, 233, 0.4)',
                rotate: [0, -2, 2, -2, 0],
                transition: { duration: 0.5 }
              }}
              whileTap={{ scale: 0.97 }}
            >
              Check Offer
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="px-[8%] py-20 bg-gradient-to-br from-purple-50 via-pink-50 to-sky-50">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <motion.h2 
            className="text-4xl font-extrabold mb-4" 
            style={{ color: 'var(--text-dark)' }}
            whileHover={{
              scale: 1.05,
              rotate: [0, -2, 2, -2, 0],
              transition: { duration: 0.5 }
            }}
          >
            Why Choose <span className="bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">SabkaLoan</span>?
          </motion.h2>
          <p className="text-lg mb-12" style={{ color: 'var(--text-muted)' }}>
            India's most trusted digital lending platform
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: '🚀',
                title: 'Lightning Fast',
                description: 'Get your loan approved and disbursed in just 30 minutes',
                gradient: 'from-orange-400 to-pink-500'
              },
              {
                icon: '🛡️',
                title: 'RBI Registered',
                description: 'Fully compliant and regulated by Reserve Bank of India',
                gradient: 'from-green-400 to-emerald-500'
              },
              {
                icon: '📱',
                title: '100% Digital',
                description: 'Complete the entire process from your mobile device',
                gradient: 'from-blue-400 to-purple-500'
              }
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="p-8 rounded-3xl bg-white shadow-xl border-2 border-transparent hover:border-purple-300"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ 
                  y: -15,
                  boxShadow: '0 25px 50px rgba(139, 92, 246, 0.3)',
                  rotate: [0, -3, 3, -3, 0],
                  transition: { duration: 0.5 }
                }}
              >
                <motion.div 
                  className={`text-7xl mb-6 bg-gradient-to-r ${item.gradient} p-4 rounded-2xl w-fit mx-auto`}
                  animate={{ 
                    rotate: [0, -10, 10, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.5
                  }}
                  whileHover={{
                    rotate: [0, -15, 15, -15, 0],
                    scale: 1.2,
                    transition: { duration: 0.5 }
                  }}
                >
                  {item.icon}
                </motion.div>
                <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-sky-500 to-purple-500 bg-clip-text text-transparent">
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-muted)' }}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Products Section */}
      <section ref={productsRef} className="px-[8%] py-20">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <motion.h2 
            className="text-4xl font-extrabold mb-4" 
            style={{ color: 'var(--text-dark)' }}
            whileHover={{
              scale: 1.05,
              rotate: [0, 2, -2, 2, 0],
              transition: { duration: 0.5 }
            }}
          >
            Our <span className="bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">Loan Products</span>
          </motion.h2>
          <p className="text-lg" style={{ color: 'var(--text-muted)' }}>
            Flexible solutions for every need
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {[
            {
              name: 'Personal Loan',
              amount: '₹1,000 - ₹1,00,000',
              rate: '15% p.a.',
              gradient: 'from-sky-400 to-blue-500',
              borderGradient: 'from-sky-500 to-blue-600'
            },
            {
              name: 'Business Loan',
              amount: '₹10,000 - ₹5,00,000',
              rate: '18% p.a.',
              gradient: 'from-pink-400 to-purple-500',
              borderGradient: 'from-pink-500 to-purple-600'
            }
          ].map((product, index) => (
            <motion.div
              key={product.name}
              className={`p-8 rounded-3xl bg-white shadow-xl border-4 bg-gradient-to-br ${product.borderGradient} p-[4px]`}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.08,
                boxShadow: `0 25px 50px ${index === 0 ? 'rgba(14, 165, 233, 0.3)' : 'rgba(236, 72, 153, 0.3)'}`,
                rotate: [0, -2, 2, -2, 0],
                transition: { duration: 0.5 }
              }}
            >
              <div className="bg-white rounded-2xl p-8">
                <motion.h3 
                  className={`text-3xl font-bold mb-6 bg-gradient-to-r ${product.gradient} bg-clip-text text-transparent`}
                  whileHover={{
                    scale: 1.1,
                    rotate: [0, -3, 3, -3, 0],
                    transition: { duration: 0.5 }
                  }}
                >
                  {product.name}
                </motion.h3>
                <div className="space-y-3">
                  <p className="flex justify-between text-lg">
                    <span style={{ color: 'var(--text-muted)' }}>Amount:</span>
                    <span className="font-bold" style={{ color: 'var(--text-dark)' }}>{product.amount}</span>
                  </p>
                  <p className="flex justify-between text-lg">
                    <span style={{ color: 'var(--text-muted)' }}>Interest Rate:</span>
                    <span className="font-bold" style={{ color: 'var(--text-dark)' }}>{product.rate}</span>
                  </p>
                </div>
                <motion.button
                  className={`w-full mt-6 py-3 rounded-xl text-white font-bold shadow-lg bg-gradient-to-r ${product.gradient}`}
                  whileHover={{ 
                    scale: 1.05,
                    rotate: [0, -2, 2, -2, 0],
                    transition: { duration: 0.5 }
                  }}
                  whileTap={{ scale: 0.98 }}
                >
                  Apply Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="px-[8%] py-20 bg-gradient-to-br from-sky-500 via-purple-500 to-pink-500 text-white relative overflow-hidden">
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto relative z-10"
        >
          <motion.h2 
            className="text-5xl font-extrabold mb-6"
            whileHover={{
              scale: 1.05,
              rotate: [0, -2, 2, -2, 0],
              transition: { duration: 0.5 }
            }}
          >
            Ready to Get Started?
          </motion.h2>
          <p className="text-xl mb-10 opacity-95">
            Join thousands of satisfied customers and get your loan in minutes
          </p>
          <motion.button
            className="px-14 py-5 bg-white rounded-2xl text-xl font-bold shadow-2xl"
            style={{ color: 'var(--accent-purple)' }}
            whileHover={{ 
              scale: 1.15,
              boxShadow: '0 30px 60px rgba(255, 255, 255, 0.4)',
              rotate: [0, -5, 5, -5, 0],
              transition: { duration: 0.5 }
            }}
            whileTap={{ scale: 0.95 }}
            animate={{
              y: [0, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            Apply for Loan Now
          </motion.button>
        </motion.div>
      </section>

      {/* Custom styles for range slider */}
      <style>{`
        .slider-thumb::-webkit-slider-thumb {
          appearance: none;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 100%);
          cursor: pointer;
          box-shadow: 0 3px 15px rgba(14, 165, 233, 0.6);
          transition: all 0.3s ease;
        }
        
        .slider-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.3) rotate(180deg);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.8);
        }
        
        .slider-thumb::-moz-range-thumb {
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background: linear-gradient(135deg, #0EA5E9 0%, #8B5CF6 100%);
          cursor: pointer;
          box-shadow: 0 3px 15px rgba(14, 165, 233, 0.6);
          transition: all 0.3s ease;
          border: none;
        }
        
        .slider-thumb::-moz-range-thumb:hover {
          transform: scale(1.3) rotate(180deg);
          box-shadow: 0 6px 20px rgba(139, 92, 246, 0.8);
        }
      `}</style>
    </div>
  );
}
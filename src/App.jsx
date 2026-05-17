import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  ArrowRight,
  PlayCircle,
  BookOpen,
  MonitorPlay,
  BrainCircuit,
  Trophy
} from "lucide-react"

function App() {
  const [scrollY, setScrollY] = useState(0)

useEffect(() => {

  const handleScroll = () => {
    setScrollY(window.scrollY)
  }

  window.addEventListener("scroll", handleScroll)

  return () => window.removeEventListener("scroll", handleScroll)

}, [])
  return (

    <div className="bg-[#05010D] min-h-screen text-white overflow-hidden relative">

      {/* Background Glow */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-purple-600/30 blur-[140px] rounded-full"></div>

      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-pink-500/20 blur-[140px] rounded-full"></div>



      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-black/20 border-b border-white/10">

        <nav className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">

          <motion.h1
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent"
          >
            LearnHub
          </motion.h1>


          <div className="hidden md:flex items-center gap-10 text-zinc-400">

            <a href="#" className="hover:text-white duration-300">
              Home
            </a>

            <a href="#" className="hover:text-white duration-300">
              Courses
            </a>

            <a href="#" className="hover:text-white duration-300">
              Features
            </a>

            <a href="#" className="hover:text-white duration-300">
              Contact
            </a>

          </div>


          <div className="flex items-center gap-4">

  {/* Login Button */}
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="border border-purple-500/30 bg-white/5 px-6 py-3 rounded-full hover:bg-white/10 duration-300"
  >
    Login
  </motion.button>

  {/* Register Button */}
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full shadow-lg shadow-purple-500/30"
  >
    Register
  </motion.button>

</div>

        </nav>

      </header>



      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 pt-44 pb-28 grid lg:grid-cols-2 gap-20 items-center">


        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="inline-flex items-center gap-3 border border-purple-500/20 bg-white/5 backdrop-blur-xl px-5 py-3 rounded-full">

            <span className="w-2 h-2 rounded-full bg-purple-400"></span>

            <p className="text-purple-200 text-sm tracking-[3px] uppercase">
              Future Of Learning
            </p>

          </div>


          <h1 className="text-7xl md:text-[90px] font-black leading-[0.95] tracking-[-4px] mt-10">

            Learn <br />

            <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-violet-300 bg-clip-text text-transparent">
              Beyond
            </span>

            <br />

            Limits.

          </h1>


          <p className="text-zinc-400 text-xl leading-9 mt-10 max-w-2xl">
            Experience premium online education with modern courses,
            AI powered learning and cinematic user experience.
          </p>



          <div className="flex flex-wrap gap-5 mt-12">

            <motion.button
              whileHover={{
                scale: 1.05,
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-500 to-pink-500 px-8 py-5 rounded-full text-lg font-medium flex items-center gap-3 shadow-[0_0_50px_rgba(168,85,247,0.5)]"
            >

              Explore Courses

              <ArrowRight size={20} />

            </motion.button>



            <motion.button
              whileHover={{
                scale: 1.05,
                y: -3
              }}
              whileTap={{ scale: 0.95 }}
              className="border border-purple-500/20 bg-white/5 backdrop-blur-xl px-8 py-5 rounded-full text-lg flex items-center gap-3"
            >

              <PlayCircle size={22} />

              Watch Demo

            </motion.button>

          </div>



          {/* Stats */}
          <div className="flex gap-14 mt-16 flex-wrap">

            <div>

              <h2 className="text-5xl font-bold text-purple-300">
                10K+
              </h2>

              <p className="text-zinc-500 mt-3">
                Active Students
              </p>

            </div>


            <div>

              <h2 className="text-5xl font-bold text-pink-300">
                120+
              </h2>

              <p className="text-zinc-500 mt-3">
                Premium Courses
              </p>

            </div>


            <div>

              <h2 className="text-5xl font-bold text-violet-300">
                4.9
              </h2>

              <p className="text-zinc-500 mt-3">
                Ratings
              </p>

            </div>

          </div>

        </motion.div>





        {/* Right Card */}
        {/* Right Card */}
<motion.div
  initial={{
    opacity: 0,
    scale: 0.9
  }}
  animate={{
    opacity: 1,
    scale: 1,
    y: [0, -15, 0]
  }}
  transition={{
    duration: 5,
    repeat: Infinity,
    ease: "easeInOut"
  }}
  style={{
    transform: `translateY(${scrollY * 0.05}px)`
  }}
  className="relative"
>

          <div className="bg-white/5 border border-purple-500/20 backdrop-blur-2xl rounded-[40px] p-8 shadow-[0_0_100px_rgba(168,85,247,0.2)]">

            <div className="flex items-center justify-between mb-10">

              <div>

                <p className="text-zinc-500 text-sm">
                  Dashboard Preview
                </p>

                <h2 className="text-3xl font-bold mt-2">
                  Student Analytics
                </h2>

              </div>


              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>

            </div>



            {/* Graph */}
            <div className="bg-black/30 rounded-3xl p-6 border border-purple-500/10">

              <div className="flex items-end gap-4 h-48">

                {[90, 130, 200, 140, 220].map((height, i) => (

                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height }}
                    transition={{
                      duration: 1,
                      delay: i * 0.2
                    }}
                    className="bg-gradient-to-t from-purple-500 to-pink-500 rounded-xl w-12"
                    style={{ height }}
                  />

                ))}

              </div>

            </div>



            {/* Cards */}
            <div className="grid grid-cols-2 gap-5 mt-6">

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.03
                }}
                className="bg-white/5 border border-purple-500/10 rounded-3xl p-5"
              >

                <h3 className="text-2xl font-semibold">
                  React
                </h3>

                <p className="text-zinc-500 mt-2">
                  Development
                </p>

              </motion.div>



              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.03
                }}
                className="bg-white/5 border border-pink-500/10 rounded-3xl p-5"
              >

                <h3 className="text-2xl font-semibold">
                  AI
                </h3>

                <p className="text-zinc-500 mt-2">
                  Automation
                </p>

              </motion.div>

            </div>

          </div>

        </motion.div>

      </section>



      {/* Features Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-8 py-28">

        <motion.div
  initial={{ opacity: 0, y: 80 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  viewport={{ once: true }}
  className="text-center relative"
>

  {/* Small Heading */}
  <motion.p
    initial={{ opacity: 0, letterSpacing: "0px" }}
    whileInView={{
      opacity: 1,
      letterSpacing: "5px"
    }}
    transition={{ duration: 1 }}
    className="text-purple-300 uppercase text-sm"
  >
    Why Choose Us
  </motion.p>


  {/* Main Heading */}
  <motion.h2
    initial={{
      opacity: 0,
      scale: 0.8
    }}
    whileInView={{
      opacity: 1,
      scale: 1,
      y: [0, -10, 0]
    }}
    transition={{
      duration: 1.5,
      y: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }}
    className="text-6xl md:text-7xl font-black leading-tight mt-6 tracking-[-3px]"
  >

    <span className="block text-white">
      Designed For
    </span>

    <span className="bg-gradient-to-r from-purple-300 via-pink-300 to-violet-300 bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient">
      Modern Learning
    </span>

  </motion.h2>

</motion.div>



        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">


          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03
            }}
            className="bg-white/5 border border-purple-500/10 backdrop-blur-2xl rounded-[35px] p-8"
          >

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">

              <BookOpen size={30} />

            </div>

            <h3 className="text-3xl font-bold mt-8">
              Premium Courses
            </h3>

            <p className="text-zinc-400 leading-9 mt-5 text-lg">
              Industry-ready courses designed for modern students.
            </p>

          </motion.div>




          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03
            }}
            className="bg-white/5 border border-purple-500/10 backdrop-blur-2xl rounded-[35px] p-8"
          >

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-fuchsia-500 to-purple-500 flex items-center justify-center">

              <MonitorPlay size={30} />

            </div>

            <h3 className="text-3xl font-bold mt-8">
              Live Classes
            </h3>

            <p className="text-zinc-400 leading-9 mt-5 text-lg">
              Interactive live sessions with expert mentors.
            </p>

          </motion.div>




          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03
            }}
            className="bg-white/5 border border-purple-500/10 backdrop-blur-2xl rounded-[35px] p-8"
          >

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">

              <BrainCircuit size={30} />

            </div>

            <h3 className="text-3xl font-bold mt-8">
              AI Learning
            </h3>

            <p className="text-zinc-400 leading-9 mt-5 text-lg">
              Learn AI and future-ready technologies easily.
            </p>

          </motion.div>




          <motion.div
            whileHover={{
              y: -10,
              scale: 1.03
            }}
            className="bg-white/5 border border-purple-500/10 backdrop-blur-2xl rounded-[35px] p-8"
          >

            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center">

              <Trophy size={30} />

            </div>

            <h3 className="text-3xl font-bold mt-8">
              Certifications
            </h3>

            <p className="text-zinc-400 leading-9 mt-5 text-lg">
              Earn certificates and showcase your skills.
            </p>

          </motion.div>

        </div>

      </section>
      {/* Courses Section */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-28">

  {/* Heading */}
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="flex flex-col md:flex-row md:items-end md:justify-between gap-10"
  >

    <div>

      <p className="text-purple-300 uppercase tracking-[5px] text-sm">
        Popular Courses
      </p>

      <h2 className="text-6xl md:text-7xl font-black leading-tight tracking-[-3px] mt-6">
        Learn From <br /> Industry Experts
      </h2>

    </div>


    <motion.button
      whileHover={{
        scale: 1.05,
        y: -3
      }}
      className="border border-purple-500/20 bg-white/5 px-7 py-4 rounded-full hover:bg-white/10 duration-300"
    >
      View All Courses
    </motion.button>

  </motion.div>



  {/* Cards */}
  <div className="grid lg:grid-cols-3 gap-8 mt-20">


    {/* Card 1 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.02
      }}
      className="group bg-white/5 border border-purple-500/10 rounded-[40px] overflow-hidden backdrop-blur-2xl hover:border-purple-500/30 duration-500"
    >

      <div className="h-64 bg-gradient-to-br from-purple-600 via-violet-500 to-pink-500 relative overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity
          }}
          className="absolute inset-0 bg-black/10"
        />

      </div>


      <div className="p-8">

        <div className="flex items-center gap-2 text-yellow-400">

          ⭐ ⭐ ⭐ ⭐ ⭐

          <span className="text-zinc-400 ml-2">
            5.0 Rating
          </span>

        </div>


        <h3 className="text-4xl font-black mt-6">
          React Masterclass
        </h3>

        <p className="text-zinc-400 leading-9 mt-5 text-lg">
          Learn React from beginner to advanced with real projects and animations.
        </p>


        <div className="flex items-center justify-between mt-10">

          <div>

            <h4 className="text-4xl font-bold">
              ₹4,999
            </h4>

            <p className="text-zinc-500 mt-2">
              Lifetime Access
            </p>

          </div>


          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 rounded-full shadow-lg shadow-purple-500/30"
          >
            Enroll
          </motion.button>

        </div>

      </div>

    </motion.div>





    {/* Card 2 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.02
      }}
      className="group bg-white/5 border border-purple-500/10 rounded-[40px] overflow-hidden backdrop-blur-2xl hover:border-purple-500/30 duration-500"
    >

      <div className="h-64 bg-gradient-to-br from-fuchsia-500 via-purple-500 to-violet-600 relative overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity
          }}
          className="absolute inset-0 bg-black/10"
        />

      </div>


      <div className="p-8">

        <div className="flex items-center gap-2 text-yellow-400">

          ⭐ ⭐ ⭐ ⭐ ⭐

          <span className="text-zinc-400 ml-2">
            4.9 Rating
          </span>

        </div>


        <h3 className="text-4xl font-black mt-6">
          AI & Automation
        </h3>

        <p className="text-zinc-400 leading-9 mt-5 text-lg">
          Master ChatGPT, AI tools and automation workflows professionally.
        </p>


        <div className="flex items-center justify-between mt-10">

          <div>

            <h4 className="text-4xl font-bold">
              ₹5,999
            </h4>

            <p className="text-zinc-500 mt-2">
              Premium Access
            </p>

          </div>


          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 rounded-full shadow-lg shadow-purple-500/30"
          >
            Enroll
          </motion.button>

        </div>

      </div>

    </motion.div>





    {/* Card 3 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.02
      }}
      className="group bg-white/5 border border-purple-500/10 rounded-[40px] overflow-hidden backdrop-blur-2xl hover:border-purple-500/30 duration-500"
    >

      <div className="h-64 bg-gradient-to-br from-violet-600 via-purple-500 to-pink-500 relative overflow-hidden">

        <motion.div
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 6,
            repeat: Infinity
          }}
          className="absolute inset-0 bg-black/10"
        />

      </div>


      <div className="p-8">

        <div className="flex items-center gap-2 text-yellow-400">

          ⭐ ⭐ ⭐ ⭐ ⭐

          <span className="text-zinc-400 ml-2">
            5.0 Rating
          </span>

        </div>


        <h3 className="text-4xl font-black mt-6">
          Full Stack Dev
        </h3>

        <p className="text-zinc-400 leading-9 mt-5 text-lg">
          Build modern web applications using MERN stack technologies.
        </p>


        <div className="flex items-center justify-between mt-10">

          <div>

            <h4 className="text-4xl font-bold">
              ₹6,999
            </h4>

            <p className="text-zinc-500 mt-2">
              Pro Access
            </p>

          </div>


          <motion.button
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
            className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 rounded-full shadow-lg shadow-purple-500/30"
          >
            Enroll
          </motion.button>

        </div>

      </div>

    </motion.div>

  </div>

</section>
{/* Testimonials Section */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-28">

  {/* Heading */}
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="text-center"
  >

    <p className="text-purple-300 uppercase tracking-[5px] text-sm">
      Student Reviews
    </p>

    <h2 className="text-6xl md:text-7xl font-black leading-tight tracking-[-3px] mt-6">
      Loved By <br /> Thousands
    </h2>

  </motion.div>



  {/* Cards */}
  <div className="grid lg:grid-cols-3 gap-8 mt-20">


    {/* Card 1 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      className="relative overflow-hidden bg-white/5 border border-purple-500/10 rounded-[40px] p-8 backdrop-blur-2xl"
    >

      <div className="absolute top-[-50px] right-[-50px] w-40 h-40 bg-purple-500/10 blur-[80px] rounded-full"></div>

      <div className="relative z-10">

        <div className="flex items-center gap-1 text-yellow-400 text-xl">
          ⭐ ⭐ ⭐ ⭐ ⭐
        </div>

        <p className="text-zinc-300 leading-9 mt-8 text-lg">
          LearnHub completely changed my learning experience.
          The UI feels premium and the courses are easy to understand.
        </p>


        <div className="flex items-center gap-4 mt-10">

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>

          <div>

            <h3 className="text-2xl font-bold">
              Riya Sharma
            </h3>

            <p className="text-zinc-500 mt-1">
              Frontend Developer
            </p>

          </div>

        </div>

      </div>

    </motion.div>





    {/* Card 2 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      className="relative overflow-hidden bg-white/5 border border-purple-500/10 rounded-[40px] p-8 backdrop-blur-2xl"
    >

      <div className="absolute bottom-[-50px] left-[-50px] w-40 h-40 bg-pink-500/10 blur-[80px] rounded-full"></div>

      <div className="relative z-10">

        <div className="flex items-center gap-1 text-yellow-400 text-xl">
          ⭐ ⭐ ⭐ ⭐ ⭐
        </div>

        <p className="text-zinc-300 leading-9 mt-8 text-lg">
          The animations, design and premium dashboard made this
          platform look world-class. Loved the experience.
        </p>


        <div className="flex items-center gap-4 mt-10">

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500"></div>

          <div>

            <h3 className="text-2xl font-bold">
              Aman Verma
            </h3>

            <p className="text-zinc-500 mt-1">
              Full Stack Developer
            </p>

          </div>

        </div>

      </div>

    </motion.div>





    {/* Card 3 */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      className="relative overflow-hidden bg-white/5 border border-purple-500/10 rounded-[40px] p-8 backdrop-blur-2xl"
    >

      <div className="absolute top-[-50px] left-[-50px] w-40 h-40 bg-violet-500/10 blur-[80px] rounded-full"></div>

      <div className="relative z-10">

        <div className="flex items-center gap-1 text-yellow-400 text-xl">
          ⭐ ⭐ ⭐ ⭐ ⭐
        </div>

        <p className="text-zinc-300 leading-9 mt-8 text-lg">
          Best platform for learning AI and development.
          The cinematic animations make it feel truly modern.
        </p>


        <div className="flex items-center gap-4 mt-10">

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500"></div>

          <div>

            <h3 className="text-2xl font-bold">
              Rahul Singh
            </h3>

            <p className="text-zinc-500 mt-1">
              AI Enthusiast
            </p>

          </div>

        </div>

      </div>

    </motion.div>

  </div>

</section>
{/* Pricing Section */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-28">

  {/* Heading */}
  <motion.div
    initial={{ opacity: 0, y: 60 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="text-center"
  >

    <p className="text-purple-300 uppercase tracking-[5px] text-sm">
      Pricing Plans
    </p>

    <h2 className="text-6xl md:text-7xl font-black leading-tight tracking-[-3px] mt-6">
      Flexible Plans <br /> For Everyone
    </h2>

  </motion.div>



  {/* Cards */}
  <div className="grid lg:grid-cols-3 gap-8 mt-20">


    {/* Basic */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      className="bg-white/5 border border-purple-500/10 rounded-[40px] p-10 backdrop-blur-2xl"
    >

      <p className="text-zinc-400 text-lg">
        Basic Plan
      </p>

      <h3 className="text-6xl font-black mt-6">
        ₹999
      </h3>

      <p className="text-zinc-500 mt-3 text-lg">
        Perfect for beginners
      </p>


      <div className="space-y-5 mt-12 text-zinc-300 text-lg">

        <p>✔ Basic courses access</p>
        <p>✔ Community support</p>
        <p>✔ Mobile learning</p>
        <p>✔ Limited resources</p>

      </div>


      <motion.button
        whileHover={{
          scale: 1.03
        }}
        whileTap={{
          scale: 0.95
        }}
        className="w-full mt-12 border border-purple-500/20 bg-white/5 py-4 rounded-full hover:bg-white/10 duration-300 text-lg"
      >
        Get Started
      </motion.button>

    </motion.div>





    {/* Premium */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      whileHover={{
        y: -12,
        scale: 1.03
      }}
      className="relative overflow-hidden bg-gradient-to-br from-purple-600/30 to-pink-500/20 border border-purple-400/30 rounded-[45px] p-10 backdrop-blur-2xl shadow-[0_0_80px_rgba(168,85,247,0.3)]"
    >

      <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-purple-500/20 blur-[100px] rounded-full"></div>

      <div className="relative z-10">

        <div className="flex items-center justify-between">

          <p className="text-purple-200 text-lg">
            Premium Plan
          </p>

          <span className="bg-white text-black px-4 py-1 rounded-full text-sm font-semibold">
            Most Popular
          </span>

        </div>


        <h3 className="text-6xl font-black mt-6">
          ₹2,999
        </h3>

        <p className="text-zinc-300 mt-3 text-lg">
          Best for serious learners
        </p>


        <div className="space-y-5 mt-12 text-zinc-100 text-lg">

          <p>✔ All premium courses</p>
          <p>✔ Live mentorship</p>
          <p>✔ AI learning tools</p>
          <p>✔ Certificates</p>
          <p>✔ Download resources</p>

        </div>


        <motion.button
          whileHover={{
            scale: 1.03
          }}
          whileTap={{
            scale: 0.95
          }}
          className="w-full mt-12 bg-gradient-to-r from-purple-500 to-pink-500 py-4 rounded-full font-medium shadow-lg shadow-purple-500/30 text-lg"
        >
          Start Premium
        </motion.button>

      </div>

    </motion.div>





    {/* Enterprise */}
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2 }}
      viewport={{ once: true }}
      whileHover={{
        y: -10,
        scale: 1.02
      }}
      className="bg-white/5 border border-purple-500/10 rounded-[40px] p-10 backdrop-blur-2xl"
    >

      <p className="text-zinc-400 text-lg">
        Enterprise
      </p>

      <h3 className="text-6xl font-black mt-6">
        ₹7,999
      </h3>

      <p className="text-zinc-500 mt-3 text-lg">
        Teams & organizations
      </p>


      <div className="space-y-5 mt-12 text-zinc-300 text-lg">

        <p>✔ Team access</p>
        <p>✔ Advanced analytics</p>
        <p>✔ Dedicated mentor</p>
        <p>✔ Priority support</p>
        <p>✔ Custom learning paths</p>

      </div>


      <motion.button
        whileHover={{
          scale: 1.03
        }}
        whileTap={{
          scale: 0.95
        }}
        className="w-full mt-12 border border-purple-500/20 bg-white/5 py-4 rounded-full hover:bg-white/10 duration-300 text-lg"
      >
        Contact Sales
      </motion.button>

    </motion.div>

  </div>

</section>
{/* CTA Section */}
<section className="relative z-10 max-w-7xl mx-auto px-8 py-28">

  <motion.div
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1 }}
    viewport={{ once: true }}
    className="relative overflow-hidden bg-gradient-to-br from-purple-600/20 to-pink-500/10 border border-purple-500/20 rounded-[50px] p-14 md:p-20 backdrop-blur-2xl text-center"
  >

    {/* Glow */}
    <div className="absolute top-[-100px] left-[-100px] w-[250px] h-[250px] bg-purple-500/20 blur-[120px] rounded-full"></div>

    <div className="absolute bottom-[-100px] right-[-100px] w-[250px] h-[250px] bg-pink-500/20 blur-[120px] rounded-full"></div>


    <div className="relative z-10">

      <p className="text-purple-300 uppercase tracking-[5px] text-sm">
        Start Learning Today
      </p>

      <h2 className="text-6xl md:text-7xl font-black leading-tight tracking-[-3px] mt-8">
        Build Your Future <br /> With LearnHub
      </h2>

      <p className="text-zinc-400 text-xl leading-9 mt-8 max-w-3xl mx-auto">
        Join thousands of students learning modern development,
        AI and future-ready skills with premium interactive courses.
      </p>


      <div className="flex flex-wrap items-center justify-center gap-5 mt-12">

        <motion.button
          whileHover={{
            scale: 1.05,
            y: -3
          }}
          whileTap={{
            scale: 0.95
          }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-10 py-5 rounded-full text-lg font-medium shadow-2xl shadow-purple-500/30"
        >
          Get Started
        </motion.button>


        <motion.button
          whileHover={{
            scale: 1.05,
            y: -3
          }}
          whileTap={{
            scale: 0.95
          }}
          className="border border-purple-500/20 bg-white/5 px-10 py-5 rounded-full text-lg"
        >
          Explore Courses
        </motion.button>

      </div>

    </div>

  </motion.div>

</section>
{/* Floating Glow */}
<motion.div
  animate={{
    y: [0, -30, 0],
    x: [0, 20, 0]
  }}
  transition={{
    duration: 8,
    repeat: Infinity
  }}
  className="absolute bottom-40 left-20 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"
/>





{/* Footer */}
<footer className="relative z-10 border-t border-white/10 mt-10">

  <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-4 gap-12">


    {/* Brand */}
    <div>

      <h2 className="text-4xl font-black bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
        LearnHub
      </h2>

      <p className="text-zinc-500 leading-8 mt-6 text-lg">
        Premium online learning platform designed for future developers,
        creators and innovators worldwide.
      </p>

    </div>




    {/* Platform */}
    <div>

      <h3 className="text-2xl font-bold mb-6">
        Platform
      </h3>

      <div className="space-y-4 text-zinc-500 text-lg">

        <p className="hover:text-white duration-300 cursor-pointer">
          Courses
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Features
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Pricing
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Dashboard
        </p>

      </div>

    </div>




    {/* Company */}
    <div>

      <h3 className="text-2xl font-bold mb-6">
        Company
      </h3>

      <div className="space-y-4 text-zinc-500 text-lg">

        <p className="hover:text-white duration-300 cursor-pointer">
          About
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Careers
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Contact
        </p>

        <p className="hover:text-white duration-300 cursor-pointer">
          Privacy Policy
        </p>

      </div>

    </div>




    {/* Newsletter */}
    <div>

      <h3 className="text-2xl font-bold mb-6">
        Stay Updated
      </h3>

      <p className="text-zinc-500 leading-8 text-lg">
        Subscribe for updates and new premium courses.
      </p>


      <div className="flex items-center gap-3 mt-6">

        <input
          type="email"
          placeholder="Enter email"
          className="bg-white/5 border border-purple-500/10 rounded-full px-5 py-4 outline-none w-full"
        />

        <motion.button
          whileHover={{
            scale: 1.05
          }}
          whileTap={{
            scale: 0.95
          }}
          className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-4 rounded-full"
        >
          Join
        </motion.button>

      </div>

    </div>

  </div>



  {/* Bottom */}
  <div className="border-t border-white/10 py-8 text-center text-zinc-500 text-lg">

    © 2026 LearnHub. All rights reserved.

  </div>

</footer>

    </div>

  )
}

export default App
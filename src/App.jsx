
import Footer from "./Components/Footer.jsx";
import FloatingActions from "./Components/FloatingActions.jsx";
// import Booking from "./Components/Booking.jsx";
import WhyCreativeX from "./Components/WhyCreativeX.jsx";
import Packages from "./Components/Packages.jsx";
import Portfolio from "./Components/Portfolio.jsx";
import Hero from "./Components/Hero.jsx";
import { motion } from "motion/react";
import "./App.css";
import {
  ArrowUpRight,
  Video,
  Share2,
  Target,
  Play,
} from "lucide-react";

function App() {
  const services = [
    {
      number: "01",
      title: "Video Shoots",
      description:
        "We shoot attractive videos and reels to showcase your products and business.",
      icon: Video,
    },
    {
      number: "02",
      title: "Content Planning",
      description:
        "We plan creative posts and content that connect with your customers.",
      icon: Share2,
    },
    {
      number: "03",
      title: "Digital Marketing",
      description:
        "We promote your business online and help you reach more people.",
      icon: Target,
    },
    {
      number: "04",
      title: "YouTube Marketing",
      description:
        "We create video strategies to help your YouTube channel grow.",
      icon: Play,
    },
  ];

  return (
    <main className="min-h-screen bg-[#151515] text-[#F2EFE9]">

      {/* HERO */}
      <Hero />

     
<section
  id="services"
  className="services-section"
>
  <div className="services-container">

    <div className="services-heading">
      <div>
        <p className="section-label">WHAT WE DO</p>
        <h2>
          Creative ideas.
          <span> Real growth.</span>
        </h2>
      </div>

      <p className="services-intro">
        We create engaging content and digital strategies
        that help businesses connect with more customers.
      </p>
    </div>

    <div className="services-grid">
      {services.map((service, index) => {
        const Icon = service.icon;

        return (
          <motion.div
            key={service.number}
            className="service-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.1,
            }}
            whileHover={{ y: -6 }}
          >
            <div className="service-card-top">
              <span>/{service.number}</span>
              <div className="service-icon">
                <Icon size={21} />
              </div>
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <div className="service-arrow">
              <ArrowUpRight size={20} />
            </div>
          </motion.div>
        );
      })}
    </div>

    <div className="services-bottom">
      <span>HAVE A PROJECT IN MIND?</span>
      <a href="#contact">
        Let's create something great <ArrowUpRight size={17} />
      </a>
    </div>

  </div>
</section>


      <Portfolio />

      <WhyCreativeX />

      <Packages />
      
      <FloatingActions />
      <Footer />
    </main>
  );
}

export default App;

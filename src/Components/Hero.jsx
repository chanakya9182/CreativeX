
import { motion } from "motion/react";
import { Camera, ArrowUpRight, Play } from "lucide-react";
import "./Hero.css";

export default function Hero() {
  return (
    <section className="creative-hero" id="home">

      {/* Background effects */}
      <div className="hero-glow hero-glow-one"></div>
      <div className="hero-glow hero-glow-two"></div>
      <div className="hero-light-line"></div>

      {/* Navigation */}
      <motion.nav
        className="hero-navbar"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <a href="#home" className="hero-logo">
          CREATIVE<span>X</span>
        </a>

        <div className="hero-nav-links">
          <a className="active" href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#work">Our Work</a>
          <a href="#about">About</a>
        </div>

        <a href="#footer" className="hero-nav-button">
          Let's Talk <ArrowUpRight size={17} />
        </a>
      </motion.nav>

      {/* Main hero content */}
      <div className="hero-content">

        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, x: -35 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-label">
            <Camera size={17} />
            DIGITAL MARKETING AGENCY
          </div>

          <h1>
            We Shoot. We Plan.
            <span>We Grow Your Business.</span>
          </h1>

          <p>
            We create engaging videos, plan creative content
            and manage digital marketing to help your business
            reach more people and grow.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="hero-primary-btn">
              Get Started <ArrowUpRight size={20} />
            </a>

            <a href="#work" className="hero-secondary-btn">
              Our Work <Play size={17} />
            </a>
          </div>
        </motion.div>

        {/* CSS camera lens artwork */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <div className="lens-outer">
            <div className="lens-ring ring-one">
              <div className="lens-ring ring-two">
                <div className="lens-ring ring-three">
                  <div className="lens-center">
                    <div className="lens-reflection"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </div>

      <div className="hero-bottom-note">
        <span>CREATIVE CONTENT</span>
        <span>✳</span>
        <span>VIDEO PRODUCTION</span>
        <span>✳</span>
        <span>DIGITAL GROWTH</span>
      </div>

    </section>
  );
}

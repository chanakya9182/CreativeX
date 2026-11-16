
import { motion } from "motion/react";
import {
  
  
  Mail,
  Phone,
  
  ArrowUpRight,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
  const services = [
    "Video Shoots & Reels",
    "Content Creation",
    "Social Media Management",
    "Digital Marketing",
    "YouTube Marketing",
  ];

  const explore = [
    ["Home", "#home"],
    ["About Us", "#about"],
    ["Services", "#services"],
    ["Portfolio", "#work"],
    ["Packages", "#packages"],
    ["Book a Shoot", "#contact"],
  ];

  return (
    <footer className="creative-footer" id="footer">
      <div className="footer-glow"></div>

      <div className="footer-container">
        {/* MAIN FOOTER */}
        <div className="footer-main">

          {/* BRAND INFORMATION */}
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <a href="#home" className="footer-logo">
              Creative<span>X</span>
            </a>

            <p className="footer-description">
              We shoot, create and plan content that helps
              businesses connect with customers and grow.
              From promotional reels to digital marketing,
              we bring your ideas to life.
            </p>

            <div className="footer-socials">

  {/* INSTAGRAM */}
  <a
    href="https://www.instagram.com/creative.x.__/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Instagram"
  >
    <svg viewBox="0 0 24 24" width="25" height="25"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="18" cy="6" r="1" fill="currentColor" />
    </svg>
  </a>

  {/* YOUTUBE */}
  <a
    href="https://www.youtube.com/"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="YouTube"
  >
    <svg viewBox="0 0 24 24" width="25" height="25"
      fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" />
    </svg>
  </a>

  {/* EMAIL */}
  <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=Somarajunikhil6@gmail.com"
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Email"
>
  <Mail size={25} />
</a>

</div>
          </motion.div>

          {/* EXPLORE LINKS */}
          <div className="footer-column">
            <h3>EXPLORE</h3>

            {explore.map(([label, link]) => (
              <a href={link} key={label}>
                {label}
                <ArrowUpRight size={13} />
              </a>
            ))}
          </div>

          {/* SERVICES */}
          <div className="footer-column">
            <h3>OUR SERVICES</h3>

            {services.map((service) => (
              <a href="#services" key={service}>
                {service}
              </a>
            ))}
          </div>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>GET IN TOUCH</h3>

            <a href="tel:+919347437875">
              <Phone size={16} />
              +91 93474 37875
            </a>

            <a
              href="https://wa.me/919347437875"
              target="_blank"
              rel="noopener noreferrer"
            >
              <ArrowUpRight size={16} />
              Chat on WhatsApp
            </a>

            <p className="footer-owner">
              <span>OWNER</span>
              Nikhil
            </p>

            <p className="footer-coming-soon">
              Instagram, YouTube and email details coming soon.
            </p>
          </div>
        </div>

        {/* COPYRIGHT STRIP */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} CreativeX. All rights reserved.</p>

          <a href="#home">
            Back to top <ArrowUpRight size={14} />
          </a>
        </div>

        {/* OVERSIZED BRAND LOGO */}
        <motion.div
          className="footer-big-brand"
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <span>CREATIVE</span>
          <span className="footer-big-x">X</span>
        </motion.div>

        <p className="footer-tagline">
          WE SHOOT. WE PLAN. WE GROW.
        </p>
      </div>
    </footer>
  );
}

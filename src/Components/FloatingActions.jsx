
import { motion } from "motion/react";

import { CalendarDays, ArrowUpRight} from "lucide-react";
import "./FloatingActions.css";

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 32 32"
      width="23"
      height="23"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.04 3C8.88 3 3.05 8.82 3.05 15.98c0 2.29.6 4.52 1.75 6.5L3 29l6.7-1.75a12.9 12.9 0 0 0 6.34 1.66h.01C23.2 28.91 29 23.1 29 15.94 29 8.79 23.19 3 16.04 3Zm.01 23.73h-.01c-1.95 0-3.87-.53-5.54-1.53l-.4-.24-3.98 1.04 1.06-3.88-.26-.4a10.7 10.7 0 0 1-1.65-5.74c0-5.95 4.85-10.8 10.8-10.8 2.88 0 5.59 1.12 7.63 3.17a10.72 10.72 0 0 1 3.16 7.63c0 5.96-4.84 10.75-10.81 10.75Zm5.92-8.07c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.52-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.59-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7s1.16 3.14 1.32 3.35c.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.24 1.47.21 2.02.13.62-.09 1.91-.78 2.18-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37Z" />
    </svg>
  );
}

export default function FloatingActions() {
  const whatsappNumber = "919347437875";

  const message = encodeURIComponent(
    "Hello CreativeX! I am interested in your services. Please share more details."
  );

  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${message}`;

  // const goToBooking = () => {
  //   document.getElementById("contact")?.scrollIntoView({
  //     behavior: "smooth",
  //     block: "start",
  //   });
  // };

  return (
    <div className="floating-actions">
      {/* <motion.button
        type="button"
        className="floating-action"
        // onClick={goToBooking}
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="floating-icon book-icon">
          <CalendarDays size={22} />
        </span>

        <span>Book Now</span>
        <ArrowUpRight size={17} className="floating-arrow" />
      </motion.button> */}

      <a
  href="https://ig.me/m/creative.x.__"
  target="_blank"
  rel="noopener noreferrer"
  className="instagram-float"
>
  <svg
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  xmlns="http://www.w3.org/2000/svg"
>
  <defs>
    <linearGradient id="instagramGradient" x1="0%" y1="100%" x2="100%" y2="0%">
      <stop offset="0%" stopColor="#FEDA75" />
      <stop offset="30%" stopColor="#FA7E1E" />
      <stop offset="60%" stopColor="#D62976" />
      <stop offset="100%" stopColor="#4F5BD5" />
    </linearGradient>
  </defs>

  <rect
    x="3"
    y="3"
    width="18"
    height="18"
    rx="5"
    stroke="url(#instagramGradient)"
    strokeWidth="2.2"
  />

  <circle
    cx="12"
    cy="12"
    r="4"
    stroke="url(#instagramGradient)"
    strokeWidth="2.2"
  />

  <circle cx="17.5" cy="6.5" r="1.2" fill="#F77737" />
</svg>
  <span>Chat on Instagram</span>
</a>

      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-action"
        whileHover={{ x: -5 }}
        whileTap={{ scale: 0.96 }}
      >
        <span className="floating-icon whatsapp-icon">
          <WhatsAppIcon />
        </span>

        <span>Chat on WhatsApp</span>
      </motion.a>
    </div>
  );
}

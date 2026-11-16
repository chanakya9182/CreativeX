
import { motion } from "motion/react";
import {
  Video,
  Lightbulb,
  Target,
  CalendarCheck,
  TrendingUp,
} from "lucide-react";
import "./WhyCreativeX.css";

const reasons = [
  {
    icon: Video,
    title: "Creative video production",
    description:
      "We shoot and edit engaging videos that showcase your products, services and business.",
  },
  {
    icon: Lightbulb,
    title: "Ideas made for your business",
    description:
      "We plan content around your brand, audience and the message you want to share.",
  },
  {
    icon: Target,
    title: "Content with a clear purpose",
    description:
      "Every shoot is planned to help your business connect with the right audience.",
  },
  {
    icon: CalendarCheck,
    title: "Flexible shooting packages",
    description:
      "Choose a single reel shoot, a one-day shoot or discuss a long-term content plan.",
  },
  {
    icon: TrendingUp,
    title: "Focused on business growth",
    description:
      "We help businesses build a stronger online presence through consistent creative content.",
  },
];

export default function WhyCreativeX() {
  return (
    <section className="why-section" id="about">
      <div className="why-glow"></div>

      <div className="why-container">
        <motion.div
          className="why-intro"
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="why-eyebrow">WHY CREATIVEX</p>

          <h2>
            More than
            <span>a video shoot.</span>
          </h2>

          <p className="why-description">
            We bring creative ideas, video production and
            content planning together to help your business
            stand out online.
          </p>

          <a href="#packages" className="why-link">
            Explore our packages
            <span>↗</span>
          </a>
        </motion.div>

        <div className="why-list">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.div
                className="why-item"
                key={reason.title}
                initial={{ opacity: 0, x: 35 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.12,
                }}
              >
                <div className="why-item-icon">
                  <Icon size={21} />
                </div>

                <div className="why-item-content">
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>

                <span className="why-item-number">
                  0{index + 1}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

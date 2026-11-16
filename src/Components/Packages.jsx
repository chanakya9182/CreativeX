
import { useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Video,
  CalendarDays,
  Building2,
} from "lucide-react";
import "./Packages.css";

const packages = [
  {
    id: 1,
    category: "single",
    name: "Reel Shoot & Editing",
    description:
      "A professional shoot and edited reel to showcase your product or business.",
    price: "₹1,999",
    priceNote: "per reel",
    icon: Video,
    features: [
      "One reel shoot",
      "Professional video editing",
      "Ready-to-publish reel",
      "Social media format",
    ],
    button: "Book This Package",
    featured: false,
  },
  {
    id: 2,
    category: "single",
    name: "One-Day Shoot",
    description:
      "A full day of content creation for businesses that need more promotional videos.",
    price: "₹3,000",
    priceNote: "per day",
    icon: CalendarDays,
    features: [
      "One-day video shoot",
      "Video editing included",
      "Multiple video shots",
      "Promotional business content",
    ],
    button: "Book This Package",
    featured: true,
  },
  {
    id: 3,
    category: "business",
    name: "Long-Term Business Reels",
    description:
      "Ongoing video content and creative support for businesses that want to stay active online.",
    price: "Let's Talk",
    priceNote: "custom package",
    icon: Building2,
    features: [
      "Regular business reels",
      "Ongoing video shoots",
      "Video editing",
      "Content planning",
      "Custom package discussion",
    ],
    button: "Discuss Your Package",
    featured: false,
  },
];

const tabs = [
  { label: "All Packages", value: "all" },
  { label: "Single Shoots", value: "single" },
  { label: "Business Packages", value: "business" },
];

export default function Packages() {
  const [activeTab, setActiveTab] = useState("all");

  const visiblePackages =
    activeTab === "all"
      ? packages
      : packages.filter((item) => item.category === activeTab);

  return (
    <section className="packages-section" id="packages">
      <div className="packages-glow packages-glow-one"></div>
      <div className="packages-glow packages-glow-two"></div>

      <div className="packages-container">
        <motion.div
          className="packages-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="packages-eyebrow">CREATIVEX PACKAGES</p>

          <h2>
            Pick your plan.
            <span>Let's create something great.</span>
          </h2>

          <p className="packages-subtitle">
            Simple pricing. Creative content. Real business impact.
            Need something custom? Let's talk.
          </p>
        </motion.div>

        <div className="package-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              className={`package-tab ${
                activeTab === tab.value ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <motion.div layout className="packages-grid">
          {visiblePackages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                layout
                key={item.id}
                className={`package-card ${
                  item.featured ? "package-featured" : ""
                }`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
                whileHover={{ y: -8 }}
              >
                {item.featured && (
                  <span className="package-popular">
                    MOST POPULAR
                  </span>
                )}

                <div className="package-card-top">
                  <div className="package-icon">
                    <Icon size={23} />
                  </div>

                  <span className="package-number">
                    / 0{item.id}
                  </span>
                </div>

                <h3>{item.name}</h3>

                <p className="package-description">
                  {item.description}
                </p>

                <div className="package-price">
                  <strong>{item.price}</strong>
                  <span>{item.priceNote}</span>
                </div>

                <div className="package-includes">
                  WHAT'S INCLUDED
                </div>

                <ul className="package-features">
                  {item.features.map((feature) => (
                    <li key={feature}>
                      <Check size={17} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="package-button">
                  {item.button}
                  <ArrowUpRight size={18} />
                </a>
              </motion.article>
            );
          })}
        </motion.div>

        <motion.div
          className="packages-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>
            HAVE A DIFFERENT REQUIREMENT?
            <span> We can create a package around your business.</span>
          </p>

          <a href="#contact">
            Talk to our team <ArrowUpRight size={17} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

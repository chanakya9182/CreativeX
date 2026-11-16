
// import { useState } from "react";
// import { motion } from "motion/react";
// import {
//   ArrowUpRight,
//   CalendarDays,
//   MapPin,
//   Phone,
//   CheckCircle2,
// } from "lucide-react";
// import "./Booking.css";

// const initialForm = {
//   fullName: "",
//   phone: "",
//   email: "",
//   packageType: "",
//   shootDetails: "",
//   country: "India",
//   state: "",
//   city: "",
//   venue: "",
//   shootDate: "",
//   preferredTime: "",
// };

// export default function Booking() {
//   const [form, setForm] = useState(initialForm);
//   const [submitted, setSubmitted] = useState(false);

//   const updateField = (event) => {
//     const { name, value } = event.target;

//     setForm((current) => ({
//       ...current,
//       [name]: value,
//     }));

//     setSubmitted(false);
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();

//     // Frontend demonstration only.
//     // Connect this form to the backend before accepting real bookings.
//     setSubmitted(true);
//   };

//   const today = new Date().toLocaleDateString("en-CA");

//   return (
//     <section className="booking-section" id="contact">
//       <div className="booking-glow booking-glow-left"></div>
//       <div className="booking-glow booking-glow-right"></div>

//       <div className="booking-container">
//         <motion.div
//           className="booking-heading"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7 }}
//         >
//           <p className="booking-eyebrow">BOOK YOUR SESSION</p>

//           <h2>
//             Let's plan your
//             <span> next shoot.</span>
//           </h2>

//           <p>
//             Share your details, preferred date and shoot location.
//             Our team will get in touch to discuss and confirm your session.
//           </p>
//         </motion.div>

//         <motion.form
//           className="booking-form"
//           onSubmit={handleSubmit}
//           initial={{ opacity: 0, y: 35 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           transition={{ duration: 0.7, delay: 0.15 }}
//         >
//           <div className="booking-form-heading">
//             <div>
//               <span className="booking-form-label">CREATIVEX</span>
//               <h3>Tell us about your shoot</h3>
//             </div>

//             <CalendarDays size={27} />
//           </div>

//           <div className="booking-fields">
//             <div className="booking-field full-width">
//               <label htmlFor="fullName">FULL NAME *</label>
//               <input
//                 id="fullName"
//                 name="fullName"
//                 value={form.fullName}
//                 onChange={updateField}
//                 placeholder="Enter your full name"
//                 autoComplete="name"
//                 required
//               />
//             </div>

//             <div className="booking-field">
//               <label htmlFor="phone">CONTACT NUMBER *</label>
//               <div className="booking-input-icon">
//                 <Phone size={17} />
//                 <input
//                   id="phone"
//                   name="phone"
//                   type="tel"
//                   value={form.phone}
//                   onChange={updateField}
//                   placeholder="+91 98765 43210"
//                   autoComplete="tel"
//                   pattern="[+]?[0-9 ()-]{10,18}"
//                   title="Enter a valid contact number"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="booking-field">
//               <label htmlFor="email">EMAIL ADDRESS *</label>
//               <input
//                 id="email"
//                 name="email"
//                 type="email"
//                 value={form.email}
//                 onChange={updateField}
//                 placeholder="Enter your email"
//                 autoComplete="email"
//                 required
//               />
//             </div>

//             <div className="booking-field full-width">
//               <label htmlFor="packageType">PACKAGE TYPE *</label>
//               <select
//                 id="packageType"
//                 name="packageType"
//                 value={form.packageType}
//                 onChange={updateField}
//                 required
//               >
//                 <option value="">Select a package</option>
//                 <option value="Reel Shoot & Editing - ₹1,999">
//                   Reel Shoot & Editing – ₹1,999
//                 </option>
//                 <option value="One-Day Shoot & Editing - ₹3,000">
//                   One-Day Shoot & Editing – ₹3,000
//                 </option>
//                 <option value="Long-Term Business Reels">
//                   Long-Term Business Reels – Custom Package
//                 </option>
//               </select>
//             </div>

//             <div className="booking-field full-width">
//               <label htmlFor="shootDetails">SHOOT DETAILS *</label>
//               <textarea
//                 id="shootDetails"
//                 name="shootDetails"
//                 value={form.shootDetails}
//                 onChange={updateField}
//                 placeholder="Tell us about your business, products or shoot requirements..."
//                 rows="4"
//                 required
//               />
//             </div>

//             <div className="booking-field full-width">
//               <label htmlFor="country">COUNTRY *</label>
//               <select
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={updateField}
//                 required
//               >
//                 <option value="India">India</option>
//                 <option value="Other">Other</option>
//               </select>
//             </div>

//             <div className="booking-field">
//               <label htmlFor="state">STATE / REGION *</label>
//               <input
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={updateField}
//                 placeholder="Enter state"
//                 required
//               />
//             </div>

//             <div className="booking-field">
//               <label htmlFor="city">CITY *</label>
//               <input
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={updateField}
//                 placeholder="Enter city"
//                 required
//               />
//             </div>

//             <div className="booking-field full-width">
//               <label htmlFor="venue">LOCATION / VENUE *</label>
//               <div className="booking-input-icon">
//                 <MapPin size={17} />
//                 <input
//                   id="venue"
//                   name="venue"
//                   value={form.venue}
//                   onChange={updateField}
//                   placeholder="Enter area, street or venue name"
//                   required
//                 />
//               </div>
//             </div>

//             <div className="booking-field">
//               <label htmlFor="shootDate">PREFERRED SHOOT DATE *</label>
//               <input
//                 id="shootDate"
//                 name="shootDate"
//                 type="date"
//                 min={today}
//                 value={form.shootDate}
//                 onChange={updateField}
//                 required
//               />
//             </div>

//             <div className="booking-field">
//               <label htmlFor="preferredTime">PREFERRED TIME TO CALL *</label>
//               <select
//                 id="preferredTime"
//                 name="preferredTime"
//                 value={form.preferredTime}
//                 onChange={updateField}
//                 required
//               >
//                 <option value="">Select preferred time</option>
//                 <option value="Morning (9 AM – 12 PM)">
//                   Morning (9 AM – 12 PM)
//                 </option>
//                 <option value="Afternoon (12 PM – 4 PM)">
//                   Afternoon (12 PM – 4 PM)
//                 </option>
//                 <option value="Evening (4 PM – 8 PM)">
//                   Evening (4 PM – 8 PM)
//                 </option>
//               </select>
//             </div>
//           </div>

//           {submitted && (
//             <div className="booking-success" role="status">
//               <CheckCircle2 size={20} />
//               <div>
//                 <strong>Form validated successfully!</strong>
//                 <p>
//                   This is a demo confirmation. Your request has not
//                   been sent to CreativeX yet.
//                 </p>
//               </div>
//             </div>
//           )}

//           <button type="submit" className="booking-submit">
//             Submit Booking Request
//             <ArrowUpRight size={19} />
//           </button>

//           <p className="booking-note">
//             Submitting a request does not confirm your booking.
//             Our team will contact you to discuss availability.
//           </p>
//         </motion.form>
//       </div>
//     </section>
//   );
// }

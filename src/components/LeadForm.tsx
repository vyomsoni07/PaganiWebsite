"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface LeadFormProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadForm({ isOpen, onClose }: LeadFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    budget: "",
    timeline: "",
    referral: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="lead-form-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
        >
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto scrollbar-themed bg-pagani-bg border border-pagani-bronze/20 rounded-2xl shadow-2xl"
          >
            {/* Top accent */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-pagani-bronze to-transparent" />

            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 text-pagani-metallic/50 hover:text-pagani-metallic text-2xl transition-colors duration-200 z-10"
              aria-label="Close"
            >
              ✕
            </button>

            <div className="p-10 md:p-14">
              {!submitted ? (
                <>
                  <p className="text-pagani-bronze uppercase tracking-[0.3em] text-xs mb-2">Reserved for a Select Few</p>
                  <h2 className="text-4xl font-bold text-pagani-metallic mb-2 tracking-tight">Discover the Zonda</h2>
                  <p className="text-pagani-metallic/50 text-sm mb-10">
                    Begin your journey. Our acquisition team will be in touch to guide you through ownership.
                  </p>

                  <form id="lead-form" onSubmit={handleSubmit} className="space-y-6">
                    {/* Name row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">First Name *</label>
                        <input
                          name="firstName"
                          required
                          value={formData.firstName}
                          onChange={handleChange}
                          placeholder="Horacio"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Last Name *</label>
                        <input
                          name="lastName"
                          required
                          value={formData.lastName}
                          onChange={handleChange}
                          placeholder="Pagani"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Contact row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Email Address *</label>
                        <input
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@domain.com"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Phone Number *</label>
                        <input
                          name="phone"
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Location row */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Country *</label>
                        <input
                          name="country"
                          required
                          value={formData.country}
                          onChange={handleChange}
                          placeholder="Italy"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">City</label>
                        <input
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          placeholder="Modena"
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors"
                        />
                      </div>
                    </div>

                    {/* Budget & Timeline */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Investment Range *</label>
                        <select
                          name="budget"
                          required
                          value={formData.budget}
                          onChange={handleChange}
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm focus:outline-none focus:border-pagani-bronze/60 transition-colors appearance-none"
                        >
                          <option value="" disabled>Select a range</option>
                          <option value="1m-2m">$1M – $2M</option>
                          <option value="2m-3m">$2M – $3M</option>
                          <option value="3m-5m">$3M – $5M</option>
                          <option value="5m+">$5M+</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs uppercase tracking-widest text-pagani-bronze">Acquisition Timeline</label>
                        <select
                          name="timeline"
                          value={formData.timeline}
                          onChange={handleChange}
                          className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm focus:outline-none focus:border-pagani-bronze/60 transition-colors appearance-none"
                        >
                          <option value="" disabled>Select timeline</option>
                          <option value="immediate">Immediately</option>
                          <option value="6months">Within 6 Months</option>
                          <option value="1year">Within a Year</option>
                          <option value="exploring">Just Exploring</option>
                        </select>
                      </div>
                    </div>

                    {/* Referral */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs uppercase tracking-widest text-pagani-bronze">How did you hear about us?</label>
                      <select
                        name="referral"
                        value={formData.referral}
                        onChange={handleChange}
                        className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm focus:outline-none focus:border-pagani-bronze/60 transition-colors appearance-none"
                      >
                        <option value="" disabled>Select</option>
                        <option value="showroom">Pagani Showroom</option>
                        <option value="event">Automotive Event</option>
                        <option value="referral">Personal Referral</option>
                        <option value="press">Press / Media</option>
                        <option value="social">Social Media</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    {/* Message */}
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs uppercase tracking-widest text-pagani-bronze">Personal Note (Optional)</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your vision for your Zonda, desired specifications, or any questions..."
                        className="bg-pagani-secondary border border-white/10 rounded-lg px-4 py-3 text-pagani-metallic text-sm placeholder-pagani-metallic/20 focus:outline-none focus:border-pagani-bronze/60 transition-colors resize-none"
                      />
                    </div>

                    <p className="text-pagani-metallic/30 text-xs">
                      * Required fields. Your information is held in the strictest confidence.
                    </p>

                    <button
                      type="submit"
                      className="w-full py-4 bg-pagani-bronze text-white uppercase tracking-[0.2em] font-semibold text-sm hover:bg-pagani-gold transition-colors duration-300 rounded-lg relative overflow-hidden group"
                    >
                      <span className="relative z-10">Submit Inquiry</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-pagani-bronze to-pagani-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-16"
                >
                  <div className="text-5xl mb-6 text-pagani-gold">✦</div>
                  <h3 className="text-3xl font-bold text-pagani-metallic mb-4 tracking-tight">Inquiry Received</h3>
                  <p className="text-pagani-metallic/60 mb-2">
                    Thank you for your interest in the Pagani Zonda.
                  </p>
                  <p className="text-pagani-metallic/60 mb-10">
                    A member of our acquisition team will reach you within 48 hours.
                  </p>
                  <div className="w-16 h-px mx-auto bg-pagani-bronze/50" />
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

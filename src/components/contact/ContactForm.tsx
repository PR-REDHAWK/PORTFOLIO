"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedDirectly, setSubmittedDirectly] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message content is required.";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    const recipient =
      siteConfig.contact.email || "arpitpriyanshupanwar098@gmail.com";
    const mailtoSubject = encodeURIComponent(
      `[Portfolio Inquiry] ${formData.subject.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    const mailtoUrl = `mailto:${recipient}?subject=${mailtoSubject}&body=${mailtoBody}`;
    window.location.href = mailtoUrl;
    setSubmittedDirectly(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <div className="relative py-4 sm:py-6 border-t border-[#e2be67]/35">
      {/* Feathered midnight gradient strictly behind form elements */}
      <div
        className="absolute -inset-6 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 50%, rgba(7, 13, 25, 0.80) 0%, rgba(7, 13, 25, 0.50) 60%, transparent 92%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10">
        {/* Top Header Label */}
        <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#e2be67]/20">
          <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#e2be67] flex items-center gap-2 drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]">
            <span className="text-[9px]" aria-hidden="true">
              ◆
            </span>
            Direct Correspondence
          </span>
          <span className="font-mono text-[10px] text-[#ced8ea]/75 uppercase tracking-[0.14em]">
            Mailto Dispatch
          </span>
        </div>

        {submittedDirectly ? (
          <div className="p-6 bg-[#070e1b]/75 backdrop-blur-xs border border-[#e2be67]/35 space-y-4 text-left">
            <div className="flex items-center gap-2 text-[#e2be67] font-mono text-xs uppercase tracking-[0.16em]">
              <span aria-hidden="true">◆</span>
              <span>Mail Client Prepared</span>
            </div>
            <p className="text-sm text-[#f3f1ea] font-light leading-relaxed">
              Your system email client has been prepared with your message payload. If your client didn&apos;t open automatically, you can write directly to:
            </p>
            <div className="p-3 bg-[#0c1629]/80 border border-[#e2be67]/30 font-mono text-xs text-[#e2be67] select-all break-all">
              {siteConfig.contact.email}
            </div>
            <button
              type="button"
              onClick={() => setSubmittedDirectly(false)}
              className="gallery-btn-secondary gallery-btn-midnight font-mono text-xs uppercase tracking-[0.16em] px-4 py-2 rounded-[1px] cursor-pointer"
            >
              <span>← Modify or Resend Message</span>
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            {/* Transparent Mailto Notice */}
            <div className="p-3 bg-[#070e1b]/55 backdrop-blur-[2px] border border-[#e2be67]/22 text-[11px] font-mono text-[#dbe4f2]/90 flex items-start gap-2.5">
              <span className="text-[#e2be67]" aria-hidden="true">
                ℹ
              </span>
              <span>
                Submitting opens your native email client with pre-filled headers addressed to{" "}
                <span className="text-[#f3f1ea]">{siteConfig.contact.email}</span>.
              </span>
            </div>

            {/* Name & Email Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5 text-left">
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#e6edf7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
                >
                  Name <span className="text-[#e2be67]">*</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`w-full px-3.5 py-2.5 bg-[#070e1b]/65 backdrop-blur-[2px] border text-sm text-[#f3f1ea] placeholder:text-[#ced8ea]/45 focus:outline-hidden focus:border-[#e2be67] transition-colors rounded-[1px] ${
                    errors.name ? "border-[#e2be67]" : "border-[#e2be67]/30"
                  }`}
                />
                {errors.name && (
                  <p id="name-error" className="font-mono text-[11px] text-[#e2be67]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="space-y-1.5 text-left">
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#e6edf7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
                >
                  Email <span className="text-[#e2be67]">*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={`w-full px-3.5 py-2.5 bg-[#070e1b]/65 backdrop-blur-[2px] border text-sm text-[#f3f1ea] placeholder:text-[#ced8ea]/45 focus:outline-hidden focus:border-[#e2be67] transition-colors rounded-[1px] ${
                    errors.email ? "border-[#e2be67]" : "border-[#e2be67]/30"
                  }`}
                />
                {errors.email && (
                  <p id="email-error" className="font-mono text-[11px] text-[#e2be67]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            {/* Subject */}
            <div className="space-y-1.5 text-left">
              <label
                htmlFor="contact-subject"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#e6edf7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
              >
                Subject <span className="text-[#e2be67]">*</span>
              </label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Collaboration / Engineering Opportunity"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className={`w-full px-3.5 py-2.5 bg-[#070e1b]/65 backdrop-blur-[2px] border text-sm text-[#f3f1ea] placeholder:text-[#ced8ea]/45 focus:outline-hidden focus:border-[#e2be67] transition-colors rounded-[1px] ${
                  errors.subject ? "border-[#e2be67]" : "border-[#e2be67]/30"
                }`}
              />
              {errors.subject && (
                <p id="subject-error" className="font-mono text-[11px] text-[#e2be67]">
                  {errors.subject}
                </p>
              )}
            </div>

            {/* Message */}
            <div className="space-y-1.5 text-left">
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#e6edf7] drop-shadow-[0_1px_6px_rgba(0,0,0,0.9)]"
              >
                Message <span className="text-[#e2be67]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about what we could build together..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={`w-full px-3.5 py-2.5 bg-[#070e1b]/65 backdrop-blur-[2px] border text-sm text-[#f3f1ea] placeholder:text-[#ced8ea]/45 focus:outline-hidden focus:border-[#e2be67] transition-colors resize-y rounded-[1px] ${
                  errors.message ? "border-[#e2be67]" : "border-[#e2be67]/30"
                }`}
              />
              {errors.message && (
                <p id="message-error" className="font-mono text-[11px] text-[#e2be67]">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="group w-full gallery-btn-primary gallery-btn-midnight font-mono text-xs uppercase tracking-[0.2em] py-3.5 px-6 font-medium flex items-center justify-center gap-2.5 cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#e2be67] rounded-[1px]"
            >
              <span className="text-[#e2be67] text-[9px]" aria-hidden="true">
                ◆
              </span>
              <span>Send Inquiry</span>
              <span
                className="text-[#e2be67] transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

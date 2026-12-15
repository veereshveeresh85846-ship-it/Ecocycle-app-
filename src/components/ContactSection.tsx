import { useState, type FormEvent } from 'react';
import { Send, CheckCircle2, Mail, MapPin, Clock } from 'lucide-react';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Campus Project Demonstration');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<{
    name: string;
    email: string;
    topic: string;
  } | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmittedData({
      name: name.trim(),
      email: email.trim(),
      topic,
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-[#FAFDFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context & Demonstration Info */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              08. Connect &amp; Collaborate
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-4">
              Contact the EcoCycle team
            </h2>
            <p className="text-base text-[#133A29]/80 leading-relaxed mb-8">
              Have questions about our waste segregation model, recycling conversion formulas, or
              smart campus deployment? Send us a message using the form.
            </p>

            <div className="space-y-5 pt-6 border-t border-[#0B2B1E]/10">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B2B1E]">Project Inquiries</p>
                  <p className="text-sm text-[#133A29]/75">hello@ecocycle-demo.org</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B2B1E]">Engineering Demonstration Hub</p>
                  <p className="text-sm text-[#133A29]/75">
                    Environmental Systems Lab, Block C · Sample Campus Location
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B2B1E]">Response Window</p>
                  <p className="text-sm text-[#133A29]/75">Monday – Friday, 9:00 AM – 5:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Container */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-8 lg:p-10">
            {submittedData ? (
              <div className="py-8 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] text-[#15803D] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-[#0B2B1E] mb-2">
                  Message Received
                </h3>
                <p className="text-sm sm:text-base text-[#133A29]/80 max-w-md mx-auto mb-6">
                  Thank you, <strong className="font-semibold text-[#0B2B1E]">{submittedData.name}</strong>.
                  Your inquiry regarding <strong className="font-semibold text-[#0B2B1E]">{submittedData.topic}</strong> has
                  been logged for <span className="font-mono text-xs">{submittedData.email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmittedData(null)}
                  className="px-5 py-2.5 min-h-[44px] rounded-xl bg-[#15803D] hover:bg-[#0B2B1E] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-[#0B2B1E] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Aarav Sharma"
                      className={`w-full h-11 px-4 rounded-xl border text-sm text-[#0B2B1E] bg-[#FAFDFB] focus:outline-none focus:border-[#15803D] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#0B2B1E]/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-[#DC2626] mt-1.5">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-[#0B2B1E] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                      }}
                      placeholder="aarav@university.edu"
                      className={`w-full h-11 px-4 rounded-xl border text-sm text-[#0B2B1E] bg-[#FAFDFB] focus:outline-none focus:border-[#15803D] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#0B2B1E]/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-[#DC2626] mt-1.5">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-semibold text-[#0B2B1E] mb-1.5"
                  >
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full h-11 px-4 rounded-xl border border-[#0B2B1E]/20 text-sm text-[#0B2B1E] bg-[#FAFDFB] focus:outline-none focus:border-[#15803D]"
                  >
                    <option value="Campus Project Demonstration">Campus Project Demonstration</option>
                    <option value="Smart Segregation Bin Inquiry">Smart Segregation Bin Inquiry</option>
                    <option value="Recycling Calculator Methodology">Recycling Calculator Methodology</option>
                    <option value="General Feedback">General Feedback</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-[#0B2B1E] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                    }}
                    placeholder="Share your feedback, waste audit question, or project inquiry..."
                    className={`w-full p-4 rounded-xl border text-sm text-[#0B2B1E] bg-[#FAFDFB] focus:outline-none focus:border-[#15803D] resize-y ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#0B2B1E]/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-[#DC2626] mt-1.5">{errors.message}</p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#133A29]/65">
                    Client-side demonstration form · Immediate validation &amp; confirmation
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-[#15803D] hover:bg-[#0B2B1E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

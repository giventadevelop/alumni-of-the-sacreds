'use client';

import { useState, useEffect } from 'react';
import type { FormEvent } from 'react';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import PageBanner from '../components/PageBanner';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputClass =
  'w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500';
const iconInputClass = `${inputClass} pl-11`;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'' | 'sending' | 'success' | 'error'>('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    emailjs.init(process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '');
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const problems: string[] = [];
    if (!formData.name.trim()) problems.push('enter your name');
    if (!EMAIL_PATTERN.test(formData.email.trim())) problems.push('enter a valid email address');
    if (!formData.message.trim()) problems.push('write a message');
    if (!consent) problems.push('tick the box to agree that your data is stored');
    if (problems.length > 0) {
      setStatus('error');
      setStatusMessage(`Please ${problems.join(', ')}.`);
      return;
    }

    setStatus('sending');
    setStatusMessage('');
    const phone = formData.phone.trim();
    const message = phone ? `${formData.message}\n\nPhone: ${phone}` : formData.message;

    try {
      // Send to the main recipient
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        {
          email: formData.email,
          from_name: formData.name,
          from_email: formData.email,
          message,
          phone,
          reply_to: formData.email,
        }
      );

      // Send a copy to giventauser@gmail.com
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '',
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '',
        {
          email: 'giventauser@gmail.com',
          from_name: formData.name,
          from_email: formData.email,
          message,
          phone,
          reply_to: formData.email,
        }
      );

      setStatus('success');
      setStatusMessage('Thank you for reaching out. We will get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setConsent(false);
    } catch (error) {
      console.error('EmailJS Error:', error);
      setStatus('error');
      setStatusMessage('We could not send your message. Please try again in a moment.');
    }
  };

  const isSending = status === 'sending';

  return (
    <div className="min-h-screen flex flex-col">
      <PageBanner title="Contact Us" subtitle="Questions about the association, events, or the school? Send us a note." />
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-semibold mb-6">Get in Touch</h2>
              <ul className="space-y-5">
                <li>
                  <h3 className="flex items-center gap-2 font-semibold mb-1">
                    <Building2 className="h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                    Organization
                  </h3>
                  <p className="text-gray-600 pl-7">Alumni Of The Sacreds</p>
                </li>
                <li>
                  <h3 className="flex items-center gap-2 font-semibold mb-1">
                    <MapPin className="h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                    Address
                  </h3>
                  <p className="text-gray-600 pl-7">
                    Sacred Heart English Medium H.S.S<br />
                    QRVW+X87, Moolamattom<br />
                    Kerala- 685 589, India
                  </p>
                </li>
                <li>
                  <h3 className="flex items-center gap-2 font-semibold mb-1">
                    <Phone className="h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                    Phone
                  </h3>
                  <p className="text-gray-600 pl-7">
                    Tel: <a className="hover:text-orange-600" href="tel:04862252001">04862 252001</a><br />
                    Mobile &amp; WhatsApp: <a className="hover:text-orange-600" href="tel:+919446302001">+91 94463 02001</a><br />
                    Mobile: <a className="hover:text-orange-600" href="tel:+919447712149">+91 94477 12149</a><br />
                    Mobile: <a className="hover:text-orange-600" href="tel:+919633448855">+91 96334 48855</a>
                  </p>
                </li>
                <li>
                  <h3 className="flex items-center gap-2 font-semibold mb-1">
                    <Mail className="h-5 w-5 shrink-0 text-orange-500" aria-hidden="true" />
                    Email
                  </h3>
                  <p className="text-gray-600 pl-7">
                    <a className="hover:text-orange-600" href="mailto:29013shemhs@gmail.com">29013shemhs@gmail.com</a>
                  </p>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-xl font-semibold mb-6">Send us a Message</h2>
              <form className="space-y-4" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={inputClass}
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                    Email *
                  </label>
                  <div className="relative group">
                    <Mail
                      className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      id="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={iconInputClass}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <div className="relative group">
                    <Phone
                      className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500"
                      aria-hidden="true"
                    />
                    <input
                      type="tel"
                      id="phone"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={iconInputClass}
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={inputClass}
                    required
                  ></textarea>
                </div>
                <label htmlFor="consent" className="flex cursor-pointer items-center gap-3.5 text-[15px] text-gray-800">
                  <input
                    type="checkbox"
                    id="consent"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="h-7 w-7 min-w-[28px] shrink-0 cursor-pointer accent-orange-500"
                  />
                  <span>I agree that my submitted data is being collected and stored.</span>
                </label>
                {(status === 'success' || status === 'error') && statusMessage ? (
                  <div
                    role={status === 'success' ? 'status' : 'alert'}
                    className={`flex items-start gap-3 rounded-md border-2 border-l-[6px] px-4 py-3.5 text-[15px] leading-snug ${
                      status === 'success'
                        ? 'border-green-700 bg-green-100 text-green-700'
                        : 'border-orange-600 bg-orange-50 text-orange-700'
                    }`}
                  >
                    {status === 'success' ? (
                      <CheckCircle2 className="h-[26px] w-[26px] shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="h-[26px] w-[26px] shrink-0" aria-hidden="true" />
                    )}
                    <div>
                      <strong className="block text-[13px] font-extrabold uppercase tracking-wider">
                        {status === 'success' ? 'Message sent' : 'Please check the form'}
                      </strong>
                      <p className="mt-0.5 font-semibold text-gray-900">{statusMessage}</p>
                    </div>
                  </div>
                ) : null}
                <button
                  type="submit"
                  disabled={isSending}
                  className="flex w-full items-center justify-center gap-2.5 bg-blue-600 text-white py-2.5 px-4 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400"
                >
                  {isSending ? (
                    <Loader2 className="h-[18px] w-[18px] animate-spin" aria-hidden="true" />
                  ) : (
                    <Send className="h-[18px] w-[18px]" aria-hidden="true" />
                  )}
                  {isSending ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Section - 80% Width */}
        <div className="w-4/5 mx-auto mb-12">
          <h2 className="text-2xl font-semibold mb-6">Map and Driving Directions</h2>
          <a
            href="https://www.google.com/maps/dir/?api=1&destination=9.795105830109158,76.84582178927992&travelmode=driving"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/sh_google_map.png"
              alt="Sacred Heart School Location Map"
              className="w-full h-[800px] object-contain bg-gray-50 rounded-lg shadow-lg"
            />
          </a>
        </div>
      </main>
    </div>
  );
}
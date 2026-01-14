'use client';

import React, { useState, useCallback } from 'react';
import { SOCIALS } from '../constants';
import { Mail, Download, Send, Loader2, CheckCircle, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');

    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', message: '' });

      setTimeout(() => {
        setStatus('idle');
      }, 5000);
    }, 2000);
  }, []);

  const resetForm = useCallback(() => {
    setStatus('idle');
  }, []);

  return (
    <section id="contact" className="relative w-full min-h-screen flex flex-col justify-between pt-20 pb-6 px-6 md:px-10 bg-white/5 border-t border-white/10">

      <div className="w-full max-w-7xl mx-auto flex-grow grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

        {/* Left Column: Info & CTA */}
        <div className="flex flex-col items-start gap-8 md:gap-10">
          <div>
            <span className="text-xs font-mono text-orange-500 mb-4 block">[ 004 ]</span>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif-display text-white leading-[0.9]">
              LET'S START <br />
              <span className="text-outline italic">A PROJECT</span>
            </h2>
          </div>

          <p className="text-white/40 max-w-md text-sm font-light leading-relaxed">
            I'm currently available for freelance projects and open to full-time opportunities.
            Whether you need a smart contract audit, a dApp architecture, or a full-stack build,
            let's build something future-proof.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a
              href="mailto:alex.dev@email.com"
              className="flex items-center justify-center gap-2 px-8 py-4 bg-white text-black rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 group shadow-lg hover:shadow-orange-500/25"
            >
              <Mail size={16} />
              <span className="text-xs uppercase tracking-widest font-semibold">Email Me</span>
            </a>

            <a
              href="#"
              className="flex items-center justify-center gap-2 px-8 py-4 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300 group text-white"
            >
              <Download size={16} />
              <span className="text-xs uppercase tracking-widest font-semibold">Download CV</span>
            </a>
          </div>
        </div>

        {/* Right Column: Form */}
        <div className="w-full">
          <div className="flex flex-col gap-6 bg-white/[0.02] border border-white/5 p-8 md:p-12 rounded-3xl backdrop-blur-sm relative overflow-hidden group min-h-[480px] justify-center transition-colors hover:bg-white/[0.04]">

            {/* Decorative Gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-[60px] rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-orange-500/20 transition-all duration-700"></div>

            {status === 'success' ? (
              <div className="relative z-10 flex flex-col items-center justify-center text-center gap-4 animate-fadeIn">
                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center text-green-500 mb-2 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                  <CheckCircle size={40} />
                </div>
                <h3 className="text-3xl font-serif-display text-white">Message Sent</h3>
                <p className="text-white/50 text-sm max-w-xs">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  onClick={resetForm}
                  className="mt-8 text-xs uppercase tracking-widest text-orange-500 hover:text-white transition-colors flex items-center gap-2 group/back"
                >
                  <ArrowRight className="rotate-180 group-hover/back:-translate-x-1 transition-transform" size={14} />
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-6 w-full animate-fadeIn">
                <div className="flex flex-col gap-2 group/input">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-orange-500 transition-colors">Name</label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    disabled={status === 'submitting'}
                    className="bg-transparent border-b border-white/10 py-3 text-white placeholder:text-white/20 focus:border-orange-500 focus:outline-none transition-all font-light disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="flex flex-col gap-2 group/input">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-orange-500 transition-colors">Email</label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    disabled={status === 'submitting'}
                    className="bg-transparent border-b border-white/10 py-3 text-white placeholder:text-white/20 focus:border-orange-500 focus:outline-none transition-all font-light disabled:opacity-50 disabled:cursor-not-allowed"
                  />
                </div>

                <div className="flex flex-col gap-2 group/input">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-white/40 group-focus-within/input:text-orange-500 transition-colors">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project..."
                    disabled={status === 'submitting'}
                    className="bg-transparent border-b border-white/10 py-3 text-white placeholder:text-white/20 focus:border-orange-500 focus:outline-none transition-all font-light resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="mt-4 flex items-center justify-between w-full p-4 border border-white/10 rounded-xl hover:bg-white/5 hover:border-orange-500/50 transition-all group/btn cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:border-white/10 disabled:hover:bg-transparent overflow-hidden"
                >
                  <span className="text-xs uppercase tracking-widest text-white/70 group-hover/btn:text-white transition-colors">
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  {status === 'submitting' ? (
                    <Loader2 size={16} className="text-orange-500 animate-spin" />
                  ) : (
                    <div className="relative overflow-hidden w-5 h-5 flex items-center justify-center">
                      <Send size={16} className="text-orange-500 absolute transition-all duration-300 transform group-hover/btn:translate-x-full group-hover/btn:opacity-0" />
                      <Send size={16} className="text-orange-500 absolute transition-all duration-300 transform -translate-x-full opacity-0 group-hover/btn:translate-x-0 group-hover/btn:opacity-100" />
                    </div>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="w-full flex flex-col md:flex-row justify-between items-end border-t border-white/10 pt-6 mt-20 relative z-20">
        <div className="hidden md:flex flex-col gap-1 text-xs text-white/40 font-mono">
          <p>LAT: 40.7128° N</p>
          <p>LNG: 74.0060° W</p>
          <p className="mt-2 text-white/20">© 2024 Wariz.Dev. All rights reserved.</p>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex gap-4">
            {SOCIALS.map(link => (
              <a
                key={link.name}
                href={link.url}
                className="p-2 rounded-full hover:bg-white/10 transition-colors text-white/60 hover:text-white"
                title={link.name}
              >
                {/* @ts-ignore */}
                <iconify-icon icon={link.icon} className="text-lg"></iconify-icon>
              </a>
            ))}
          </div>
          <span className="ml-2 text-xs font-mono text-white/30 hidden md:inline-block">[ AR ]</span>
        </div>
      </footer>
    </section>
  );
};

export default React.memo(Contact);
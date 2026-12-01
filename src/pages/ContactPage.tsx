import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General enquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FFFCF7]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl pb-8 border-b border-[#E9DDCF]">
          <p className="text-sm font-medium text-[#590D22]">Contact Us</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#24171A]">
            Start a conversation with Motto
          </h1>
          <p className="mt-2.5 text-base text-[#665559]">
            Questions about sizing, fabric specs, or stockists? Use the demo contact form below.
            This prototype does not transmit or store messages.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-xl border border-[#E9DDCF] bg-[#F4EDE3] p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#590D22] font-semibold">
                  <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                  <span>Demo message previewed</span>
                </div>
                <p className="text-sm leading-relaxed text-[#24171A]/85">
                  Thank you, {name}. Because Motto is a demo storefront prototype, no message was
                  sent or stored on a server.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-lg text-sm font-medium border border-[#590D22] text-[#590D22] hover:bg-[#E9DDCF]/60 transition-colors"
                >
                  Reset form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {error && (
                  <p
                    role="alert"
                    className="rounded-lg border border-[#590D22]/40 bg-[#590D22]/5 px-4 py-3 text-sm text-[#590D22]"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-[#24171A] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Taylor"
                      className="w-full rounded-lg border border-[#E9DDCF] bg-[#FFFCF7] px-3.5 py-2.5 text-sm text-[#24171A] focus:border-[#590D22] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-[#24171A] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@example.co.uk"
                      className="w-full rounded-lg border border-[#E9DDCF] bg-[#FFFCF7] px-3.5 py-2.5 text-sm text-[#24171A] focus:border-[#590D22] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-[#24171A] mb-1.5"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-[#E9DDCF] bg-[#FFFCF7] px-3.5 py-2.5 text-sm text-[#24171A] focus:border-[#590D22] focus:outline-none"
                  >
                    <option>General enquiry</option>
                    <option>Sizing & fit</option>
                    <option>Wholesale & stockists</option>
                    <option>Press & editorial</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-[#24171A] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your message..."
                    className="w-full rounded-lg border border-[#E9DDCF] bg-[#FFFCF7] px-3.5 py-2.5 text-sm text-[#24171A] focus:border-[#590D22] focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-lg text-sm font-medium bg-[#590D22] text-[#FFFCF7] hover:bg-[#440819] transition-colors"
                  >
                    Send message
                  </button>
                  <span className="text-xs text-[#665559]">
                    Demo only — no messages are transmitted.
                  </span>
                </div>
              </form>
            )}
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-[#E9DDCF] bg-[#F4EDE3]/60 p-6 space-y-5">
              <h2 className="font-display text-xl font-semibold text-[#590D22]">
                Studio details
              </h2>
              <div className="space-y-4 text-sm">
                <div>
                  <div className="font-medium text-[#24171A]">Email</div>
                  <div className="text-[#665559] mt-0.5">hello@motto-apparel.example</div>
                </div>
                <div>
                  <div className="font-medium text-[#24171A]">Fictional UK studio</div>
                  <div className="text-[#665559] mt-0.5">
                    Unit 4, Redchurch Yard, London E2 7DP, United Kingdom
                  </div>
                </div>
                <div>
                  <div className="font-medium text-[#24171A]">Hours</div>
                  <div className="text-[#665559] mt-0.5">Monday – Friday, 09:30 – 17:30 GMT</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

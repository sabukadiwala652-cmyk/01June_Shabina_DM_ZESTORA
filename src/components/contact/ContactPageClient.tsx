"use client";

import { useState } from "react";
import { Mail, MapPin, Phone, CheckCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { useAdminStore } from "@/lib/admin-store";

export default function ContactPage() {
  const addMessage = useAdminStore((state) => state.addMessage);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    addMessage(form);
    setSubmitted(true);
  }

  return (
    <main className="flex-1 bg-cream">
      {/* Hero */}
      <section className="bg-espresso py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-orange">
              Get in Touch
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold text-cream sm:text-5xl">
              We&apos;d love to hear from you
            </h1>
            <p className="mt-5 font-sans text-base leading-relaxed text-cream/70 sm:text-lg">
              Questions, feedback, wholesale enquiries, or just want to say
              hello — drop us a note and we&apos;ll get back within 24 hours.
            </p>
          </div>
        </Container>
      </section>

      {/* Content */}
      <section className="section-padding">
        <Container>
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Contact Info */}
            <div className="space-y-8 lg:col-span-1">
              <div>
                <h2 className="font-serif text-2xl font-semibold text-espresso">
                  Contact Details
                </h2>
                <p className="mt-2 font-sans text-sm text-espresso-soft">
                  Reach us through any channel below.
                </p>
              </div>

              {[
                {
                  icon: <Mail className="h-5 w-5 text-orange" />,
                  label: "Email",
                  value: "shabinakadiwalaa652@gmail.com",
                  href: "mailto:shabinakadiwalaa652@gmail.com",
                },
                {
                  icon: <Phone className="h-5 w-5 text-green" />,
                  label: "Phone",
                  value: "6359270904",
                  href: "tel:6359270904",
                },
                {
                  icon: <MapPin className="h-5 w-5 text-red" />,
                  label: "Location",
                  value: "150feet, ring road, Rajkot, Gujarat",
                  href: "https://share.google/E0jxumZKA3wOqOIVm",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-start gap-4 rounded-2xl border border-border-subtle bg-surface p-5"
                >
                  <div className="mt-0.5 shrink-0">{item.icon}</div>
                  <div className="min-w-0">
                    <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                      {item.label}
                    </p>
                    <a
                      href={item.href}
                      target={item.label === "Location" ? "_blank" : undefined}
                      rel={item.label === "Location" ? "noopener noreferrer" : undefined}
                      className="mt-1 block break-words font-sans text-sm text-espresso transition-colors hover:text-red"
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}

              <div className="rounded-2xl border border-border-subtle bg-surface p-5">
                <p className="font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft">
                  Office Hours
                </p>
                <p className="mt-1 font-sans text-sm text-espresso">
                  Mon – Sat · 10 am to 6 pm IST
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-border-subtle bg-surface p-10 text-center">
                  <CheckCircle className="h-14 w-14 text-green" />
                  <h2 className="mt-5 font-serif text-2xl font-semibold text-espresso">
                    Message received!
                  </h2>
                  <p className="mt-3 max-w-sm font-sans text-sm text-espresso-soft">
                    Thanks for reaching out, {form.name.split(" ")[0]}. We&apos;ll
                    reply to{" "}
                    <span className="font-medium text-espresso">{form.email}</span>{" "}
                    within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-6 rounded-full bg-espresso px-6 py-2.5 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/80 cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="rounded-3xl border border-border-subtle bg-surface p-8 sm:p-10 space-y-6"
                >
                  <h2 className="font-serif text-2xl font-semibold text-espresso">
                    Send a Message
                  </h2>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                      >
                        Full Name *
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Priya Sharma"
                        className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/50 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                      >
                        Email *
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="priya@email.com"
                        className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/50 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                    >
                      <option value="">Select a topic</option>
                      <option value="order">Order Enquiry</option>
                      <option value="wholesale">Wholesale / B2B</option>
                      <option value="feedback">Product Feedback</option>
                      <option value="press">Press & Media</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help…"
                      className="mt-2 w-full resize-none rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/50 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-espresso px-6 py-3.5 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/80 sm:w-auto sm:min-w-48 cursor-pointer"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Embedded Location Map */}
          <div className="mt-12 rounded-3xl border border-border-subtle bg-surface p-3 shadow-card sm:mt-16 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pb-3">
              <div>
                <p className="font-sans text-xs font-semibold uppercase tracking-[0.18em] text-red">
                  Find Us
                </p>
                <h2 className="font-serif text-xl font-semibold text-espresso">
                  150feet, ring road, Rajkot, Gujarat
                </h2>
              </div>
              <a
                href="https://share.google/E0jxumZKA3wOqOIVm"
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans text-xs font-semibold text-espresso underline underline-offset-4 hover:text-red"
              >
                View Google Business Profile
              </a>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border-subtle">
              <iframe
                title="ZESTORA Location — 150feet, ring road, Rajkot, Gujarat"
                src="https://maps.google.com/maps?q=150%20Feet%20Ring%20Road%2C%20Rajkot%2C%20Gujarat&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="h-72 w-full border-0 sm:h-96"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}

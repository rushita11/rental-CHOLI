import React from "react";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export const Home = () => {
  return (
    <div className="min-h-screen bg-[#fffaf7]">
      {/* Header */}
      <header className="border-b border-[#ead6cb] bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="Shrijal Boutique" className="h-14" />
            <h1 className="text-xl font-bold text-[#97002f]">
              Shrijal Boutique
            </h1>
          </div>

          <nav className="hidden gap-6 text-sm font-semibold text-slate-700 md:flex">
            <a href="#">Home</a>
            <a href="#">Collection</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-wide text-[#97002f]">
            Premium Rental Collection
          </p>

          <h2 className="text-5xl font-bold leading-tight text-slate-900">
            Rent Beautiful Choli, Lehenga & Gown
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600">
            Explore designer outfits for weddings, receptions, garba nights and
            special occasions.
          </p>

          <div className="mt-8 flex gap-3">
            <button className="rounded-xl bg-[#97002f] px-6 py-3 text-sm font-semibold text-white">
              View Collection
            </button>
            <button className="rounded-xl border border-[#97002f] px-6 py-3 text-sm font-semibold text-[#97002f]">
              Contact Us
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-[#ead6cb] bg-[#fff4ec] p-6">
          <img
            src="/logo.png"
            alt="Boutique"
            className="mx-auto h-80 object-contain"
          />
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-7xl px-6 py-10">
        <h2 className="text-center text-3xl font-bold text-[#97002f]">
          Our Collection
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {["Bridal Choli", "Designer Lehenga", "Party Gown"].map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-[#ead6cb] bg-white p-6 text-center shadow-sm"
            >
              <h3 className="text-lg font-bold text-slate-900">{item}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                Beautiful rental outfits available for your special occasion.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-12 md:grid-cols-2">
        <div className="rounded-2xl border border-[#ead6cb] bg-white p-6">
          <h2 className="text-2xl font-bold text-[#97002f]">Contact Us</h2>

          <div className="mt-6 space-y-4 text-sm text-slate-700">
            <p className="flex gap-3">
              <Phone className="text-[#97002f]" size={18} /> +91 63525 35575
            </p>
            <p className="flex gap-3">
              <Mail className="text-[#97002f]" size={18} /> shrijalboutique@gmail.com
            </p>
            <p className="flex gap-3">
              <MapPin className="text-[#97002f]" size={18} /> Rajkot, Gujarat
            </p>
          </div>
        </div>

        <form className="rounded-2xl border border-[#ead6cb] bg-white p-6">
          <h2 className="text-2xl font-bold text-[#97002f]">Send Inquiry</h2>

          <div className="mt-6 space-y-4">
            <input className="h-11 w-full rounded-xl border border-[#ead6cb] px-4 outline-none focus:border-[#97002f]" placeholder="Your name" />
            <input className="h-11 w-full rounded-xl border border-[#ead6cb] px-4 outline-none focus:border-[#97002f]" placeholder="Mobile number" />
            <textarea className="h-28 w-full rounded-xl border border-[#ead6cb] px-4 py-3 outline-none focus:border-[#97002f]" placeholder="Message" />

            <button className="inline-flex items-center gap-2 rounded-xl bg-[#97002f] px-6 py-3 text-sm font-semibold text-white">
              <Send size={16} />
              Send Message
            </button>
          </div>
        </form>
      </section>

      <footer className="border-t border-[#ead6cb] bg-white py-5 text-center text-sm text-slate-500">
        © 2026 Shrijal Boutique. All rights reserved.
      </footer>
    </div>
  );
};
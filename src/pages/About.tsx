import React from 'react';
import { ShieldCheck, Info, Zap, Award, Users, Mail, MapPin, Phone } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-12 space-y-24">
      {/* Mission */}
      <section className="text-center space-y-8 max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-20 h-20 bg-primary/20 rounded-3xl flex items-center justify-center text-primary mx-auto mb-8"
        >
          <Info size={40} />
        </motion.div>
        <h1 className="text-5xl font-black uppercase italic">About <span className="text-primary">InsReward</span></h1>
        <p className="text-xl text-white/60 leading-relaxed">
          We are redefining the gaming experience by bridging the gap between free-to-play entertainment and real-world casino rewards. Our mission is to provide a fun, safe, and rewarding platform for players worldwide.
        </p>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { label: 'Total Players', value: '1.2M+', icon: Users },
          { label: 'Tokens Distributed', value: '500M+', icon: Zap },
          { label: 'Rewards Redeemed', value: '250K+', icon: Award },
          { label: 'Partner Venues', value: '50+', icon: ShieldCheck },
        ].map((stat, idx) => (
          <div key={idx} className="glass-card p-8 text-center space-y-4 border-white/5 hover:border-primary/30 transition-all">
            <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary mx-auto">
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-3xl font-mono font-black">{stat.value}</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest">{stat.label}</div>
            </div>
          </div>
        ))}
      </section>

      {/* Core Values */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <h2 className="text-4xl font-black uppercase italic">Our Core <span className="text-secondary">Values</span></h2>
          <div className="space-y-6">
            {[
              { title: 'Transparency', desc: 'Our token economy and game mechanics are fully transparent and audited for fairness.' },
              { title: 'Innovation', desc: 'We constantly push the boundaries of what a play-to-earn platform can be.' },
              { title: 'Community', desc: 'Our players are at the heart of everything we do. We listen, adapt, and grow together.' },
              { title: 'Responsibility', desc: 'We promote responsible gaming and provide tools to ensure a safe environment for all.' },
            ].map((value, idx) => (
              <div key={idx} className="flex gap-6">
                <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary shrink-0 font-mono font-bold">
                  0{idx + 1}
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold">{value.title}</h4>
                  <p className="text-sm text-white/50 leading-relaxed">{value.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden aspect-square glass-card neon-border">
          <img
            src="https://picsum.photos/seed/about/800/800"
            alt="About Us"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-space via-transparent to-transparent" />
          <div className="absolute bottom-12 left-12 right-12">
            <div className="text-2xl font-orbitron font-black italic uppercase mb-4">Join the <span className="text-primary">Revolution</span></div>
            <p className="text-sm text-white/80 leading-relaxed">
              Started in 2024, InsReward has quickly become the fastest-growing gamified rewards platform in the industry.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="glass-card p-12 neon-border">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <h2 className="text-3xl font-black uppercase italic">Get in <span className="text-accent">Touch</span></h2>
            <p className="text-white/50">Have questions or interested in partnering with us? Reach out to our dedicated support team.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                  <Mail size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Email Us</div>
                  <div className="text-sm font-bold">support@insreward.io</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                  <MapPin size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Visit Us</div>
                  <div className="text-sm font-bold">Arcade Tower, Level 42, Neon City</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-accent">
                  <Phone size={20} />
                </div>
                <div>
                  <div className="text-[10px] text-white/40 uppercase">Call Us</div>
                  <div className="text-sm font-bold">+1 (888) REEL-WIN</div>
                </div>
              </div>
            </div>
          </div>
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Name</label>
                <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Email</label>
                <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Message</label>
              <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent" placeholder="Your message here..."></textarea>
            </div>
            <button className="w-full py-4 bg-accent text-white font-bold text-sm rounded-xl hover:bg-accent/80 transition-all shadow-[0_0_20px_rgba(236,72,153,0.3)]">
              SEND MESSAGE
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

import { motion } from 'motion/react';

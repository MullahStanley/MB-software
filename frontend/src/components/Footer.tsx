import React from 'react';
import { Phone, Mail, MapPin, Instagram, Music2, MessageCircle, Linkedin } from 'lucide-react';

const SOCIALS = [
  { name: 'WhatsApp', href: 'https://chat.whatsapp.com/GgJNI3MDJIcC2olzxNkqAr?mode=gi_t', icon: MessageCircle },
  { name: 'Instagram', href: 'https://www.instagram.com/mental.beacon.ke/', icon: Instagram },
  { name: 'TikTok', href: 'https://www.tiktok.com/@mentalbeacon.ke', icon: Music2 },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/mental-beacon/', icon: Linkedin },
];

interface FooterProps {
  onNavigate?: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const go = (tab: string) => {
    if (onNavigate) {
      onNavigate(tab);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] border-t border-[var(--border-strong)] py-10 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
        <div>
          <div className="font-serif font-bold text-lg mb-2">Mental Beacon</div>
          <p className="text-sm text-[var(--text-on-dark)]/80 mb-4 leading-relaxed">
            Becoming a Centre of Youth Mental Health and Support.
          </p>
          <div className="space-y-2 text-sm">
            <a
              href="tel:+254796192656"
              className="inline-flex items-center gap-2 min-h-[36px] text-[var(--text-on-dark)]/85 hover:text-[var(--text-on-dark)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-gold)]"
            >
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>+254 796 192 656</span>
            </a>
            <br />
            <a
              href="mailto:support@mentalbeacon.co.ke"
              className="inline-flex items-center gap-2 min-h-[36px] text-[var(--text-on-dark)]/85 hover:text-[var(--text-on-dark)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-gold)]"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>support@mentalbeacon.co.ke</span>
            </a>
            <div className="flex items-center gap-2 min-h-[36px] text-[var(--text-on-dark)]/85">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Nairobi, Kenya</span>
            </div>
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-[var(--text-accent-gold)] mb-3">
            Quick links
          </div>
          <div className="flex flex-col items-start gap-1 text-sm">
            {[
              { tab: 'home', label: 'Home' },
              { tab: 'underdev', label: 'Articles & Resources' },
              { tab: 'mbcare', label: 'MB Care' },
              { tab: 'booking', label: 'Booking' },
            ].map((item) => (
              <button
                key={item.tab}
                type="button"
                onClick={() => go(item.tab)}
                className="min-h-[36px] px-1 -mx-1 text-left text-[var(--text-on-dark)]/85 hover:text-[var(--text-on-dark)] rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-gold)]"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-[var(--text-accent-gold)] mb-3">
            Follow us
          </div>
          <div className="flex gap-2.5">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-gold)]"
                >
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </a>
              );
            })}
          </div>
          <p className="text-xs text-[var(--text-on-dark)]/75 mt-4 leading-relaxed">
            We respond within 24–48 hours. No message goes unread.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-white/15 text-xs text-[var(--text-on-dark)]/75">
        © {new Date().getFullYear()} Mental Beacon. All rights reserved.
      </div>
    </footer>
  );
};

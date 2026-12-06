import React, { useEffect, useMemo, useState } from 'react';
import { Clock, Download, ExternalLink, Instagram, Music2, MessageCircle } from 'lucide-react';
import { COMMUNITY_ARTICLES, CommunityArticle } from '../data/communityArticles';
import { MobileArticleReader, ReaderArticle } from './MobileArticleReader';

const STATS = [
  { n: '400+', l: 'Community Members' },
  { n: '200+', l: 'Young People Reached' },
  { n: '5+', l: 'Institutional Partners' },
];

const PARTNERS = ['Strathmore University', 'KCA University', 'Encode Hub Africa', 'Kenya Red Cross Society', 'Kenya Methodist University'];

function toReaderArticle(a: CommunityArticle): ReaderArticle {
  return {
    id: a.id,
    title: a.title,
    eyebrow: a.tag,
    readTime: a.readTime,
    author: a.author,
    img: a.img,
    summary: a.excerpt,
    paragraphs: a.content,
    accentBg: a.bg,
    accentColor: a.color,
  };
}

export const Home: React.FC<{ onViewService: (tab?: string) => void; onGoArticles: () => void }> = ({
  onViewService,
  onGoArticles,
}) => {
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [partnerIdx, setPartnerIdx] = useState(0);

  const selectedIndex = useMemo(
    () => COMMUNITY_ARTICLES.findIndex((a) => a.id === activeArticleId),
    [activeArticleId]
  );

  const activeReaderArticle =
    selectedIndex >= 0 ? toReaderArticle(COMMUNITY_ARTICLES[selectedIndex]) : null;

  useEffect(() => {
    const t = setInterval(() => setPartnerIdx((i) => (i + 1) % PARTNERS.length), 2500);
    return () => clearInterval(t);
  }, []);

  const handleBookTherapy = () => onViewService('booking');

  const handleSupport = () => onViewService('mbcare');
  return (
    <main className="flex-1 w-full bg-[#F4F1EA] text-[#2B2E2B]">
      {/* HERO */}
      <section className="relative min-h-[85svh] sm:min-h-screen bg-[#1B4326] overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <img src="/images/misty-sunrise.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#1B4326] via-[#1B4326]/85 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-14 sm:pt-28 sm:pb-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="animate-soft-in">
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#C8B87E] mb-4 sm:mb-5 block">
              MENTAL BEACON
            </span>
            <h1 className="text-3xl sm:text-6xl font-serif text-white font-light tracking-tight leading-tight mb-5 sm:mb-6">
              A more connected way to care for mental wellness.
            </h1>
            <p className="text-white/80 text-base sm:text-lg max-w-md mb-7 sm:mb-8 leading-relaxed">
              Mental wellness is part of how we live, relate, grow and move through the world. At Mental Beacon, we're building the services, spaces, programmes and pathways that help people access mental wellness support in ways that feel relevant to their lives.
            </p>
            <div className="flex flex-col xs:flex-row sm:flex-row flex-wrap gap-3 mb-8 sm:mb-10">
              <button
                type="button"
                onClick={handleSupport}
                className="min-h-[46px] px-6 py-3 rounded-full font-semibold bg-[#059669] hover:bg-[#047857] active:translate-y-px text-white transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B87E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B4326]"
              >
                Explore Mental Beacon
              </button>
              <button
                type="button"
                onClick={handleBookTherapy}
                className="min-h-[46px] px-6 py-3 rounded-full font-semibold bg-transparent text-[#F4F1EA] border border-[#B9D2B9]/80 hover:bg-white/10 active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B87E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B4326]"
              >
                Find Support
              </button>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:flex sm:gap-8 border-t border-white/15 pt-6">
              {STATS.map((s) => (
                <div key={s.l}>
                  <span className="block text-2xl sm:text-3xl font-serif tabular-nums text-[#C8B87E]">{s.n}</span>
                  <span className="text-xs text-white/75 leading-snug block mt-0.5">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=85&auto=format&fit=crop&crop=faces"
              alt="Young people in community"
              className="rounded-2xl w-full h-[520px] object-cover opacity-80"
            />
          </div>
        </div>
        <div className="hidden sm:flex absolute bottom-8 left-6 items-center gap-3 text-white/50 text-xs tracking-widest uppercase">
          <span className="w-10 h-px bg-white/30" /> Scroll to explore
        </div>
      </section>

      {/* PILLARS */}
      <section className="bg-white border-b border-[#D8D4C9]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D8D4C9]">
          {[{
            n: '01',
            t: 'Support that meets people where they are',
            d: 'Mental wellness support should be accessible through different pathways, depending on what people need and what works for them.',
          }, {
            n: '02',
            t: 'Environments that make wellbeing possible',
            d: "We recognise that people don't live in isolation. Our homes, schools, campuses, workplaces and communities all influence our mental wellbeing.",
          }, {
            n: '03',
            t: 'Infrastructure that connects the experience',
            d: "We're building the services, systems and experiences that help make mental wellness support more accessible, consistent and connected.",
          }].map((p) => (
            <div key={p.n} className="p-6 sm:p-10 hover:bg-[#F5FBF7] transition-colors motion-reduce:transition-none">
              <span className="text-3xl sm:text-4xl font-serif tabular-nums text-[#D8D4C9] block mb-3 sm:mb-4">{p.n}</span>
              <h3 className="text-xl font-serif text-[#1B4326] mb-2">{p.t}</h3>
              <p className="text-sm text-[#3F5A47] leading-relaxed">{p.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT / MISSION */}
      <section className="py-20 px-4 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4326]/70 mb-3 block">
              More than a moment of support
            </span>
            <h2 className="text-3xl font-serif text-[#1B4326] mb-4">
              Mental wellness deserves more than a single point of access.
            </h2>
            <p className="text-[#3F5A47] leading-relaxed">
              For many people, mental wellness support is something they only think about when life becomes difficult. But wellbeing is shaped by much more than one moment.
            </p>
            <p className="text-[#3F5A47] leading-relaxed mt-3">
              It's shaped by our relationships, our environments, our communities, our opportunities and the support available to us. Mental Beacon is building a more connected approach — one that makes mental wellness part of the way people live, learn, work, relate and grow.
            </p>
            <p className="text-[#3F5A47] leading-relaxed mt-3 font-semibold">
              We believe support should be easier to find, easier to understand and more connected to the realities of everyday life.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1531482615713-2afd69097998?w=900&q=85&auto=format&fit=crop"
              alt="Mental Beacon in action"
              className="rounded-2xl w-full h-[360px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* PEOPLE FIRST (from second_template) */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4326]/70 mb-3 block">People first</span>
            <h2 className="text-3xl font-serif text-[#1B4326] mb-4">Because real life doesn't happen in isolation.</h2>
            <p className="text-[#3F5A47] leading-relaxed">
              Mental wellness is shaped by the lives we live and the environments we move through. We're especially interested in the experiences of young adults navigating identity, relationships, education, work, family expectations and the uncertainty of becoming.
            </p>
            <p className="text-[#3F5A47] leading-relaxed mt-3">
              But our vision extends beyond individuals. We believe mental wellness support should also be accessible through the communities and institutions that shape people's everyday lives.
            </p>
            <p className="text-[#3F5A47] leading-relaxed mt-3 font-semibold">
              We want to help build a world where accessing mental wellness support feels more natural, more informed and less out of reach.
            </p>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85&auto=format&fit=crop"
              alt="Community"
              className="rounded-2xl w-full h-[360px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* APPROACH (from second_template) */}
      <section className="py-20 px-4 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          <span className="text-xs font-bold tracking-[0.16em] uppercase text-[#1B4326]/70 mb-3 block">How we think about mental wellness</span>
          <h2 className="text-3xl font-serif text-[#1B4326] mb-8">Care should be human. Access should be easier.</h2>
          <div className="grid md:grid-cols-2 gap-4 border-t border-[#1B4326]/20 pt-6">
            {[{
              t: 'Human',
              d: 'We believe mental wellness support should begin with understanding people and their experiences.',
            }, {
              t: 'Connected',
              d: 'We recognise that wellbeing is shaped by relationships, environments and the systems around us.',
            }, {
              t: 'Accessible',
              d: 'We want to make it easier for people to understand their options and find appropriate support.',
            }, {
              t: 'Intentional',
              d: 'We believe meaningful mental wellness infrastructure takes thoughtful design, professional care and a commitment to doing things responsibly.',
            }].map((a) => (
              <div key={a.t} className="py-4 border-b border-[#1B4326]/10">
                <h3 className="text-xl font-serif text-[#1B4326] mb-1">{a.t}</h3>
                <p className="text-sm text-[#3F5A47] leading-relaxed">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* MB CARE */}
      <section id="support-our-work" className="py-20 px-4 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#1B4326] rounded-2xl overflow-hidden grid md:grid-cols-2">
            <div className="p-10 text-white flex flex-col justify-center">
              <span className="text-xs font-bold tracking-widest uppercase text-[#00bf63] mb-3 block">
                A PLACE TO BEGIN
              </span>
              <h2 className="text-3xl font-serif text-white mb-6">
                Professional support for the things life brings.
              </h2>
              <div className="space-y-4 text-white/70 leading-relaxed mb-8">
                <p>
                  Sometimes you need a space to pause, understand what you're experiencing and work through things with someone who is trained to help.
                </p>
                <p>
                  MB Care is Mental Beacon's individual counselling service, offering professional support for young adults navigating emotional challenges, relationships, life transitions, stress and personal growth.
                </p>
                <p>
                  Whether you're seeking support for something specific or simply want to understand yourself better, MB Care offers a space to explore what's going on and work towards meaningful change.
                </p>
              </div>
              <div>
                <button
                  onClick={() => onViewService('mbcare')}
                  className="inline-block px-6 py-3 rounded-full bg-[#00bf63] text-[#1B4326] font-semibold hover:bg-[#e8c96e] transition-all"
                >
                  Explore MB Care
                </button>
                <p className="text-white/50 text-xs mt-4">
                  Virtual and physical individual counselling available.
                </p>
              </div>
            </div>

            <div className="relative min-h-[380px] flex flex-col justify-end p-6 sm:p-8">
              <img
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=800&q=85&auto=format&fit=crop"
                alt="Warm, natural counselling setting"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="relative z-10 bg-[#1B4326]/95 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-white shadow-lg">
                <span className="text-xs font-bold tracking-widest uppercase text-[#00bf63] block mb-1">
                  MB CARE
                </span>
                <h3 className="text-lg font-bold text-white mb-4">
                  Individual counselling
                </h3>
                <ul className="space-y-2.5 text-sm border-t border-white/10 pt-3">
                  <li className="flex items-center justify-between">
                    <span className="text-white/70">Virtual</span>
                    <span className="font-medium text-[#00bf63]">Available</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-white/70">Physical</span>
                    <span className="font-medium text-[#00bf63]">Available</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      

      {/* FREE RESOURCES */}
      <section className="bg-[#1B4326] py-12 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs font-bold tracking-widest uppercase text-[#C8B87E] mb-3 block">Free Resources</span>
            <h3 className="text-2xl font-serif text-white mb-3">Tools to support your journey.</h3>
            <p className="text-white/75 text-sm leading-relaxed">
              Download our free workbooks — crafted with care to help you reflect, reset, and move forward with intention. No cost. No catch.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { title: '2025 Year-End Reflection Workbook', href: 'https://drive.google.com/file/d/1xz9-Agta3vHqYyWFVK9OZO-HGOzCbnDH/view?usp=sharing' },
              { title: 'Q1 2026 Reflection Workbook', href: 'https://drive.google.com/file/d/1Dk-Yd7VEw7bQPejMmaZM-U4x8DYYZPE2/view?usp=sharing' },
            ].map((r) => (
              <a
                key={r.title}
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 min-h-[56px] bg-white/10 border border-white/15 rounded-xl p-4 hover:bg-white/15 active:scale-[0.99] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B87E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B4326]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#C8B87E] flex items-center justify-center flex-shrink-0">
                  <Download className="w-5 h-5 text-[#1B4326]" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-white font-semibold text-sm">{r.title}</div>
                  <div className="text-white/70 text-xs">Free Download · PDF</div>
                </div>
                <ExternalLink className="w-4 h-4 text-white/70 shrink-0" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* VOICES & RESOURCES - swipeable editorial cards on mobile, 3-column grid on desktop */}
      <section className="py-14 sm:py-20 px-4 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-6 sm:mb-8 flex-wrap gap-3">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#2E6F40] mb-2 block">Voices & Resources</span>
              <h2 className="text-2xl sm:text-3xl font-serif tracking-tight text-[#1B4326]">Perspectives that move us forward.</h2>
            </div>
            <button
              type="button"
              onClick={onGoArticles}
              className="min-h-[40px] px-3 -mx-3 sm:mx-0 rounded-lg text-sm font-semibold text-[#1B4326] hover:text-[#2E6F40] hover:bg-[#B9D2B9]/30 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
            >
              View all articles →
            </button>
          </div>

          <p className="md:hidden text-xs font-medium text-[#2E6F40] mb-3">
            Swipe articles → Tap any card to read
          </p>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 -mx-4 px-4 pb-2 scrollbar-none md:grid md:grid-cols-3 md:gap-6 md:mx-0 md:px-0 md:pb-0 md:overflow-visible">
            {COMMUNITY_ARTICLES.map((a) => (
              <button
                key={a.id}
                type="button"
                onClick={() => setActiveArticleId(a.id)}
                className="w-[82vw] max-w-[330px] md:w-auto md:max-w-none shrink-0 snap-start text-left cursor-pointer rounded-2xl overflow-hidden border border-[#D8D4C9] shadow-sm transition-transform transition-shadow duration-200 hover:-translate-y-1 hover:shadow-md active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E6F40] focus-visible:ring-offset-2"
                style={{ background: a.bg, color: a.color }}
              >
                <img src={a.img} alt={a.title} loading="lazy" className="w-full h-44 sm:h-[180px] object-cover" />
                <div className="p-5 sm:p-6 flex-1 flex flex-col w-full">
                  <div className="flex items-center justify-between gap-2 mb-2 text-xs font-semibold opacity-85">
                    <span className="tracking-wider uppercase truncate">{a.tag}</span>
                    <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
                      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                      {a.readTime}
                    </span>
                  </div>
                  <h3 className="text-xl font-serif tracking-tight mb-2 leading-snug" style={{ color: a.color }}>
                    {a.title}
                  </h3>
                  <p className="text-sm leading-relaxed flex-1 opacity-85 line-clamp-3">{a.excerpt}</p>
                  <div className="mt-5 pt-3 border-t border-current/15 flex items-center justify-between text-xs font-semibold tracking-wide">
                    <span>{a.author}</span>
                    <span>Read →</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <MobileArticleReader
        article={activeReaderArticle}
        onClose={() => setActiveArticleId(null)}
        currentIndex={selectedIndex >= 0 ? selectedIndex : undefined}
        totalCount={COMMUNITY_ARTICLES.length}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < COMMUNITY_ARTICLES.length - 1}
        onPrev={() => {
          if (selectedIndex > 0) setActiveArticleId(COMMUNITY_ARTICLES[selectedIndex - 1].id);
        }}
        onNext={() => {
          if (selectedIndex >= 0 && selectedIndex < COMMUNITY_ARTICLES.length - 1) {
            setActiveArticleId(COMMUNITY_ARTICLES[selectedIndex + 1].id);
          }
        }}
      />

      {/* COMMUNITY / SOCIAL */}
      <section className="bg-[#1B4326] py-14 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 sm:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif text-white mb-4">
              Our community is where the conversation continues.
            </h2>
            <p className="text-white/75 mb-8 leading-relaxed">
              Join our WhatsApp group, follow us on social media, and become part of a growing movement of young people choosing their mental wellness.
            </p>
            <div className="space-y-3">
              {[{
                name: 'WhatsApp Community',
                handle: 'Join our wellness community group',
                href: 'https://chat.whatsapp.com/GgJNI3MDJIcC2olzxNkqAr?mode=gi_t',
                icon: MessageCircle,
              }, {
                name: 'Instagram',
                handle: '@mental.beacon.ke',
                href: 'https://www.instagram.com/mental.beacon.ke/',
                icon: Instagram,
              }, {
                name: 'TikTok',
                handle: '@mentalbeacon.ke',
                href: 'https://www.tiktok.com/@mentalbeacon.ke',
                icon: Music2,
              }].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 min-h-[56px] p-4 rounded-xl bg-white/10 border border-white/15 hover:bg-white/15 hover:translate-x-1 transition-all motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8B87E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1B4326]"
                  >
                    <Icon className="w-6 h-6 text-[#C8B87E] shrink-0" aria-hidden="true" />
                    <div>
                      <div className="text-white font-medium">{s.name}</div>
                      <div className="text-white/70 text-xs">{s.handle}</div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=900&q=85&auto=format&fit=crop"
              alt="Community"
              className="rounded-2xl w-full h-[280px] sm:h-[420px] object-cover"
            />
            <div className="absolute top-3 left-3 sm:top-6 sm:-left-6 bg-white rounded-xl p-3.5 sm:p-4 shadow-lg">
              <span className="block text-2xl sm:text-3xl font-serif tabular-nums text-[#1B4326]">150+</span>
              <span className="text-xs text-[#3F5A47]">Active WhatsApp members</span>
            </div>
          </div>
        </div>
      </section>

      {/* PARTNERS CAROUSEL */}
      <section className="py-16 px-4 bg-[#F4F1EA]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <span className="text-xs font-bold tracking-widest uppercase text-[#2E6F40] mb-2 block">
              Organisations & Institutions We've Worked With
            </span>
            <h2 className="text-3xl font-serif text-[#1B4326]">Our partners & collaborators.</h2>
          </div>
          <div className="overflow-hidden">
            <div className="flex gap-6 transition-transform duration-700" style={{ transform: `translateX(-${partnerIdx * 240}px)` }}>
              {[...PARTNERS, ...PARTNERS].map((p, i) => (
                <div key={i} className="flex items-center gap-3 px-6 py-4 rounded-2xl bg-white border border-[#D8D4C9] shadow-sm min-w-[220px] flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-[#1B4326] text-[#F4F1EA] flex items-center justify-center font-bold text-sm">
                    {p.split(' ').map((w) => w[0]).join('').slice(0, 2)}
                  </div>
                  <span className="text-sm font-semibold text-[#1B4326]">{p}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
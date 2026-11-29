// Kelappa Landing — main page composition

const { useState: useStateL } = React;

// ── Counter (abacus.jasoncameron.dev — no-auth pageview counter) ─
const COUNTER_NS = 'kelappa-2026';
const counterHit = (key) => {
  // abacus increments on GET only (POST / sendBeacon are ignored). Use an
  // Image so the request still fires while the browser navigates away on a
  // download or outbound-link click.
  try {
    new Image().src = `https://abacus.jasoncameron.dev/hit/${COUNTER_NS}/${key}?t=${Date.now()}`;
  } catch (_) {
    /* counting is best-effort — never block the click */
  }
};

// ── Responsive: <768px counts as mobile ─────────────────────
function useIsMobile(bp = 768) {
  const [m, setM] = React.useState(
    typeof window !== 'undefined' ? window.innerWidth < bp : false
  );
  React.useEffect(() => {
    const onR = () => setM(window.innerWidth < bp);
    window.addEventListener('resize', onR);
    return () => window.removeEventListener('resize', onR);
  }, [bp]);
  return m;
}

// ── Reusable: smile underline under any inline span ────────
function SmileSpan({ children, color, height = 18 }) {
  return (
    <span style={{ position: 'relative', display: 'inline-block', whiteSpace: 'nowrap' }}>
      {children}
      <svg viewBox="0 0 160 24" preserveAspectRatio="none" style={{ position: 'absolute', left: -4, right: -4, bottom: -(height * 0.5), width: 'calc(100% + 8px)', height, overflow: 'visible' }}>
        <path d="M2 6 Q 80 26 158 6" stroke={color} strokeWidth="6" fill="none" strokeLinecap="round" />
      </svg>
    </span>
  );
}

// ── Section shell ─────────────────────────────────────────
function Sec({ bg, color, children, pad = '120px 40px', padMobile = '72px 20px', id }) {
  const isMobile = useIsMobile();
  return (
    <section id={id} style={{ background: bg, color, padding: isMobile ? padMobile : pad, position: 'relative', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative' }}>
        {children}
      </div>
    </section>
  );
}

function Eyebrow({ children, color }) {
  return (
    <div style={{ fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', color, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 }}>{children}</div>
  );
}

function H({ children, size = 72, color, weight = 700, ls = '-0.035em', lh = 1.02, style = {} }) {
  const minSize = Math.max(28, Math.round(size * 0.5));
  const responsiveSize = `clamp(${minSize}px, 6.5vw, ${size}px)`;
  return (
    <h2 style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: weight, fontSize: responsiveSize, letterSpacing: ls, lineHeight: lh, color, margin: 0, ...style }}>{children}</h2>
  );
}

// ── LANGUAGE SWITCHER (EN / RU, top-right) ─────────────────
const LANG_EASE = 'cubic-bezier(.2,.8,.2,1)';

function LangSwitch({ t, lang, onChange, label }) {
  return (
    <div role="group" aria-label={label} className="k-lang" style={{
      display: 'flex', padding: 4, gap: 4, borderRadius: 999,
      background: t.shell, border: `1px solid ${t.sand}`,
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    }}>
      {KelappaLang.SUPPORTED.map((code) => {
        const isActive = lang === code;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(code)}
            className="k-lang-btn"
            style={{
              border: 'none', cursor: isActive ? 'default' : 'pointer',
              minWidth: 40, height: 28, padding: '0 12px', borderRadius: 999,
              background: isActive ? t.cream : 'transparent',
              color: isActive ? t.ink : t.husk,
              boxShadow: isActive ? '0 1px 2px rgb(80 40 10 / .08), 0 2px 6px rgb(80 40 10 / .06)' : 'none',
              fontFamily: 'inherit', fontWeight: 600, fontSize: 12,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              transition: `background-color 120ms ${LANG_EASE}, color 120ms ${LANG_EASE}`,
            }}
          >{code}</button>
        );
      })}
    </div>
  );
}

// ── NAV ────────────────────────────────────────────────────
function Nav({ t, copy, lang, setLang }) {
  const [scrolled, setScrolled] = React.useState(false);
  const isMobile = useIsMobile();
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 50,
      background: scrolled ? `${withAlpha(t.cream, 'f2')}` : 'transparent',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? `1px solid ${t.sand}` : '1px solid transparent',
      transition: 'all 200ms ease',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: isMobile ? '14px 20px' : '18px 40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24 }}>
        <a href="#top" style={{ textDecoration: 'none' }}>
          <KelappaLogo size={22} fg={t.ink} mark={KELAPPA_BROWN} dots={t.cream} accent={t.coral} gap={10} />
        </a>
        <LangSwitch t={t} lang={lang} onChange={setLang} label={copy.nav.lang} />
      </div>
    </nav>
  );
}

// ── Where each app's button leads (order matches COPY.*.apps.items) ──
// `track` is an abacus key that must already exist — see /stats/.
const APP_LINKS = [
  { href: 'https://kelappa.com/ccv/',      track: 'open-ccv',      icon: '/icons/ccv.png' },
  { href: '/vtext/',                                              icon: '/icons/vtext.png' },
  { href: 'https://flofi.online',          track: 'dl-flofi',      icon: '/icons/flofi.svg', tile: true },
  { href: '/switcher/EN-RU-Switcher.dmg',  track: 'dl-switcher' },
  { href: '/teleprompter/Telesufler.dmg',  track: 'dl-telesufler' },
  { href: 'https://kelappa.com/onit/',     track: 'open-onit',     icon: '/icons/onit.png' },
  { href: 'https://padeltag.app/?from=kelappa', track: 'open-padeltag', icon: '/icons/padeltag.png', round: true },
  { href: 'https://kelappa.com/clipdeck/', track: 'open-clipdeck', icon: '/icons/clipdeck.png' },
];
const isDownload = (href) => href.endsWith('.dmg');
const appLinkProps = (link) => ({
  href: link.href, target: '_blank', rel: 'noopener noreferrer',
  onClick: () => link.track && counterHit(link.track),
});

// Real app icon when the app has one; the Kelappa mark otherwise.
// `tile` icons are free-form artwork (not a macOS squircle) and sit on a card.
function AppIcon({ link, name, size, t, fallback }) {
  if (!link.icon) return fallback;
  const img = <img src={link.icon} alt={`${name} icon`} width={size} height={size} loading="lazy" decoding="async" style={{ display: 'block', width: '100%', height: '100%', objectFit: 'contain', borderRadius: link.round ? size * 0.225 : 0 }} />;
  if (!link.tile) return <div style={{ width: size, height: size, flexShrink: 0 }}>{img}</div>;
  return (
    <div style={{ width: size, height: size, flexShrink: 0, borderRadius: size * 0.225, background: t.cream, border: `1px solid ${t.sand}`, padding: size * 0.14, boxSizing: 'border-box' }}>{img}</div>
  );
}

// ── HERO ───────────────────────────────────────────────────
function Hero({ t, copy }) {
  const isMobile = useIsMobile();
  return (
    <Sec bg={t.cream} color={t.ink} pad="80px 40px 100px" padMobile="56px 20px 72px" id="top">
      {/* gradient blobs */}
      <div style={{ position: 'absolute', right: -200, top: -100, width: 600, height: 600, borderRadius: '50%', background: `radial-gradient(circle at 30% 30%, ${t.saffron}, ${t.coral} 50%, transparent 72%)`, opacity: 0.55, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: -180, bottom: -240, width: 460, height: 460, borderRadius: '50%', background: `radial-gradient(circle at 40% 40%, ${t.lagoon}, transparent 70%)`, opacity: 0.4, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', maxWidth: 920 }}>
        <h1 style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 700, fontSize: 'clamp(36px, 8vw, 96px)', letterSpacing: '-0.04em', lineHeight: 0.98, color: t.ink, margin: 0 }}>
          {copy.hero.h_pre}{' '}
          <span style={{ whiteSpace: 'nowrap' }}>
            <SmileSpan color={t.coral} height={isMobile ? 14 : 22}>{copy.hero.h_hl}</SmileSpan>{copy.hero.h_post}
          </span>
        </h1>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 18 : 22, lineHeight: 1.5, color: t.husk, marginTop: isMobile ? 24 : 32, maxWidth: 560 }}>
          <span style={{ display: 'block' }}>{copy.hero.sub_q}</span>
          <span style={{ display: 'block', color: t.ink }}>{copy.hero.sub_a}</span>
        </p>
        <div style={{ marginTop: 36, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <a href="#apps" style={{
            background: KELAPPA_BROWN, color: t.cream, fontSize: 15, padding: '15px 24px',
            borderRadius: 999, textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500, whiteSpace: 'nowrap',
          }}>{copy.hero.cta_primary} →</a>
          <a href="#manifesto" style={{
            border: `1px solid ${withAlpha(t.husk, '40')}`, color: t.ink, fontSize: 15, padding: '15px 24px',
            borderRadius: 999, textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 500, whiteSpace: 'nowrap',
          }}>{copy.hero.cta_secondary}</a>
        </div>
      </div>

    </Sec>
  );
}

// ── MANIFESTO ─────────────────────────────────────────────
function Manifesto({ t, copy }) {
  const isMobile = useIsMobile();
  return (
    <Sec bg={t.shell} color={t.ink} id="manifesto">
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.4fr', gap: isMobile ? 28 : 80, alignItems: 'start' }}>
        <div>
          <Eyebrow color={t.husk}>{copy.manifesto.eyebrow}</Eyebrow>
          <H color={t.ink} size={54} style={{ marginTop: 16 }}>{copy.manifesto.h}</H>
        </div>
        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 17 : 19, lineHeight: 1.6, color: t.ink }}>
          <p style={{ margin: '0 0 22px' }}>{copy.manifesto.p1}</p>
          <p style={{ margin: 0 }}>{copy.manifesto.p2}</p>
          <p style={{ margin: '28px 0 0', fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 600, fontSize: isMobile ? 20 : 24, lineHeight: 1.3, letterSpacing: '-0.015em' }}>{copy.manifesto.p3}</p>
        </div>
      </div>
    </Sec>
  );
}

// ── PRINCIPLES ────────────────────────────────────────────
function Principles({ t, copy }) {
  const isMobile = useIsMobile();
  return (
    <Sec bg={t.cream} color={t.ink} id="principles">
      <div style={{ maxWidth: 800, marginBottom: isMobile ? 40 : 64 }}>
        <Eyebrow color={t.husk}>{copy.principles.eyebrow}</Eyebrow>
        <H color={t.ink} size={56} style={{ marginTop: 16 }}>{copy.principles.h}</H>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: isMobile ? 14 : 18 }}>
        {copy.principles.items.map((p, i) => (
          <div key={p.n} style={{
            background: i === 0 ? KELAPPA_BROWN : t.shell,
            color: i === 0 ? t.cream : t.ink,
            borderRadius: 22, padding: '28px 28px 32px',
            display: 'flex', flexDirection: 'column', gap: 14, minHeight: 240,
          }}>
            <div style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 12, opacity: 0.6, letterSpacing: '0.04em' }}>{p.n}</div>
            <div style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 600, fontSize: 24, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{p.title}</div>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 14.5, lineHeight: 1.55, opacity: i === 0 ? 0.85 : 0.7, marginTop: 'auto' }}>{p.body}</div>
          </div>
        ))}
      </div>
    </Sec>
  );
}

// ── APPS ──────────────────────────────────────────────────
function AppsSection({ t, copy }) {
  const isMobile = useIsMobile();
  const mocks = [CCVMock, VTextMock, FloFiMock, SwitcherMock, TelesuflerMock, OnitMock, PadelTagMock, ClipdeckMock];
  const mockCopy = ['ccv', 'vtext', 'flofi', 'switcher', 'telesufler', 'onit', 'padeltag', 'clipdeck'];
  const bgs   = ['husk',  'coral', 'lagoon', 'saffron', 'ink',   'sand',  'ink',   'coral'];
  const marks = ['cream', 'cream', 'brown',  'brown',   'coral', 'brown', 'cream', 'cream'];
  const dots  = ['husk',  'coral', 'cream',  'cream',   'cream', 'cream', 'cream', 'cream'];

  const resolve = (key) => key === 'brown' ? KELAPPA_BROWN : t[key];

  return (
    <Sec bg={t.cream} color={t.ink} id="apps">
      <div style={{ maxWidth: 780, marginBottom: isMobile ? 36 : 64 }}>
        <Eyebrow color={t.husk}>{copy.apps.eyebrow}</Eyebrow>
        <H color={t.ink} size={56} style={{ marginTop: 16 }}>{copy.apps.h}</H>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: isMobile ? 16 : 22 }}>
        {copy.apps.items.map((a, i) => {
          const Mock = mocks[i];
          const reverse = !isMobile && i % 2 === 1;
          return (
            <div key={a.name} style={{
              display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr', gap: isMobile ? 28 : 60,
              background: t.shell, borderRadius: isMobile ? 22 : 28, padding: isMobile ? '32px 24px' : '48px 56px',
              alignItems: 'center',
            }}>
              <div style={{ order: reverse ? 2 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 18 }}>
                  <AppIcon link={APP_LINKS[i]} name={a.name} size={isMobile ? 56 : 72} t={t}
                    fallback={<FinalIcon size={isMobile ? 56 : 72} bg={resolve(bgs[i])} mark={resolve(marks[i])} dots={resolve(dots[i])} />} />
                  <div>
                    <div style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 600, fontSize: isMobile ? 22 : 28, color: t.ink, letterSpacing: '-0.025em' }}>{a.name}</div>
                    <div style={{ fontSize: 11.5, color: t.husk, letterSpacing: '0.04em', marginTop: 2 }}>{a.sub}</div>
                  </div>
                </div>
                <div style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 600, fontSize: isMobile ? 24 : 32, lineHeight: 1.15, letterSpacing: '-0.025em', color: t.ink, textWrap: 'balance' }}>
                  {a.tagline}
                </div>
                <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 15 : 16, lineHeight: 1.6, color: t.husk, marginTop: 18, maxWidth: 480 }}>{a.desc}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginTop: 26, flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {a.platforms.map((p) => (
                      <span key={p} style={{ fontSize: 11, padding: '5px 11px', borderRadius: 999, background: t.cream, color: t.husk, border: `1px solid ${t.sand}`, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 500 }}>{p}</span>
                    ))}
                  </div>
                  <span style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', color: a.available ? t.palm : t.husk, fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600 }}>{copy.apps.status}</span>
                </div>
                <a {...appLinkProps(APP_LINKS[i])} style={{
                  display: 'inline-block', marginTop: 22,
                  background: KELAPPA_BROWN, color: t.cream, fontSize: 14, padding: '12px 20px',
                  borderRadius: 999, textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 500, whiteSpace: 'nowrap',
                }}>{isDownload(APP_LINKS[i].href) ? copy.apps.download : copy.apps.cta} →</a>
              </div>
              <div style={{ order: reverse ? 1 : 2, display: 'flex', justifyContent: 'center', maxWidth: '100%', overflow: 'hidden' }}>
                <div style={{ maxWidth: '100%', transform: isMobile ? 'scale(0.85)' : 'none', transformOrigin: 'center' }}>
                  <Mock t={t} m={copy.mocks[mockCopy[i]]} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Sec>
  );
}

// ── STUDIO ────────────────────────────────────────────────
function Studio({ t, copy }) {
  const isMobile = useIsMobile();
  return (
    <Sec bg={KELAPPA_BROWN} color={t.cream} id="studio">
      <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr', gap: isMobile ? 32 : 80, alignItems: 'center' }}>
        {/* photo placeholder */}
        <div style={{ aspectRatio: isMobile ? '5/4' : '4/5', background: `linear-gradient(140deg, ${t.saffron}, ${t.coral} 60%, ${t.husk})`, borderRadius: 22, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 14, color: t.cream, fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            <MarkDots size={isMobile ? 64 : 88} ring={t.cream} fill={t.cream} dots={KELAPPA_BROWN} ringWidth={0.01} dotR={5} />
            <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.85 }}>Studio photo · placeholder</div>
          </div>
        </div>
        <div>
          <Eyebrow color={t.saffron}>{copy.studio.eyebrow}</Eyebrow>
          <H color={t.cream} size={56} style={{ marginTop: 16 }}>{copy.studio.h}</H>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: isMobile ? 16 : 18, lineHeight: 1.6, color: t.cream, opacity: 0.85, marginTop: 26 }}>{copy.studio.p}</p>
          <p style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 500, fontSize: isMobile ? 18 : 22, lineHeight: 1.4, letterSpacing: '-0.015em', color: t.coral, marginTop: 22 }}>{copy.studio.p2}</p>
        </div>
      </div>
    </Sec>
  );
}

// ── CTA ───────────────────────────────────────────────────
function CtaSection({ t, copy }) {
  return (
    <Sec bg={t.cream} color={t.ink} id="cta" pad="140px 40px 140px" padMobile="80px 20px 80px">
      <div style={{ position: 'absolute', right: -100, top: -80, width: 380, height: 380, borderRadius: '50%', background: `radial-gradient(circle at 40% 40%, ${t.saffron}, ${t.coral} 55%, transparent 75%)`, opacity: 0.4, pointerEvents: 'none' }} />
      <div style={{ position: 'relative', maxWidth: 840, textAlign: 'center', margin: '0 auto' }}>
        <Eyebrow color={t.husk}>{copy.cta.eyebrow}</Eyebrow>
        <h2 style={{ fontFamily: "'Hanken Grotesque', sans-serif", fontWeight: 700, fontSize: 'clamp(34px, 7vw, 80px)', letterSpacing: '-0.04em', lineHeight: 1.02, color: t.ink, margin: '20px 0 0' }}>
          {copy.cta.h_pre}{' '}
          {/* no nowrap around h_post: "одно приложение сегодня." is wider than a phone */}
          <SmileSpan color={t.coral} height={20}>{copy.cta.h_hl}</SmileSpan>{copy.cta.h_post}
        </h2>
        <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: 18, lineHeight: 1.55, color: t.husk, marginTop: 28, maxWidth: 600, marginLeft: 'auto', marginRight: 'auto' }}>{copy.cta.sub}</p>
        <a href="#apps" style={{
          display: 'inline-block', marginTop: 36,
          background: KELAPPA_BROWN, color: t.cream, fontSize: 16, padding: '17px 28px',
          borderRadius: 999, textDecoration: 'none', fontFamily: "'Plus Jakarta Sans', sans-serif",
          fontWeight: 500, whiteSpace: 'nowrap',
        }}>{copy.cta.btn} →</a>
      </div>
    </Sec>
  );
}

// ── FOOTER ────────────────────────────────────────────────
function Footer({ t, copy }) {
  const isMobile = useIsMobile();
  return (
    <footer style={{ background: t.ink, color: t.cream, padding: isMobile ? '56px 20px 32px' : '80px 40px 40px', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : `1.6fr ${'1fr '.repeat(copy.footer.cols.length).trim()}`, gap: isMobile ? 28 : 40, paddingBottom: isMobile ? 36 : 60, borderBottom: `1px solid ${withAlpha(t.cream, '20')}` }}>
          <div>
            <KelappaLogo size={28} fg={t.cream} mark={t.cream} dots={t.ink} accent={t.coral} gap={12} />
            <p style={{ fontSize: 14, lineHeight: 1.55, color: t.cream, opacity: 0.7, marginTop: 22, maxWidth: 320 }}>{copy.footer.tag}</p>
          </div>
          {copy.footer.cols.map((col) => (
            <div key={col.h}>
              <div style={{ fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', opacity: 0.6, fontWeight: 600 }}>{col.h}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {col.l.map((item, i) => (
                  <li key={item}><a {...appLinkProps(APP_LINKS[i])} style={{ color: t.cream, opacity: 0.85, textDecoration: 'none', fontSize: 14.5 }}>{item}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 24, display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? 8 : 0, justifyContent: 'space-between', alignItems: isMobile ? 'flex-start' : 'center', fontSize: 12, color: t.cream, opacity: 0.55 }}>
          <span>{copy.footer.legal}</span>
          <span>v1.0</span>
        </div>
      </div>
    </footer>
  );
}

// ── PAGE ROOT ─────────────────────────────────────────────
function Landing({ t }) {
  const [lang, setLangState] = React.useState(KelappaLang.get);
  const copy = COPY[lang];
  React.useEffect(() => { counterHit('visits'); }, []);
  React.useEffect(() => KelappaLang.onChange(setLangState), []);
  React.useEffect(() => { document.title = copy.meta.title; }, [copy]);
  return (
    <div style={{ background: t.cream, color: t.ink, minHeight: '100vh' }}>
      <Nav t={t} copy={copy} lang={lang} setLang={KelappaLang.set} />
      <Hero t={t} copy={copy} />
      <Manifesto t={t} copy={copy} />
      <AppsSection t={t} copy={copy} />
      <CtaSection t={t} copy={copy} />
      <Footer t={t} copy={copy} />
    </div>
  );
}

Object.assign(window, { Landing, SmileSpan });

import { useEffect, useState } from "react";
import heroAsset from "@/assets/hero.jpg.asset.json";
import service1 from "@/assets/service1.jpg";
import service2 from "@/assets/service2.jpg";
import { WaIcon, TgIcon, TtIcon, Star, Check } from "./icons";
import Reviews from "./Reviews";

import {
  BRAND,
  BRAND_1,
  BRAND_2,
  FAQ,
  FLASH,
  NAV,
  ORGANIC_STEPS,
  SERVICES,
  SPIRITUAL_LIST,
  STEPS,
  TAGLINE,
  TELEGRAM,
  TELEGRAM_HANDLE,
  TIKTOK,
  TIKTOK_HANDLE,
  WA_NUMBER,
  WA_NUMBER_2,
  WHATSAPP,
  WHATSAPP_2,
  type VariantId,
} from "@/data/site";

function useReveal(dep: string) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

function useParallax() {
  const [y, setY] = useState(0);
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(Math.min(window.scrollY, 500)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);
  return y;
}

export default function SiteView({ variant }: { variant: VariantId }) {
  const [open, setOpen] = useState(false);
  useReveal(variant);
  const py = useParallax();

  return (
    <div className={`pb pb--${variant}`} dir="rtl">
      <a className="fab fab--whatsapp" href={WHATSAPP} target="_blank" rel="noopener" aria-label="تواصل عبر واتساب">
        <WaIcon s={28} />
      </a>
      <a className="fab fab--telegram" href={TELEGRAM} target="_blank" rel="noopener" aria-label="تيليغرام">
        <TgIcon s={26} />
      </a>
      <a className="fab fab--tiktok" href={TIKTOK} target="_blank" rel="noopener" aria-label="تيك توك">
        <TtIcon s={24} />
      </a>

      <div className="topbar">
        <div className="container topbar__in">
          <span className="topbar__tag">{TAGLINE}</span>
          <a href={WHATSAPP} target="_blank" rel="noopener">
            <WaIcon s={15} /> <span className="ltr">{WA_NUMBER}</span>
          </a>
          <a href={WHATSAPP_2} target="_blank" rel="noopener">
            <WaIcon s={15} /> <span className="ltr">{WA_NUMBER_2}</span>
          </a>
        </div>
      </div>

      <header className="site-header">
        <nav className="nav" aria-label="القائمة الرئيسية">
          <a className="brand" href="#top" onClick={() => setOpen(false)}>
            <span className="brand__name">{BRAND_1}</span>
            <span className="brand__sub">{BRAND_2}</span>
          </a>
          <div className="nav__links">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </div>
          <div className="nav__social">
            <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="واتساب" className="soc soc--wa">
              <WaIcon s={17} />
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener" aria-label="تيك توك" className="soc soc--tt">
              <TtIcon s={16} />
            </a>
            <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تيليغرام" className="soc soc--tg">
              <TgIcon s={17} />
            </a>
          </div>
          <button className="menu-btn" aria-label="فتح القائمة" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </nav>
        {open && (
          <div className="container mobile-menu">
            {NAV.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
            <div className="mobile-menu__soc">
              <a className="btn btn--wa" href={WHATSAPP} target="_blank" rel="noopener">
                <WaIcon s={18} /> واتساب
              </a>
              <a className="btn btn--tt" href={TIKTOK} target="_blank" rel="noopener">
                <TtIcon s={16} /> تيك توك
              </a>
              <a className="btn btn--tg" href={TELEGRAM} target="_blank" rel="noopener">
                <TgIcon s={16} /> تيليغرام
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container hero__grid">
            <div className="reveal">
              <span className="eyebrow">
                <Star s={16} /> {BRAND_2}
              </span>
              <p className="hero__brand">{BRAND}</p>
              <h1 className="hero__title">
                قراءة شخصية <em>واستشارة روحية</em>
              </h1>
              <p className="hero__desc">تواصل معنا بسرية واحترام، حضوريًا أو عن بُعد.</p>
              <div className="flash">✦ {FLASH} ✦</div>
              <div className="hero__cta">
                <a className="btn btn--primary" href={WHATSAPP} target="_blank" rel="noopener">
                  <WaIcon s={20} /> تواصل عبر واتساب
                </a>
                <a className="btn btn--ghost" href="#services">
                  اكتشف الخدمات
                </a>
              </div>
              <ul className="ticks">
                <li>
                  <Check /> سرية واحترام
                </li>
                <li>
                  <Check /> تواصل حضوري وعن بُعد
                </li>
                <li>
                  <Check /> حجز مسبق
                </li>
              </ul>
            </div>
            <div className="hero__frame reveal" style={{ transform: `translateY(${py * -0.04}px)` }}>
              <div className="hero__glow" aria-hidden="true" />
              <img src={heroAsset.url} alt={`صورة ${BRAND}`} loading="eager" decoding="async" />
            </div>
          </div>
        </section>

        {/* من نحن */}
        <section className="section section--tint" id="about">
          <div className="container panel panel--img reveal">
            <div>
              <span className="eyebrow">من نحن</span>
              <h2 className="h2">
                الشريف <span>مول البركة</span>
              </h2>
              <p className="lead">
                نعمل على الاستماع الجيد لكل حالة، واحترام خصوصية الشخص وسرية ما يشاركه معنا. التواصل
                واضح ومباشر، مع مرافقة صادقة خطوة بخطوة، دون وعود مبالغ فيها ولا تعقيد.
              </p>
              <div className="cards cards--3 cards--mini">
                <article className="card">
                  <h3 className="card__title">الاستماع</h3>
                  <p className="card__text">وقت كافٍ لفهم حالتك قبل أي خطوة.</p>
                </article>
                <article className="card">
                  <h3 className="card__title">الخصوصية</h3>
                  <p className="card__text">كل ما تشاركه يبقى سريًا ولا يُنشر أبدًا.</p>
                </article>
                <article className="card">
                  <h3 className="card__title">المرافقة</h3>
                  <p className="card__text">متابعة الحالة حتى استقرار الوضع.</p>
                </article>
              </div>
            </div>
            <img src={service1} alt="أجواء روحانية مغربية" loading="lazy" decoding="async" />
          </div>
        </section>

        {/* الخدمات */}
        <section className="section" id="services">
          <div className="container center reveal">
            <span className="eyebrow">خدماتنا</span>
            <h2 className="h2">
              مجالات <span>الخدمة</span>
            </h2>
            <div className="divider" />
            <p className="lead">خدمات مختارة بعناية، تجمع بين القراءة الدقيقة والمرافقة المستمرة.</p>
          </div>
          <div className="container">
            <div className="cards cards--3 reveal">
              {SERVICES.map((s) => (
                <article className="card" key={s.n}>
                  <div className="card__top">
                    <div className="card__ico">
                      <Star />
                    </div>
                    <span className="card__n">{s.n}</span>
                  </div>
                  <h3 className="card__title">{s.t}</h3>
                  <p className="card__text">{s.d}</p>
                  <a className="card__more" href={WHATSAPP} target="_blank" rel="noopener">
                    المزيد ←
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* الأمراض الروحية */}
        <section className="section section--tint" id="spiritual">
          <div className="container reveal">
            <div className="center">
              <span className="eyebrow">القسم الأول</span>
              <h2 className="h2">
                قراءة شخصية للأفراد — <span>الأمراض الروحية</span>
              </h2>
              <div className="divider" />
            </div>
            <div className="panel panel--img">
              <img src={service1} alt="قراءة شخصية للأفراد — الأمراض الروحية" loading="lazy" decoding="async" />
              <div>
                <p className="lead">
                  تشخيص ومرافقة روحية للحالات التي يصفها الشخص بأنها مرتبطة بالسحر بجميع أنواعه،
                  والمس، والعين، والحسد، والتابعة، والتوكال.
                </p>
                <div className="goldcard">
                  <span className="goldcard__k">✦</span>
                  <span>{FLASH}</span>
                </div>
                <ul className="pills">
                  {SPIRITUAL_LIST.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a className="btn btn--primary btn--wide" href={WHATSAPP} target="_blank" rel="noopener">
                  <WaIcon s={20} /> طلب قراءة شخصية
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* الأمراض العضوية */}
        <section className="section section--med" id="organic">
          <div className="container reveal">
            <div className="center">
              <span className="eyebrow eyebrow--med">القسم الثاني</span>
              <h2 className="h2">
                قراءة شخصية للأفراد — <span>الأمراض العضوية</span>
              </h2>
              <div className="divider" />
            </div>
            <div className="panel panel--med panel--img">
              <div>
                <p className="lead">تشخيص المرض وإحالة المريض مباشرة على الطبيب المختص.</p>
                <div className="flash flash--outline">الأمراض العضوية نحيلها مباشرة إلى طبيب مختص</div>
                <ol className="oplist">
                  {ORGANIC_STEPS.map((s, i) => (
                    <li key={s}>
                      <span>{String(i + 1).padStart(2, "0")}</span>
                      {s}
                    </li>
                  ))}
                </ol>
                <p className="note">
                  هذا الموقع لا يستبدل الطبيب أو التشخيص الطبي. الحالات والأعراض العضوية تُحال إلى
                  الطبيب المختص.
                </p>
                <a className="btn btn--ghost" href={WHATSAPP} target="_blank" rel="noopener">
                  <WaIcon s={18} /> التواصل والاستفسار
                </a>
              </div>
              <img src={service2} alt="استشارة وتوجيه إلى الطبيب المختص" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        {/* العلاج في الحين */}
        <section className="section instant">
          <div className="container center reveal">
            <div className="dial" aria-hidden="true">
              <span className="dial__ring" />
              <span className="dial__ring dial__ring--2" />
              <span className="dial__txt">&lt; 60s</span>
            </div>
            <h2 className="h2">
              العلاج <span>في الحين</span>
            </h2>
            <div className="divider" />
            <p className="lead">جلسة علاج روحي فورية وفي أقل من دقيقة.</p>
            <a className="btn btn--primary" href={WHATSAPP} target="_blank" rel="noopener">
              <WaIcon s={20} /> ابدأ الآن
            </a>
          </div>
        </section>

        {/* كيف يتم التواصل */}
        <section className="section section--tint" id="how">
          <div className="container">
            <div className="center reveal">
              <span className="eyebrow">الخطوات</span>
              <h2 className="h2">
                كيف يتم <span>التواصل؟</span>
              </h2>
              <div className="divider" />
            </div>
            <div className="steps reveal">
              {STEPS.map((s) => (
                <div className="step" key={s.n}>
                  <div className="step__n">{s.n}</div>
                  <h3 className="step__t">{s.t}</h3>
                  <p className="step__d">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* تواصل من أي مكان */}
        <section className="section" id="contact">
          <div className="container center reveal">
            <span className="eyebrow">تواصل من أي مكان</span>
            <h2 className="h2">
              تواصل <span>معنا</span>
            </h2>
            <div className="divider" />
            <div className="tiles">
              <a className="tile" href={WHATSAPP} target="_blank" rel="noopener">
                <WaIcon s={30} />
                <span className="tile__l">WhatsApp</span>
                <span className="tile__v">{WA_NUMBER}</span>
              </a>
              <a className="tile" href={WHATSAPP_2} target="_blank" rel="noopener">
                <WaIcon s={30} />
                <span className="tile__l">WhatsApp 2</span>
                <span className="tile__v">{WA_NUMBER_2}</span>
              </a>
              <a className="tile" href={TELEGRAM} target="_blank" rel="noopener">
                <TgIcon s={30} />
                <span className="tile__l">Telegram</span>
                <span className="tile__v">{TELEGRAM_HANDLE}</span>
              </a>
              <a className="tile" href={TIKTOK} target="_blank" rel="noopener">
                <TtIcon s={28} />
                <span className="tile__l">TikTok</span>
                <span className="tile__v">{TIKTOK_HANDLE}</span>
              </a>
            </div>
          </div>
        </section>

        {/* السوشيال */}
        <section className="section section--tint">
          <div className="container">
            <div className="social reveal">
              <div className="social__card">
                <TtIcon s={34} />
                <div className="social__handle">{TIKTOK_HANDLE}</div>
                <p className="card__text">تابع الفيديوهات الجديدة على تيك توك.</p>
                <a className="btn btn--tt" href={TIKTOK} target="_blank" rel="noopener">
                  زيارة TikTok
                </a>
              </div>
              <div className="social__card">
                <TgIcon s={34} />
                <div className="social__handle">{TELEGRAM_HANDLE}</div>
                <p className="card__text">انضم إلى القناة على تيليغرام.</p>
                <a className="btn btn--tg" href={TELEGRAM} target="_blank" rel="noopener">
                  زيارة Telegram
                </a>
              </div>
            </div>
          </div>
        </section>

        <Reviews />

        {/* FAQ */}

        <section className="section" id="faq">
          <div className="container center reveal">
            <span className="eyebrow">الأسئلة الشائعة</span>
            <h2 className="h2">
              أسئلة <span>متكررة</span>
            </h2>
            <div className="divider" />
          </div>
          <div className="container faq reveal">
            {FAQ.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer">
          <div className="footer__brand">{BRAND_1}</div>
          <div className="brand__sub">{BRAND_2}</div>
          <nav className="footer__nav" aria-label="روابط الموقع">
            {NAV.map(([href, label]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <div className="footer__soc">
            <a href={WHATSAPP} target="_blank" rel="noopener" aria-label="واتساب" className="soc soc--wa">
              <WaIcon s={18} />
            </a>
            <a href={TIKTOK} target="_blank" rel="noopener" aria-label="تيك توك" className="soc soc--tt">
              <TtIcon s={17} />
            </a>
            <a href={TELEGRAM} target="_blank" rel="noopener" aria-label="تيليغرام" className="soc soc--tg">
              <TgIcon s={18} />
            </a>
          </div>
          <div className="footer__meta">© 2026 {BRAND} — جميع الحقوق محفوظة.</div>
        </div>
      </footer>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Star } from "./icons";
import { supabase } from "@/integrations/supabase/client";

type Review = { id: string; name: string; rating: number; comment: string; created_at: string };

function Stars({ n, size = 16 }: { n: number; size?: number }) {
  return (
    <span className="rv__stars" aria-label={`تقييم ${n} من 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={i <= n ? "is-on" : ""}>
          <Star s={size} />
        </span>
      ))}
    </span>
  );
}

function fmtDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("ar-MA", { year: "numeric", month: "long", day: "numeric" }).format(
      new Date(iso),
    );
  } catch {
    return "";
  }
}

export default function Reviews() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;

    const loadReviews = async () => {
      try {
        const { data } = await supabase
          .from("reviews")
          .select("id, name, rating, comment, created_at")
          .eq("status", "approved")
          .order("created_at", { ascending: false })
          .limit(60);
        if (alive && data) setReviews(data as Review[]);
      } catch (err) {
        // Supabase est optionnel pour cette version statique : le contenu principal doit rester disponible.
        console.warn("[Reviews] Service indisponible, affichage sans avis.", err);
      }
    };

    void loadReviews();
    return () => {
      alive = false;
    };
  }, []);

  const count = reviews.length;
  const avg = count ? reviews.reduce((a, r) => a + r.rating, 0) / count : 0;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim();
    const t = text.trim();
    if (!n || n.length > 60) return setError("يرجى كتابة اسم صحيح (حتى 60 حرفًا).");
    if (!t || t.length > 600) return setError("يرجى كتابة تجربتك (حتى 600 حرف).");
    if (rating < 1 || rating > 5) return setError("اختر تقييمًا من 1 إلى 5.");
    setError("");
    setBusy(true);
    try {
      const { error: err } = await supabase
        .from("reviews")
        .insert({ name: n, rating, comment: t, status: "pending" });
      if (err) {
        setError("تعذّر إرسال التقييم، يرجى المحاولة مرة أخرى.");
        return;
      }
    } catch (err) {
      console.warn("[Reviews] Service indisponible, impossible d’envoyer l’avis.", err);
      setError("تعذّر إرسال التقييم، يرجى المحاولة مرة أخرى.");
      return;
    } finally {
      setBusy(false);
    }
    setSent(true);
    setName("");
    setText("");
    setRating(5);
  };

  return (
    <section className="section section--tint" id="reviews">
      <div className="container center reveal">
        <span className="eyebrow">
          <Star s={16} /> آراء الزوار
        </span>
        <h2 className="h2">
          ⭐ آراء الزوار <span>والمستفيدين</span>
        </h2>
        <div className="divider" />
        <p className="lead">تجارب وآراء من اختاروا مشاركة تجربتهم معنا.</p>

        <div className="rv__summary">
          <div className="rv__avg">{count ? avg.toFixed(1) : "—"}</div>
          <div>
            <Stars n={Math.round(avg)} size={18} />
            <div className="rv__count">{count ? `${count} تقييم` : "لا توجد تقييمات منشورة بعد"}</div>
          </div>
        </div>
      </div>

      <div className="container reveal">
        {count > 0 ? (
          <div className="cards cards--3 rv__list">
            {reviews.map((r) => (
              <article className="card rv__card" key={r.id}>
                <div className="rv__head">
                  <h3 className="card__title">{r.name}</h3>
                  <span className="rv__date">{fmtDate(r.created_at)}</span>
                </div>
                <Stars n={r.rating} />
                <p className="card__text">{r.comment}</p>
              </article>
            ))}
          </div>
        ) : (
          <p className="rv__empty">التقييمات الجديدة تُراجع قبل نشرها. كن أول من يشاركنا تجربته.</p>
        )}

        <div className="center rv__actions">
          <button className="btn btn--primary" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            شاركنا تجربتك
          </button>
        </div>

        {open && (
          <form className="rv__form" onSubmit={submit} noValidate>
            {sent ? (
              <p className="rv__ok">شكرًا لك على مشاركة تجربتك معنا. سيتم مراجعة التقييم قبل نشره.</p>
            ) : (
              <>
                <label className="rv__field">
                  <span>الاسم</span>
                  <input value={name} maxLength={60} onChange={(e) => setName(e.target.value)} placeholder="اسمك" />
                </label>
                <div className="rv__field">
                  <span>التقييم</span>
                  <div className="rv__pick">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        type="button"
                        key={i}
                        className={`rv__pickbtn${i <= rating ? " is-on" : ""}`}
                        onClick={(e) => { e.preventDefault(); e.stopPropagation(); setRating(i); }}
                        aria-label={`${i} نجوم`}
                      >
                        <Star s={22} />
                      </button>
                    ))}
                  </div>
                </div>
                <label className="rv__field">
                  <span>تجربتك</span>
                  <textarea
                    value={text}
                    maxLength={600}
                    rows={4}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="اكتب تجربتك هنا…"
                  />
                </label>
                {error && <p className="rv__err">{error}</p>}
                <button className="btn btn--primary btn--wide" type="submit" disabled={busy}>
                  {busy ? "جارٍ الإرسال…" : "إرسال التقييم"}
                </button>
                <p className="note">تُراجع كل التقييمات قبل نشرها.</p>
              </>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

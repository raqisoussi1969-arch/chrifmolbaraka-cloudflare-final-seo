import { useEffect, useRef, useState } from "react";
import SiteView from "@/components/site/SiteView";
import { VARIANTS, type VariantId } from "@/data/site";

export default function Index() {
  const [variant, setVariant] = useState<VariantId>("royal");
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem("pb-variant") as VariantId | null;
    if (saved && VARIANTS.some((v) => v.id === saved)) setVariant(saved);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(target) &&
        buttonRef.current &&
        !buttonRef.current.contains(target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [open]);

  const pick = (id: VariantId) => {
    setVariant(id);
    localStorage.setItem("pb-variant", id);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="vfloat" dir="rtl" ref={panelRef}>
        <button
          ref={buttonRef}
          className="vfloat__btn"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="اختيار التصميم"
          title="اختيار التصميم"
        >
          <span>🎨</span>
          <span>الثيم</span>
        </button>
        {open && (
          <div className="vfloat__panel">
            <div className="vfloat__head">
              <span>اختيار التصميم</span>
              <button className="vfloat__close" onClick={() => setOpen(false)} aria-label="إغلاق">
                ×
              </button>
            </div>
            {VARIANTS.map((v) => (
              <button
                key={v.id}
                className={`vfloat__option${variant === v.id ? " is-active" : ""}`}
                onClick={() => pick(v.id)}
                aria-pressed={variant === v.id}
              >
                <span className="vfloat__ico">{v.icon}</span>
                <span className="vfloat__text">
                  <b>{v.label}</b>
                  <em>{v.sub}</em>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
      <SiteView key={variant} variant={variant} />
    </>
  );
}


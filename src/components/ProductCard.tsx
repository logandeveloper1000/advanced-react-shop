// src/components/ProductCard.tsx
import { useMemo, useEffect, useRef, useState } from "react";
import type { Product } from "../api/fakestore";

type Props = { product: Product; onAdd: (p: Product) => void };

function encodePlus(src: string) {
  try {
    const u = new URL(src);
    u.pathname = u.pathname.replace(/\+/g, "%2B");
    return u.toString();
  } catch {
    return (src || "").replace(/\+/g, "%2B");
  }
}

function toThumb(src: string) {
  const clean = encodePlus(src);
  // default thumb rule for most images
  return clean.replace(/_.jpg$/i, "_t.png");
}

function toProxy(url: string) {
  const withoutProto = url.replace(/^https?:\/\//, "");
  return `https://images.weserv.nl/?url=${encodeURIComponent(withoutProto)}`;
}

// ---- Special-case just this one product/image ----
const RAIN_JACKET_TITLE = "Rain Jacket Women Windbreaker Striped Climbing Raincoats";
const RAIN_JACKET_ORIG_SUFFIX = "/img/71HblAHs5xL._AC_UY879_-2.jpg";
const RAIN_JACKET_THUMB = "https://fakestoreapi.com/img/71HblAHs5xL._AC_UY879_-2t.png";

function specialCaseThumb(title: string, originalUrl: string): string | null {
  if (
    title.trim() === RAIN_JACKET_TITLE ||
    originalUrl.endsWith(RAIN_JACKET_ORIG_SUFFIX) ||
    originalUrl.includes("71HblAHs5xL._AC_UY879_-2.jpg")
  ) {
    return RAIN_JACKET_THUMB;
  }
  return null;
}
// --------------------------------------------------

export default function ProductCard({ product, onAdd }: Props) {
  const original = useMemo(() => encodePlus(product.image || ""), [product.image]);

  const thumb = useMemo(() => {
    const special = specialCaseThumb(product.title, original);
    if (special) return special;
    return original ? toThumb(original) : "";
  }, [product.title, original]);

  // 0 = original, 1 = (thumb or special), 2 = proxy(original)
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const tried = useRef<Set<number>>(new Set());

  useEffect(() => {
    setStage(0);
    tried.current = new Set();
  }, [product.id, original]);

  const src =
    stage === 0 ? original :
    stage === 1 ? thumb :
    stage === 2 ? toProxy(original) :
    original;

  return (
    <article className="card">
      <img
        src={src}
        alt={product.title}
        className="card-img"
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        onError={() => {
          const next = stage === 0 ? 1 : stage === 1 ? 2 : 2;
          if (!tried.current.has(next)) {
            tried.current.add(next);
            setStage(next);
          }
        }}
      />
      <div className="card-body">
        <h3 className="card-title">{product.title}</h3>
        <p className="card-meta">
          <span className="price">${product.price.toFixed(2)}</span>
          <span className="dot">•</span>
          <span className="category">{product.category}</span>
          <span className="dot">•</span>
          <span className="rating">⭐ {product.rating.rate.toFixed(1)}</span>
        </p>
        <p className="card-desc">{product.description}</p>
        <button className="btn" onClick={() => onAdd(product)}>
          Add to Cart
        </button>
      </div>
    </article>
  );
}

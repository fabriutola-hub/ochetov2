"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Search, X, ChevronRight, ArrowUpRight, Sparkles, Coffee, IceCream, CupSoda, MapPin, Clock, Phone, Mail } from "lucide-react";
import type { NavLink } from "@/types/matcharen";
import { MatchaRenHeader } from "./MatchaRenHeader";

const navLinks: NavLink[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "menu", href: "/menu" },
  { label: "location", href: "/location" },
  { label: "contact", href: "/contact" },
];

interface MenuCategory {
  index: string;
  title: string;
  count: string;
  intro: string;
  thumbnail: string;
  banner: string;
  products: MenuProduct[];
  icon: React.ReactNode;
}

interface MenuProduct {
  name: string;
  note?: string;
  group?: string;
  image: string;
  popular?: boolean;
  new?: boolean;
}

const menuCategories: MenuCategory[] = [
  {
    index: "01",
    title: "Bebidas Calientes — Con Café",
    count: "15",
    intro:
      "Nuestras bebidas calientes elaboradas con café de especialidad recién molido. Desde el espresso clásico hasta lattes con sabores únicos como dulce de leche, vainilla, coco y caramelo.",
    thumbnail: "/images/home/menu-item-matchadrink.webp",
    banner: "/images/menu/matcha-drink/main-banner.webp",
    icon: <Coffee size={20} />,
    products: [
      { name: "Espresso Simple", note: "12 Bs. — 1 oz.", image: "/images/home/osito-menu.png" },
      { name: "Espresso Doble", note: "14 Bs. — 2 oz.", image: "/images/home/osito-menu.png" },
      { name: "Americano", note: "15 Bs.", image: "/images/home/osito-menu.png", popular: true },
      { name: "Capuccino", note: "18 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Capuccino Vienés", note: "23 Bs. — Con crema batida", image: "/images/home/osito-menu.png" },
      { name: "Latte Mocca", note: "23 Bs. — Con chocolate", image: "/images/home/osito-menu.png" },
      { name: "Latte Ocheto", note: "23 Bs. — Con dulce de leche", image: "/images/home/osito-menu.png", popular: true },
      { name: "Latte Vainilla", note: "23 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Vainilla y Canela", note: "23 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Coco", note: "23 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Caramelo", note: "23 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Flat White", note: "22 Bs. — Bebida corta", image: "/images/home/osito-menu.png" },
      { name: "Capuccino Irlandés", note: "33 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Irlandés", note: "36 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Crema extra", note: "5 Bs. — Para cualquier bebida", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "02",
    title: "Bebidas Calientes — Sin Café",
    count: "03",
    intro:
      "Opciones calientes y reconfortantes sin cafeína. Chocolate caliente tradicional, con crema batida, y nuestro chai latte especiado, perfectos para cualquier momento del día.",
    thumbnail: "/images/home/menu-item-matchashake.webp",
    banner: "/images/menu/matcha-shake/main-banner.webp",
    icon: <CupSoda size={20} />,
    products: [
      { name: "Chocolate Caliente", note: "18 Bs.", image: "/images/home/osito-menu.png", popular: true },
      { name: "Chocolate con Crema", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Chai sin Café", note: "18 Bs.", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "03",
    title: "Repostería",
    count: "13",
    intro:
      "Nuestra selección de repostería artesanal, horneada diariamente. Galletas, croissants, brownies, pie de manzana y empanadas saladas para acompañar tu bebida favorita.",
    thumbnail: "/images/home/menu-item-mochicrepes.webp",
    banner: "/images/menu/mochi-crepes/main-banner.webp",
    icon: <Sparkles size={20} />,
    products: [
      { name: "Galleta Chips", note: "12 Bs. — Masa de vainilla", image: "/images/home/osito-menu.png" },
      { name: "Galleta Red Velvet", note: "12 Bs. — Con chispas de chocolate blanco y rellena de dulce de leche", image: "/images/home/osito-menu.png" },
      { name: "Galleta de Avena", note: "12 Bs. — Con chispas de chocolate", image: "/images/home/osito-menu.png", popular: true },
      { name: "Rollo de Canela", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Pie de Manzana", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Brownie de Chocolate", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Pie de Manzana con Helado", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Brownie de Chocolate con Helado", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Croissant de Chocolate", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Croissant de Queso", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Croissant de Jamón y Queso", note: "15 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Empanada 3 Quesos", note: "10 Bs. — 3 quesos con albahaca", image: "/images/home/osito-menu.png" },
      { name: "Empanada Jamón y Queso", note: "10 Bs.", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "04",
    title: "Frapuccinos",
    count: "05",
    intro:
      "Nuestros frappuccinos cremosos y helados son la combinación perfecta de café, hielo y sabores irresistibles. Prueba el clásico, el de Oreo o el especial con crema de whisky.",
    thumbnail: "/images/home/menu-item-matchamontbalnc.webp",
    banner: "/images/menu/matcha-mont-blanc/main-banner.webp",
    icon: <IceCream size={20} />,
    products: [
      { name: "Frappuccino", note: "21 Bs.", image: "/images/home/osito-menu.png", popular: true },
      { name: "Frappuccino Mocca", note: "23 Bs. — Con chocolate", image: "/images/home/osito-menu.png" },
      { name: "Frappuccino Ocheto", note: "23 Bs. — Con dulce de leche", image: "/images/home/osito-menu.png" },
      { name: "Frappuccino Oreo", note: "24 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Frappuccino Baileys", note: "35 Bs. — Con crema de whisky", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "05",
    title: "Ice Lattes",
    count: "08",
    intro:
      "Lattes fríos refrescantes con hielo, perfectos para los días calurosos. Desde el clásico latte frío hasta versiones con caramelo, vainilla, coco y nuestro signature Ocheto con dulce de leche.",
    thumbnail: "/images/home/menu-item-mochiicecream.webp",
    banner: "/images/menu/mochi-ice-cream/main-banner.webp",
    icon: <Coffee size={20} />,
    products: [
      { name: "Americano Frío", note: "18 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Frío", note: "19 Bs.", image: "/images/home/osito-menu.png", popular: true },
      { name: "Caramel Macchiato Vainilla", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Frío Mocca", note: "22 Bs. — Con chocolate", image: "/images/home/osito-menu.png" },
      { name: "Latte Frío Ocheto", note: "22 Bs. — Con dulce de leche", image: "/images/home/osito-menu.png", popular: true },
      { name: "Latte Frío Vainilla", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Frío Coco", note: "22 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Latte Frío Caramelo", note: "22 Bs.", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "06",
    title: "Frappes sin Café",
    count: "03",
    intro:
      "Opciones frías y cremosas sin cafeína. Frappés de fruta de temporada, con o sin leche, y nuestro smoothie de frutos rojos con yogur, todos coronados con crema batida.",
    thumbnail: "/images/home/menu-item-pints.webp",
    banner: "/images/menu/pints/main-banner.webp",
    icon: <Sparkles size={20} />,
    products: [
      { name: "Frappé en Agua", note: "18 Bs. — Fruta de temporada", image: "/images/home/osito-menu.png" },
      { name: "Frappé con Leche", note: "21 Bs. — Fruta de temporada + crema batida", image: "/images/home/osito-menu.png" },
      { name: "Smoothie Frutos Rojos", note: "23 Bs. — Combinación de frutos rojos, yogur, leche + crema batida", image: "/images/home/osito-menu.png", popular: true },
    ],
  },
  {
    index: "07",
    title: "Malteadas",
    count: "03",
    intro:
      "Malteadas cremosas y deliciosas, preparadas con helado de vainilla. Disfruta el clásico affogato o nuestras malteadas de café y Oreo, con o sin cafeína.",
    thumbnail: "/images/home/menu-item-softserve.webp",
    banner: "/images/menu/soft-serve/main-banner.webp",
    icon: <IceCream size={20} />,
    products: [
      { name: "Affogato", note: "20 Bs. — Helado de vainilla cubierto con café espresso caliente", image: "/images/home/osito-menu.png", popular: true },
      { name: "Malteada de Café", note: "24 Bs.", image: "/images/home/osito-menu.png" },
      { name: "Malteada de Oreo", note: "26 Bs. — Con café / Sin café", image: "/images/home/osito-menu.png" },
    ],
  },
  {
    index: "08",
    title: "Promociones / Especiales",
    count: "02",
    intro:
      "Nuestras creaciones especiales que no puedes dejar de probar. El Oso-misú, nuestro tiramisú al estilo Ocheto, y el tradicional cuñapé, perfectos para acompañar tu café.",
    thumbnail: "/images/home/osito-menu.png",
    banner: "/images/menu/mochi-fruit/main-banner.webp",
    icon: <Sparkles size={20} />,
    products: [
      { name: "Oso-misú", note: "Bs. 20 — Tiramisú al estilo Ocheto", image: "/images/home/osito-menu.png", popular: true },
      { name: "Cuñapé", note: "Bs. 10", image: "/images/home/osito-menu.png" },
    ],
  },
];

/* ─── Animation variants ─── */
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.8, 0.2, 1] as const } },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] as const } },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.2, 0.8, 0.2, 1] as const } },
};

/* ─── Reusable components ─── */
function RenButton({
  href,
  children,
  variant = "green",
}: {
  href: string;
  children: string;
  variant?: "green" | "light";
}) {
  return (
    <motion.a
      className={`ren-button ren-button-${variant}`}
      href={href}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
    >
      <span className="ren-button-text">
        <span>{children}</span>
        <span>{children}</span>
      </span>
      <span className="ren-button-dot" aria-hidden="true" />
    </motion.a>
  );
}

function MenuHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section className="ren-menu-page-hero-v2" ref={ref}>
      <motion.div className="ren-menu-page-hero-copy-v2" style={{ opacity }}>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          data-ren-reveal
        >
          Explore a world of flavors
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          data-ren-reveal
        >
          Menu
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          data-ren-reveal
        >
          Explore a world of flavors — desde bebidas calientes hasta frappuccinos y repostería artesanal.
        </motion.h2>
        <motion.div
          className="ren-menu-hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <div className="ren-stat-item">
            <span className="ren-stat-number">55+</span>
            <span className="ren-stat-label">Items</span>
          </div>
          <div className="ren-stat-divider" />
          <div className="ren-stat-item">
            <span className="ren-stat-number">8</span>
            <span className="ren-stat-label">Categories</span>
          </div>
          <div className="ren-stat-divider" />
          <div className="ren-stat-item">
            <span className="ren-stat-number">100%</span>
            <span className="ren-stat-label">Premium Coffee</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="ren-menu-page-hero-art-v2" aria-hidden="true" style={{ y: y1 }}>
        <motion.img
          src="/images/home/main-view-image-1.webp"
          alt=""
          initial={{ opacity: 0, y: 60, rotate: -3 }}
          animate={{ opacity: 1, y: 0, rotate: -3 }}
          transition={{ duration: 1, delay: 0.4 }}
        />
        <motion.img
          src="/images/home/main-view-image-3.webp"
          alt=""
          initial={{ opacity: 0, y: 80, rotate: 2 }}
          animate={{ opacity: 1, y: 0, rotate: 2 }}
          transition={{ duration: 1, delay: 0.55 }}
        />
        <motion.img
          src="/images/home/main-view-image-5.webp"
          alt=""
          initial={{ opacity: 0, y: 50, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 1, delay: 0.7 }}
        />
      </motion.div>

      <motion.img
        className="ren-menu-page-wave-a"
        src="/images/home/mainView-leftWave.svg"
        alt=""
        aria-hidden="true"
        style={{ y: y2 }}
      />
      <motion.img
        className="ren-menu-page-wave-b"
        src="/images/home/bg-reception-black.svg"
        alt=""
        aria-hidden="true"
        style={{ y: y1 }}
      />
    </section>
  );
}

function MenuOverview({ onSelectCategory, activeCategory }: { onSelectCategory: (id: string) => void; activeCategory: string | null }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="ren-menu-overview-v2" aria-label="Menu categories" ref={ref}>
      <motion.div
        className="ren-menu-overview-heading-v2"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
      >
        <h2>Categories</h2>
        <p>
          Café de especialidad, repostería artesanal, frappuccinos cremosos y malteadas refrescantes.
        </p>
      </motion.div>
      <motion.div
        className="ren-menu-overview-grid-v2"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {menuCategories.map((category) => {
          const id = category.title.toLowerCase().replaceAll(" ", "-");
          const isActive = activeCategory === id;
          return (
            <motion.button
              key={category.title}
              className={`ren-menu-overview-card-v2 ${isActive ? "is-active" : ""}`}
              variants={scaleIn}
              onClick={() => onSelectCategory(id)}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="ren-overview-card-top">
                <span className="ren-overview-index">{category.index}</span>
                <span className="ren-overview-icon">{category.icon}</span>
              </div>
              <img src={category.thumbnail} alt="" aria-hidden="true" loading="lazy" />
              <div className="ren-overview-card-bottom">
                <h3>{category.title}</h3>
                <p>{category.count} items</p>
              </div>
              {isActive && <motion.div className="ren-overview-active-bar" layoutId="activeCategory" />}
            </motion.button>
          );
        })}
      </motion.div>
    </section>
  );
}

function StickyCategoryNav({
  activeCategory,
  onSelectCategory,
}: {
  activeCategory: string | null;
  onSelectCategory: (id: string) => void;
}) {
  const [isSticky, setIsSticky] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsSticky(!entry.isIntersecting),
      { rootMargin: "-80px 0px 0px 0px", threshold: 0 }
    );
    const sentinel = document.getElementById("nav-sentinel");
    if (sentinel) observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div id="nav-sentinel" />
      <motion.nav
        ref={navRef}
        className={`ren-sticky-nav ${isSticky ? "is-sticky" : ""}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="ren-sticky-nav-inner">
          <span className="ren-sticky-nav-label">Jump to:</span>
          <div className="ren-sticky-nav-scroll">
            {menuCategories.map((category) => {
              const id = category.title.toLowerCase().replaceAll(" ", "-");
              const isActive = activeCategory === id;
              return (
                <button
                  key={id}
                  className={`ren-sticky-nav-item ${isActive ? "is-active" : ""}`}
                  onClick={() => onSelectCategory(id)}
                >
                  {category.icon}
                  <span>{category.title}</span>
                  {isActive && <motion.div className="ren-sticky-nav-indicator" layoutId="stickyIndicator" />}
                </button>
              );
            })}
          </div>
        </div>
      </motion.nav>
    </>
  );
}

function ProductCard({ product, itemIndex }: { product: MenuProduct; itemIndex: number }) {
  return (
    <motion.article
      className="ren-menu-product-card-v2"
      variants={fadeInUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
    >
      <div className="ren-menu-product-image-v2">
        {product.popular && (
          <span className="ren-product-badge ren-badge-popular">
            <Sparkles size={12} /> Popular
          </span>
        )}
        {product.new && (
          <span className="ren-product-badge ren-badge-new">
            <ChevronRight size={12} /> New
          </span>
        )}
        <motion.img
          src={product.image}
          alt={`${product.name} photo`}
          loading="lazy"
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <div className="ren-product-image-overlay">
          <ArrowUpRight size={20} />
        </div>
      </div>
      <div className="ren-menu-product-meta-v2">
        <span>{String(itemIndex + 1).padStart(2, "0")}</span>
        <div>
          <h3>{product.name}</h3>
          {product.note ? <p>{product.note}</p> : null}
        </div>
      </div>
    </motion.article>
  );
}

function MenuCategorySection({ category }: { category: MenuCategory }) {
  const id = category.title.toLowerCase().replaceAll(" ", "-");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-8%" });
  let activeGroup = "";

  return (
    <section className="ren-menu-category-v2" id={id} ref={ref}>
      <motion.div
        className="ren-menu-category-head-v2"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        <motion.div className="ren-menu-category-copy-v2" variants={fadeInUp}>
          <div className="ren-menu-category-kicker-v2">
            <span>{category.index}</span>
            <span>{category.count} items</span>
          </div>
          <h2>{category.title}</h2>
          <p>{category.intro}</p>
        </motion.div>
        <motion.div
          className="ren-menu-category-banner-v2"
          variants={slideInLeft}
        >
          <motion.img
            src={category.banner}
            alt={`${category.title} banner`}
            loading="lazy"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          />
          <div className="ren-category-banner-overlay" />
        </motion.div>
      </motion.div>

      <motion.div
        className="ren-menu-product-grid-v2"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={staggerContainer}
      >
        {category.products.map((product, itemIndex) => {
          const showGroup = Boolean(product.group && product.group !== activeGroup);
          if (product.group) activeGroup = product.group;

          return (
            <div key={`${category.title}-${product.name}-${itemIndex}`} style={{ gridColumn: "span 1" }}>
              {showGroup && (
                <motion.span
                  className="ren-menu-product-group-v2"
                  variants={fadeInUp}
                >
                  {product.group}
                </motion.span>
              )}
              <ProductCard product={product} itemIndex={itemIndex} />
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

function MenuSearch({
  value,
  onChange,
  resultCount,
}: {
  value: string;
  onChange: (v: string) => void;
  resultCount: number;
}) {
  return (
    <motion.div
      className="ren-menu-search-wrap"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <div className="ren-menu-search">
        <Search size={18} className="ren-search-icon" />
        <input
          type="text"
          placeholder="Search our menu..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Search menu items"
        />
        {value && (
          <button className="ren-search-clear" onClick={() => onChange("")} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
      </div>
      {value && (
        <motion.span
          className="ren-search-results"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          {resultCount} result{resultCount !== 1 ? "s" : ""} found
        </motion.span>
      )}
    </motion.div>
  );
}

function FilteredProducts({ query }: { query: string }) {
  const normalized = query.toLowerCase().trim();
  const results = useMemo(() => {
    if (!normalized) return [];
    const all: { category: string; product: MenuProduct; index: number }[] = [];
    menuCategories.forEach((cat) => {
      cat.products.forEach((prod, i) => {
        if (prod.name.toLowerCase().includes(normalized) || cat.title.toLowerCase().includes(normalized)) {
          all.push({ category: cat.title, product: prod, index: i });
        }
      });
    });
    return all;
  }, [normalized]);

  if (!normalized) return null;

  return (
    <motion.section
      className="ren-menu-search-results-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h2>Search Results</h2>
      {results.length === 0 ? (
        <p className="ren-no-results">No items found matching &quot;{query}&quot;</p>
      ) : (
        <div className="ren-menu-product-grid-v2">
          {results.map((r, i) => (
            <motion.div key={`search-${i}`} variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: i * 0.05 }}>
              <span className="ren-search-category-tag">{r.category}</span>
              <ProductCard product={r.product} itemIndex={r.index} />
            </motion.div>
          ))}
        </div>
      )}
    </motion.section>
  );
}

function MenuNextSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  return (
    <section className="ren-menu-next-v2" ref={ref}>
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <span>Next Contents</span>
        <h2>Location</h2>
        <p>Find an Ocheto store and enjoy specialty coffee in your city.</p>
      </motion.div>
      <motion.img
        src="/images/menu/next-link-iamge.webp"
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
      />
      <RenButton href="/location" variant="light">
        view more
      </RenButton>
    </section>
  );
}

function MatchaRenFooter() {
  return (
    <footer className="ren-footer-v2">
      <div className="ren-footer-cta">
        <div className="ren-footer-cta-inner">
          <div>
            <h2>Ready to taste something extraordinary?</h2>
            <p>Visit us today and discover the art of premium coffee.</p>
          </div>
          <a className="ren-button ren-button-green" href="/location">
            <span className="ren-button-text">
              <span>Find a store</span>
              <span>Find a store</span>
            </span>
            <span className="ren-button-dot" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="ren-footer-main">
        <div className="ren-footer-brand">
          <img src="/images/common/ocheto-logo.png" alt="Ocheto" className="ren-footer-logo" />
          <p>
          We are offering rich, handcrafted coffee in a variety of creative arrangements, delivering it
          in many different products to everyone.
          </p>
          <div className="ren-footer-social">
            <a href="https://www.instagram.com/ocheto.coffee/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
            <a href="#" aria-label="TikTok">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
          </div>
        </div>
        <div className="ren-footer-columns">
          <div className="ren-footer-col">
            <h3>Explore</h3>
            <nav aria-label="Footer navigation">
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href}>
                      {link.label}
                      <ArrowUpRight size={14} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="ren-footer-col">
            <h3>Contact</h3>
            <ul className="ren-footer-contact">
              <li>
                <MapPin size={16} />
                <span>Tu dirección aquí<br />Ciudad, País</span>
              </li>
              <li>
                <Phone size={16} />
                <a href="tel:+59100000000">+591 000 00000</a>
              </li>
              <li>
                <Mail size={16} />
                <a href="mailto:hola@ochetocoffee.com">hola@ochetocoffee.com</a>
              </li>
            </ul>
          </div>
          <div className="ren-footer-col">
            <h3>Horarios</h3>
            <ul className="ren-footer-hours">
              <li>
                <Clock size={16} />
                <div>
                  <span>Lun - Vie</span>
                  <span>8:00 AM - 9:00 PM</span>
                </div>
              </li>
              <li>
                <Clock size={16} />
                <div>
                  <span>Sábado</span>
                  <span>9:00 AM - 10:00 PM</span>
                </div>
              </li>
              <li>
                <Clock size={16} />
                <div>
                  <span>Domingo</span>
                  <span>9:00 AM - 8:00 PM</span>
                </div>
              </li>
            </ul>
          </div>
          <div className="ren-footer-col">
            <h3>Stay in the loop</h3>
            <p className="ren-footer-newsletter-text">Subscribe for exclusive offers, new flavor drops, and coffee tips.</p>
            <form className="ren-footer-newsletter" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="your@email.com" aria-label="Email address" />
              <button type="submit" aria-label="Subscribe">
                <ArrowUpRight size={18} />
              </button>
            </form>
          </div>
        </div>
      </div>
      <div className="ren-footer-bar">
        <div className="ren-footer-bar-inner">
          <small>&copy; {new Date().getFullYear()} Ocheto Coffee. All rights reserved.</small>
          <nav aria-label="Legal links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

/* ─── Scroll to category helper ─── */
function scrollToCategory(id: string) {
  const el = document.getElementById(id);
  if (el) {
    const offset = 100;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

export function MatchaRenMenuPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  /* IntersectionObserver to track active category */
  useEffect(() => {
    const sections = menuCategories.map((c) =>
      document.getElementById(c.title.toLowerCase().replaceAll(" ", "-"))
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveCategory(entry.target.id);
          }
        });
      },
      { rootMargin: "-15% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleSelectCategory = (id: string) => {
    setActiveCategory(id);
    scrollToCategory(id);
  };

  const searchResultCount = useMemo(() => {
    const normalized = searchQuery.toLowerCase().trim();
    if (!normalized) return 0;
    let count = 0;
    menuCategories.forEach((cat) => {
      cat.products.forEach((prod) => {
        if (prod.name.toLowerCase().includes(normalized) || cat.title.toLowerCase().includes(normalized)) {
          count++;
        }
      });
    });
    return count;
  }, [searchQuery]);

  return (
    <main className="matcharen-page ren-menu-page-v2">
      <MatchaRenHeader />
      <MenuHero />
      <MenuOverview onSelectCategory={handleSelectCategory} activeCategory={activeCategory} />

      <StickyCategoryNav activeCategory={activeCategory} onSelectCategory={handleSelectCategory} />

      <MenuSearch value={searchQuery} onChange={setSearchQuery} resultCount={searchResultCount} />

      <AnimatePresence mode="wait">
        {searchQuery.trim() ? (
          <FilteredProducts key="search" query={searchQuery} />
        ) : (
          <motion.div key="categories" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {menuCategories.map((category) => (
              <MenuCategorySection category={category} key={category.title} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <MenuNextSection />
      <MatchaRenFooter />
    </main>
  );
}

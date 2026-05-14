"use client";

import { Pause, Play, MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import type { HeroSlide, MenuItem, NavLink } from "@/types/matcharen";
import { MatchaRenHeader } from "./MatchaRenHeader";

const navLinks: NavLink[] = [
  { label: "home", href: "/" },
  { label: "about", href: "/about" },
  { label: "menu", href: "/menu" },
  { label: "location", href: "/location" },
  { label: "contact", href: "/contact" },
];

const heroSlides: HeroSlide[] = [
  {
    src: "/images/home/main-view-image-1.webp",
    alt: "Ocheto specialty coffee drink with rich crema and artistic presentation.",
  },
  {
    src: "/images/home/main-view-image-2.webp",
    alt: "Layered iced coffee with strawberry notes in a clear cup.",
  },
  {
    src: "/images/home/main-view-image-3.webp",
    alt: "Ocheto soft serve affogato with espresso shot on top.",
  },
  {
    src: "/images/home/main-view-image-4.webp",
    alt: "Caramel coffee parfait with cereal base, cream, and espresso drizzle.",
  },
  {
    src: "/images/home/main-view-image-5.webp",
    alt: "Iced latte topped with coffee soft serve and a waffle cone in a clear cup.",
  },
];

const drinkImages = [
  "/images/home/matcha-drink-1.webp",
  "/images/home/matcha-drink-2.webp",
  "/images/home/matcha-drink-3.webp",
  "/images/home/matcha-drink-4.webp",
  "/images/home/matcha-drink-5.webp",
  "/images/home/matcha-drink-6.webp",
];

const menuItems: MenuItem[] = [
  {
    label: "espresso drinks",
    src: "/images/home/menu-item-matchadrink.webp",
    alt: "espresso drinks",
  },
  {
    label: "coffee shakes",
    src: "/images/home/menu-item-matchashake.webp",
    alt: "coffee shakes",
  },
  {
    label: "crepes",
    src: "/images/home/menu-item-mochicrepes.webp",
    alt: "crepes",
  },
  {
    label: "affogato",
    src: "/images/home/menu-item-matchamontbalnc.webp",
    alt: "affogato",
  },
  {
    label: "ice cream",
    src: "/images/home/menu-item-mochiicecream.webp",
    alt: "ice cream",
  },
  {
    label: "pints",
    src: "/images/home/menu-item-pints.webp",
    alt: "pints",
  },
  {
    label: "softserve",
    src: "/images/home/menu-item-softserve.webp",
    alt: "softserve",
  },
  {
    label: "",
    src: "/images/home/osito-menu.png",
    alt: "other coffee menu item",
  },
];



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
    <a className={`ren-button ren-button-${variant}`} href={href}>
      <span className="ren-button-text">
        <span>{children}</span>
        <span>{children}</span>
      </span>
      <span className="ren-button-dot" aria-hidden="true" />
    </a>
  );
}

function MatchaRenHero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showCookie, setShowCookie] = useState(true);
  const [carouselReady, setCarouselReady] = useState(false);

  useEffect(() => {
    const readyTimer = window.setTimeout(() => setCarouselReady(true), 4200);
    return () => window.clearTimeout(readyTimer);
  }, []);

  useEffect(() => {
    if (paused || !carouselReady) return undefined;
    const timer = window.setInterval(() => {
      setActiveSlide((slide) => (slide + 1) % heroSlides.length);
    }, 4300);
    return () => window.clearInterval(timer);
  }, [carouselReady, paused]);

  return (
    <section className="ren-hero">
      {showCookie ? (
        <div className="ren-cookie">
          <p>
            This website uses cookies to enhance your browsing
            <br />
            experience and improve our services.
            <br />
            For more information, please see our <a href="/cookie-policy">[Cookie Policy]</a>.
          </p>
          <button type="button" aria-label="dismiss cookie notice" onClick={() => setShowCookie(false)}>
            x
          </button>
        </div>
      ) : null}

      <h1 className="ren-hero-mobile-title">
        <img src="/images/home/ocheto.png" alt="Ocheto" />
      </h1>

      <div className="ren-hero-copy">
        <img src="/images/home/ocheto-coffee.png" alt="Ocheto Coffee" />
        <p>Ocheto is a specialty coffee concept brand based in California.</p>
        <p>
          We are offering rich, handcrafted coffee in a variety of creative arrangements, delivering it
          in many different products to everyone
        </p>
      </div>

      <div className="ren-hero-stage" aria-live="off">
        <div className="ren-hero-carousel">
          <div className="ren-hero-track" style={{ transform: `translate3d(${-activeSlide * 100}%, 0, 0)` }}>
            {heroSlides.map((slide) => (
              <div className="ren-hero-slide" key={slide.src}>
                <div className="ren-hero-product-frame">
                  <img src={slide.src} alt={slide.alt} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="ren-mochi-mark">
        <img src="/images/home/match&mochi-icon.svg" alt="coffee and crepe icon" />
        <p>
          We are offering rich,
          <br />
          handcrafted coffee in a variety
          <br />
          of creative arrangements,
          <br />
          delivering it in many
          <br />
          different products to
          <br />
          everyone
        </p>
      </div>

      <div className="ren-mobile-bottom-title">
        <img src="/images/home/coffee.png" alt="" aria-hidden="true" />
        <p>
          &quot;Ocheto&quot; is a specialty coffee concept brand
          <br />
          based in California.
        </p>
      </div>

      <img className="ren-wave ren-wave-left" src="/images/home/mainView-leftWave.svg" alt="" aria-hidden="true" />
      <img className="ren-wave ren-wave-right" src="/images/home/mainView-rightWave.svg" alt="" aria-hidden="true" />
      <img className="ren-mobile-wave-top" src="/images/home/mainView-sp-topWave.webp" alt="" aria-hidden="true" />
      <img
        className="ren-mobile-wave-bottom"
        src="/images/home/mainView-sp-bottomWave.webp"
        alt=""
        aria-hidden="true"
      />

      <button
        className="ren-pause"
        type="button"
        aria-label={paused ? "play hero carousel" : "pause hero carousel"}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? <Play size={22} strokeWidth={2.5} /> : <Pause size={22} strokeWidth={2.5} />}
      </button>
    </section>
  );
}

function MatchaRenLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 2300);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`ren-loader ${hidden ? "is-hidden" : ""}`} aria-hidden="true">
      <span className="ren-loader-line" />
      <div className="ren-loader-white" />
      <div className="ren-loader-green">
        <img src="/images/common/ocheto-logo.png" alt="" />
      </div>
    </div>
  );
}

function MatchaExplainer() {
  return (
    <div className="ren-matcha-wrap">
      <section className="ren-matcha">
        <div className="ren-matcha-product-wrap">
          <img className="ren-matcha-product" src="/images/home/second-view-ocheto.png" alt="Coffee being pressed into a clear cup" />
        </div>
        <h2>
          What is
          <br /> &quot;Specialty Coffee&quot;?
        </h2>
        <div className="ren-matcha-copy">
          <div>
            <h3>
              Craftsmanship spanning
              <br /> generations
            </h3>
            <p>
              Specialty coffee is a special presence with a history spanning generations worldwide. It was
              popularized by artisan roasters and has been cherished as the centerpiece of cafe culture.
              Its rich aroma and complex flavor are symbols of craftsmanship, continuing to
              captivate many people to this day.
            </p>
          </div>
          <div>
            <h3>Superfood</h3>
            <p>
              Coffee is rich in antioxidants, which have powerful health benefits. In addition to
              helping boost metabolism and focus, it is also abundant in essential nutrients that
              promote well-being. Coffee is a superfood that supports a healthy lifestyle.
            </p>
          </div>
        </div>
        <img className="ren-matcha-bg-one" src="/images/home/bg-reception-black.svg" alt="" aria-hidden="true" />
        <img className="ren-matcha-bg-two" src="/images/home/bg-reception-black.svg" alt="" aria-hidden="true" />
        <button className="ren-pause ren-matcha-pause" type="button" aria-label="pause drink animation">
          <Pause size={22} strokeWidth={2.5} />
        </button>
      </section>
      <div className="ren-drink-strip" aria-hidden="true">
        {[...drinkImages, ...drinkImages, ...drinkImages].map((src, index) => (
          <img key={`${src}-${index}`} src={src} alt="" />
        ))}
      </div>
    </div>
  );
}

function ConceptSection() {
  return (
    <section className="ren-concept">
      <div className="ren-concept-inner">
        <div className="ren-concept-image-wrap">
          <img src="/images/home/concept-image-ocheto.png" alt="Coffee sauce flowing into a cup" />
        </div>
        <div className="ren-concept-copy">
          <img className="ren-concept-person" data-ren-reveal src="/images/home/osito-1.png" alt="" aria-hidden="true" />
          <h2 data-ren-reveal>Concept</h2>
          <p>
            We are a specialty shop offering handcrafted coffee &amp; sweets, dedicated to bringing the
            traditional taste of specialty coffee to the world. We feature rich coffee in a variety of
            creative arrangements, offering a wide range of products for you to enjoy.
          </p>
          <RenButton href="/about">view more</RenButton>
        </div>
      </div>
      <img className="ren-concept-wave" data-ren-reveal src="/images/home/concept-wave.webp" alt="" aria-hidden="true" />
    </section>
  );
}

function MenuSection() {
  return (
    <section className="ren-menu-section">
      <div className="ren-menu-heading" data-ren-reveal>
        <h2>Menu</h2>
        <h3>
          Rich Flavor,
          <br />
          delivered to you.
        </h3>
      </div>
      <div className="ren-menu-layout">
        <div className="ren-menu-intro">
          <p>
            We have prepared special sweets and drinks made with carefully selected coffee. From
            soft serve and shakes to pint-sized ice cream, our wide variety of menu items will
            brighten your moments.
          </p>
          <RenButton href="/menu">view more</RenButton>
        </div>
        <ul className="ren-menu-grid" data-ren-reveal>
          {menuItems.map((item) => (
            <li key={item.src}>
              <img src={item.src} alt={item.alt} />
              <p>{item.label}</p>
            </li>
          ))}
        </ul>
      </div>
      <img className="ren-menu-wave" data-ren-reveal src="/images/home/menu-wave.webp" alt="" aria-hidden="true" />
      <img className="ren-menu-wave-mobile" data-ren-reveal src="/images/home/menu-sp-wave.webp" alt="" aria-hidden="true" />
      <div className="ren-three-people" aria-hidden="true">
        <img className="person-1" src="/images/home/osito-2.png" alt="" />
        <img src="/images/home/osito-2.png" alt="" />
        <img className="person-2" src="/images/home/osito-2.png" alt="" />
      </div>
    </section>
  );
}

function LinkCards() {
  return (
    <section className="ren-link-cards" aria-label="Ocheto Coffee links">
      <ul>
        <li className="ren-link-card ren-link-card-menu">
          <img data-ren-reveal src="/images/home/link-list-image-char.webp" alt="enjoy coffee and crepes" />
        </li>
        <li className="ren-link-card ren-link-card-location">
          <div>
            <h2>Encuéntranos</h2>
            <h3>
              Disfruta del mejor café
              <br />
              en tu ciudad
            </h3>
            <p>
              Compartimos la pasión por el café de especialidad en nuestras tiendas alrededor del mundo. Visítanos y vive un momento Ocheto.
            </p>
            <RenButton href="/location" variant="light">
              view more
            </RenButton>
          </div>
        </li>
      </ul>
    </section>
  );
}

function MatchaRenFooter() {
  return (
    <footer className="ren-footer-v2">
      {/* Top CTA Section */}
      <div className="ren-footer-cta">
        <div className="ren-footer-cta-inner">
          <div>
            <h2>Ready to taste something extraordinary?</h2>
            <p>Visit us today and discover the art of premium coffee.</p>
          </div>
          <RenButton href="/location">Find a store</RenButton>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="ren-footer-main">
        <div className="ren-footer-brand">
          <img src="/images/common/ocheto-logo.png" alt="Ocheto" className="ren-footer-logo" />
          <p>
            We are offering rich, handcrafted coffee in a variety of creative arrangements,
            delivering it in many different products to everyone.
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

      {/* Bottom Bar */}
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

export function MatchaRenPage() {
  useEffect(() => {
    const targets = [...document.querySelectorAll<HTMLElement>("[data-ren-reveal]")];
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "-8% 0px -14%" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="matcharen-page">
      <MatchaRenLoader />
      <MatchaRenHeader />
      <MatchaRenHero />
      <MatchaExplainer />
      <ConceptSection />
      <MenuSection />
      <LinkCards />
      <MatchaRenFooter />
    </main>
  );
}

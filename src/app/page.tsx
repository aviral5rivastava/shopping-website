"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: "Tech" | "Home" | "Style" | "Travel";
  price: number;
  color: string;
  image: string;
  tagline: string;
};

const products: Product[] = [
  {
    id: 1,
    name: "Halo Watch",
    category: "Tech",
    price: 399,
    color: "Midnight aluminum",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=85",
    tagline: "Health, messages, music, and movement in one luminous band.",
  },
  {
    id: 2,
    name: "Arc Headphones",
    category: "Tech",
    price: 549,
    color: "Cloud silver",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=85",
    tagline: "Spatial sound with a soft seal and all-day battery.",
  },
  {
    id: 3,
    name: "Linen Weekender",
    category: "Travel",
    price: 189,
    color: "Stone canvas",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85",
    tagline: "A structured carryall designed for long weekends.",
  },
  {
    id: 4,
    name: "Aura Lamp",
    category: "Home",
    price: 229,
    color: "Warm glass",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=85",
    tagline: "Adaptive lighting for focus, dinner, and slow evenings.",
  },
  {
    id: 5,
    name: "Studio Tote",
    category: "Style",
    price: 148,
    color: "Ink leather",
    image:
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1200&q=85",
    tagline: "Slim profile, roomy interior, polished daily carry.",
  },
  {
    id: 6,
    name: "Ceramic Set",
    category: "Home",
    price: 96,
    color: "Milk glaze",
    image:
      "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1200&q=85",
    tagline: "Quiet tableware with a hand-finished edge.",
  },
];

const categories = ["All", "Tech", "Home", "Style", "Travel"] as const;

function LogoMark({ size = "small" }: { size?: "small" | "large" }) {
  const isLarge = size === "large";

  return (
    <span
      aria-hidden="true"
      className={`inline-grid shrink-0 place-items-center rounded-[28%] bg-[#1d1d1f] text-white shadow-[0_10px_30px_rgba(0,0,0,0.16)] ${
        isLarge ? "h-16 w-16 text-3xl sm:h-20 sm:w-20 sm:text-4xl" : "h-7 w-7 text-sm"
      }`}
    >
      <span className="font-semibold leading-none tracking-tight">A</span>
    </span>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");
  const [cart, setCart] = useState<Product[]>([]);

  const visibleProducts = useMemo(() => {
    if (activeCategory === "All") {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  const cartTotal = cart.reduce((total, product) => total + product.price, 0);

  return (
    <main className="min-h-screen overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/75 backdrop-blur-2xl">
        <nav className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 text-[13px] text-[#1d1d1f] sm:px-6">
          <a className="flex items-center gap-2 font-semibold tracking-tight" href="#">
            <LogoMark />
            Aster Store
          </a>
          <div className="hidden items-center gap-7 text-[#515154] md:flex">
            <a href="#shop">Shop</a>
            <a href="#new">New</a>
            <a href="#journal">Journal</a>
            <a href="#support">Support</a>
          </div>
          <a
            className="rounded-full bg-[#1d1d1f] px-4 py-1.5 text-xs font-medium text-white transition hover:bg-black"
            href="#cart"
          >
            Bag {cart.length}
          </a>
        </nav>
      </header>

      <section className="relative flex min-h-[92vh] items-end justify-center px-4 pb-8 pt-12 sm:px-6 lg:pb-10">
        <Image
          alt="Minimal premium products arranged on a light studio surface"
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=2200&q=90"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/35 to-[#f5f5f7]" />
        <div className="absolute inset-x-0 top-16 z-10 px-4 text-center sm:top-20">
          <div className="mb-3 flex justify-center">
            <LogoMark size="large" />
          </div>
          <p className="text-[clamp(3.75rem,13vw,11rem)] font-semibold leading-none tracking-tight text-[#1d1d1f]">
            Aster Store
          </p>
        </div>
        <div className="relative grid w-full max-w-6xl gap-6 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
          <div className="max-w-3xl pb-8">
            <p className="mb-4 text-sm font-semibold text-[#6e6e73]">
              Curated essentials, ready today.
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.96] tracking-tight text-[#1d1d1f] sm:text-7xl lg:text-8xl">
              Shopping that feels beautifully simple.
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                className="rounded-full bg-[#0071e3] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#0057b8]"
                href="#shop"
              >
                Shop collection
              </a>
              <a
                className="text-sm font-semibold text-[#0066cc] transition hover:text-[#004c99]"
                href="#new"
              >
                Explore new arrivals
              </a>
            </div>
          </div>

          <aside
            id="cart"
            className="rounded-[28px] border border-white/70 bg-white/70 p-5 shadow-[0_20px_70px_rgba(0,0,0,0.12)] backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between border-b border-black/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#86868b]">
                  Bag
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight">
                  {cart.length ? `${cart.length} selected` : "Ready to fill"}
                </h2>
              </div>
              <p className="font-mono text-sm">${cartTotal}</p>
            </div>
            <div className="mt-4 space-y-3">
              {(cart.length ? cart.slice(-3) : products.slice(0, 3)).map(
                (product) => (
                  <div
                    className="flex items-center gap-3 rounded-2xl bg-white/80 p-2"
                    key={`${product.id}-${product.name}`}
                  >
                    <Image
                      alt={product.name}
                      className="h-14 w-14 rounded-xl object-cover"
                      height={56}
                      src={product.image}
                      width={56}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">
                        {product.name}
                      </p>
                      <p className="text-xs text-[#6e6e73]">{product.color}</p>
                    </div>
                    <p className="text-sm font-semibold">${product.price}</p>
                  </div>
                ),
              )}
            </div>
          </aside>
        </div>
      </section>

      <section id="shop" className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto max-w-6xl">
          <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-[#86868b]">
                Featured collection
              </p>
              <h2 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                Buy the things you will use every day.
              </h2>
            </div>
            <div className="flex w-full gap-2 overflow-x-auto rounded-full bg-white p-1 shadow-sm md:w-auto">
              {categories.map((category) => (
                <button
                  aria-pressed={activeCategory === category}
                  className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold transition ${
                    activeCategory === category
                      ? "bg-[#1d1d1f] text-white"
                      : "text-[#515154] hover:bg-[#f5f5f7]"
                  }`}
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  type="button"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product) => (
              <article
                className="group overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-black/5"
                key={product.id}
              >
                <div className="relative aspect-[1.05] overflow-hidden bg-[#f5f5f7]">
                  <Image
                    alt={product.name}
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    src={product.image}
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#86868b]">
                        {product.category}
                      </p>
                      <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                        {product.name}
                      </h3>
                    </div>
                    <p className="font-mono text-sm">${product.price}</p>
                  </div>
                  <p className="mt-3 min-h-12 text-sm leading-6 text-[#6e6e73]">
                    {product.tagline}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <span className="text-sm text-[#515154]">
                      {product.color}
                    </span>
                    <button
                      className="rounded-full bg-[#0071e3] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0057b8]"
                      onClick={() => setCart((current) => [...current, product])}
                      type="button"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="new" className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[34px] bg-[#111113] text-white lg:grid-cols-2">
          <div className="flex min-h-[460px] flex-col justify-between p-8 sm:p-10 lg:p-12">
            <div>
              <p className="text-sm font-semibold text-white/55">
                New arrivals
              </p>
              <h2 className="mt-3 max-w-xl text-4xl font-semibold tracking-tight sm:text-6xl">
                Designed to disappear into your day.
              </h2>
            </div>
            <div>
              <p className="max-w-md text-base leading-7 text-white/70">
                A focused selection of tactile objects, personal tech, and home
                details with clean lines and practical materials.
              </p>
              <a
                className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#111113]"
                href="#shop"
              >
                View the edit
              </a>
            </div>
          </div>
          <div className="relative min-h-[420px]">
            <Image
              alt="Premium home and lifestyle products in a modern interior"
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              src="https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1500&q=88"
            />
          </div>
        </div>
      </section>

      <section id="journal" className="px-4 py-10 sm:px-6 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-4 lg:grid-cols-3">
          {[
            ["Free delivery", "Fast shipping on every order over $75."],
            ["Easy returns", "Try it at home, send it back within 30 days."],
            ["Personal setup", "Get help choosing the right piece for your day."],
          ].map(([title, copy]) => (
            <div className="rounded-[26px] bg-white p-7 shadow-sm" key={title}>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[#6e6e73]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <footer
        id="support"
        className="mx-auto max-w-6xl px-4 pb-10 pt-4 text-xs leading-6 text-[#86868b] sm:px-6"
      >
        <div className="border-t border-black/10 pt-6">
          Aster Store is a demo shopping frontend. Product images are sourced
          from Unsplash for presentation.
        </div>
      </footer>
    </main>
  );
}

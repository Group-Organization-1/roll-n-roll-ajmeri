"use client";

import { useMemo, useState, type ReactElement } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clock3, Heart, MapPin, Minus, Plus, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { Button } from "@workspace/ui";
import { formatPrice, menuCategories, menuProducts, type MenuCategoryId, type MenuProduct } from "./menu";

type Cart = Readonly<Record<string, number>>;

const Storefront = (): ReactElement => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId | "all">("all");
  const [cart, setCart] = useState<Cart>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [saved, setSaved] = useState<readonly string[]>([]);

  const visibleProducts = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    return menuProducts.filter((product) => {
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = !query || `${product.name} ${product.description}`.toLocaleLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const cartProducts = menuProducts.filter((product) => (cart[product.id] ?? 0) > 0);
  const cartCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0);
  const cartTotal = cartProducts.reduce((total, product) => total + product.price * (cart[product.id] ?? 0), 0);
  const categoryTitle = menuCategories.find(({ id }) => id === selectedCategory)?.label;

  const addToCart = (product: MenuProduct): void => {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + 1 }));
  };

  const changeQuantity = (productId: string, change: number): void => {
    setCart((current) => {
      const quantity = (current[productId] ?? 0) + change;
      const next = { ...current };
      if (quantity <= 0) delete next[productId];
      else next[productId] = quantity;
      return next;
    });
  };

  const toggleSaved = (productId: string): void => {
    setSaved((current) => current.includes(productId)
      ? current.filter((id) => id !== productId)
      : [...current, productId]);
  };

  const chooseCategory = (category: MenuCategoryId | "all"): void => {
    setSelectedCategory(category);
    setSearch("");
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="od-store">
      <div className="announcement-bar">
        <span>Freshly baked. Always a little extra.</span>
        <a href="#menu">Order online <ArrowUpRight size={13} aria-hidden="true" /></a>
      </div>

      <header className="store-header">
        <a className="brand-lockup" href="#top" aria-label="OD Pakistan home">
          <span className="brand-mark">OD<span>.</span></span>
          <span className="brand-copy"><strong>OD Pakistan</strong><small>BAKESHOP &amp; CAFÉ</small></span>
        </a>
        <nav className="desktop-links" aria-label="Main navigation">
          <a className="active" href="#menu">Menu</a>
          <a href="#about">Our story</a>
          <a href="#visit">Find us</a>
        </nav>
        <div className="header-actions">
          <a className="location-chip" href="https://maps.google.com/?q=Arbab+Business+Center+Karachi" target="_blank" rel="noreferrer">
            <MapPin size={16} aria-hidden="true" />
            <span><small>DELIVERING TO</small><strong>Karachi</strong></span>
            <ArrowDown size={13} aria-hidden="true" />
          </a>
          <Button className="header-cart" onClick={() => setCartOpen(true)} aria-label={`Open bag, ${cartCount} items`}>
            <ShoppingBag size={17} aria-hidden="true" /> <span>My bag</span><b>{cartCount}</b>
          </Button>
        </div>
      </header>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-grain" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles size={14} aria-hidden="true" /> YOUR DAILY DOSE OF DELIGHT</p>
          <h1 id="hero-title">A little sweet.<br /><em>A little extra.</em></h1>
          <p className="hero-description">Freshly baked donuts, feel-good food and coffee worth slowing down for.</p>
          <div className="hero-actions">
            <Button asChild className="hero-cta"><a href="#menu">Explore the menu <ArrowRight size={17} aria-hidden="true" /></a></Button>
            <span className="hero-note"><Clock3 size={15} aria-hidden="true" /> Made fresh, every day</span>
          </div>
          <p className="hero-footnote">KARACHI · GOOD THINGS ARE ON THE WAY</p>
        </div>
        <div className="hero-art" aria-label="Illustration of a glazed donut and coffee" role="img">
          <div className="hero-sun" />
          <div className="hero-cup"><span>OD</span><i /></div>
          <div className="hero-donut"><i /><span className="sprinkle sprinkle-one" /><span className="sprinkle sprinkle-two" /><span className="sprinkle sprinkle-three" /><span className="sprinkle sprinkle-four" /><span className="sprinkle sprinkle-five" /></div>
          <div className="hero-sticker">BAKED<br />WITH<br /><b>LOVE</b></div>
          <div className="hero-art-caption">A VERY GOOD<br />DAY STARTS HERE <ArrowDown size={13} aria-hidden="true" /></div>
        </div>
        <div className="hero-index"><span>01</span><i /> 03</div>
      </section>

      <section className="perk-strip" aria-label="Store benefits">
        <span><b>01</b> Baked fresh, all day</span><i />
        <span><b>02</b> A little something for everyone</span><i />
        <span><b>03</b> Your favourites, delivered</span>
        <a href="#menu">TAKE A LOOK <ArrowRight size={13} aria-hidden="true" /></a>
      </section>

      <section className="featured-section" aria-labelledby="featured-title">
        <div className="section-heading featured-heading">
          <div><p className="eyebrow">THE ONES YOU CAME FOR</p><h2 id="featured-title">A few <em>favourites.</em></h2></div>
          <a className="text-link" href="#menu" onClick={() => chooseCategory("all")}>See the whole menu <ArrowUpRight size={16} aria-hidden="true" /></a>
        </div>
        <div className="featured-grid">
          {menuProducts.filter(({ featured }) => featured).slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} quantity={cart[product.id] ?? 0}
              saved={saved.includes(product.id)} onAdd={addToCart} onSave={toggleSaved} />
          ))}
        </div>
      </section>

      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="section-heading menu-heading">
          <div><p className="eyebrow">GOOD MOOD, GREAT FOOD</p><h2 id="menu-title">Find your <em>happy.</em></h2></div>
          <p>From the first coffee to the last little bite, there&apos;s something here with your name on it.</p>
        </div>
        <div className="menu-tools">
          <div className="category-scroller" aria-label="Menu categories">
            <button className={`category-pill ${selectedCategory === "all" ? "selected" : ""}`} onClick={() => chooseCategory("all")}>Everything</button>
            {menuCategories.map((category) => (
              <button key={category.id} className={`category-pill ${selectedCategory === category.id ? "selected" : ""}`} onClick={() => chooseCategory(category.id)}>
                <span aria-hidden="true">{category.icon}</span>{category.label}
              </button>
            ))}
          </div>
          <label className="menu-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search the menu</span>
            <input value={search} onChange={(event) => setSearch(event.currentTarget.value)} placeholder="Search something delicious..." />
            {search && <button aria-label="Clear search" onClick={() => setSearch("")}><X size={15} /></button>}
          </label>
        </div>
        <div className="menu-results-line"><span>{categoryTitle ?? "OUR MENU"}</span><span>{visibleProducts.length} GOOD THINGS</span></div>
        {visibleProducts.length > 0 ? (
          <div className="menu-grid">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} quantity={cart[product.id] ?? 0}
                saved={saved.includes(product.id)} onAdd={addToCart} onSave={toggleSaved} />
            ))}
          </div>
        ) : (
          <div className="empty-menu"><span>🍩</span><h3>No treats found just yet.</h3><p>Try another search or browse everything on the menu.</p><Button variant="outline" onClick={() => { setSearch(""); setSelectedCategory("all"); }}>Show the full menu</Button></div>
        )}
      </section>

      <section className="offer-band" aria-label="Current offer">
        <div className="offer-copy"><p className="eyebrow">A LITTLE THANK YOU</p><h2>Make room<br />for <em>something sweet.</em></h2><p>Enjoy 20% off selected favourites while the offer lasts.</p><span>*Not applicable on deals and offers.</span></div>
        <div className="offer-art"><span>20</span><b>%</b><i>OFF</i><div className="offer-donut">🍩</div></div>
        <a href="#menu" onClick={() => chooseCategory("all")} aria-label="Shop the offer"><ArrowUpRight size={24} /></a>
      </section>

      <section className="story-section" id="about">
        <div className="story-stamp">A GOOD<br />KIND OF<br /><b>OVERDOSE</b></div>
        <div className="story-copy"><p className="eyebrow">A LITTLE ABOUT US</p><h2>For the love<br />of <em>good things.</em></h2><p>At OD Pakistan, we bring together deliciously fresh baked goods and rich, aromatic coffee. Every item is made with care, with quality ingredients and a little extra joy in every bite.</p><a className="text-link" href="#visit">Come say hello <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div className="story-photo" aria-label="Illustrated coffee and pastry" role="img"><span className="story-flower">✳</span><div className="story-plate">🥐</div><div className="story-coffee">☕</div><small>MADE WITH CARE IN KARACHI</small></div>
      </section>

      <section className="visit-section" id="visit">
        <div><p className="eyebrow">DROP BY OR GIVE US A RING</p><h2>Your table<br />is <em>waiting.</em></h2></div>
        <div className="visit-details"><p><MapPin size={17} aria-hidden="true" /><span>Shop # G3, Ground Floor,<br />Arbab Business Center</span></p><a href="tel:021111636363"><span>CALL THE CAFÉ</span>021 111 636 363 <ArrowUpRight size={16} aria-hidden="true" /></a><a href="mailto:customercare@odpakistan.com">customercare@odpakistan.com</a></div>
        <a className="map-link" href="https://maps.google.com/?q=Arbab+Business+Center+Karachi" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a>
      </section>

      <footer className="store-footer">
        <div className="footer-main"><a className="brand-lockup footer-brand" href="#top"><span className="brand-mark">OD<span>.</span></span><span className="brand-copy"><strong>OD Pakistan</strong><small>BAKESHOP &amp; CAFÉ</small></span></a><p>Freshly baked goods.<br />Coffee made with care.<br />A good little moment, every day.</p><div className="footer-social"><a href="https://www.instagram.com/od_pk/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13} /></a><a href="https://www.facebook.com/ODonutpk" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13} /></a></div></div>
        <div className="footer-bottom"><span>© OD Pakistan · Karachi</span><span>GOOD THINGS, MADE FRESH</span><a href="#menu">Back to the menu ↑</a></div>
      </footer>

      <button className={`floating-cart ${cartCount > 0 ? "has-items" : ""}`} onClick={() => setCartOpen(true)} aria-label={`Open your bag with ${cartCount} items`}>
        <ShoppingBag size={18} aria-hidden="true" /><span>Your bag</span><b>{cartCount}</b>
      </button>

      {cartOpen && <div className="cart-backdrop" onClick={() => setCartOpen(false)} role="presentation">
        <aside className="cart-drawer" aria-labelledby="cart-title" aria-modal="true" role="dialog" onClick={(event) => event.stopPropagation()}>
          <div className="cart-header"><div><p className="eyebrow">SOMETHING GOOD IS COMING</p><h2 id="cart-title">Your bag <span>({cartCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close bag"><X size={21} /></button></div>
          {cartProducts.length > 0 ? <>
            <div className="cart-items">{cartProducts.map((product) => <div className="cart-item" key={product.id}>
              <div className="cart-item-art">{product.art}</div><div className="cart-item-copy"><strong>{product.name}</strong><span>{formatPrice(product.price)}</span><div className="quantity-control"><button onClick={() => changeQuantity(product.id, -1)} aria-label={`Remove one ${product.name}`}><Minus size={13} /></button><span>{cart[product.id]}</span><button onClick={() => changeQuantity(product.id, 1)} aria-label={`Add one ${product.name}`}><Plus size={13} /></button></div></div><b className="cart-item-total">{formatPrice(product.price * (cart[product.id] ?? 0))}</b>
            </div>)}</div>
            <div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(cartTotal)}</strong></div><p>Delivery and any bank offers are calculated at checkout.</p><Button className="checkout-button" onClick={() => setCartOpen(false)}>Keep browsing <ArrowRight size={16} /></Button></div>
          </> : <div className="cart-empty"><span>🛍️</span><h3>Your bag is feeling light.</h3><p>Let&apos;s find something that makes your day a little sweeter.</p><Button onClick={() => setCartOpen(false)}>Explore the menu <ArrowRight size={16} /></Button></div>}
        </aside>
      </div>}
    </main>
  );
};

type ProductCardProps = Readonly<{
  product: MenuProduct;
  index: number;
  quantity: number;
  saved: boolean;
  onAdd: (product: MenuProduct) => void;
  onSave: (productId: string) => void;
}>;

const ProductCard = ({ product, index, quantity, saved, onAdd, onSave }: ProductCardProps): ReactElement => (
  <article className={`product-card tone-${index % 6}`}>
    <div className="product-art"><span className="product-discount">{product.originalPrice ? "20% OFF" : "A GOOD DEAL"}</span>
      <button className={`save-button ${saved ? "is-saved" : ""}`} onClick={() => onSave(product.id)} aria-label={saved ? `Remove ${product.name} from favourites` : `Save ${product.name} to favourites`}><Heart size={16} fill={saved ? "currentColor" : "none"} /></button>
      <span className="product-emoji" aria-hidden="true">{product.art}</span><span className="product-art-label">OD · FRESHLY MADE</span>
    </div>
    <div className="product-info"><div className="product-title-row"><h3>{product.name}</h3>{quantity > 0 && <span className="added-indicator"><Check size={12} /> {quantity}</span>}</div>
      <p>{product.description}</p><div className="product-buy-row"><span className="price-stack">{product.originalPrice && <s>{formatPrice(product.originalPrice)}</s>}<strong>{formatPrice(product.price)}</strong></span><Button size="icon" className="add-button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to bag`}><Plus size={19} /></Button></div>
    </div>
  </article>
);

export default Storefront;

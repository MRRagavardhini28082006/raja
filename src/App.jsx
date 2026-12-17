import { useEffect, useMemo, useState } from "react";
import { products, categories } from "./products.js";
import ProductDetails from "./pages/productDetails.jsx";
import { advanceProductImage, imageUnavailableSrc } from "./imageUtils.js";
import "./App.css";

const categoryIcons = {
  All: "✦", Fashion: "👗", Shoes: "👟", Electronics: "🎧", Beauty: "🧴",
  Home: "🏠", Accessories: "👜", Bags: "🎒", Watches: "⌚", Sports: "🏃", Stationery: "✏️"
};
const navigationItems = [...categories, "Contact", "Feedback"];
function ContactFeedbackPage({ type, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const isFeedback = type === "feedback";

  function handleSubmit(event) {
    event.preventDefault();
    const formData = Object.fromEntries(new FormData(event.currentTarget));
    const storageKey = isFeedback ? "lumora-feedback" : "lumora-contact-messages";

    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
      localStorage.setItem(
        storageKey,
        JSON.stringify([...saved, { ...formData, createdAt: new Date().toISOString() }])
      );
      setSubmitted(true);
    } catch {
      setSubmitted(false);
    }
  }

  return (
    <main className="message-page">
      <button className="back-button" onClick={onClose}>← Back to shop</button>
      <section
        className="message-panel"
        aria-labelledby="message-title"
      >
        <div className="cart-heading">
          <div>
            <span className="eyebrow">LUMORA</span>
            <h2 id="message-title">{isFeedback ? "Feedback" : "Contact"}</h2>
          </div>
          <button className="close-button" onClick={onClose} aria-label="Close form">×</button>
        </div>

        {submitted ? (
          <div className="message-success" role="status">
            <h3>Thank you!</h3>
            <p>{isFeedback ? "Feedback" : "Message"} saved in this browser.</p>
            <button className="primary-button" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form className="message-form" onSubmit={handleSubmit}>
            <label>
              Your name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email address
              <input name="email" type="email" autoComplete="email" required />
            </label>
            {isFeedback ? (
              <label>
                Rate your experience
                <select name="rating" defaultValue="5">
                  <option value="5">5 — Great</option>
                  <option value="4">4 — Good</option>
                  <option value="3">3 — Okay</option>
                  <option value="2">2 — Could be better</option>
                  <option value="1">1 — Poor</option>
                </select>
              </label>
            ) : (
              <label>
                Subject
                <input name="subject" type="text" required />
              </label>
            )}
            <label>
              {isFeedback ? "Your feedback" : "How can we help?"}
              <textarea name="message" rows="4" required />
            </label>
            <button className="primary-button" type="submit">
              {isFeedback ? "Send feedback" : "Send message"}
            </button>
            <p className="form-note">Saved in this browser only.</p>
          </form>
        )}
      </section>
    </main>
  );
}

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}
const xyz=()=>{
  
}
function isDeliveredOrder(order) {
  return /\bdelivered\b/i.test(order.status ?? "");
}

function readCart() {
  const savedCart = readStorage("lumora-cart", []);
  const mergedItems = new Map();

  for (const item of savedCart) {
    const existing = mergedItems.get(item.id);
    mergedItems.set(item.id, existing
      ? { ...existing, quantity: existing.quantity + item.quantity }
      : {
          id: item.id,
          name: item.name,
          price: item.price,
          image: item.image,
          quantity: item.quantity ?? 1
        }
    );
  }

  return [...mergedItems.values()];
}

function categoryFromPath() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  return categories.find((category) => category.toLowerCase() === path) ?? "All";
}

function pathForCategory(category) {
  if (category === "Contact" || category === "Feedback") {
    return `/${category.toLowerCase()}`;
  }
  return category === "All" ? "/" : `/${category.toLowerCase()}`;
}

function messagePageFromPath() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, "").toLowerCase();
  return path === "contact" || path === "feedback" ? path : null;
}

function App() {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState(categoryFromPath);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");
  const [cart, setCart] = useState(readCart);
  const [orders, setOrders] = useState(() =>
    readStorage("lumora-orders", []).filter((order) => !isDeliveredOrder(order))
  );
  const [wishlist, setWishlist] = useState(() =>
    readStorage("lumora-wishlist", [])
  );
  const [showCart, setShowCart] = useState(false);
  const [showOrders, setShowOrders] = useState(false);
  const [expandedOrderNumber, setExpandedOrderNumber] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState("cart");
  const [placedOrder, setPlacedOrder] = useState(null);
  const [sprinkleRun, setSprinkleRun] = useState(0);
  const [showWishlist, setShowWishlist] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeMessageForm, setActiveMessageForm] = useState(messagePageFromPath);

  useEffect(() => {
    localStorage.setItem("lumora-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    try {
      const currentOrders = orders.filter((order) => !isDeliveredOrder(order));
      if (currentOrders.length !== orders.length) {
        setOrders(currentOrders);
        return;
      }
      localStorage.setItem("lumora-orders", JSON.stringify(currentOrders));
    } catch {
      // Keep the current session usable when browser storage is unavailable.
    }
  }, [orders]);

  function removeDeliveredOrder(orderNumber) {
    setOrders((currentOrders) => currentOrders.filter((order) => order.number !== orderNumber));
    setExpandedOrderNumber(null);
  }

  useEffect(() => {
    localStorage.setItem("lumora-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    function handleHistoryChange() {
      setActiveCategory(categoryFromPath());
      setSelectedProduct(null);
      setActiveMessageForm(messagePageFromPath());
      setShowWishlist(false);
      window.scrollTo(0, 0);
    }

    window.addEventListener("popstate", handleHistoryChange);
    return () => window.removeEventListener("popstate", handleHistoryChange);
  }, []);

  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" || product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesWishlist =
        !showWishlist || wishlist.includes(product.id);

      return matchesCategory && matchesSearch && matchesWishlist;
    });

    if (sort === "low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, search, sort, showWishlist, wishlist]);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(product, quantity = 1) {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);

      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...currentCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          quantity
        }
      ];
    });

    setShowCart(true);
  }

  function updateQuantity(id, change) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id)
    );
  }

  function openCart() {
    setShowOrders(false);
    setCheckoutStep("cart");
    setPlacedOrder(null);
    setShowCart(true);
  }

  function closeCart() {
    setShowCart(false);
    setCheckoutStep("cart");
    setPlacedOrder(null);
  }

  function openOrders() {
    setShowCart(false);
    setShowOrders(true);
    setExpandedOrderNumber(null);
    setShowWishlist(false);
    setSelectedProduct(null);
    setActiveMessageForm(null);
  }

  function placeOrder(event) {
    event.preventDefault();
    const address = Object.fromEntries(new FormData(event.currentTarget));
    const order = {
      number: `LM-${Date.now().toString().slice(-8)}`,
      address,
      items: cart,
      total: cartTotal,
      status: "Order placed",
      placedAt: new Date().toISOString()
    };

    setOrders((currentOrders) => [order, ...currentOrders]);
    setPlacedOrder(order);
    setCheckoutStep("complete");
    setCart([]);
    setSprinkleRun((run) => run + 1);
  }

  function toggleWishlist(id) {
    setWishlist((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  }

  function openCategory(category) {
    const nextPath = pathForCategory(category);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ category }, "", nextPath);
    }
    setActiveCategory(category);
    setShowWishlist(false);
    setSelectedProduct(null);
    setActiveMessageForm(null);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openMessagePage(type) {
    const title = type === "contact" ? "Contact" : "Feedback";
    const nextPath = pathForCategory(title);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({ page: type }, "", nextPath);
    }
    setActiveMessageForm(type);
    setSelectedProduct(null);
    setShowWishlist(false);
    setMobileMenu(false);
    window.scrollTo(0, 0);
  }

  function viewProduct(product) {
    setShowWishlist(false);
    setActiveMessageForm(null);
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  }

  return (
    <div className="app">
      <div className="announcement">
        SHOP THE LATEST FINDS IN FASHION, HOME, BEAUTY AND MORE
      </div>

      <header className="header">
        <button
          className="mobile-menu-button"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          ☰
        </button>

        <button className="logo" onClick={() => openCategory("All")}>
          LUMORA<span>.</span>
        </button>

        <div className="search-box header-search-box">
          <span aria-hidden="true">⌕</span>
          <input type="search" placeholder="Search by product or category" value={search}
            onChange={(event) => setSearch(event.target.value)} aria-label="Search products" />
          {search && <button onClick={() => setSearch("")} aria-label="Clear search">×</button>}
        </div>

        <div className="header-actions">
          <button
            className="header-icon"
            onClick={() => {
              setShowWishlist(!showWishlist);
              setShowOrders(false);
              setSelectedProduct(null);
              setActiveMessageForm(null);
            }}
            title="Wishlist"
          >
            ♡ <span className="action-label">Wishlist</span>
            {wishlist.length > 0 && (
              <span className="count">{wishlist.length}</span>
            )}
          </button>

          <button
            className="header-icon"
            onClick={openOrders}
            title="My orders"
            aria-label={`My orders${orders.length ? `, ${orders.length} orders` : ""}`}
          >
            ▤ <span className="action-label">My Orders</span>
            {orders.length > 0 && <span className="count">{orders.length}</span>}
          </button>

          <button
            className="header-icon"
            onClick={() => {
              setActiveMessageForm(null);
              setShowOrders(false);
              openCart();
            }}
            title="Shopping cart"
          >
            ♧ <span className="action-label">Cart</span>
            <span className="count">{cartCount}</span>
          </button>
        </div>
      </header>

      <nav className={`navigation ${mobileMenu ? "nav-open" : ""}`} aria-label="Shop categories">
        {navigationItems.map((category) => {
          const isMessagePage = category === "Contact" || category === "Feedback";
          const isActive = isMessagePage
            ? activeMessageForm === category.toLowerCase()
            : !activeMessageForm && activeCategory === category && !showWishlist;

          return (
          <a key={category} href={pathForCategory(category)}
            className={isActive ? "nav-active" : ""}
            aria-current={isActive ? "page" : undefined}
            onClick={(event) => {
              event.preventDefault();
              if (isMessagePage) openMessagePage(category.toLowerCase());
              else openCategory(category);
            }}>
            {category === "All" ? "Home" : category}
          </a>
          );
        })}
      </nav>

      {activeMessageForm ? (
        <ContactFeedbackPage
          type={activeMessageForm}
          onClose={() => openCategory("All")}
        />
      ) : selectedProduct ? (
        <ProductDetails
          key={selectedProduct.id}
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          isWishlisted={wishlist.includes(selectedProduct.id)}
          onToggleWishlist={toggleWishlist}
          otherProducts={products
            .filter((product) => product.id !== selectedProduct.id)
            .sort((a, b) => {
              if (a.category === selectedProduct.category && b.category !== selectedProduct.category) return -1;
              if (b.category === selectedProduct.category && a.category !== selectedProduct.category) return 1;
              return 0;
            })
            .slice(0, 8)}
          onSelectProduct={viewProduct}
        />
      ) : (
        <>
          {!showWishlist && activeCategory === "All" && !search && (
            <section className="hero">
              <div className="hero-content">
                <span className="eyebrow">WELCOME TO LUMORA</span>
                <h1>Find your next favourite.</h1>
                <p>
                  Fresh fashion, everyday essentials and little finds for your home — all in one place.
                </p>
                <button
                  className="primary-button hero-button"
                  onClick={() =>
                    document.getElementById("shop")?.scrollIntoView({
                      behavior: "smooth"
                    })
                  }
                >
                  Shop all products
                </button>
              </div>
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1740992556328-7ea6b8f046d7?auto=format&fit=crop&w=1600&q=90"
                  alt="A woman modeling a colorful printed dress with jeans"
                />
                <div className="hero-image-caption">
                  <span>NEW SEASON STYLE</span>
                  <strong>Make room for a little colour.</strong>
                </div>
              </div>
            </section>
          )}

          <main className="shop-section" id="shop">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {showWishlist ? "YOUR SAVED COLLECTION" : "FIND YOUR FAVOURITES"}
                </span>
                <h2>
                  {showWishlist
                    ? "Your Wishlist"
                    : activeCategory === "All"
                    ? "Explore our collection"
                    : activeCategory}
                </h2>
                <p>
                  {visibleProducts.length} products available
                </p>
              </div>
            </div>

            {activeCategory !== "All" && !showWishlist && (
              <div className="page-breadcrumb">
                <button onClick={() => openCategory("All")}>Home</button>
                <span aria-hidden="true">/</span>
                <span>{activeCategory}</span>
              </div>
            )}

            <div className="shop-tools">
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="low">Price: Low to high</option>
                <option value="high">Price: High to low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>

            {activeCategory === "All" && !showWishlist && (
              <div className="category-pills">
                {categories.map((category) => (
                  <button
                    key={category}
                    className={category === "All" ? "category-active" : ""}
                    onClick={() => openCategory(category)}
                  >
                    <span className="category-icon" aria-hidden="true">
                      {categoryIcons[category]}
                    </span>
                    {category === "All" ? "All products" : category}
                  </button>
                ))}
              </div>
            )}

            {visibleProducts.length > 0 ? (
              <div className="product-grid">
                {visibleProducts.map((product) => (
                  <article className="product-card" key={product.id}>
                    <div
                      className="product-image"
                      onClick={() => viewProduct(product)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") viewProduct(product);
                      }}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        onError={(event) => advanceProductImage(event, product.images)}
                      />
                      <span className="product-badge">{product.badge}</span>
                      <button
                        className={`card-wishlist ${
                          wishlist.includes(product.id) ? "wishlisted" : ""
                        }`}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleWishlist(product.id);
                        }}
                        aria-label="Toggle wishlist"
                      >
                        {wishlist.includes(product.id) ? "♥" : "♡"}
                      </button>
                      <button
                        className="quick-add"
                        onClick={(event) => {
                          event.stopPropagation();
                          addToCart(product, 1);
                        }}
                      >
                        + Quick add
                      </button>
                    </div>

                    <div
                      className="product-info"
                      onClick={() => viewProduct(product)}
                    >
                      <span className="product-category">
                        {product.category}
                      </span>
                      <h3>{product.name}</h3>
                      <div className="product-bottom">
                        <div className="product-price">
                          ₹{product.price.toLocaleString("en-IN")}
                          <del>
                            ₹{product.oldPrice.toLocaleString("en-IN")}
                          </del>
                        </div>
                        <span className="product-rating">
                          ★ {product.rating}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <h3>No products found</h3>
                <p>Try another search or choose a different category.</p>
                <button
                  className="primary-button"
                  onClick={() => {
                    setSearch("");
                    setShowWishlist(false);
                    setActiveCategory("All");
                  }}
                >
                  Show all products
                </button>
              </div>
            )}
          </main>
        </>
      )}

      <footer className="footer">
        <div className="footer-logo">LUMORA<span>.</span></div>
        <p>Thoughtful finds for everyday living.</p>
        <div className="footer-links">
          <button onClick={() => openMessagePage("contact")}>Contact</button>
          <button onClick={() => openMessagePage("feedback")}>Feedback</button>
        </div>
        <p className="footer-copy">© 2026 LUMORA. Demo storefront.</p>
      </footer>

      {showOrders && (
        <div className="overlay" onClick={() => setShowOrders(false)}>
          <aside className="cart-panel orders-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cart-heading">
              <div>
                <span className="eyebrow">YOUR LUMORA PURCHASES</span>
                <h2>My Orders ({orders.length})</h2>
              </div>
              <button
                className="close-button"
                onClick={() => setShowOrders(false)}
                aria-label="Close orders"
              >
                Ã—
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="empty-cart">
                <span aria-hidden="true">▤</span>
                <h3>No orders yet</h3>
                <p>Your placed orders will appear here.</p>
                <button className="primary-button" onClick={() => setShowOrders(false)}>
                  Continue shopping
                </button>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map((order) => {
                  const isExpanded = expandedOrderNumber === order.number;
                  const placedDate = new Date(order.placedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "short",
                    day: "numeric"
                  });

                  return (
                    <article className="order-card" key={order.number}>
                      <button
                        className="order-card-header"
                        aria-expanded={isExpanded}
                        onClick={() => setExpandedOrderNumber(isExpanded ? null : order.number)}
                      >
                        <span>
                          <strong>Order {order.number}</strong>
                          <small>{placedDate} · {order.items.length} {order.items.length === 1 ? "item" : "items"}</small>
                        </span>
                        <span className="order-card-meta">
                          <strong>₹{order.total.toLocaleString("en-IN")}</strong>
                          <small>{isExpanded ? "Hide details" : "View order"}</small>
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="order-details">
                          <div className="order-tracking">
                            <span className="eyebrow">CURRENT STATUS</span>
                            <strong>{order.status ?? "Order placed"}</strong>
                            <p>Order received. Live courier location will appear when shipping is connected.</p>
                          </div>
                          <button
                            className="order-delivered-button"
                            type="button"
                            onClick={() => removeDeliveredOrder(order.number)}
                          >
                            Mark delivered &amp; remove order
                          </button>
                          <div className="order-detail-section">
                            <strong>Items</strong>
                            {order.items.map((item, index) => (
                              <span key={`${item.id}-${index}`}>
                                {item.name} × {item.quantity}
                              </span>
                            ))}
                          </div>
                          <div className="order-detail-section">
                            <strong>Delivery address</strong>
                            <span>{order.address.fullName}</span>
                            <span>{order.address.addressLine1}</span>
                            {order.address.addressLine2 && <span>{order.address.addressLine2}</span>}
                            <span>{order.address.city}, {order.address.region} {order.address.postalCode}</span>
                            <span>{order.address.country}</span>
                            <span>{order.address.phone}</span>
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </aside>
        </div>
      )}

      {showCart && (
        <div className="overlay" onClick={closeCart}>
          <aside className="cart-panel" onClick={(event) => event.stopPropagation()}>
            <div className="cart-heading">
              <div>
                <span className="eyebrow">
                  {placedOrder ? "ORDER COMPLETE" : checkoutStep === "address" ? "DELIVERY DETAILS" : "YOUR SELECTION"}
                </span>
                <h2>
                  {placedOrder ? "Order placed" : checkoutStep === "address" ? "Delivery address" : `Shopping cart (${cartCount})`}
                </h2>
              </div>
              <button
                className="close-button"
                onClick={closeCart}
                aria-label="Close cart"
              >
                ×
              </button>
            </div>

            {placedOrder ? (
              <div className="order-confirmation" role="status" key={placedOrder.number}>
                <div className="confirmation-check" aria-hidden="true">✓</div>
                <span className="eyebrow">THANK YOU</span>
                <h3>Your order was placed!</h3>
                <p className="confirmation-copy">
                  Thanks for shopping with Lumora. Your order is confirmed for this demo.
                </p>
                <div className="order-number">Order number <strong>{placedOrder.number}</strong></div>
                <div className="delivery-address-card">
                  <strong>Delivering to</strong>
                  <span>{placedOrder.address.fullName}</span>
                  <span>{placedOrder.address.addressLine1}</span>
                  {placedOrder.address.addressLine2 && <span>{placedOrder.address.addressLine2}</span>}
                  <span>{placedOrder.address.city}, {placedOrder.address.region} {placedOrder.address.postalCode}</span>
                  <span>{placedOrder.address.country}</span>
                  <span>{placedOrder.address.phone}</span>
                </div>
                <div className="confirmation-total">
                  <span>Order total</span>
                  <strong>₹{placedOrder.total.toLocaleString("en-IN")}</strong>
                </div>
                <button className="primary-button checkout-button" onClick={closeCart}>Continue shopping</button>
                <div className="sprinkle-burst" key={sprinkleRun} aria-hidden="true">
                  {Array.from({ length: 54 }, (_, index) => {
                    const angle = (index / 54) * Math.PI * 2;
                    const distance = 22 + ((index * 17) % 20);
                    return (
                      <span
                        className="sprinkle"
                        key={index}
                        style={{
                          "--dx": `${Math.cos(angle) * distance}vw`,
                          "--dy": `${Math.sin(angle) * distance}vh`,
                          "--delay": `${(index % 9) * 0.018}s`,
                          "--spin": `${(index % 2 ? 1 : -1) * (250 + (index * 29) % 520)}deg`
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            ) : checkoutStep === "address" ? (
              <form className="delivery-form" onSubmit={placeOrder}>
                <p className="delivery-intro">Enter where you would like your order delivered.</p>
                <label>
                  Full name
                  <input name="fullName" type="text" autoComplete="name" required />
                </label>
                <label>
                  Phone number
                  <input name="phone" type="tel" autoComplete="tel" required />
                </label>
                <label>
                  Street address
                  <input name="addressLine1" type="text" autoComplete="address-line1" required />
                </label>
                <label>
                  Apartment, suite, area <span className="optional-label">Optional</span>
                  <input name="addressLine2" type="text" autoComplete="address-line2" />
                </label>
                <div className="address-grid">
                  <label>
                    City
                    <input name="city" type="text" autoComplete="address-level2" required />
                  </label>
                  <label>
                    State / region
                    <input name="region" type="text" autoComplete="address-level1" required />
                  </label>
                </div>
                <div className="address-grid">
                  <label>
                    Postal code
                    <input name="postalCode" type="text" autoComplete="postal-code" required />
                  </label>
                  <label>
                    Country
                    <input name="country" type="text" autoComplete="country-name" defaultValue="India" required />
                  </label>
                </div>
                <div className="checkout-order-summary">
                  <span>{cartCount} {cartCount === 1 ? "item" : "items"}</span>
                  <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                </div>
                <p className="checkout-demo-note">Demo checkout: payment and delivery are not connected.</p>
                <div className="checkout-actions">
                  <button className="secondary-button" type="button" onClick={() => setCheckoutStep("cart")}>
                    Back to cart
                  </button>
                  <button className="primary-button" type="submit">Place order</button>
                </div>
              </form>
            ) : cart.length === 0 ? (
              <div className="empty-cart">
                <span>♡</span>
                <h3>Your cart is empty</h3>
                <p>Discover something you love.</p>
                <button
                  className="primary-button"
                  onClick={closeCart}
                >
                  Start shopping
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div
                      className="cart-item"
                      key={item.id}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(event) => advanceProductImage(
                          event,
                          products.find((product) => product.id === item.id)?.images ?? [imageUnavailableSrc]
                        )}
                      />
                      <div className="cart-item-info">
                        <h3>{item.name}</h3>
                        <strong>
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </strong>
                        <div className="cart-item-controls">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, -1)
                            }
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, 1)
                            }
                          >
                            +
                          </button>
                          <button
                            className="remove-button"
                            onClick={() =>
                              removeFromCart(item.id)
                            }
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                  </div>
                  <p>Shipping and taxes are not included in this demo.</p>
                  <button
                    className="primary-button checkout-button"
                    onClick={() => setCheckoutStep("address")}
                  >
                    Continue to checkout
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

    </div>
  );
}

export default App;

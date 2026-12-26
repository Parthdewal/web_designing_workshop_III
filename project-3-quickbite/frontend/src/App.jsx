
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import {
  MapPin,
  ChevronDown,
  Search,
  ShoppingBag,
  Clock3,
  ShieldCheck,
  Plus,
  Minus,
  ArrowRight,
  X,
  Heart,
  Bike,
  Star
} from "lucide-react";
import "./App.css";

const API_URL = "http://localhost:5001/api";

const categories = [
  { name: "All", emoji: "🍽️" },
  { name: "Pizza", emoji: "🍕" },
  { name: "Burger", emoji: "🍔" },
  { name: "Pasta", emoji: "🍝" },
  { name: "Sides", emoji: "🍟" },
  { name: "Drinks", emoji: "🥤" },
  { name: "Desserts", emoji: "🍰" }
];

// Frontend image priority ensures each known item gets its intended image.
const foodImages = {
  "Classic Margherita Pizza":
    "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&auto=format&fit=crop",
  "Farmhouse Pizza":
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop",
  "Cheese Burst Pizza":
    "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900&auto=format&fit=crop",
  "Farmhouse Deluxe":
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&auto=format&fit=crop",
  "Paneer Cheese Pizza":
    "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900&auto=format&fit=crop",
  "Classic Veg Burger":
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900&auto=format&fit=crop",
  "Double Cheese Burger":
    "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=900&auto=format&fit=crop",
  "Spicy Paneer Burger":
    "https://images.unsplash.com/photo-1550547660-d9450f859349?w=900&auto=format&fit=crop",
  "Paneer Tikka Pasta":
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&auto=format&fit=crop",
  "White Sauce Pasta":
    "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=900&auto=format&fit=crop",
  "Red Sauce Penne":
    "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900&auto=format&fit=crop",
  "Loaded French Fries":
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=900&auto=format&fit=crop",
  "Cheesy Garlic Bread":
    "https://images.unsplash.com/photo-1619531040576-f9416740661b?w=900&auto=format&fit=crop",
  "Veg Spring Rolls":
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=900&auto=format&fit=crop",
  "Classic Veg Sandwich":
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&auto=format&fit=crop",
  "Cold Coffee":
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=900&auto=format&fit=crop",
  "Chocolate Milkshake":
    "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=900&auto=format&fit=crop",
  "Strawberry Shake":
    "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=900&auto=format&fit=crop",
  "Oreo Dessert":
    "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900&auto=format&fit=crop",
  "Chocolate Brownie":
    "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900&auto=format&fit=crop"
};

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=900&auto=format&fit=crop";

function App() {
  const [foodItems, setFoodItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("Raj Nagar Extension");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const fetchFoodItems = async () => {
      try {
        setLoading(true);

        const response = await axios.get(`${API_URL}/food`);

        setFoodItems(response.data.foodItems || []);
        setError("");
      } catch (err) {
        console.error("Food API error:", err);
        setError(
          "Unable to load food items. Please check your backend connection."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFoodItems();
  }, []);

  const filteredItems = useMemo(() => {
    return foodItems.filter((food) => {
      const matchesCategory =
        activeCategory === "All" ||
        food.category === activeCategory;

      const searchText = search.toLowerCase();

      const matchesSearch =
        food.name.toLowerCase().includes(searchText) ||
        food.category.toLowerCase().includes(searchText) ||
        food.description.toLowerCase().includes(searchText);

      return (
        matchesCategory &&
        matchesSearch &&
        food.isAvailable
      );
    });
  }, [foodItems, activeCategory, search]);

  const addToCart = (food) => {
    setCart((current) => {
      const existing = current.find(
        (item) => item._id === food._id
      );

      if (existing) {
        return current.map((item) =>
          item._id === food._id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...current,
        { ...food, quantity: 1 }
      ];
    });
  };

  const updateQuantity = (id, change) => {
    setCart((current) =>
      current
        .map((item) =>
          item._id === id
            ? {
                ...item,
                quantity: item.quantity + change
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const changeLocation = () => {
    const nextLocation = window.prompt(
      "Enter your delivery location",
      location
    );

    if (nextLocation?.trim()) {
      setLocation(nextLocation.trim());
    }
  };

  const getFoodImage = (food) => {
    return foodImages[food.name] || food.image || FALLBACK_IMAGE;
  };

  return (
    <div className="app">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="brand">
          Quick<span>Bite.</span>
        </a>

        <button
          className="delivery-location"
          onClick={changeLocation}
        >
          <MapPin size={21} />

          <span>
            <small>DELIVERING TO</small>
            <strong>{location}</strong>
          </span>

          <ChevronDown size={16} />
        </button>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#categories">Categories</a>
          <a href="#menu">Explore Food</a>
        </nav>

        <button
          className="nav-cart"
          onClick={() => setShowCart(true)}
        >
          <ShoppingBag size={18} />
          <span>Cart</span>
          <b>{totalItems}</b>
        </button>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="hero-badge">
              <span className="live-dot" />
              GOOD FOOD. GOOD MOOD.
            </div>

            <h1>
              Cravings?
              <br />
              <span>We've got you.</span>
            </h1>

            <p className="hero-description">
              Discover your favourite flavours and get freshly
              prepared food delivered straight to your doorstep.
              Great food is just a few clicks away.
            </p>

            <div className="hero-search">
              <Search size={21} />

              <input
                type="text"
                placeholder="Search pizza, burger, pasta..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  scrollToMenu();
                }}
              />

              <button onClick={scrollToMenu}>
                Search <ArrowRight size={17} />
              </button>
            </div>

            <div className="hero-highlights">
              <div>
                <Clock3 size={18} />
                <span>Freshly prepared</span>
              </div>

              <div>
                <ShieldCheck size={18} />
                <span>Quality ingredients</span>
              </div>
            </div>
          </div>

          <div className="hero-image-area">
            <div className="hero-image-backdrop" />

            <img
              className="hero-main-image"
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000&auto=format&fit=crop"
              alt="Freshly prepared pizza"
            />

            <div className="hero-floating-card">
              <span>🍕</span>

              <div>
                <strong>Freshly made</strong>
                <small>Made for your cravings</small>
              </div>
            </div>

            <div className="hero-floating-card second-floating-card">
              <Heart
                size={21}
                color="#e23744"
                fill="#e23744"
              />

              <div>
                <strong>Made with love</strong>
                <small>Every single bite</small>
              </div>
            </div>
          </div>
        </section>

        {/* CATEGORIES */}
        <section className="category-section" id="categories">
          <div className="section-title-row">
            <div>
              <p className="section-label">
                EXPLORE OUR MENU
              </p>

              <h2>
                What are you <span>craving?</span>
              </h2>
            </div>

            <p className="section-side-text">
              Find something delicious today
            </p>
          </div>

          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category.name}
                className={`category-tile ${
                  activeCategory === category.name
                    ? "selected"
                    : ""
                }`}
                onClick={() => {
                  setActiveCategory(category.name);
                  scrollToMenu();
                }}
              >
                <span className="category-emoji">
                  {category.emoji}
                </span>

                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* PROMOTIONAL BANNER */}
        <section className="offer-banner">
          <div className="offer-content">
            <span className="offer-tag">
              YOUR NEXT FAVOURITE MEAL
            </span>

            <h2>
              Big cravings.
              <br />
              Bigger flavours.
            </h2>

            <p>
              Explore delicious choices made fresh for you.
            </p>

            <button onClick={scrollToMenu}>
              Explore Menu <ArrowRight size={17} />
            </button>
          </div>

          <div className="offer-art">🍔</div>
          <div className="offer-decoration">QUICKBITE</div>
        </section>

        {/* FOOD MENU */}
        <section className="menu-section" id="menu">
          <div className="section-title-row">
            <div>
              <p className="section-label">
                FRESH FROM OUR KITCHEN
              </p>

              <h2>
                Popular <span>right now.</span>
              </h2>
            </div>

            <span className="menu-count">
              {filteredItems.length} items available
            </span>
          </div>

          <div className="menu-toolbar">
            <div className="menu-filter-list">
              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`menu-filter ${
                    activeCategory === category.name
                      ? "active"
                      : ""
                  }`}
                  onClick={() =>
                    setActiveCategory(category.name)
                  }
                >
                  {category.name}
                </button>
              ))}
            </div>

            <div className="menu-search">
              <Search size={17} />

              <input
                type="text"
                placeholder="Search food..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

              {search && (
                <button onClick={() => setSearch("")}>
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <div className="menu-status">
              <div className="loader" />
              <p>Preparing your menu...</p>
            </div>
          ) : error ? (
            <div className="menu-status error-message">
              {error}
            </div>
          ) : filteredItems.length === 0 ? (
            <div className="menu-status">
              <span>🍽️</span>
              <h3>No food items found</h3>
              <p>Try another category or search term.</p>
            </div>
          ) : (
            <div className="food-grid">
              {filteredItems.map((food) => (
                <article
                  className="food-card"
                  key={food._id}
                >
                  <div className="food-card-image">
                    <img
                      src={getFoodImage(food)}
                      alt={food.name}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />

                    <span className="food-category-tag">
                      {food.category}
                    </span>
                  </div>

                  <div className="food-card-body">
                    <div className="food-name-row">
                      <h3>{food.name}</h3>

                      <span
                        className="veg-indicator"
                        title="Vegetarian"
                      >
                        ●
                      </span>
                    </div>

                    <p className="food-description">
                      {food.description}
                    </p>

                    <div className="food-card-bottom">
                      <strong>₹{food.price}</strong>

                      <button
                        className="add-food-button"
                        onClick={() => addToCart(food)}
                      >
                        <Plus size={16} />
                        Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* WHY QUICKBITE */}
        <section className="why-section" id="why-us">
          <div className="why-heading">
            <p className="section-label">
              THE QUICKBITE PROMISE
            </p>

            <h2>
              Good food. <span>Great experience.</span>
            </h2>
          </div>

          <div className="why-grid">
            <div className="why-card">
              <span>🥗</span>
              <h3>Freshly prepared</h3>
              <p>
                Food prepared fresh when you place your order.
              </p>
            </div>

            <div className="why-card">
              <Bike size={32} color="#e23744" />
              <h3>Simple ordering</h3>
              <p>
                A convenient way to order your favourite meals.
              </p>
            </div>

            <div className="why-card">
              <Star size={32} color="#e23744" />
              <h3>Quality food</h3>
              <p>
                Delicious choices made with care and attention.
              </p>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          Quick<span>Bite.</span>
        </a>

        <p>Good food brings people together.</p>

        <span>© 2026 QuickBite</span>
      </footer>

      {/* CART DRAWER */}
      {showCart && (
        <div
          className="cart-overlay"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="cart-drawer-header">
              <div>
                <p className="section-label">YOUR ORDER</p>
                <h2>My Cart</h2>
              </div>

              <button
                className="close-cart"
                onClick={() => setShowCart(false)}
              >
                <X size={22} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="drawer-empty">
                <ShoppingBag size={48} />

                <h3>Your cart is empty</h3>

                <p>Add your favourite food to get started.</p>

                <button
                  onClick={() => {
                    setShowCart(false);
                    scrollToMenu();
                  }}
                >
                  Explore Menu
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items-list">
                  {cart.map((item) => (
                    <div
                      className="drawer-cart-item"
                      key={item._id}
                    >
                      <div className="drawer-item-info">
                        <h3>{item.name}</h3>
                        <p>₹{item.price} each</p>
                      </div>

                      <div className="drawer-quantity">
                        <button
                          onClick={() =>
                            updateQuantity(item._id, -1)
                          }
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          onClick={() =>
                            updateQuantity(item._id, 1)
                          }
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <strong>
                        ₹{item.price * item.quantity}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="drawer-bill">
                  <div>
                    <span>Item total</span>
                    <strong>₹{totalPrice}</strong>
                  </div>

                  <div>
                    <span>Delivery fee</span>
                    <strong>Calculated at checkout</strong>
                  </div>

                  <div className="drawer-grand-total">
                    <span>Subtotal</span>
                    <strong>₹{totalPrice}</strong>
                  </div>

                  <button
                    className="drawer-checkout"
                    onClick={() =>
                      alert(
                        "Your cart is ready! Actual order placement will be connected next."
                      )
                    }
                  >
                    Continue to checkout
                    <ArrowRight size={18} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}

      {/* FLOATING CART */}
      {totalItems > 0 && !showCart && (
        <button
          className="floating-cart"
          onClick={() => setShowCart(true)}
        >
          <div>
            <ShoppingBag size={19} />
            <span>{totalItems} items</span>
          </div>

          <strong>₹{totalPrice}</strong>

          <span>
            View Cart <ArrowRight size={16} />
          </span>
        </button>
      )}

    </div>
  );
}

export default App;

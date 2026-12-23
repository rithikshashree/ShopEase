import { useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://fakestoreapi.com/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const productData = await response.json();

        setProducts(productData);

        // Extract categories from products
        const categoryData = [
          ...new Set(productData.map((product) => product.category)),
        ];

        setCategories(categoryData);

      } catch (error) {
        console.error("Product loading error:", error);
        setError("Unable to load products. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // CATEGORY ICONS
  const categoryIcons = {
    "men's clothing": "👔",
    "women's clothing": "👗",
    electronics: "💻",
    jewelery: "💍",
  };

  // SEARCH + FILTER + SORT
  const filteredProducts = products
    .filter((product) =>
      product.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((product) =>
      category === "all" ? true : product.category === category
    )
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  // LOADING
  if (loading) {
    return <h2 className="message">Loading products...</h2>;
  }

  // ERROR
  if (error) {
    return (
      <div className="message">
        <h2>{error}</h2>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="home">

      {/* HERO BANNER */}
      <section className="hero-banner">
        <div className="hero-content">
          <span>DISCOVER YOUR STYLE</span>

          <h1>
            Shopping Made
            <br />
            Beautiful.
          </h1>

          <p>
            Explore our exclusive collections and discover
            products that make every moment special.
          </p>

          <button
            onClick={() =>
              document.getElementById("products").scrollIntoView({
                behavior: "smooth",
              })
            }
          >
            Explore Collection →
          </button>
        </div>

        <div className="hero-decoration">
          <span>✦</span>
          <span>SHOP</span>
          <span>YOUR WAY</span>
        </div>
      </section>

      {/* SHOPEASE SIGNATURE STRIP */}
      <section className="signature-strip">
        <div>
          <span>✦</span>
          <h3>Curated Finds</h3>
          <p>Discover something special every day.</p>
        </div>

        <div>
          <span>◇</span>
          <h3>Easy Discovery</h3>
          <p>Find what you love without the hassle.</p>
        </div>

        <div>
          <span>✧</span>
          <h3>Made for You</h3>
          <p>A shopping experience worth enjoying.</p>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="category-section">
        <div className="section-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop by Category</h2>
          <p>Find everything you love in one place.</p>
        </div>

        <div className="category-grid">

          {/* ALL CATEGORIES */}
          <button
            className={`category-card ${
              category === "all" ? "active-category" : ""
            }`}
            onClick={() => {
              setCategory("all");
              document.getElementById("products").scrollIntoView({
                behavior: "smooth",
              });
            }}
          >
            <span className="category-icon">🛍️</span>
            <h3>All Collections</h3>
            <span>Explore →</span>
          </button>

          {categories.map((cat) => (
            <button
              className={`category-card ${
                category === cat ? "active-category" : ""
              }`}
              key={cat}
              onClick={() => {
                setCategory(cat);
                document.getElementById("products").scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              <span className="category-icon">
                {categoryIcons[cat] || "🛍️"}
              </span>

              <h3>{cat}</h3>
              <span>Explore →</span>
            </button>
          ))}

        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="products-section">

        <div className="section-heading">
          <span>OUR SELECTION</span>
          <h2>Discover Our Products</h2>
          <p>Something special for everyone.</p>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="filters">

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="all">All Categories</option>

            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="">Sort By</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* PRODUCT GRID */}
        <div className="product-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          ) : (
            <h2>No products found!</h2>
          )}

        </div>

      </section>

    </div>
  );
}

export default Home;
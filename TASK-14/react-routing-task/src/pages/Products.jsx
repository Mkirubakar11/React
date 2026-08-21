import { Link } from "react-router-dom";

const products = [
  {
    name: "OnePlus",
    slug: "oneplus",
    price: "₹49,999",
    category: "Smartphone",
    availability: "In Stock",
  },
  {
    name: "Samsung",
    slug: "samsung",
    price: "₹54,999",
    category: "Smartphone",
    availability: "In Stock",
  },
  {
    name: "iPhone",
    slug: "iphone",
    price: "₹69,999",
    category: "Smartphone",
    availability: "In Stock",
  },
  {
    name: "Motorola",
    slug: "motorola",
    price: "₹29,999",
    category: "Smartphone",
    availability: "In Stock",
  },
  {
    name: "Redmi",
    slug: "redmi",
    price: "₹19,999",
    category: "Smartphone",
    availability: "Limited Stock",
  },
  {
    name: "Vivo",
    slug: "vivo",
    price: "₹24,999",
    category: "Smartphone",
    availability: "In Stock",
  },
];

function Products() {
  return (
    <section className="products-page">
      <div className="page-heading">
        <p className="small-title">OUR COLLECTION</p>

        <h1>Latest Products</h1>

        <p>
          Explore our collection of smartphones from popular brands.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.slug}>
            
            <div className="product-image">
              📱
            </div>

            <div className="product-content">
              <span className="product-category">
                {product.category}
              </span>

              <h2>{product.name}</h2>

              <p className="product-description">
                Experience powerful performance, modern design and
                reliable features with {product.name}.
              </p>

              <div className="product-bottom">
                <strong>{product.price}</strong>

                <Link
                  to={`/products/${product.slug}`}
                  className="details-btn"
                >
                  View Details →
                </Link>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}

export default Products;
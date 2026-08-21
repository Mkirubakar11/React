import { Link, useParams } from "react-router-dom";

const products = {
  oneplus: {
    name: "OnePlus 13",
    brand: "OnePlus",
    price: "₹69,999",
    availability: "In Stock",
    category: "Smartphone",
    description:
      "OnePlus 13 is a premium flagship smartphone designed for powerful performance, smooth gaming and an excellent everyday experience.",
    icon: "📱",
  },

  samsung: {
    name: "Samsung Galaxy S25",
    brand: "Samsung",
    price: "₹74,999",
    availability: "In Stock",
    category: "Smartphone",
    description:
      "Samsung Galaxy S25 combines a premium design, powerful processor and advanced camera features for an impressive smartphone experience.",
    icon: "📱",
  },

  iphone: {
    name: "iPhone 16",
    brand: "Apple",
    price: "₹79,900",
    availability: "In Stock",
    category: "Smartphone",
    description:
      "iPhone 16 delivers powerful performance, an excellent camera system and a smooth iOS experience in a premium design.",
    icon: "🍎",
  },

  motorola: {
    name: "Motorola Edge 60",
    brand: "Motorola",
    price: "₹29,999",
    availability: "Available",
    category: "Smartphone",
    description:
      "Motorola Edge 60 provides a stylish design, vibrant display and dependable performance for everyday users.",
    icon: "📱",
  },

  redmi: {
    name: "Redmi Note 14",
    brand: "Redmi",
    price: "₹18,999",
    availability: "In Stock",
    category: "Smartphone",
    description:
      "Redmi Note 14 offers excellent value with a large display, capable camera system and long-lasting battery.",
    icon: "📱",
  },

  vivo: {
    name: "Vivo V30",
    brand: "Vivo",
    price: "₹24,999",
    availability: "In Stock",
    category: "Smartphone",
    description:
      "Vivo V30 combines a sleek design, vibrant display and reliable performance for everyday smartphone users.",
    icon: "📱",
}
};
function ProductDetails() {

  // Get product name from URL
  const { productName } = useParams();

  // Find matching product
  const product = products[productName];

  // Invalid product URL
  if (!product) {
    return (
      <section className="not-found">
        <h1>Product Not Found</h1>

        <p>
          Sorry, the product you are looking for does not exist.
        </p>

        <Link to="/products" className="primary-btn">
          Back to Products
        </Link>
      </section>
    );
  }

  return (
    <section className="details-page">

      <div className="details-image">
        <span>{product.icon}</span>
      </div>

      <div className="details-content">

        <p className="small-title">
          PRODUCT DETAILS
        </p>

        <h1>{product.name}</h1>

        <p className="details-description">
          {product.description}
        </p>

        <div className="details-info">

          <div>
            <span>Brand</span>
            <strong>{product.brand}</strong>
          </div>

          <div>
            <span>Price</span>
            <strong>{product.price}</strong>
          </div>

          <div>
            <span>Availability</span>
            <strong>{product.availability}</strong>
          </div>

          <div>
            <span>Category</span>
            <strong>{product.category}</strong>
          </div>

        </div>

        <Link to="/products" className="back-btn">
          ← Back to Products
        </Link>

      </div>

    </section>
  );
}

export default ProductDetails;
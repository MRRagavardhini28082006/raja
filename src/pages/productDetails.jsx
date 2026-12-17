import { useState } from "react";
import { advanceProductImage } from "../imageUtils.js";

function ProductDetails({
  product,
  onBack,
  onAddToCart,
  isWishlisted,
  onToggleWishlist,
  otherProducts,
  onSelectProduct
}) {
  const [activeImage, setActiveImage] = useState(0);
  const [failedImages, setFailedImages] = useState([]);
  const [quantity, setQuantity] = useState(0);
  const galleryImages = [...new Set(product.images)];
  const availableImages = galleryImages.filter(
    (image) => !failedImages.includes(image)
  );
  const activeGalleryImage =
    galleryImages[activeImage] && !failedImages.includes(galleryImages[activeImage])
      ? galleryImages[activeImage]
      : availableImages[0];

  function markImageFailed(image) {
    setFailedImages((current) =>
      current.includes(image) ? current : [...current, image]
    );
    if (galleryImages[activeImage] === image) {
      const nextImageIndex = galleryImages.findIndex(
        (candidate) => candidate !== image && !failedImages.includes(candidate)
      );
      if (nextImageIndex !== -1) setActiveImage(nextImageIndex);
    }
  }

  function addProduct() {
    onAddToCart(product, quantity);
  }

  return (
    <main className="details-page">
      <button className="back-button continue-shopping-button" onClick={onBack}>
        Continue shopping
      </button>

      <div className="details-layout">
        <section className="gallery">
          <div className="main-image">
            {activeGalleryImage ? (
              <img
                src={activeGalleryImage}
                alt={`${product.name}, view ${activeImage + 1}`}
                onError={() => markImageFailed(activeGalleryImage)}
              />
            ) : (
              <div className="gallery-empty" role="status">
                Product photos could not be loaded.
              </div>
            )}
            <button
              type="button"
              className={`image-wishlist ${isWishlisted ? "wishlisted" : ""}`}
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={isWishlisted}
              title={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            >
              {isWishlisted ? "♥" : "♡"}
            </button>
          </div>

        </section>

        <section className="details-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>

          <div className="rating-line">
            <span>★ {product.rating}</span>
            <span>{product.reviews} customer reviews</span>
          </div>

          <div className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
            <del>₹{product.oldPrice.toLocaleString("en-IN")}</del>
          </div>

          <p className="details-description">{product.description}</p>

          <div className="option-section">
            <h3>Quantity</h3>
            <div className="quantity-control">
              <button
                onClick={() => setQuantity((value) => Math.max(0, value - 1))}
              >
                −
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((value) => value + 1)}>
                +
              </button>
            </div>
          </div>

          <div className="details-actions">
            <button
              className="primary-button"
              onClick={addProduct}
              disabled={quantity === 0}
            >
              Add to cart
            </button>
            <button
              className={`wishlist-button ${isWishlisted ? "wishlisted" : ""}`}
              onClick={() => onToggleWishlist(product.id)}
            >
              {isWishlisted ? "♥ Wishlisted" : "♡ Wishlist"}
            </button>
          </div>

          <div className="delivery-note">
            <p>✓ Secure shopping experience</p>
            <p>✓ Easy cart updates</p>
            <p>✓ Your cart is saved in this browser</p>
          </div>
        </section>
      </div>

      <section className="related-products">
        <div className="section-heading">
          <div>
            <span className="eyebrow">KEEP EXPLORING</span>
            <h2>More to explore</h2>
          </div>
        </div>
        <div className="related-product-grid">
          {otherProducts.map((otherProduct) => (
            <button
              type="button"
              className="related-product-card"
              key={otherProduct.id}
              onClick={() => onSelectProduct(otherProduct)}
            >
              <img
                src={otherProduct.images[0]}
                alt={otherProduct.name}
                onError={(event) => advanceProductImage(event, otherProduct.images)}
              />
              <span className="product-category">{otherProduct.category}</span>
              <strong>{otherProduct.name}</strong>
              <span className="related-price">
                ₹{otherProduct.price.toLocaleString("en-IN")}
              </span>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

export default ProductDetails;

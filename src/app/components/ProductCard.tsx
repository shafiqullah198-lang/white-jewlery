import { useState } from "react";
import { Heart, ShoppingBag, Star, Eye, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewCount: number;
  image: string;
  badge?: string;
  isNew?: boolean;
  isTrending?: boolean;
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

const GOLD = "#C9A84C";
const GOLD_DARK = "#8B6914";

export function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  const [wishlisted, setWishlisted] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [hovered, setHovered] = useState(false);

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    onAddToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1800);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="group relative flex flex-col rounded-2xl overflow-hidden"
      style={{
        background: "#fff",
        boxShadow: hovered
          ? "0 20px 60px rgba(201,168,76,0.15), 0 4px 20px rgba(0,0,0,0.08)"
          : "0 2px 16px rgba(0,0,0,0.06)",
        border: `1px solid rgba(201,168,76,${hovered ? "0.25" : "0.12"})`,
        transition: "box-shadow 0.3s ease, transform 0.3s ease, border-color 0.3s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -5 }}
    >
      {/* Image Area */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "3/4", background: "#FAF6E8" }}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          style={{ transition: "transform 0.7s ease", transform: hovered ? "scale(1.06)" : "scale(1)" }}
        />

        {/* Subtle gradient overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: "linear-gradient(to top, rgba(28,20,0,0.45) 0%, transparent 55%)",
            opacity: hovered ? 1 : 0.2,
          }}
        />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && (
            <span
              className="px-2.5 py-1 rounded-full text-white"
              style={{
                background: `linear-gradient(135deg, ${GOLD}, ${GOLD_DARK})`,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 700,
                letterSpacing: "0.05em",
              }}
            >
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span
              className="px-2.5 py-1 rounded-full"
              style={{
                background: "rgba(255,255,255,0.92)",
                border: `1px solid rgba(201,168,76,0.5)`,
                color: GOLD,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.68rem",
                fontWeight: 600,
                letterSpacing: "0.05em",
              }}
            >
              NEW
            </span>
          )}
          {product.isTrending && (
            <span
              className="px-2.5 py-1 rounded-full flex items-center gap-1"
              style={{
                background: "rgba(255,255,255,0.92)",
                border: `1px solid rgba(201,168,76,0.35)`,
                color: GOLD_DARK,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.65rem",
                fontWeight: 600,
              }}
            >
              <Zap size={9} fill={GOLD_DARK} /> HOT
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => setWishlisted((w) => !w)}
          className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
          style={{
            background: wishlisted ? GOLD : "rgba(255,255,255,0.9)",
            backdropFilter: "blur(8px)",
            border: `1px solid rgba(201,168,76,${wishlisted ? "0.8" : "0.3"})`,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
          aria-label="Wishlist"
        >
          <Heart
            size={15}
            fill={wishlisted ? "#fff" : "none"}
            stroke={wishlisted ? "#fff" : GOLD}
          />
        </button>

        {/* Quick View */}
        <AnimatePresence>
          {hovered && (
            <motion.button
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.15 }}
              onClick={() => onQuickView(product)}
              className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full"
              style={{
                background: "rgba(255,255,255,0.92)",
                backdropFilter: "blur(12px)",
                border: `1px solid rgba(201,168,76,0.4)`,
                color: GOLD_DARK,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                fontWeight: 500,
                whiteSpace: "nowrap",
                boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
              }}
            >
              <Eye size={13} />
              Quick View
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2.5 p-4">
        {/* Category */}
        <p
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            color: GOLD,
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          {product.category}
        </p>

        {/* Name */}
        <h3
          className="line-clamp-2"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "0.95rem",
            fontWeight: 500,
            color: "var(--foreground)",
            lineHeight: 1.35,
          }}
        >
          {product.name}
        </h3>

        {/* Stars */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                fill={i < Math.floor(product.rating) ? GOLD : "none"}
                stroke={i < Math.floor(product.rating) ? GOLD : "rgba(201,168,76,0.35)"}
              />
            ))}
          </div>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem", color: "var(--muted-foreground)" }}>
            ({product.reviewCount})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2 mt-0.5">
          <span
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "1.1rem",
              fontWeight: 700,
              color: GOLD_DARK,
              letterSpacing: "0.02em",
            }}
          >
            ₹{product.price.toLocaleString()}
          </span>
          {product.originalPrice > product.price && (
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: "0.78rem",
                color: "var(--muted-foreground)",
                textDecoration: "line-through",
              }}
            >
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          onClick={handleAddToCart}
          className="mt-1 w-full flex items-center justify-center gap-2 py-2.5 rounded-full transition-all duration-300"
          style={{
            background: addedToCart
              ? "var(--secondary)"
              : `linear-gradient(135deg, ${GOLD}, ${GOLD_DARK})`,
            color: addedToCart ? GOLD_DARK : "#fff",
            border: addedToCart ? `1px solid rgba(201,168,76,0.4)` : "none",
            fontFamily: "'DM Sans', sans-serif",
            fontSize: "0.8rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            cursor: "pointer",
          }}
        >
          <ShoppingBag size={14} />
          {addedToCart ? "Added ✓" : "Add to Cart"}
        </button>
      </div>
    </motion.div>
  );
}

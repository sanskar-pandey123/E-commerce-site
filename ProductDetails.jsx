import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import products from "../data/products";  // ✔ correct
import { CartContext } from "../context/CartContext";


const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  // Product ko id ke basis par find karna
  const product = products.find((p) => p.id === Number(id));

  // Agar product nahi mila (kabhi rare case)
  if (!product) {
    return <h2 style={{ textAlign: "center" }}>Product Not Found</h2>;
  }

  return (
    <div style={styles.container}>
      <div style={styles.imageBox}>
        <img src={product.image} alt={product.name} style={styles.image} />
      </div>

      <div style={styles.details}>
        <h1>{product.name}</h1>
        <p style={styles.description}>{product.description}</p>
        <h2>₹{product.price}</h2>

        <button
          onClick={() => addToCart(product)}
          style={styles.button}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

// ✔ Inline CSS for basic layout
const styles = {
  container: {
    display: "flex",
    padding: "40px",
    gap: "40px",
    alignItems: "flex-start",
  },
  imageBox: {
    flex: "1",
  },
  image: {
    width: "100%",
    maxWidth: "450px",
    borderRadius: "10px",
  },
  details: {
    flex: "1",
  },
  description: {
    margin: "20px 0",
    fontSize: "18px",
  },
  button: {
    background: "blue",
    color: "white",
    padding: "12px 20px",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
};

export default ProductDetails;

import React from "react";
import itemsData from "../data/products";
import ItemCard from "../components/ItemCard";
import "../components/Items.css";   // ✔ FIXED IMPORT

const ItemsPage = () => {
  return (
    <div className="items-page">
      <h1 className="items-title">All Products</h1>

      <div className="items-grid">
        {itemsData.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};

export default ItemsPage;

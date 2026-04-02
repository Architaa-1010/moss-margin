import React from "react";
import "./Result.css";

function Result({ data, restart }) {

  const handleBuy = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      title: data.book,
      price: 400,
      img: data.img || "default.png",
      qty: 1
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Added to cart! 🛒");

    window.location.href = "/cart.html";
  };

  return (
    <div className="result-card">
      <h2>{data.title}</h2>

      {/* ADD IMAGE */}
      <img src={data.img} alt={data.book} className="result-img"/>

      <p><b>Recommended:</b> {data.book}</p>
      <p>{data.desc}</p>

      <button onClick={restart}>Try Again</button>

      <button onClick={handleBuy}>
        Buy This Book 🛒
      </button>
    </div>
  );
}

export default Result;
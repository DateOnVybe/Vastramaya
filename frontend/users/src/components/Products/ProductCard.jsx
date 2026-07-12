import React from "react";
import { Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

const ProductCard = ({ product }) => {
  return <>
  <h1>{product.name}</h1>
  <p>{product.description}</p>
  <p>${product.price.toFixed(2)}</p>
  </>;
};

export default ProductCard;

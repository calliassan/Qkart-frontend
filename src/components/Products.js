import { Grid } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";
import { config } from "../App";
import Header from "./Header";
import Footer from "./Footer";
import ProductCard from "./ProductCard";
import Cart, { generateCartItemsFrom } from "./Cart";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    axios.get(`${config.endpoint}/api/v1/products`).then((res) => {
      setProducts(res.data);
    });
  }, []);

  useEffect(() => {
    if (!token || !products.length) return;

    axios
      .get(`${config.endpoint}/api/v1/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setCartItems(generateCartItemsFrom(res.data, products));
      });
  }, [products]);

  const handleQuantity = async (productId, qty) => {
    if (qty < 0) return;

    const res = await axios.post(
      `${config.endpoint}/api/v1/cart`,
      { productId, qty },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    setCartItems(generateCartItemsFrom(res.data, products));
  };

  return (
    <>
      <Header />
      <Grid container>
        <Grid item xs={12} md={9}>
          <Grid container spacing={2}>
            {products.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p._id}>
                <ProductCard
                  product={p}
                  handleAddToCart={() => handleQuantity(p._id, 1)}
                />
              </Grid>
            ))}
          </Grid>
        </Grid>

        <Grid item xs={12} md={3}>
          <Cart items={cartItems} handleQuantity={handleQuantity} />
        </Grid>
      </Grid>
      <Footer />
    </>
  );
};

export default Products;

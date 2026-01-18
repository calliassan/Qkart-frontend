import { Button, Grid, Typography } from "@mui/material";
import { Box } from "@mui/system";
import axios from "axios";
import { useEffect, useState } from "react";
import { useSnackbar } from "notistack";
import { useHistory } from "react-router-dom";
import { config } from "../App";
import Header from "./Header";
import Footer from "./Footer";
import Cart from "./Cart";
import AddNewAddressView from "./AddNewAddressView";
import "./Checkout.css";

const Checkout = () => {
  const token = localStorage.getItem("token");
  const history = useHistory();
  const { enqueueSnackbar } = useSnackbar();

  const [cartItems, setCartItems] = useState([]);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState("");
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState("");

  useEffect(() => {
    if (!token) {
      enqueueSnackbar("You must be logged in to access checkout page", {
        variant: "info",
      });
      history.push("/login");
      return;
    }

    fetchCart();
    fetchAddresses();
  }, []);

  const fetchCart = async () => {
    const productsRes = await axios.get(`${config.endpoint}/api/v1/products`);
    const cartRes = await axios.get(`${config.endpoint}/api/v1/cart`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const items = cartRes.data.map((item) => {
      const product = productsRes.data.find((p) => p._id === item.productId);
      return { ...product, qty: item.qty, productId: item.productId };
    });

    setCartItems(items);
  };

  const fetchAddresses = async () => {
    const res = await axios.get(`${config.endpoint}/api/v1/user/addresses`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setAddresses(res.data);
  };

  const performCheckout = async () => {
    if (!selectedAddressId) {
      enqueueSnackbar("Please select an address", { variant: "warning" });
      return;
    }

    await axios.post(
      `${config.endpoint}/api/v1/cart/checkout`,
      { addressId: selectedAddressId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    enqueueSnackbar("Order placed successfully", { variant: "success" });
    history.push("/thanks");
  };

  return (
    <>
      <Header />
      <Grid container>
        <Grid item xs={12} md={9}>
          <Box padding="2rem">
            <Typography variant="h4">Checkout</Typography>

            <Typography variant="h6" mt={2}>
              Shipping address
            </Typography>

            {addresses.map((addr) => (
              <Box
                key={addr._id}
                className={`address-item ${
                  selectedAddressId === addr._id ? "selected" : "not-selected"
                }`}
                onClick={() => setSelectedAddressId(addr._id)}
              >
                <Typography>{addr.address}</Typography>
              </Box>
            ))}

            {!showAddAddress && (
              <Button onClick={() => setShowAddAddress(true)}>
                Add new address
              </Button>
            )}

            {showAddAddress && (
              <AddNewAddressView
                address={newAddress}
                setAddress={setNewAddress}
                addAddress={async () => {
                  const res = await axios.post(
                    `${config.endpoint}/api/v1/user/addresses`,
                    { address: newAddress },
                    { headers: { Authorization: `Bearer ${token}` } }
                  );
                  setAddresses(res.data);
                  setShowAddAddress(false);
                  setNewAddress("");
                }}
                cancel={() => setShowAddAddress(false)}
              />
            )}
          </Box>
        </Grid>

        <Grid item xs={12} md={3}>
          <Cart items={cartItems} isReadOnly />
          <Box padding="1rem">
            <Button fullWidth variant="contained" onClick={performCheckout}>
              PLACE ORDER
            </Button>
          </Box>
        </Grid>
      </Grid>
      <Footer />
    </>
  );
};

export default Checkout;

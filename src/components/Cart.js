import { AddOutlined, RemoveOutlined } from "@mui/icons-material";
import { Button, IconButton, Stack, Typography } from "@mui/material";
import { Box } from "@mui/system";
import { useHistory } from "react-router-dom";
import "./cart.css";

export const generateCartItemsFrom = (cartData, productsData) => {
  if (!cartData || !productsData) return [];

  return cartData.map((item) => {
    const product = productsData.find((p) => p._id === item.productId);
    return {
      ...product,
      qty: item.qty,
      productId: item.productId,
    };
  });
};

export const getTotalItems = (items = []) =>
  items.reduce((sum, item) => sum + item.qty, 0);

export const getTotalCartValue = (items = []) =>
  items.reduce((sum, item) => sum + item.cost * item.qty, 0);

const Cart = ({ items = [], handleQuantity, isReadOnly = false }) => {
  const history = useHistory();

  if (!items.length) {
    return (
      <Box className="cart empty">
        <Typography>Cart is empty</Typography>
      </Box>
    );
  }

  return (
    <Box className="cart">
      {items.map((item) => (
        <Box key={item.productId} display="flex" padding="1rem">
          <Box className="image-container">
            <img src={item.image} alt={item.name} />
          </Box>

          <Box paddingX="1rem" width="100%">
            <Typography>{item.name}</Typography>

            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
            >
              {isReadOnly ? (
                <Typography>{item.qty}</Typography>
              ) : (
                <Stack direction="row" alignItems="center">
                  <IconButton
                    size="small"
                    onClick={() => handleQuantity(item.productId, item.qty - 1)}
                  >
                    <RemoveOutlined />
                  </IconButton>
                  <Box padding="0 0.5rem">{item.qty}</Box>
                  <IconButton
                    size="small"
                    onClick={() => handleQuantity(item.productId, item.qty + 1)}
                  >
                    <AddOutlined />
                  </IconButton>
                </Stack>
              )}

              <Typography>${item.cost * item.qty}</Typography>
            </Box>
          </Box>
        </Box>
      ))}

      {/* PRODUCTS PAGE → SHOW CHECKOUT BUTTON */}
      {!isReadOnly && (
        <Box padding="1rem">
          <Typography>
            Order total ({getTotalItems(items)} items): $
            {getTotalCartValue(items)}
          </Typography>
          <Button
            fullWidth
            variant="contained"
            onClick={() => history.push("/checkout")}
          >
            CHECKOUT
          </Button>
        </Box>
      )}

      {/* CHECKOUT PAGE → SHOW ORDER SUMMARY */}
      {isReadOnly && (
        <Box padding="1rem">
          <Typography>
            Order total ({getTotalItems(items)} items): $
            {getTotalCartValue(items)}
          </Typography>
          <Typography color="text.secondary">Shipping: FREE</Typography>
        </Box>
      )}
    </Box>
  );
};

export default Cart;

import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Rating,
  Typography,
} from "@mui/material";

const ProductCard = ({ product, handleAddToCart }) => {
  return (
    <Card>
      <CardMedia component="img" height="140" image={product.image} />
      <CardContent>
        <Typography variant="h6">{product.name}</Typography>
        <Typography>${product.cost}</Typography>
        <Rating value={product.rating} readOnly />
      </CardContent>
      <CardActions>
        <Button onClick={handleAddToCart}>ADD TO CART</Button>
      </CardActions>
    </Card>
  );
};

export default ProductCard;

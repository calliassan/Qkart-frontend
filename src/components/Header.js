import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Button } from "@mui/material";
import Box from "@mui/material/Box";
import { useHistory } from "react-router-dom";
import "./Header.css";

const Header = ({ hasHiddenAuthButtons }) => {
  const history = useHistory();
  const isLoggedIn = Boolean(localStorage.getItem("token"));

  return (
    <Box className="header">
      <Box className="header-title" onClick={() => history.push("/products")}>
        <img src="logo_light.svg" alt="QKart-logo" />
      </Box>

      <Button
        className="explore-button"
        startIcon={<ArrowBackIcon />}
        onClick={() => history.push("/products")}
      >
        Back to explore
      </Button>

      {!isLoggedIn && !hasHiddenAuthButtons && (
        <>
          <Button onClick={() => history.push("/register")}>Register</Button>
          <Button onClick={() => history.push("/login")}>Login</Button>
        </>
      )}

      {isLoggedIn && (
        <Button
          onClick={() => {
            localStorage.clear();
            history.push("/login");
          }}
        >
          Logout
        </Button>
      )}
    </Box>
  );
};

export default Header;

import React, { useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import axios from "axios";
import { useSnackbar } from "notistack";
import { useHistory } from "react-router-dom";
import { config } from "../App";
import Header from "./Header";
import "./Register.css";

const Login = () => {
  const history = useHistory();
  const { enqueueSnackbar } = useSnackbar();
  const [form, setForm] = useState({ username: "", password: "" });

  const login = async () => {
    try {
      const res = await axios.post(
        `${config.endpoint}/api/v1/auth/login`,
        form
      );
      localStorage.setItem("token", res.data.token);
      history.push("/products");
    } catch {
      enqueueSnackbar("Login failed", { variant: "error" });
    }
  };

  return (
    <>
      <Header hasHiddenAuthButtons />
      <Box className="content">
        <Box className="form">
          <Typography variant="h4" className="title">
            Login
          </Typography>
          <Stack spacing={2} mt={2}>
            <TextField
              label="Username"
              onChange={(e) => setForm({ ...form, username: e.target.value })}
            />
            <TextField
              label="Password"
              type="password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            <Button className="button" variant="contained" onClick={login}>
              LOGIN
            </Button>
          </Stack>
        </Box>
      </Box>
    </>
  );
};

export default Login;

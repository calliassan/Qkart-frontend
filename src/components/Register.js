import React, { useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import { useHistory } from "react-router-dom";
import axios from "axios";
import { useSnackbar } from "notistack";
import { config } from "../App";
import Header from "./Header";
import "./Register.css";

const Register = () => {
  const history = useHistory();
  const { enqueueSnackbar } = useSnackbar();

  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const register = async () => {
    if (!form.username || !form.password || !form.confirmPassword) {
      enqueueSnackbar("All fields are required", { variant: "warning" });
      return;
    }

    if (form.password.length < 6) {
      enqueueSnackbar("Password must be at least 6 characters", {
        variant: "warning",
      });
      return;
    }

    if (form.password !== form.confirmPassword) {
      enqueueSnackbar("Passwords do not match", { variant: "error" });
      return;
    }

    try {
      await axios.post(`${config.endpoint}/api/v1/auth/register`, {
        username: form.username,
        password: form.password,
      });

      enqueueSnackbar("Registered successfully", { variant: "success" });
      history.push("/login");
    } catch (e) {
      enqueueSnackbar(e.response?.data?.message || "Registration failed", {
        variant: "error",
      });
    }
  };

  return (
    <>
      <Header hasHiddenAuthButtons />

      <Box className="content">
        <Box className="form">
          <Typography variant="h4" className="title">
            Register
          </Typography>

          <Stack spacing={2} mt={2}>
            <TextField
              label="Username"
              name="username"
              value={form.username}
              onChange={handleChange}
              fullWidth
            />

            <TextField
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              helperText="Password must be at least 6 characters"
              fullWidth
            />

            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              fullWidth
            />

            <Button
              className="button"
              variant="contained"
              fullWidth
              onClick={register}
            >
              REGISTER
            </Button>

            <Typography variant="body2" align="center">
              Already have an account?{" "}
              <span
                style={{ color: "#00a278", cursor: "pointer", fontWeight: 600 }}
                onClick={() => history.push("/login")}
              >
                Login here
              </span>
            </Typography>
          </Stack>
        </Box>
      </Box>
    </>
  );
};

export default Register;

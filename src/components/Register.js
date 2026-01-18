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

  const [formData, setFormData] = useState({
    username: "",
    password: "",
    balance: "",
  });

  const register = async () => {
    try {
      await axios.post(`${config.endpoint}/api/v1/auth/register`, {
        username: formData.username,
        password: formData.password,
        balance: Number(formData.balance),
      });
      enqueueSnackbar("Registered successfully", { variant: "success" });
      history.push("/login");
    } catch (e) {
      enqueueSnackbar("Registration failed", { variant: "error" });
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
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
            <TextField
              label="Password"
              type="password"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <TextField
              label="Balance"
              onChange={(e) =>
                setFormData({ ...formData, balance: e.target.value })
              }
            />
            <Button className="button" variant="contained" onClick={register}>
              REGISTER
            </Button>
          </Stack>
        </Box>
      </Box>
    </>
  );
};

export default Register;

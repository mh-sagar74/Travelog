import LoginForm from "@/app/components/loginForm/LoginForm";
import { Box, Typography } from "@mui/material";
import React from "react";

function Login() {
  return (
    <>
      <Box sx={{ width: { md: "70%", xs: "100%" }, margin: "auto" }}>
        <Typography variant="h4" gutterBottom>
          Login to Travelog
        </Typography>
        <LoginForm />
      </Box>
    </>
  );
}

export default Login;

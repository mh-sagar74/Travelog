import SignUpForm from "@/app/components/signupForm/SignUpForm";
import { Box, Typography } from "@mui/material";
import React from "react";

function SignUp() {
  return (
    <>
      <Box sx={{ width: { md: "70%", xs: "100%" }, margin: "auto" }}>
        <Typography variant="h4" gutterBottom>
          Sign up to Travelog
        </Typography>
        <SignUpForm />
      </Box>
    </>
  );
}

export default SignUp;

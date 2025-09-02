"use client";

import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Snackbar,
  TextField,
} from "@mui/material";
import React, { useState } from "react";

function SignUpForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState("");
  const [userPic, setUserPic] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [snackOpen, setSnackOpen] = useState(false);
  const [redirectUrl, setRedirectUrl] = useState("");
  const [isSignup, setIsSignup] = useState(true);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleMouseUpPassword = (event) => {
    event.preventDefault();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sign-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          fullName: fullName,
          userPic: userPic,
          username: username,
          email: email,
          password: password,
        }),
      });

      if (!res.ok) {
        setIsSignup(false);
        throw new Error("Failed to send sign up data");
      }

      setIsSignup(true);

      if (res.redirected) {
        setSnackOpen(true);
        setRedirectUrl(res.url);
      } else {
        throw new Error("Auto Login failed in client");
      }
    } catch (err) {
      console.log(err);
    }
  };

  const handleSnackClose = (_, reason) => {
    if (reason === " clickaway") {
      return;
    }
    setSnackOpen(false);
    window.location.href = redirectUrl;
  };

  return (
    <>
      {!isSignup && (
        <Alert severity="error" sx={{ marginY: 3 }}>
          Username already exists. Please choose a different one.
        </Alert>
      )}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <TextField
          label="Full Name"
          name="fullName"
          required
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
        <TextField
          label="Your Image Link"
          name="userPic"
          value={userPic}
          onChange={(e) => setUserPic(e.target.value)}
        />
        <TextField
          label="User Name"
          name="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <TextField
          label="Email"
          name="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <FormControl variant="outlined">
          <InputLabel htmlFor="outlined-adornment-password">
            Password
          </InputLabel>
          <OutlinedInput
            id="outlined-adornment-password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="password"
            required
            endAdornment={
              <InputAdornment position="end">
                <IconButton
                  aria-label={
                    showPassword ? "hide the password" : "display the password"
                  }
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  onMouseUp={handleMouseUpPassword}
                  edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            }
            label="Password"
          />
        </FormControl>
        <Box>
          <Button
            type="submit"
            variant="contained"
            sx={{ bgcolor: "black", color: "white" }}>
            Sign up
          </Button>
        </Box>
      </form>
      <Snackbar
        open={snackOpen}
        autoHideDuration={1000}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Alert variant="filled" severity="success">
          You're signed in
        </Alert>
      </Snackbar>
    </>
  );
}

export default SignUpForm;

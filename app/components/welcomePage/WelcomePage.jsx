import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import React from "react";

function WelcomePage({ user }) {
  return (
    <>
      <Box
        sx={{
          position: "relative",
          height: "60vh",
          overflow: "hidden",
        }}>
        {/* Blurred background */}
        <Box
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundImage: "url('/travelog.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(8px)",
            transform: "scale(1.1)",
            zIndex: -1,
          }}
        />
        {/* Foreground content */}
        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "60vh",
            color: "white",
            textAlign: "center",
            px: 2,
          }}>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <Typography
              variant="h3"
              sx={{
                backgroundColor: "rgba(0,0,0,0.6)",
                paddingX: 3,
                paddingY: 3,
              }}>
              WELCOME TO TRAVELOG
            </Typography>
            {user && (
              <Button
                variant="contained"
                component={Link}
                href="/create-new-blog"
                sx={{
                  margin: "auto",
                  backgroundColor: "black",
                }}>
                Share Your Adventure With Us
              </Button>
            )}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default WelcomePage;

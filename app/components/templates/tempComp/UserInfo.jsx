"use client";

import React, { useState } from "react";
import Avatar from "@mui/material/Avatar";
import { IconButton, Menu, MenuItem, Tooltip, Typography } from "@mui/material";
import Link from "next/link";

export default function UserInfo({ userData }) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = async () => {
    handleClose();
    try {
      const res = await fetch("/api/logout", {
        method: "GET",
        credentials: "include",
      });
      if (res.redirected) {
        window.location.href = res.url;
      } else {
        console.log("Logout failed");
      }
    } catch (err) {
      console.log("Logout failed", err);
    }
  };

  return (
    <>
      <Tooltip title={userData.fullName}>
        <IconButton onClick={handleClick} sx={{ p: 0 }}>
          <Avatar alt={userData.username} src={userData.userPic} />
        </IconButton>
      </Tooltip>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <MenuItem onClick={handleClose}>
          <Typography
            sx={{ textAlign: "center" }}
            component={Link}
            href={`/${userData.username}`}>
            {userData.fullName}
          </Typography>
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <Typography sx={{ textAlign: "center" }}>Logout</Typography>
        </MenuItem>
      </Menu>
    </>
  );
}

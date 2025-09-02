"use client";

import React, { useState } from "react";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { Typography } from "@mui/material";
import Link from "next/link";

const pages = [
  { name: "Explore", path: "/blog" },
  { name: "Create Blog", path: "/create-new-blog" },
];

export default function MenuBar() {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (e) => {
    setAnchorEl(e.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <IconButton onClick={handleClick}>
        <MenuIcon />
      </IconButton>
      {anchorEl && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(handleClick)}
          onClose={handleClose}>
          {pages.map((page, i) => (
            <MenuItem key={i} onClick={handleClose}>
              <Typography
                sx={{ textAlign: "center" }}
                component={Link}
                href={page.path}>
                {page.name}
              </Typography>
            </MenuItem>
          ))}
        </Menu>
      )}
    </>
  );
}

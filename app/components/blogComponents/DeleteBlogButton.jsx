"use client";

import { Alert, Button, Snackbar } from "@mui/material";
import React, { useState } from "react";
import { redirect } from "next/navigation";
import DeleteForeverIcon from "@mui/icons-material/DeleteForever";

function DeleteBlogButton({ id }) {
  const [snackOpen, setSnackOpen] = useState(false);

  const handleDeleteBlog = async () => {
    try {
      const res = await fetch(`/api/delete-blog/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      });

      setSnackOpen(true);

      return await res.json();
    } catch (err) {
      console.log(err);
    }
  };

  const handleSnackClose = (_, reason) => {
    if (reason === " clickaway") {
      return;
    }
    setSnackOpen(false);
    redirect("/blog");
  };

  return (
    <>
      <Button
        variant="contained"
        color="error"
        onClick={handleDeleteBlog}
        endIcon={<DeleteForeverIcon />}>
        Delete
      </Button>
      <Snackbar
        open={snackOpen}
        autoHideDuration={1000}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Alert variant="filled" severity="error">
          Blog has been deleted
        </Alert>
      </Snackbar>
    </>
  );
}

export default DeleteBlogButton;

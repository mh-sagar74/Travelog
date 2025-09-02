"use client";

import { Alert, Box, Button, Snackbar, TextField } from "@mui/material";
import { redirect } from "next/navigation";
import React, { useState } from "react";

function EditBlogForm({ blog, id }) {
  const [title, setTitle] = useState(blog.title);
  const [content, setContent] = useState(blog.content);
  const [imageUrl, setImageUrl] = useState(blog.imageUrl);
  const [snackOpen, setSnackOpen] = useState(false);

  const updateBlog = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch(`/api/update-blog/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: title,
          content: content,
          imageUrl: imageUrl,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to send data");
      }

      setSnackOpen(true);
    } catch (err) {
      console.log(err);
    }
  };

  const handleSnackClose = (_, reason) => {
    if (reason === " clickaway") {
      return;
    }
    setSnackOpen(false);
    redirect(`/blog/${id}`);
  };

  return (
    <form onSubmit={updateBlog} className="flex flex-col gap-5">
      <TextField
        multiline
        label="Title"
        name="title"
        value={title}
        required
        onChange={(e) => setTitle(e.target.value)}
      />
      <TextField
        multiline
        label="Content"
        name="content"
        value={content}
        required
        onChange={(e) => setContent(e.target.value)}
      />
      <TextField
        multiline
        label="Image URL/Link"
        name="imageUrl"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
      />
      <Box>
        {title && content ? (
          <Button
            type="submit"
            variant="contained"
            sx={{ bgcolor: "black", color: "white" }}>
            Update
          </Button>
        ) : (
          <Button
            type="submit"
            variant="contained"
            disabled
            sx={{ bgcolor: "black", color: "white" }}>
            Update
          </Button>
        )}
      </Box>
      <Snackbar
        open={snackOpen}
        autoHideDuration={1000}
        onClose={handleSnackClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}>
        <Alert variant="filled" severity="success">
          Blog has been updated
        </Alert>
      </Snackbar>
    </form>
  );
}

export default EditBlogForm;

import EditBlogForm from "@/app/components/blogComponents/EditBlogForm";
import getSelectedBlog from "@/lib/getSelectedBlog";
import { Box, Typography } from "@mui/material";
import React from "react";

async function EditBlogButton({ params }) {
  const { id } = await params;
  const selectedBlog = await getSelectedBlog(id);
  return (
    <>
      <Box sx={{ width: { md: "70%", xs: "100%" }, margin: "auto" }}>
        <Typography variant="h4" gutterBottom>
          Edit Blog
        </Typography>
        <EditBlogForm blog={selectedBlog} id={id} />
      </Box>
    </>
  );
}

export default EditBlogButton;

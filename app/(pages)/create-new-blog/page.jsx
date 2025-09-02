import CreateBlogForm from "@/app/components/blogComponents/CreateBlogForm";
import { Box, Typography } from "@mui/material";
import React from "react";

function CreateNewBlog() {
  return (
    <>
      <Box sx={{ width: { md: "70%", xs: "100%" }, margin: "auto" }}>
        <Typography variant="h4" gutterBottom>
          Create New Blog
        </Typography>
        <CreateBlogForm />
      </Box>
    </>
  );
}

export default CreateNewBlog;

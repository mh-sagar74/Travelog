import React from "react";
import getSelectedBlog from "@/lib/getSelectedBlog";
import {
  Box,
  Typography,
  CardMedia,
  Grid,
  CardActions,
  Button,
} from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import DeleteBlogButton from "@/app/components/blogComponents/DeleteBlogButton";
import Link from "next/link";
import EditIcon from "@mui/icons-material/Edit";
import { userData } from "@/lib/getUserData";

async function SelectedBlog({ params }) {
  const { id } = await params;
  const blog = await getSelectedBlog(id);
  const user = await userData();
  return (
    <>
      <Grid container size={12} sx={{ justifyContent: "center" }}>
        <Card sx={{ width: { md: "70%", xs: "100%" } }}>
          <CardContent>
            <Typography
              variant="h5"
              gutterBottom
              fontWeight={"bold"}
              sx={{ fontStyle: "italic" }}>
              <Typography
                component={"span"}
                sx={{ fontWeight: "900", fontStyle: "normal" }}>
                Title :{" "}
              </Typography>
              {blog.title}
            </Typography>
            <Typography variant="body1" gutterBottom>
              <Typography component={"span"} sx={{ fontWeight: "900" }}>
                Content :{" "}
              </Typography>
              {blog.content}
            </Typography>
            {blog.imageUrl && (
              <Link href={blog.imageUrl}>
                <CardMedia
                  component={"img"}
                  sx={{ height: "70vh", justifySelf: "center" }}
                  image={blog.imageUrl}
                  alt={`${blog.title}`}
                />
              </Link>
            )}
            <Typography
              variant="caption"
              sx={{ textAlign: "end", display: "block" }}>
              {new Date(blog.created_at).toLocaleDateString("default", {
                day: "numeric",
                weekday: "short",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                hour12: true,
              })}
            </Typography>
          </CardContent>
          {user && (
            <CardActions sx={{ gap: 3 }}>
              <DeleteBlogButton id={id} />
              <Button
                sx={{ bgcolor: "black", color: "white" }}
                component={Link}
                href={`/blog/${id}/edit`}
                endIcon={<EditIcon />}
                variant="contained">
                Edit
              </Button>
            </CardActions>
          )}
        </Card>
      </Grid>
    </>
  );
}

export default SelectedBlog;

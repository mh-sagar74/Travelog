import getAllBlogs from "@/lib/getAllBlogs";
import {
  Box,
  Button,
  CardActions,
  CardMedia,
  Grid,
  Typography,
} from "@mui/material";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import ReadMoreIcon from "@mui/icons-material/ReadMore";
import Link from "next/link";
import DynamicPagination from "@/app/components/paginations/DynamicPagination";

async function Blog({ searchParams }) {
  const getSearchParam = await searchParams;
  const page = Number(getSearchParam?.page) || 1;

  const blogs = await getAllBlogs(page);
  const allBlogs = await blogs.data;
  const total = await blogs.total;

  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <Typography variant="h4">All Travelogs</Typography>
        </Grid>
        <Grid container spacing={3} size={12}>
          {allBlogs.map((blog) => (
            <Grid key={blog._id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
              <Card variant="outlined">
                <CardMedia
                  component={"img"}
                  sx={{ height: 250, width: "100%", objectFit: "cover" }}
                  image={blog.imageUrl || "/travelog.png"}
                  alt={`${blog.title}`}
                />
                <CardContent>
                  {blog.title.length > 25 ? (
                    <Typography variant="h6" fontWeight={"bold"} gutterBottom>
                      {blog.title.slice(0, 25)}...
                    </Typography>
                  ) : (
                    <Typography variant="h6" fontWeight={"bold"} gutterBottom>
                      {blog.title}
                    </Typography>
                  )}
                  <Typography variant="caption" sx={{ display: "block" }}>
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
                <CardActions>
                  <Button
                    component={Link}
                    href={`/blog/${blog._id}`}
                    variant="contained"
                    size="small"
                    sx={{
                      backgroundColor: "black",
                      width: "100%",
                    }}
                    endIcon={<ReadMoreIcon />}>
                    Read Full Story
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
        <Grid
          size={12}
          sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <DynamicPagination total={total} />
        </Grid>
      </Grid>
    </>
  );
}

export default Blog;

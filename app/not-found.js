import { Alert, Button, Grid } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import Link from "next/link";

function NotFound() {
  return (
    <>
      <Grid container gap={4}>
        <Grid size={12}>
          <Alert severity="warning">Page not found.</Alert>
        </Grid>
        <Grid sx={{ margin: "auto" }}>
          <Button
            variant="contained"
            component={Link}
            href="/"
            sx={{ bgcolor: "black", color: "white" }}
            endIcon={<HomeIcon />}>
            Return to Home
          </Button>
        </Grid>
      </Grid>
    </>
  );
}

export default NotFound;

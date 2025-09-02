"use client";

import { Alert, Box, Button, Grid } from "@mui/material";
import React, { useEffect } from "react";
import ConstructionIcon from "@mui/icons-material/Construction";

function Error({ error, reset }) {
  useEffect(() => {
    console.log(error);
  }, [error]);
  return (
    <Box>
      <Grid container gap={4}>
        <Grid size={12}>
          <Alert severity="error">{error.message}</Alert>
        </Grid>
        <Grid sx={{ margin: "auto" }}>
          <Button
            variant="contained"
            onClick={() => reset()}
            sx={{ bgcolor: "black", color: "white" }}
            endIcon={<ConstructionIcon />}>
            Try to Resolve
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Error;

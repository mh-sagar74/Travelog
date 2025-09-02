import { Skeleton, Stack } from "@mui/material";
import React from "react";

function Loading() {
  return (
    <>
      <Stack spacing={1} sx={{ display: "flex", justifySelf: "center" }}>
        <Skeleton variant="text" sx={{ fontSize: "2rem" }} width={"80vw"} />
        <Skeleton variant="text" sx={{ fontSize: "1rem" }} width={"80vw"} />
        <Skeleton variant="rounded" width={"80vw"} height={"60vh"} />
      </Stack>
    </>
  );
}

export default Loading;

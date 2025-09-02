import { userData } from "@/lib/getUserData";
import { Avatar, Grid, Typography } from "@mui/material";
import React from "react";

async function UserName() {
  const user = await userData();
  return (
    <>
      <Grid container size={12} spacing={3} justifyContent={"space-between"}>
        <Grid container size={{ xs: 12, md: 5 }} spacing={1}>
          <Grid size={12}>
            <Avatar
              sx={{
                height: 200,
                width: 200,
                justifySelf: "center",
                marginY: 2,
              }}
              src={user.userPic || ""}
              alt={user.username}
            />
            <Typography
              variant="h4"
              sx={{ textAlign: "center", fontWeight: "bold" }}>
              {user.fullName}
            </Typography>
          </Grid>

          <Grid size={12}>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", color: "rgba(0,0,0,0.7)" }}>
              Username : {user.username}
            </Typography>
            <Typography
              variant="body2"
              sx={{ textAlign: "center", color: "rgba(0,0,0,0.7)" }}>
              Email : {user.email}
            </Typography>
          </Grid>
        </Grid>

        <Grid container size={{ xs: 12, md: 5 }} spacing={1}>
          <Typography variant="h4">Your Blogs</Typography>
        </Grid>
      </Grid>
    </>
  );
}

export default UserName;

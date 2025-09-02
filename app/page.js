import { Grid, Typography } from "@mui/material";
import WelcomePage from "./components/welcomePage/WelcomePage";
import { userData } from "@/lib/getUserData.js";

export default async function Home() {
  const user = await userData();
  return (
    <>
      <Grid container spacing={2}>
        <Grid size={12}>
          <WelcomePage user={user} />
        </Grid>
        <Grid size={12}>
          <Typography variant="h6" sx={{ textAlign: "center" }}>
            {user ? `Hello ${user.fullName}` : ""}
          </Typography>
        </Grid>
      </Grid>
    </>
  );
}

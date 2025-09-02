import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import TravelExploreIcon from "@mui/icons-material/TravelExplore";
import Link from "next/link";
import MenuBar from "./tempComp/MenuBar";
import UserInfo from "./tempComp/UserInfo";
import { userData } from "@/lib/getUserData.js";

async function Navbar() {
  const user = await userData();
  const pages = [
    { name: "Explore", path: "/blog" },
    user
      ? { name: "Create Blog", path: "/create-new-blog" }
      : { name: "Create Blog", path: "/login" },
  ];
  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: "white", color: "black" }}>
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <Link href={"/"}>
              <TravelExploreIcon
                sx={{ display: { xs: "none", md: "flex" }, mr: 1 }}
              />
            </Link>

            <Typography
              variant="h6"
              component={Link}
              href="/"
              noWrap
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}>
              TRAVELOG
            </Typography>

            <Box
              sx={{ flexGrow: 1, display: { xs: "flex", md: "none" }, mr: 1 }}>
              <MenuBar />
            </Box>

            <Link href={"/"}>
              <TravelExploreIcon
                sx={{ display: { xs: "flex", md: "none" }, mr: 1 }}
              />
            </Link>
            <Typography
              variant="h5"
              noWrap
              component={Link}
              href="/"
              sx={{
                mr: 2,
                display: { xs: "flex", md: "none" },
                flexGrow: 1,
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}>
              TRAVELOG
            </Typography>

            <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}>
              {pages.map((page, i) => (
                <Button
                  key={i}
                  component={Link}
                  href={page.path}
                  sx={{ my: 2, color: "black", display: "block" }}>
                  {page.name}
                </Button>
              ))}
            </Box>

            <Box>
              {!user ? (
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Typography
                    sx={{ whiteSpace: "nowrap" }}
                    component={Link}
                    href={"/sign-up"}>
                    Sign up
                  </Typography>
                  <Typography component={Link} href={"/login"}>
                    Login
                  </Typography>
                </Box>
              ) : (
                <UserInfo userData={user} />
              )}
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
    </>
  );
}
export default Navbar;

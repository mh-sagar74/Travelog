import { Box, Grid, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const companyOptions = [
  { name: "About Us", path: "/about-us" },
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Contact Us", path: "/contact-us" },
];

const socialOptions = [
  { name: "Facebook", path: "www.facebook.com" },
  { name: "Instagram", path: "www.instagram.com" },
  { name: "Linkedin", path: "www.linkedin.com" },
  { name: "WhatsApp", path: "www.whatsapp.com" },
];

function Footer() {
  return (
    <>
      <Grid
        container
        gap={4}
        size={12}
        sx={{
          marginTop: 5,
          paddingX: 10,
          paddingTop: 6,
          paddingBottom: 4,
          bgcolor: "#e9ecef",
          justifyContent: "space-between",
          color: "rgba(0,0,0,0.8)",
        }}>
        <Grid
          container
          size={{ xs: 12, sm: 5 }}
          gap={4}
          justifyContent={"space-between"}>
          <Grid
            container
            size={{ xs: 12, md: 5 }}
            gap={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              textAlign: { xs: "center", sm: "start" },
            }}>
            <Typography
              variant="h5"
              gutterBottom
              fontWeight={700}
              color="black">
              Company
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {companyOptions.map((company, i) => (
                <Typography
                  key={i}
                  component={Link}
                  href={company.path}
                  gutterBottom>
                  {company.name}
                </Typography>
              ))}
            </Box>
          </Grid>
          <Grid
            container
            size={{ xs: 12, md: 5 }}
            gap={3}
            sx={{
              display: "flex",
              flexDirection: "column",
              textAlign: { xs: "center", sm: "start" },
            }}>
            <Typography
              variant="h5"
              gutterBottom
              fontWeight={700}
              color="black">
              Social
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column" }}>
              {socialOptions.map((social, i) => (
                <Typography
                  key={i}
                  component={Link}
                  href={social.path}
                  gutterBottom>
                  {social.name}
                </Typography>
              ))}
            </Box>
          </Grid>
        </Grid>
        <Grid
          size={{ xs: 12, sm: 5 }}
          gap={2}
          sx={{
            alignContent: "center",
            textAlign: "end",
            justifyItems: { xs: "center", md: "end" },
          }}>
          <Image
            alt="Travelog"
            width={200}
            height={100}
            src={"/trans-travelog.png"}
          />
          <Box sx={{ marginTop: 2 }}>
            <Typography>travelog@gmail.com</Typography>
            <Typography>Khulna, Bangladesh</Typography>
          </Box>
        </Grid>
        <Grid size={12}>
          <Typography
            textAlign={"center"}
            variant="subtitle1"
            gutterBottom
            fontSize={15}
            sx={{ display: "block", color: "rgba(0,0,0,0.7)" }}>
            &copy; Travelog 2025-{new Date().getFullYear()}
          </Typography>
        </Grid>
      </Grid>
    </>
  );
}

export default Footer;

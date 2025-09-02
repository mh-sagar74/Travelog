import { Roboto } from "next/font/google";
import "./globals.css";
import { Box } from "@mui/material";
import Navbar from "./components/templates/Navbar";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import Footer from "./components/templates/Footer";
import { userData } from "@/lib/getUserData";

const roboto = Roboto({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Blog",
  description: "This is a blog app",
};

export default async function RootLayout({ children }) {
  const user = await userData();
  return (
    <html lang="en">
      <body className={`${roboto.className} antialiased mx-5 my-3`}>
        <>
          <AppRouterCacheProvider>
            <Navbar user={user} />
            <Box sx={{ marginY: 2, marginX: 1 }}>{children}</Box>
            <Footer />
          </AppRouterCacheProvider>
        </>
      </body>
    </html>
  );
}

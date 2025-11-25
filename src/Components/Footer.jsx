import React from "react";
import { Box, Typography, Link } from "@mui/material";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#0f172a",
        color: "#cbd5e1",
        pt: 3,
        pb: 3,
      
      }}
    >
      <Typography
        variant="body2"
        align="center"
        sx={{ fontSize: "0.9rem", letterSpacing: "0.5px" }}
      >
        © {new Date().getFullYear()} Christeena — All Rights Reserved
      </Typography>

      <Box
        sx={{
          mt: 1.5,
          display: "flex",
          justifyContent: "center",
          gap: 3,
        }}
      >
        <Link
          href="https://github.com/Christeena-2003"
          target="_blank"
          underline="none"
          sx={{
            color: "#cbd5e1",
            "&:hover": { color: "#fff", transform: "scale(1.1)" },
            transition: "0.2s",
          }}
        >
          <FaGithub size={20} />
        </Link>

        <Link
          href="https://www.linkedin.com/in/christeena-j"
          target="_blank"
          underline="none"
          sx={{
            color: "#cbd5e1",
            "&:hover": { color: "#fff", transform: "scale(1.1)" },
            transition: "0.2s",
          }}
        >
          <FaLinkedin size={20} />
        </Link>
      </Box>
    </Box>
  );
}

export default Footer;

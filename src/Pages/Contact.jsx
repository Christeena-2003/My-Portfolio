import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Grid,
  Paper,
} from "@mui/material";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaInstagram,
} from "react-icons/fa";

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_jjmpjth",    // Replace with your EmailJS service ID
        "template_ppqmj6y",   // Replace with your EmailJS template ID
        form.current,
        "l0hkqZmBe5pJ0MJZi"     // Replace with your EmailJS public key
      )
      .then(
        (result) => {
          alert("Message sent successfully! An auto-reply message is send to your email.");
          form.current.reset(); // Clear the form after sending
        },
        (error) => {
          alert("Failed to send message. Please try again.");
        }
      );
  };

  return (
    <Box
      sx={{
        backgroundImage:
          "url(https://media.istockphoto.com/id/2172494039/photo/business-help-desk.jpg?s=612x612&w=0&k=20&c=_Iay3_NildwBpTJK0SXEcrXPhoaf7r8lBwYwo9VU9vE=)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        alignItems: "center",
        py: 6,
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h4"
          align="center"
          sx={{ color: "#fff", fontWeight: "bold", mb: 5 }}
        >
          Contact Me
        </Typography>

        <Grid
          container
          spacing={4}
          sx={{
            display: "flex !important",
            flexWrap: "nowrap",
          }}
        >
          {/* LEFT SIDE */}
          <Grid item xs={12} md={6}>
            <Paper
              sx={{
                p: 3,
                backgroundColor: "#1e293b",
                color: "#fff",
                borderRadius: "12px",
                height: "100%",
              }}
            >
              <Typography variant="h6" sx={{ mb: 2 }}>
                Get in Touch
              </Typography>

              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <FaEnvelope />
                <Typography>christeena3002@gmail.com</Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <FaMapMarkerAlt />
                <Typography>Kollam, Kerala, India</Typography>
              </Box>

              <Typography variant="h6" sx={{ mb: 2 }}>
                Connect With Me
              </Typography>

              <Box sx={{ display: "flex", gap: 3, fontSize: "1.8rem" }}>
                <a
                  href="https://www.linkedin.com/in/christeena-j"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#0ea5e9" }}
                >
                  <FaLinkedin />
                </a>

                <a
                  href="https://github.com/Christeena-2003"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#fff" }}
                >
                  <FaGithub />
                </a>

                <a
                  href="https://instagram.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#e11d48" }}
                >
                  <FaInstagram />
                </a>
              </Box>
            </Paper>
          </Grid>

          {/* RIGHT SIDE */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 4, borderRadius: "12px" }}>
              <form ref={form} onSubmit={sendEmail}>
                <TextField
                  name="user_name"
                  fullWidth
                  label="Your Name"
                  sx={{ mb: 3 }}
                  required
                />
                <TextField
                  name="user_email"
                  fullWidth
                  label="Email"
                  type="email"
                  sx={{ mb: 3 }}
                  required
                />
                <TextField
                  name="message"
                  fullWidth
                  label="Message"
                  multiline
                  rows={4}
                  sx={{ mb: 3 }}
                  required
                />
                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  type="submit"
                  sx={{
                    backgroundColor: "#0f172a",
                    "&:hover": { backgroundColor: "#1e293b" },
                  }}
                >
                  Send Message
                </Button>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

export default Contact;

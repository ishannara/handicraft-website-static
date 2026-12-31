import EmailIcon from "@mui/icons-material/Email";
import PersonIcon from "@mui/icons-material/Person";
import {
  Box,
  Button,
  Card,
  CardContent,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { FiSend } from "react-icons/fi";
import { useFormik } from "formik";
import { enqueueSnackbar } from "notistack";

import MessageIcon from "@mui/icons-material/Message";
import { contactValidation } from "../validations/Login-validations";

export default function Contact() {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  // useFromik
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },
    validationSchema: contactValidation,
    onSubmit: (values) => {
      enqueueSnackbar("Send to the Owner", {
        variant: "success",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
        autoHideDuration: 3000,
      });
      resetForm();
    },
  });

  let { values, errors, handleChange, submitForm, resetForm } = formik;

  return (
    <Box
      component="main"
      sx={{
        backgroundColor: "#fffceb",
        px: 10,
        py: 8,
      }}
    >
      {/* left section */}
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 5 }}>
          <Typography
            variant="overline"
            sx={{ color: "#9a6745", letterSpacing: 2.5, fontWeight: 700 }}
          >
            WE'D LOVE TO HEAR FROM YOU
          </Typography>

          <Typography
            component="h1"
            variant="h2"
            sx={{
              mt: 1,
              mb: 2,
              color: "#302820",
              fontFamily: "Georgia, serif",
              fontSize: { xs: "2.5rem", sm: "3rem", md: "3.6rem" },
              lineHeight: 1.12,
            }}
          >
            Say hello.
          </Typography>

          <Typography sx={{ maxWidth: 420, color: "#71695f", lineHeight: 1.8 }}>
            Have a question about a piece or want to know more about the hands
            that made it? Send us a note and we'll be in touch soon.
          </Typography>

          <Stack spacing={2.5} sx={{ mt: { xs: 3.5, md: 5 } }}>
            <Box>
              <Typography variant="subtitle2" sx={{ color: "#302820" }}>
                Email
              </Typography>
              <Typography sx={{ color: "#71695f", overflowWrap: "anywhere" }}>
                hello@ishanhandicrafts.com
              </Typography>
            </Box>

            <Box>
              <Typography variant="subtitle2" sx={{ color: "#302820" }}>
                Studio hours
              </Typography>
              <Typography sx={{ color: "#71695f" }}>
                Monday-Saturday, 10am-6pm
              </Typography>
            </Box>
          </Stack>
        </Grid>

        {/* Send message section and right sec. */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Card
            sx={{
              border: "1px solid #eee6d7",
              borderRadius: 3,
              backgroundColor: "#fff",
              boxShadow: "0 18px 50px rgba(72, 54, 34, 0.07)",
              width: "100%",
            }}
          >
            <CardContent sx={{ p: { xs: 2.5, sm: 4 } }}>
              <Typography
                component="h2"
                variant="h5"
                sx={{ mb: 0.75, color: "#302820", fontWeight: 600 }}
              >
                Drop us a line
              </Typography>

              <Typography
                sx={{ mb: 3.5, color: "#82796e", fontSize: "0.95rem" }}
              >
                Tell us a little about what you're looking for.
              </Typography>

              <Stack
                component="form"
                spacing={2.5}
                onSubmit={handleSubmit}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "14px",
                    backgroundColor: "#fffff9",
                    transition:
                      "border-color 0.25s ease, box-shadow 0.25s ease",
                    "& fieldset": { borderColor: "#e0dbd0" },
                    "&:hover fieldset": { borderColor: "#9c6b28" },
                    "&.Mui-focused fieldset": {
                      borderColor: "#00392a",
                      borderWidth: "1.5px",
                    },
                    "&.Mui-focused": {
                      boxShadow: "0 0 0 3px rgba(0, 57, 42, 0.1)",
                    },
                    "& .MuiInputAdornment-root svg": {
                      color: "#8c8b84",
                      transition: "color 0.25s ease",
                    },
                    "&.Mui-focused .MuiInputAdornment-root svg": {
                      color: "#00392a",
                    },
                  },
                }}
              >
                <TextField
                  fullWidth
                  size="small"
                  type="text"
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  error={typeof errors.name === "string"}
                  helperText={errors.name}
                  placeholder="Your Name"
                  autoComplete="name"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <PersonIcon fontSize="medium" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  size="small"
                  type="email"
                  id="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  error={typeof errors.email === "string"}
                  helperText={errors.email}
                  placeholder="Your Email"
                  autoComplete="email"
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <EmailIcon fontSize="medium" />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  id="message"
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  error={typeof errors.message === "string"}
                  helperText={errors.message}
                  placeholder="Write your message here..."
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <MessageIcon fontSize="medium" sx={{ mt: -8 }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                />

                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<FiSend />}
                  sx={{
                    alignSelf: "center",
                    px: 3,
                    py: 1,
                    borderRadius: 10,
                    bgcolor: "#79583e",
                    color: "#ffffff",
                    textTransform: "none",
                    fontSize: "1rem",
                    fontWeight: 500,
                    boxShadow: "0 4px 12px rgba(121, 88, 62, 0.25)",
                    transition:
                      "background-color 0.3s ease, transform 0.3s ease, box-shadow 0.3s ease",
                    "& .MuiButton-endIcon": {
                      ml: 1.2,
                      transition: "transform 0.3s ease",
                      "& svg": { fontSize: "17px" },
                    },
                    "&:hover": {
                      bgcolor: "#60432e",
                      transform: "translateY(-2px)",
                      boxShadow: "0 8px 18px rgba(121, 88, 62, 0.35)",
                      "& .MuiButton-endIcon": {
                        transform: "translate(3px, -2px)",
                      },
                    },
                  }}
                  onClick={submitForm}
                >
                  Send message
                </Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

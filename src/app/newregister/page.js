'use client';

import * as React from 'react';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';

// REGISTER PAGE 
export default function Register() {

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const firstname = data.get('firstname');
    const surname = data.get('surname');
    const email = data.get('email');
    const pass = data.get('pass');
    const pass2 = data.get('pass2');

    console.log(firstname, surname, email, pass, pass2);

    const url = `http://localhost:3000/api/newregister?firstname=${firstname}&surname=${surname}&email=${email}&pass=${pass}&pass2=${pass2}`;
    const res = await fetch(url);
    const result = await res.json();

    result.data === "valid"
      ? console.log("Registration success")
      : console.log("Registration failed");
  };

  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          height: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}
      >

        <Box 
          component="form" 
          onSubmit={handleSubmit} 
          noValidate 
          sx={{ width: "100%" }}
        >

          <TextField
            margin="normal"
            required
            fullWidth
            id="firstname"
            name="firstname"
            label="First Name"
            autoComplete="given-name"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            id="surname"
            name="surname"
            label="Surname"
            autoComplete="family-name"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            id="email"
            name="email"
            label="Email Address"
            autoComplete="email"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="pass"
            label="Password"
            type="password"
            id="pass"
            autoComplete="new-password"
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="pass2"
            label="Confirm Password"
            type="password"
            id="pass2"
            autoComplete="new-password"
          />

          <FormControlLabel
            control={<Checkbox value="remember" color="primary" />}
            label="Remember me"
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            sx={{ mt: 3, mb: 1 }}
          >
            Register
          </Button>

          {/* Login Prompt */}
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Typography variant="body2">
              Already have an account?{" "}
              <Link href="/Login" style={{ color: "#1976d2", textDecoration: "none" }}>
                Login here
              </Link>
            </Typography>
          </Box>

        </Box>

      </Box>
    </Container>
  );
}

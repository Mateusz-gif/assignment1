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

export default function Login() {

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const email = data.get('email');
    const pass = data.get('pass');

    console.log("Email:", email);
    console.log("Password:", pass);

    const url = `http://localhost:3000/api/login?email=${email}&pass=${pass}`;
    const res = await fetch(url);
    const result = await res.json();

   
    // redirect based on role
    if (result.data === "true" || result.data === true) {

      console.log("Login successful!");

      if (result.role === "manager") {
        window.location.href = "/manager";
      } else {
        window.location.href = "/dashboard";
      }

      return;
    }

    console.log("Invalid login");
    alert("Invalid email or password");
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
            id="email"
            name="email"
            label="Email Address"
            autoComplete="email"
            autoFocus
          />

          <TextField
            margin="normal"
            required
            fullWidth
            name="pass"
            label="Password"
            type="password"
            id="pass"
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
            Sign In
          </Button>

          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Typography variant="body2">
              Don&apos;t have an account?{" "}
              <Link href="/newregister" style={{ color: "#1976d2", textDecoration: "none" }}>
                Register here
              </Link>
            </Typography>
          </Box>
        </Box>
      </Box>
    </Container>
  );
}

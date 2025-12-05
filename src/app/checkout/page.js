'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';

export default function ConfirmationPage() {

  
  const customerEmail = "kietrysmati@gmail.com";

  return (
    <Box
      sx={{
        height: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        px: 3
      }}
    >
      <Typography variant="h4" sx={{ mb: 2 }}>
        Order Confirmed!
      </Typography>

      <Typography variant="h6" sx={{ mb: 3 }}>
        A confirmation email has been sent to:
      </Typography>

      <Typography variant="h6" sx={{ fontWeight: "bold", mb: 4 }}>
        {customerEmail}
      </Typography>

      <Link href="/dashboard" style={{ textDecoration: "none" }}>
        <Button variant="contained">
          Return to Menu
        </Button>
      </Link>
    </Box>
  );
}

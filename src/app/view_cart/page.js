'use client';

import { useEffect, useState } from "react";

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

export default function ViewCart() {

  const [items, setItems] = useState([]);

  async function loadCart() {
    const res = await fetch("/api/getCart");
    const data = await res.json();
    setItems(data);
  }

  useEffect(() => {
    loadCart();
  }, []);

  // delete single item
  function deleteItem(id) {
    fetch("/api/deleteFromCart?id=" + id)
      .then(() => loadCart());
  }

  // calculate final price
  const total = items.reduce((sum, item) => sum + Number(item.price || 0), 0);

  // checkout handler
  async function handleCheckout() {
    const res = await fetch(
      `/api/checkout?username=kietrysmati@gmail.com&total=${total}`
    );

    const data = await res.json();

    if (data.data === "order_placed") {
      window.location.href = "/checkout";
    }
  }

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Your Cart
      </Typography>

      <Grid container spacing={2}>

        {items.map((item) => (
          <Grid item xs={12} key={item._id}>
            <Paper 
              sx={{ 
                p: 2, 
                display: "flex", 
                justifyContent: "space-between",
                alignItems: "center"
              }}
            >
              <Typography>
                {item.pname} — €{item.price}
              </Typography>

              <Button 
                variant="outlined" 
                color="error"
                onClick={() => deleteItem(item._id)}
              >
                Delete
              </Button>
            </Paper>
          </Grid>
        ))}

      </Grid>

      {items.length > 0 && (
        <Box sx={{ mt: 4, textAlign: "center" }}>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Total: €{total}
          </Typography>

          <Button 
            variant="contained"
            onClick={handleCheckout}
            sx={{ width: "200px" }}
          >
            Checkout
          </Button>
        </Box>
      )}

    </Box>
  );
}

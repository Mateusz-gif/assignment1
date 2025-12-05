"use client";

import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";  
import Card from "@mui/material/Card";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";

export default function DashboardMenu() {
  const [products, setProducts] = useState([]);
  const [weather, setWeather] = useState(null);  

  // Sends item to shopping cart
  function putInCart(pname, price, qty) {
    console.log("Adding to cart:", pname, price, qty);

    fetch(
      `/api/putInCart?pname=${pname}&price=${price}&qty=${qty}&username=kietrysmati@gmail.com`
    );
  }

  // Load all products
  useEffect(() => {
    async function loadProducts() {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data);
    }

    async function loadWeather() {      
      const res = await fetch("/api/weather");
      const data = await res.json();
      setWeather(data);
    }

    loadProducts();
    loadWeather();                       
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Menu
      </Typography>

      {/* ---------- WEATHER WIDGET ---------- */}
      {weather && (
        <Paper
          elevation={3}
          sx={{
            p: 2,
            mb: 4,
            display: "flex",
            alignItems: "center",
            backgroundColor: "#ffebee"
          }}
        >
          <img
            src={`/images/weather.png`}
            alt="weather"
            style={{ width: 60, height: 60, marginRight: 16 }}
          />

          <Box>
            <Typography variant="h6">
              Current Weather: {Math.round(weather.temp)}°C
            </Typography>

            <Typography variant="body2" sx={{ textTransform: "capitalize" }}>
              {weather.desc}
            </Typography>
          </Box>
        </Paper>
      )}
    
      <Grid container spacing={3}>
        {products.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item._id}>
            <MenuItemCard
              title={item.name}
              image={item.image}
              description={item.description}
              price={item.price}
              onAdd={(p, price) => putInCart(item.name, item.price)} 
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// Menu item card
function MenuItemCard({ title, image, description, price, onAdd }) {
  const [qty, setQty] = React.useState(1);

  return (
    <Card sx={{ maxWidth: 345 }}>
      <CardMedia component="img" height="180" image={image} alt={title} />

      <CardContent>
        <Typography gutterBottom variant="h5">
          {title}
        </Typography>

        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>

        <Typography variant="h6" sx={{ mt: 1 }}>
          €{price}
        </Typography>
      </CardContent>

      <CardActions sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton onClick={() => setQty((q) => Math.max(1, q - 1))}>
            <RemoveIcon />
          </IconButton>

          <Typography>{qty}</Typography>

          <IconButton onClick={() => setQty((q) => q + 1)}>
            <AddIcon />
          </IconButton>
        </Box>

        {/* button sends name and price of product */}
        <Button variant="contained" onClick={onAdd}>
          Add
        </Button>
      </CardActions>
    </Card>
  );
}

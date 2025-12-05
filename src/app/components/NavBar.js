'use client';

import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Badge from '@mui/material/Badge';
import { styled } from '@mui/material/styles';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Link from 'next/link';

const StyledBadge = styled(Badge)(({ theme }) => ({
  '& .MuiBadge-badge': {
    right: -3,
    top: 13,
    border: `2px solid ${(theme.vars ?? theme).palette.background.paper}`,
    padding: '0 4px',
  },
}));

export default function Navbar() {

  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  return (
    <AppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>

          <Typography
            variant="h6"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              letterSpacing: '.2rem',
              fontWeight: 700
            }}
          >
            McDonald's Menu
          </Typography>

          {/* Mobile menu button */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              onClick={(e) => setAnchorElNav(e.currentTarget)}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>

            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={() => setAnchorElNav(null)}
            >
              <MenuItem onClick={() => setAnchorElNav(null)}>
                <Link href="/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
                  Products
                </Link>
              </MenuItem>
            </Menu>
          </Box>

          {/* Desktop menu */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            <Link href="/dashboard" style={{ textDecoration: "none" }}>
              <Button sx={{ my: 2, color: 'white' }}>Products</Button>
            </Link>
          </Box>

          {/* Cart + User */}
          <Box sx={{ flexGrow: 0, display: "flex", alignItems: "center", gap: 2 }}>

            {/* Cart icon */}
            <Link href="/view_cart">
              <IconButton sx={{ color: "white" }}>
                <StyledBadge badgeContent={4} color="secondary">
                  <ShoppingCartIcon />
                </StyledBadge>
              </IconButton>
            </Link>

            {/* User avatar */}
            <Tooltip title="Open Settings">
              <IconButton onClick={(e) => setAnchorElUser(e.currentTarget)}>
                <Avatar src="/images/Profile Image.jpg" />
              </IconButton>
            </Tooltip>

            {/* Dropdown menu */}
            <Menu
              anchorEl={anchorElUser}
              open={Boolean(anchorElUser)}
              onClose={() => setAnchorElUser(null)}
            >
              <MenuItem onClick={() => setAnchorElUser(null)}>
                <Link href="/Login" style={{ textDecoration: "none", color: "inherit" }}>
                  Login
                </Link>
              </MenuItem>

              <MenuItem onClick={() => setAnchorElUser(null)}>
                <Link href="/view_cart" style={{ textDecoration: "none", color: "inherit" }}>
                  View Cart
                </Link>
              </MenuItem>

              <MenuItem onClick={() => setAnchorElUser(null)}>
                <Link href="/dashboard" style={{ textDecoration: "none", color: "inherit" }}>
                  Dashboard
                </Link>
              </MenuItem>

              <MenuItem>
                Logout
              </MenuItem>
            </Menu>

          </Box>

        </Toolbar>
      </Container>
    </AppBar>
  );
}

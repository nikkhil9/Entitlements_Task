import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';

export default function Topbar() {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: 'linear-gradient(to right, #1a1a1a, #262626)', // Subtle gradient
        borderBottom: '1px solid #333',
        color: '#fff',
        padding: '8px 0', // Add vertical padding for more space
      }}
    >
      <Toolbar>
        <IconButton edge="start" sx={{ color: '#fff' }}>
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h6"
          sx={{
            flexGrow: 1,
            fontWeight: 600, // Make the font bolder
            letterSpacing: '0.5px', // Add some letter spacing
            color: '#b3e0ff', // A distinct, light blue color for the brand name
            textTransform: 'uppercase', // Uppercase for a modern look
          }}
        >
          Entitlements
        </Typography>
        <Box
  sx={{
    backgroundColor: "#4a4a4a", // Default dark background
    color: "#fff",
    borderRadius: "50%", // Circle
    width: "32px",
    height: "32px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "0.8rem",
    fontWeight: "bold",
    transition: "background-color 0.3s ease", // Smooth hover effect
    cursor: "pointer", // Pointer on hover
    "&:hover": {
      backgroundColor: "#fff", // Change to white on hover
      color: "#000", // Make text black for contrast
    },
  }}
>
  U
</Box>

      </Toolbar>
    </AppBar>
  );
}
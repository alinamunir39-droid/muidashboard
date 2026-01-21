// src/components/Header.jsx
import { AppBar, Toolbar, Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function Header({ onMenuClick }) {
  return (
   
    <AppBar position="fixed" sx={{ backgroundColor: "purple" }}>
    
      <Toolbar>
        <IconButton color="inherit" edge="start" onClick={onMenuClick}>
          <MenuIcon />
        </IconButton>

        <Typography variant="h6" sx={{ ml: 1 }}>
          MUI Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}

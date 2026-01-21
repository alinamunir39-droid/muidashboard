// src/components/Sidebar.jsx
import {
  Drawer,
  List,
  ListItem,
  ListItemText,
  Toolbar,
  Divider,
} from "@mui/material";

export default function Sidebar({ open, onClose }) {
  return (
    <Drawer open={open} onClose={onClose}>
      <Toolbar />
      <Divider />

      <List sx={{ width: 240 }}>
        <ListItem button>
          <ListItemText primary="Dashboard" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Orders" />
        </ListItem>
        <ListItem button>
          <ListItemText primary="Customers" />
        </ListItem>
      </List>
    </Drawer>
  );
}

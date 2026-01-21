// src/App.jsx
import { useState } from "react";
import { Container, Grid, Toolbar, Typography } from "@mui/material";

import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import StatCard from "./components/Statcard";
import OrdersTable from "./components/Orderstable";


export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Header onMenuClick={() => setOpen(true)} />
      <Sidebar open={open} onClose={() => setOpen(false)} />

      {/* Add space below AppBar */}
      <Toolbar />

      <Container sx={{ mt: 3 }}>
        <Typography variant="h5" mb={2} fontWeight="bold">
          Dashboard Overview
        </Typography>

        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <StatCard title="Total Orders" value="120+" />
          </Grid>

          <Grid item xs={12} md={4}>
            <StatCard title="Revenue" value="$1,250" />
          </Grid>

          <Grid item xs={12} md={4}>
            <StatCard title="Customers" value="78" />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" mb={1}>
              Recent Orders
            </Typography>
            <OrdersTable />
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

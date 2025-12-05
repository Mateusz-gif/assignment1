'use client';

import { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

export default function ManagerPage() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    async function loadOrders() {
      const res = await fetch("/api/orders");
      const data = await res.json();
      setOrders(data);
    }
    loadOrders();
  }, []);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Manager Dashboard
      </Typography>

      <TableContainer component={Paper}>
        <Table>

          <TableHead>
            <TableRow>
              <TableCell><strong>Order ID</strong></TableCell>
              <TableCell><strong>User</strong></TableCell>
              <TableCell><strong>Products</strong></TableCell>
              <TableCell><strong>Total (€)</strong></TableCell>
              <TableCell><strong>Time</strong></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {orders.map(order => (
              <TableRow key={order._id}>

                <TableCell>{order._id}</TableCell>

                <TableCell>{order.username}</TableCell>

                <TableCell>
                  {order.items.map((item, i) => (
                    <div key={i}>
                      {item.pname} × {item.qty}
                    </div>
                  ))}
                </TableCell>

                <TableCell>{order.total}</TableCell>

                <TableCell>
                  {new Date(order.time).toLocaleString()}
                </TableCell>

              </TableRow>
            ))}
          </TableBody>

        </Table>
      </TableContainer>
    </Box>
  );
}

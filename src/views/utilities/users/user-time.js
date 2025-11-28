// src/pages/admin/UserActivity.js
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Avatar,
  LinearProgress,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import dayjs from 'dayjs';

//  Dummy user session data (for demo)
const userActivity = [
  { id: 1, name: 'Aman Verma', email: 'amanv@gmail.com', contact: '9911223344', timeSpent: 125, visits: 4, lastActive: '2025-10-23' },
  { id: 2, name: 'Priya Sharma', email: 'priya@gmail.com', contact: '9912345678', timeSpent: 300, visits: 7, lastActive: '2025-10-22' },
  { id: 3, name: 'Ravi Mehta', email: 'ravi@gmail.com', contact: '9876543210', timeSpent: 85, visits: 2, lastActive: '2025-10-17' },
  { id: 4, name: 'Sneha Patel', email: 'sneha@gmail.com', contact: '9911123456', timeSpent: 215, visits: 5, lastActive: '2025-09-25' },
  { id: 5, name: 'Karan Gupta', email: 'karan@gmail.com', contact: '9911223456', timeSpent: 150, visits: 3, lastActive: '2025-10-20' },
];

//  Helper: filter data based on selected interval
const filterData = (data, filterType) => {
  const today = dayjs();

  switch (filterType) {
    case 'today':
      return data.filter((u) => dayjs(u.lastActive).isSame(today, 'day'));
    case 'yesterday':
      return data.filter((u) => dayjs(u.lastActive).isSame(today.subtract(1, 'day'), 'day'));
    case '7days':
      return data.filter((u) => dayjs(u.lastActive).isAfter(today.subtract(7, 'day')));
    case 'month':
      return data.filter((u) => dayjs(u.lastActive).isAfter(today.subtract(1, 'month')));
    default:
      return data;
  }
};

const UserActivity = () => {
  const theme = useTheme();
  const [filter, setFilter] = useState('all');

  const filteredData = filterData(userActivity, filter);
  const maxTime = Math.max(...filteredData.map((u) => u.timeSpent), 1);

  // Calculate total time spent by all users (in selected interval)
  const totalTimeSpent = filteredData.reduce((sum, u) => sum + u.timeSpent, 0);

  return (
    <Box>

      {/* Page Title */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        {/* Filter Dropdown */}
        <FormControl size="small" sx={{ minWidth: 200 }}>
          <InputLabel>Filter by Duration</InputLabel>
          <Select
            value={filter}
            label="Filter by Duration"
            onChange={(e) => setFilter(e.target.value)}
          >
            <MenuItem value="all">All</MenuItem>
            <MenuItem value="today">Today</MenuItem>
            <MenuItem value="yesterday">Yesterday</MenuItem>
            <MenuItem value="7days">Last 7 Days</MenuItem>
            <MenuItem value="month">Last Month</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* User Data Table */}
      <Card sx={{ borderRadius: 3, boxShadow: 3 }}>
        <CardContent>
          {filteredData.length > 0 ? (
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: theme.palette.primary.light }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>User</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Contact</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Last Active</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Time Spent</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Sessions</TableCell>
                
                </TableRow>
              </TableHead>

              <TableBody>
                {filteredData.map((user) => (
                  <TableRow key={user.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar>{user.name.charAt(0)}</Avatar>
                        <Typography>{user.name}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{user.email}</TableCell>
                    <TableCell>{user.contact}</TableCell>
                    <TableCell>{dayjs(user.lastActive).format('DD MMM YYYY')}</TableCell>
                    <TableCell>{user.timeSpent} mins</TableCell>
                    <TableCell>{user.visits}</TableCell>
                  
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <Typography align="center" sx={{ py: 3, color: 'text.secondary' }}>
              No user activity found for this duration.
            </Typography>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default UserActivity;

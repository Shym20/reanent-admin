import React, { useEffect, useState } from "react";
import {
  Card,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  IconButton,
  TextField,
  Chip,
  Tooltip,
  CircularProgress,
  Box,
  Switch
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import BlockIcon from "@mui/icons-material/Block";
import MainCard from "ui-component/cards/MainCard";
import UserApi from "../../../apis/user.api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";

const UserList = () => {
  const userApi = new UserApi();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  // 🟦 1. Fetch users from API
  const fetchUsers = async () => {
    try {
      setLoading(true);

      const res = await userApi.getAllUser();

      if (res?.status === 200) {
        setUsers(res.data.data);
      } else {
        console.error("API Error:", res);
        setUsers([]);
      }
    } catch (err) {
      console.error("Fetch Users Error:", err);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchUsers();
  }, []);


  const filteredUsers = users.filter(
    (u) =>
      u.fullName.toLowerCase().includes(search.toLowerCase()) ||
      (u.email || "").toLowerCase().includes(search.toLowerCase())
  );

  const displayedUsers = filteredUsers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleToggleBlock = async (userId) => {
    try {
      const res = await userApi.toggleBlockUser({ userId });
      if (res.data.status === "success") {
        toast.success(res.data.message);

        setUsers(prev =>
          prev.map(p => {
            console.log("Comparing: ", p.userId, " === ", userId);

            return p.userId == userId
              ? { ...p, isBlocked: res.data.isBlocked }
              : p;
          })
        );
      }

    } catch (err) {
      console.error("Block/Unblock error:", err);
    }
  };

  return (
    <MainCard
      title={
        <TextField
          fullWidth
          label="Search Users"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 2 }}
        />
      }
      content={false}
    >
      <Card>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>

          {/* Loading State */}
          {loading ? (
            <Box display="flex" justifyContent="center" py={10}>
              <CircularProgress size={40} />
            </Box>
          ) : (
            <TableContainer sx={{ maxHeight: 540 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">S.No</TableCell>
                    <TableCell align="center">Full Name</TableCell>
                    <TableCell align="center">Email</TableCell>
                    <TableCell align="center">Contact</TableCell>
                    <TableCell align="center">Properties</TableCell>
                    <TableCell align="center">Currently Tenant</TableCell>
                    <TableCell align="center">Payment Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {displayedUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} align="center">
                        No users found
                      </TableCell>
                    </TableRow>
                  ) : (
                    displayedUsers.map((user, idx) => (
                      <TableRow
                      hover
                      sx={{ cursor: 'pointer' }}
                        onClick={() => navigate(`/dashboard/user/${user.userId}`)}
                        key={idx}>
                        <TableCell align="center">
                          {page * rowsPerPage + idx + 1}
                        </TableCell>

                        <TableCell align="center">{user.fullName}</TableCell>
                        <TableCell align="center">{user.email || "-"}</TableCell>
                        <TableCell align="center">{user.contact || "-"}</TableCell>

                        {/* Properties Count */}
                        <TableCell align="center">
                          <Tooltip
                            title={
                              user.properties.length > 0 ? (
                                <div>
                                  {user.properties.map((prop, i) => (
                                    <div key={i}>{prop}</div>
                                  ))}
                                </div>
                              ) : (
                                "No property listings"
                              )
                            }
                            arrow
                          >
                            <Chip
                              label={`${user.properties.length} Listing${user.properties.length !== 1 ? "s" : ""
                                }`}
                              color={
                                user.properties.length > 0
                                  ? "success"
                                  : "default"
                              }
                            />
                          </Tooltip>
                        </TableCell>

                        {/* Tenant Info */}
                        <TableCell align="center">
                          {user.tenantAt ? (
                            <Chip label={user.tenantAt} color="info" />
                          ) : (
                            "-"
                          )}
                        </TableCell>

                        {/* Optional Payment Status */}
                        <TableCell align="center">
                          {user.paymentStatus ? (
                            <Chip
                              label={user.paymentStatus}
                              color={
                                user.paymentStatus === "Paid On Time"
                                  ? "success"
                                  : user.paymentStatus === "Overdue"
                                    ? "error"
                                    : "warning"
                              }
                            />
                          ) : (
                            "-"
                          )}
                        </TableCell>

                        <TableCell align="center">
                          <Switch
                            checked={user.isBlocked}       // active = ON
                            color="error"
                            onClick={(e) => e.stopPropagation()}
                            onChange={() => handleToggleBlock(user.userId)}
                          />

                        </TableCell>

                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>

              <TablePagination
                component="div"
                count={filteredUsers.length}
                page={page}
                onPageChange={(e, newPage) => setPage(newPage)}
                rowsPerPage={rowsPerPage}
                onRowsPerPageChange={(e) =>
                  setRowsPerPage(parseInt(e.target.value, 10))
                }
              />
            </TableContainer>
          )}
        </Paper>
      </Card>
    </MainCard>
  );
};

export default UserList;

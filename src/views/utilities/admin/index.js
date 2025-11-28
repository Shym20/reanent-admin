import React, { useState } from "react";
import {
  Card,
  Grid,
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
  Switch,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import LaunchIcon from "@mui/icons-material/Launch";
import { Link } from "react-router-dom";
import MainCard from "ui-component/cards/MainCard";
import { useCallback } from "react";
import { updateAllAdmins } from "redux/redux-slice/admins.slice";
import AdminApi from "apis/category.api";
import { useDispatch, useSelector } from "react-redux";
import toast from "react-hot-toast";
import { useEffect } from "react";

const AdminList = () => {
  const adminApi = new AdminApi();
  const dispatch = useDispatch();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const rows = useSelector((state) => state.admins?.Admins);
  console.log("ADmins: ", rows);
  // const rows = [
  //   {
  //     id: 1,
  //     name: "Arjun Singh",
  //     contact: "9876543210",
  //     email: "arjun.singh@example.com",
  //     role: "Admin",
  //     isActive: true,
  //     lastLogin: "2025-06-20T14:30:00Z",
  //   },
  //   {
  //     id: 2,
  //     name: "Priya Mehta",
  //     contact: "9123456789",
  //     email: "priya.mehta@example.com",
  //     role: "Admin",
  //     isActive: false,
  //     lastLogin: "2025-06-18T10:15:00Z",
  //   },
  //   {
  //     id: 3,
  //     name: "Rahul Verma",
  //     contact: "9988776655",
  //     email: "rahul.verma@example.com",
  //     role: "Super Admin",
  //     isActive: true,
  //     lastLogin: "2025-06-21T08:00:00Z",
  //   },
  //   {
  //     id: 4,
  //     name: "Sneha Kapoor",
  //     contact: "9090909090",
  //     email: "sneha.kapoor@example.com",
  //     role: "Admin",
  //     isActive: true,
  //     lastLogin: "2025-06-19T16:45:00Z",
  //   },
  //   {
  //     id: 5,
  //     name: "Vikram Rathi",
  //     contact: "9191919191",
  //     email: "vikram.rathi@example.com",
  //     role: "Moderator",
  //     isActive: false,
  //     lastLogin: "2025-06-15T12:20:00Z",
  //   },
  // ];

  const getAllAdminsData = useCallback(async () => {
    try {
      const response = await adminApi.allAdmin();
      console.log("Get All Admin Data: ", response);
      if (response && response?.status === 200) {
        dispatch(updateAllAdmins(response?.data?.data));
      }
    } catch (error) {
      toast.error("Something went wrong while fetching Admins...");
    }
  }, []);

  useEffect(() => {
    getAllAdminsData();
  }, [getAllAdminsData]);

  const handleToggleStatus = async (adminId) => {
    try {
      const response = await adminApi.blockAdmin(adminId);
      if (response && response?.status === 200) {
        toast.success("Admin status updated successfully");
        await getAllAdminsData(); // Refresh the list
      } else {
        toast.error("Failed to update admin status");
      }
    } catch (error) {
      toast.error("Error updating admin status");
    }
  };

  return (
    <MainCard
      title={
        <Grid
          container
          alignItems="center"
          justifyContent="space-between"
          spacing={2}
        >
          <Grid item xs={12} md={12}>
            <TextField
              fullWidth
              label="Search"
              type="search"
              onChange={(e) => setSearch(e.target.value.toLowerCase())}
            />
          </Grid>
        </Grid>
      }
      content={false}
    >
      {rows ? (
        <Card>
          <Paper sx={{ width: "100%", overflow: "hidden" }}>
            <TableContainer sx={{ maxHeight: 540 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">S No.</TableCell>
                    <TableCell align="center">Admin Code</TableCell>
                    <TableCell align="center">Admin Name</TableCell>
                    <TableCell align="center">Contact</TableCell>
                    <TableCell align="center">Email</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rows
                    .filter((row) =>
                      search === ""
                        ? row
                        : row.name.toLowerCase().includes(search)
                    )
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => (
                      <TableRow hover key={row._id}>
                        <TableCell align="center">{index + 1}</TableCell>
                        <TableCell align="center">{row?.code}</TableCell>
                        <TableCell align="center">{row.name}</TableCell>
                        <TableCell align="center">{row.contact}</TableCell>
                        <TableCell align="center">{row.email}</TableCell>
                        <TableCell align="center">
                          <Switch
                            checked={row.isBlocked}
                            onChange={() => handleToggleStatus(row._id)}
                            color="success"
                          />
                        </TableCell>

                        <TableCell align="center">
                          <Link to={`/edit-admin/${row._id}`}>
                            <IconButton color="primary">
                              <EditIcon sx={{ fontSize: "1.1rem" }} />
                            </IconButton>
                          </Link>
                          {/* <IconButton
                            color="primary"
                            onClick={() => handleDelete(row._id)}
                          >
                            <DeleteIcon sx={{ fontSize: "1.1rem" }} />
                          </IconButton> */}
                        </TableCell>
                      </TableRow>
                    ))}
                </TableBody>
              </Table>
            </TableContainer>
            <TablePagination
              rowsPerPageOptions={[10, 20, 100]}
              component="div"
              count={rows.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
            />
          </Paper>
        </Card>
      ) : (
        <Grid
          container
          justifyContent="center"
          alignItems="center"
          style={{ height: "200px" }}
        >
          <h6>Loading...</h6>
        </Grid>
      )}
    </MainCard>
  );
};

export default AdminList;

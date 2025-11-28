
import React, { useState } from "react";
import {
  Card,
  Paper,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Chip,
  TextField,
  Typography,
  Tabs,
  Tab,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";
import MainCard from "ui-component/cards/MainCard";
import PropertyApi from "apis/property.api";  // adjust based on your structure
import { useEffect } from "react";
import User from "apis/user.api";


const propertyApi = new PropertyApi();
const userApi = new User();


export default function ReportList() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [tabValue, setTabValue] = useState("userReports");

  const [userReports, setUserReports] = useState([]);

  const [propertyReports, setPropertyReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUserReports = async () => {
    try {
      setLoading(true);

      const res = await userApi.getUserReports();
console.log("report user console outside ", res);
      if (res?.status === 200) {
        console.log("report user console inside ");
        const formatted = res.data.map((item) => ({
          _id: item._id,
          reportedBy: item.reportedByUser?.fullName || item.reportedBy,
          reportedTo: item.reportedToUser?.fullName || item.reportedTo,
          contactBy: item.reportedByUser?.mobileNumber || "N/A",
          contactTo: item.reportedToUser?.mobileNumber || "N/A",
          message: item.description,
          status: item.status?.charAt(0).toUpperCase() + item.status.slice(1),
        }));

        setUserReports(formatted);
      } else {
        console.error("Failed to fetch user reports");
      }
    } catch (error) {
      console.error("Error loading user reports:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPropertyReports = async () => {
    try {
      setLoading(true);
      const res = await propertyApi.getPropertyReports();

      if (res?.data?.status === "success") {
        const formatted = res.data.data.map((item) => ({
          _id: item._id,
          reportedBy: item.reporterName,
          reportReason: item.reason,
          propertyName: item.propertyTitle,
          owner: item.ownerName,
          contactBy: item.reporterPhone || "N/A",
          contactOwner: item.ownerPhone || "N/A",
          message: item.description,
          status: item.status?.charAt(0).toUpperCase() + item.status?.slice(1).toLowerCase(),

        }));

        setPropertyReports(formatted);
      } else {
        console.error("Failed to load property reports");
      }
    } catch (error) {
      console.error("Error fetching reports:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUserReports();
    fetchPropertyReports();
  }, []);



  // ✅ Handlers
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const handleTabChange = (event, newValue) => setTabValue(newValue);
  const handleDelete = (id, type) => {
    if (type === "user") setUserReports((prev) => prev.filter((r) => r._id !== id));
    else setPropertyReports((prev) => prev.filter((r) => r._id !== id));
  };

  const filteredReports =
    tabValue === "userReports"
      ? userReports.filter(
        (r) =>
          r.reportedBy.toLowerCase().includes(search.toLowerCase()) ||
          r.reportedTo.toLowerCase().includes(search.toLowerCase()) ||
          r.message.toLowerCase().includes(search.toLowerCase())
      )
      : propertyReports.filter(
        (r) =>
          r.reportedBy.toLowerCase().includes(search.toLowerCase()) ||
          r.reportReason.toLowerCase().includes(search.toLowerCase()) ||
          r.owner.toLowerCase().includes(search.toLowerCase())
      );

  const handleStatusChange = async (id, newStatus) => {
    try {
      // updating UI instantly
      setPropertyReports(prev =>
        prev.map(r => (r._id === id ? { ...r, status: newStatus } : r))
      );

      console.log("status before api call");

      // sending API request
      const res = await propertyApi.updatePropertyReportStatus({
        reportId: id,
        status: newStatus.toLowerCase()  // backend expects lowercase
      });

      console.log("status afterrr api call");

      if (res?.status === "success") {
        console.log("Status updated on server");
      } else {
        console.error("Failed to update status");
      }

    } catch (error) {
      console.error("Update Error:", error);
      // If API fails, revert UI change  
      fetchPropertyReports();
    }
  };

  const handleUserStatusChange = async (id, newStatus) => {
    try {
      // updating UI instantly
      setUserReports(prev =>
        prev.map(r => (r._id === id ? { ...r, status: newStatus } : r))
      );

      console.log("status before api call");

      // sending API request
      const res = await userApi.updateUserReportStatus({
        reportId: id,
        status: newStatus.toLowerCase()  // backend expects lowercase
      });

      console.log("status afterrr api call");

      if (res?.status === "success") {
        console.log("Status updated on server");
      } else {
        console.error("Failed to update status");
      }

    } catch (error) {
      console.error("Update Error:", error);
      // If API fails, revert UI change  
      fetchPropertyReports();
    }
  };



  return (
    <MainCard title="Reports Management">
      <Card sx={{ p: 2 }}>
        {/* 🔖 Tabs */}
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          sx={{ mb: 2 }}
        >
          <Tab value="userReports" label="User Reports" />
          <Tab value="propertyReports" label="Property Reports" />
        </Tabs>

        {/* 🔍 Search */}
        <TextField
          fullWidth
          placeholder="Search reports..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 2 }}
        />

        {/* 📋 Table */}
        <TableContainer component={Paper} sx={{ maxHeight: 540 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>S No.</TableCell>
                {tabValue === "userReports" ? (
                  <>
                    <TableCell>Reported By</TableCell>
                    <TableCell>Reported To</TableCell>
                    <TableCell>Contact (By)</TableCell>
                    <TableCell>Contact (To)</TableCell>
                    <TableCell>Message</TableCell>
                    <TableCell>Status</TableCell>
                  </>
                ) : (
                  <>
                    <TableCell>Property Title</TableCell>
                    <TableCell>Reported By</TableCell>
                    <TableCell>Reason</TableCell>
                    <TableCell>Property Owner</TableCell>
                    <TableCell>Contact (By)</TableCell>
                    <TableCell>Contact (Owner)</TableCell>
                    <TableCell>Message</TableCell>
                    <TableCell>Status</TableCell>

                  </>
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredReports
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((report, index) => (
                  <TableRow hover key={report._id}>
                    <TableCell>{index + 1 + page * rowsPerPage}</TableCell>

                    {tabValue === "userReports" ? (
                      <>
                        <TableCell>{report.reportedBy}</TableCell>
                        <TableCell>{report.reportedTo}</TableCell>
                        <TableCell>{report.contactBy}</TableCell>
                        <TableCell>{report.contactTo}</TableCell>
                        <TableCell>{report.message}</TableCell>
                         <TableCell>
                          <Select
                            value={report.status}
                            onChange={(e) => handleUserStatusChange(report._id, e.target.value)}
                            size="small"
                            sx={{
                              minWidth: 120,

                              // 🔥 Background of visible select box
                              "& .MuiSelect-select": {
                                backgroundColor:
                                  report.status === "Resolved"
                                    ? "#C8E6C9" // green
                                    : report.status === "Pending"
                                      ? "#FFF3CD" // yellow
                                      : "#f5f5f5",
                                py: 0.8,
                                borderRadius: "14px",
                              },

                              // 🟩 Default border
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor:
                                  report.status === "Resolved"
                                    ? "#4caf50"
                                    : report.status === "Pending"
                                      ? "#edb100"
                                      : "#ccc",
                              },

                              // 🟧 Focus border (no blue!) override
                              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                borderColor:
                                  report.status === "Resolved"
                                    ? "#4caf50"
                                    : report.status === "Pending"
                                      ? "#edb100"
                                      : "#777", // fallback
                              },

                              // Remove focus shadow (default blue glow)
                              "&.Mui-focused": {
                                boxShadow: "none !important",
                              },
                            }}
                          >
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Reviewing">Reviewing</MenuItem>
                            <MenuItem value="Resolved">Resolved</MenuItem>
                          </Select>




                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell>{report.propertyName}</TableCell>
                        <TableCell>{report.reportedBy}</TableCell>
                        <TableCell>{report.reportReason}</TableCell>
                        <TableCell>{report.owner}</TableCell>
                        <TableCell>{report.contactBy}</TableCell>
                        <TableCell>{report.contactOwner}</TableCell>
                        <TableCell>{report.message}</TableCell>
                        <TableCell>
                          <Select
                            value={report.status}
                            onChange={(e) => handleStatusChange(report._id, e.target.value)}
                            size="small"
                            sx={{
                              minWidth: 120,

                              // 🔥 Background of visible select box
                              "& .MuiSelect-select": {
                                backgroundColor:
                                  report.status === "Resolved"
                                    ? "#C8E6C9" // green
                                    : report.status === "Pending"
                                      ? "#FFF3CD" // yellow
                                      : "#f5f5f5",
                                py: 0.8,
                                borderRadius: "14px",
                              },

                              // 🟩 Default border
                              "& .MuiOutlinedInput-notchedOutline": {
                                borderColor:
                                  report.status === "Resolved"
                                    ? "#4caf50"
                                    : report.status === "Pending"
                                      ? "#edb100"
                                      : "#ccc",
                              },

                              // 🟧 Focus border (no blue!) override
                              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                                borderColor:
                                  report.status === "Resolved"
                                    ? "#4caf50"
                                    : report.status === "Pending"
                                      ? "#edb100"
                                      : "#777", // fallback
                              },

                              // Remove focus shadow (default blue glow)
                              "&.Mui-focused": {
                                boxShadow: "none !important",
                              },
                            }}
                          >
                            <MenuItem value="Pending">Pending</MenuItem>
                            <MenuItem value="Reviewing">Reviewing</MenuItem>
                            <MenuItem value="Resolved">Resolved</MenuItem>
                          </Select>




                        </TableCell>

                      </>
                    )}
                  </TableRow>
                ))}
            </TableBody>
          </Table>

          {/* 📄 Pagination */}
          <TablePagination
            rowsPerPageOptions={[10, 20, 50]}
            component="div"
            count={filteredReports.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </TableContainer>
      </Card>
    </MainCard>
  );
}


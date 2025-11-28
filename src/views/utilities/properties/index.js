import React, { useEffect, useState } from "react";
import {
  Card,
  Grid,
  Paper,
  IconButton,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Chip,
  Tooltip,
  Switch,
  Avatar,
  Box,
  CircularProgress,
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import MainCard from "ui-component/cards/MainCard";
import { gridSpacing } from "store/constant";
import propertyDefaultImg from "../../../assets/images/property-default-image.jpg"

import PropertyApi from "../../../apis/property.api";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";

export default function PropertyList() {
  const propertyApi = new PropertyApi();

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ==========================
  //  FETCH PROPERTIES FROM API
  // ==========================
  const fetchProperties = async () => {
    try {
      setLoading(true);

      const res = await propertyApi.allProperties();

      if (res?.status === 200) {
        setProperties(res.data.data);
      } else {
        console.error("Error fetching properties:", res);
      }
    } catch (err) {
      console.error("API error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  // ==========================
  //   FILTERING
  // ==========================
  const filteredProperties = properties.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.owner?.fullName?.toLowerCase().includes(search.toLowerCase())
  );

  // ==========================
  //   PAGINATION HANDLERS
  // ==========================
  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(+e.target.value);
    setPage(0);
  };

  const handleToggleBlock = async (propertyId) => {
    try {
      const res = await propertyApi.toggleBlockProperty({ propertyId });
      if (res.data.status === "success") {
        toast.success(res.data.message)
        setProperties(prev =>
          prev.map(p =>
            p._id === propertyId
              ? { ...p, isBlocked: res.data.isBlocked }
              : p
          )
        );
      }
    } catch (err) {
      console.error("Block/Unblock error:", err);
    }
  };


  return (
    <MainCard
      title={
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Search Properties"
              type="search"
              onChange={(e) => setSearch(e.target.value)}
            />
          </Grid>
        </Grid>
      }
      content={false}
    >
      <Card>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          {loading ? (
            <Box display="flex" justifyContent="center" py={10}>
              <CircularProgress size={45} />
            </Box>
          ) : (
            <TableContainer sx={{ maxHeight: 540 }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell align="center">S.No</TableCell>
                    <TableCell align="center">Thumbnail</TableCell>
                    <TableCell align="center">Property Name</TableCell>
                    <TableCell align="center">Owner</TableCell>
                    <TableCell align="center">Rooms/Baths</TableCell>
                    <TableCell align="center">Rent</TableCell>
                    <TableCell align="center">Location</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {filteredProperties.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={9} align="center">
                        No properties found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredProperties
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((property, index) => (
                        <TableRow
                          hover
                          key={property._id}
                          sx={{ cursor: 'pointer' }}
                          onClick={() => navigate(`/dashboard/property/${property._id}`)}
                        >


                          <TableCell align="center">
                            {page * rowsPerPage + index + 1}
                          </TableCell>

                          {/* Thumbnail */}
                          <TableCell align="center">
                            <Avatar
                              src={property.images?.[0] || propertyDefaultImg}
                              variant="rounded"
                              sx={{ width: 60, height: 60, mx: "auto" }}
                            />
                          </TableCell>

                          {/* Title */}
                          <TableCell align="center">{property.name}</TableCell>

                          {/* Owner */}
                          <TableCell align="center">
                            {property.owner?.fullName || "-"}
                          </TableCell>

                          {/* Rooms/Baths */}
                          <TableCell align="center">
                            {property.rooms} Rooms / {property.baths} Baths
                          </TableCell>

                          {/* Rent */}
                          <TableCell align="center">
                            ₹{new Intl.NumberFormat("en-IN").format(property.rent)}
                          </TableCell>

                          {/* Location */}
                          <TableCell align="center">
                            {property.city}, {property.location}
                          </TableCell>

                          {/* Status */}
                          <TableCell align="center">
                            <Chip
                              label={property.status}
                              color={
                                property.status === "OCCUPIED"
                                  ? "error"
                                  : "success"
                              }
                            />
                          </TableCell>

                          {/* Action */}
                          <TableCell align="center">
                            <Switch
                              checked={property.isBlocked}       // active = ON
                              color="error"
                              onClick={(e) => e.stopPropagation()}
                              onChange={() => handleToggleBlock(property._id)}
                            />



                          </TableCell>
                        </TableRow>
                      ))
                  )}
                </TableBody>
              </Table>
            </TableContainer>
          )}

          <TablePagination
            component="div"
            count={filteredProperties.length}
            page={page}
            onPageChange={handleChangePage}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        </Paper>
      </Card>
    </MainCard>
  );
}

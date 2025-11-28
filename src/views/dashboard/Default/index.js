import { useState, useEffect } from "react";
import {
  Grid,
  Typography,
  Avatar,
  Stack,
  Box,
  Paper,
  Divider,
  Chip
} from "@mui/material";
import {
  HomeWork,
  PeopleAlt,
  Business,
  MonetizationOn,
  LocationOn
} from "@mui/icons-material";
import { gridSpacing } from "store/constant";
import EarningCard from "./EarningCard";
import DashboardApi from "apis/dashboard.api";

const AdminDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [metrics, setMetrics] = useState({
    totalUsers: 0,
    totalReports: 0,
    totalProperties: 0,
    occupiedProperties: 0
  });
  const [recentProperties, setRecentProperties] = useState([]);

  // FIX: function must be above useEffect
  const fetchDashboardData = async () => {
    try {
      const api = new DashboardApi();
      const res = await api.getDashboard();

      if (res?.data?.success) {
        const d = res.data.data;

        setMetrics({
          totalUsers: d.totalUsers,
          totalReports: d.totalReports,
          totalProperties: d.totalProperties,
          occupiedProperties: d.occupiedProperties
        });

        setRecentProperties(d.recentProperties || []);
      }
    } catch (err) {
      console.error("Dashboard Load Error:", err);
    }

    setIsLoading(false);
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      {/* Top metrics */}
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalUsers}
              isTitle="Total Users"
              icon={<Business sx={{ color: "black" }} />}
            />
          </Grid>

          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalReports}
              isTitle="Total Reports"
              icon={<PeopleAlt sx={{ color: "black" }} />}
            />
          </Grid>

          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalProperties}
              isTitle="Total Properties"
              icon={<HomeWork sx={{ color: "black" }} />}
            />
          </Grid>

          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.occupiedProperties}
              isTitle="Occupied Properties"
              icon={<MonetizationOn sx={{ color: "black" }} />}
            />
          </Grid>
        </Grid>
      </Grid>

      {/* Recent Properties */}
      <Grid item xs={12} mt={5}>
        <Typography
          variant="h2"
          sx={{ fontWeight: 600, color: "black", mb: 2 }}
        >
          Recent Properties Overview
        </Typography>

        <Paper
          elevation={3}
          sx={{
            backgroundColor: "white",
            borderRadius: 3,
            p: 2,
            boxShadow: "0 4px 10px rgba(94, 53, 177, 0.2)"
          }}
        >
          {recentProperties.map((prop, index) => (
            <Box key={prop.id}>
              <Stack
                direction={{ xs: "column", sm: "row" }}
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                sx={{
                  py: 1.5,
                  px: 1,
                  "&:hover": {
                    backgroundColor: "rgba(94, 53, 177, 0.08)",
                    borderRadius: 2,
                    transition: "0.3s"
                  }
                }}
              >
                {/* Thumbnail */}
                <Avatar
                  src={prop.thumbnail}
                  alt={prop.name}
                  variant="rounded"
                  sx={{
                    width: { xs: "100%", sm: 72 },
                    height: { xs: 160, sm: 72 },
                    borderRadius: 2
                  }}
                />

                {/* Content */}
                <Box sx={{ flex: 1, width: "100%" }}>
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 600, color: "black" }}
                  >
                    {prop.name}
                  </Typography>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Typography variant="body2" color="text.secondary">
                      <strong>Owner:</strong> {prop.owner}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      <strong>Tenant:</strong> {prop.tenant}
                    </Typography>
                  </Stack>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Typography variant="body2" sx={{ color: "#333" }}>
                      <strong>Rent:</strong> {prop.rent}
                    </Typography>

                    <Stack direction="row" spacing={0.5}>
                      <LocationOn fontSize="small" sx={{ color: "#1e88e5" }} />
                      <Typography variant="body2" color="text.secondary">
                        {prop.location}
                      </Typography>
                    </Stack>
                  </Stack>
                </Box>

                {/* Status */}
                <Chip
                  label={prop.status}
                  color={prop.status === "Available" ? "success" : "warning"}
                  sx={{
                    fontWeight: 600,
                    alignSelf: { xs: "flex-start", sm: "center" }
                  }}
                />
              </Stack>

              {index < recentProperties.length - 1 && (
                <Divider sx={{ borderColor: "rgba(94, 53, 177, 0.1)" }} />
              )}
            </Box>
          ))}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default AdminDashboard;

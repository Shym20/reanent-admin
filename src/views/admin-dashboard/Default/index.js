import { useState, useEffect } from "react";
import { Grid } from "@mui/material";
import EarningCard from "./EarningCard";
import TotalGrowthBarChart from "./TotalGrowthBarChart";
import DonutChart from "./TotalVoteChart";
import { gridSpacing } from "store/constant";
import Dashboard from "apis/dashboard.api";
import { useSelector } from "react-redux";

const AdminDashboard = () => {
  const { code, role } = useSelector((state) => state.user.paraAdmin_user_Info);
  const [isLoading, setLoading] = useState(true);
  const [metrics, setMetrics] = useState({});
  const dashboardApi = new Dashboard();

  const fetchDashboardData = async () => {
    try {
      const response = await dashboardApi.getDashboard({ adminCode: code });
      console.log("📊 Dashboard Data:", response);
      setMetrics(response?.data?.data || {});
    } catch (error) {
      console.error("🚨 Error fetching dashboard data:", error);
    } finally {
      setLoading(false); // set loading off here instead of separate timeout
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Hardcoded Dashboard Data (Simulating the API response)
  const response = {
    totalCourse: 12,
    totalLesson: 45,
    totalStudent: 87,
    totalActivity: 28,
    growthData: {
      Levels: 8,
      Lessons: 20,
      Activities: 15,
      Students: 87,
    },
  };

  useEffect(() => {
    // Simulate loading effect
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Grid container spacing={gridSpacing}>
      <Grid item xs={12}>
        <Grid container spacing={gridSpacing}>
          {/* Total Levels */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalSection || 0}
              isTitle="Total Sections"
            />
          </Grid>

          {/* Total Lessons */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalLesson || 0}
              isTitle="Total Lessons"
            />
          </Grid>

          {/* Total Activities */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalActivity || 0}
              isTitle="Total Activities"
            />
          </Grid>

          {/* Total Students */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.totalStudent || 0}
              isTitle="Total Students"
            />
          </Grid>

          {/* Today Active */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.todayActive || 0}
              isTitle="Today's Active Users"
            />
          </Grid>

          {/* Active in Last 7 Days */}
          <Grid item lg={3} md={6} sm={6} xs={12}>
            <EarningCard
              isLoading={isLoading}
              isCount={metrics.activeInSevenDays || 0}
              isTitle="Active in 7 Days"
            />
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default AdminDashboard;

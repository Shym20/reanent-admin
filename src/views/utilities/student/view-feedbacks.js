import React, { useState, useEffect, useCallback } from "react";
import {
  Paper,
  Typography,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TableContainer,
  TablePagination,
  Skeleton,
} from "@mui/material";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import MainCard from "ui-component/cards/MainCard";

// Apis
import User from "apis/user.api";
import FeedbackApi from "apis/feedback.api";

const ViewFeedbacks = () => {
  const { id } = useParams();
  const { code } = useSelector((state) => state.user.paraAdmin_user_Info);

  const userApi = new User();
  const feedbackApi = new FeedbackApi();

  const [student, setStudent] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  // 🔹 Fetch student details
  const getUserData = useCallback(async () => {
    try {
      const response = await userApi.getUserById({ userId: id });
      if (response?.status === 200) {
        setStudent(response?.data?.data?.user);
      }
    } catch (error) {
      toast.error("Something went wrong while fetching Student...");
    }
  }, [id]);

  // 🔹 Fetch feedbacks
  const getFeedbacks = useCallback(async () => {
    try {
      // Uncomment once API works
      const response = await feedbackApi.getFeedbacksOfStudent(id);
      if (response?.status === 200) {
        setFeedbacks(response?.data?.feedbacks || []);
      }

      // Mock JSON fallback
      // setFeedbacks([
      //   {
      //     lessonName: "Introduction to Algebra",
      //     activityName: "Quiz 1",
      //     message: "Good attempt but revise quadratic equations",
      //     date: "2025-08-10",
      //   },
      //   {
      //     lessonName: "Geometry Basics",
      //     activityName: "Assignment 2",
      //     message: "Excellent work on shapes!",
      //     date: "2025-08-15",
      //   },
      // ]);
    } catch (error) {
      toast.error("Something went wrong while fetching Feedbacks...");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    getUserData();
    getFeedbacks();
  }, [getUserData, getFeedbacks]);

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  function formatDate(isoString) {
    const date = new Date(isoString);

    // Example: DD/MM/YYYY HH:mm
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0"); // months are 0-based
    const year = date.getFullYear();

    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");

    // return `${day}/${month}/${year} ${hours}:${minutes}`;
    return `${day}/${month}/${year}`;
  }

  return (
    <MainCard title="Feedbacks">
      {/* Student Name */}
      <Paper elevation={2} sx={{ mb: 3, p: 3 }}>
        <Typography variant="h2" fontWeight="bold" textAlign="center">
          Student: {student?.name || <Skeleton width="30%" />}
        </Typography>
      </Paper>

      {/* Feedback Table */}
      <TableContainer component={Paper} p={2}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell align="center">S No.</TableCell>
              <TableCell align="center">Lesson Name</TableCell>
              <TableCell align="center">Activity Name</TableCell>
              <TableCell align="center">Message</TableCell>
              <TableCell align="center">Date</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              // Skeleton rows
              Array.from({ length: rowsPerPage }).map((_, i) => (
                <TableRow key={i}>
                  <TableCell align="center">
                    <Skeleton width={20} />
                  </TableCell>
                  <TableCell align="center">
                    <Skeleton width="60%" />
                  </TableCell>
                  <TableCell align="center">
                    <Skeleton width="50%" />
                  </TableCell>
                  <TableCell align="center">
                    <Skeleton width="80%" />
                  </TableCell>
                  <TableCell align="center">
                    <Skeleton width="40%" />
                  </TableCell>
                </TableRow>
              ))
            ) : feedbacks.length > 0 ? (
              feedbacks
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((fb, index) => (
                  <TableRow key={index}>
                    <TableCell align="center">
                      {page * rowsPerPage + index + 1}
                    </TableCell>
                    <TableCell align="center">{fb.lesson?.title}</TableCell>
                    <TableCell align="center">
                      {fb.activity?.questionText}
                    </TableCell>
                    <TableCell align="center">{fb.message}</TableCell>
                    <TableCell align="center">{formatDate(fb.createdAt)}</TableCell>
                  </TableRow>
                ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} align="center">
                  No feedbacks found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {!loading && feedbacks.length > 0 && (
        <TablePagination
          rowsPerPageOptions={[10, 20, 100]}
          component="div"
          count={feedbacks.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      )}
    </MainCard>
  );
};

export default ViewFeedbacks;

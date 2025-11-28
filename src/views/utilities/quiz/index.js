import React, { useState, useEffect, useCallback } from "react";
import MainCard from "ui-component/cards/MainCard";
import {
  Grid,
  Card,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  IconButton,
  Chip,
  Skeleton,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import QuizApi from "apis/quiz.api";
import UnitApi from "apis/unit.api";
import { toast } from "react-hot-toast";

const QuizList = () => {
  const quizApi = new QuizApi();
  const unitApi = new UnitApi();

  const [units, setUnits] = useState([]);
  const [selectedUnit, setSelectedUnit] = useState("");
  const [quizzes, setQuizzes] = useState([]);

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);

  // Fetch all units for the dropdown
  const getAllUnits = useCallback(async () => {
    try {
      const response = await unitApi.allUnit();
      if (response?.status === 200) {
        setUnits(response.data.data || []);
      } else {
        toast.error("Failed to fetch units");
      }
    } catch (error) {
      console.error("Error fetching units:", error);
      toast.error("Something went wrong while fetching units");
    }
  }, []);

  // Fetch quizzes by selected unit
  const getQuizzesByUnit = useCallback(async (unitId) => {
    if (!unitId) return;
    try {
      setLoading(true);
      const response = await quizApi.allQuizByUnit(unitId);
      setLoading(false);

      if (response?.status === 200) {
        setQuizzes(response.data.data || []);
      } else {
        toast.error("Failed to fetch quizzes");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching quizzes:", error);
      toast.error("Something went wrong while fetching quizzes");
    }
  }, []);

  useEffect(() => {
    getAllUnits();
  }, [getAllUnits]);

  useEffect(() => {
    if (selectedUnit) {
      getQuizzesByUnit(selectedUnit);
    } else {
      setQuizzes([]);
    }
  }, [selectedUnit, getQuizzesByUnit]);

  // Delete quiz
  const handleDeleteQuiz = async (quizId) => {
    if (!window.confirm("Are you sure you want to delete this quiz?")) return;

    try {
      const response = await quizApi.deleteQuiz({ quizId });
      if (response?.status === 200) {
        toast.success("Quiz deleted successfully");
        getQuizzesByUnit(selectedUnit);
      } else {
        toast.error("Failed to delete quiz");
      }
    } catch (error) {
      console.error("Error deleting quiz:", error);
      toast.error("Error deleting quiz");
    }
  };

  // Filtered quizzes by search term
  const filteredQuizzes = quizzes.filter((quiz) =>
    quiz.name.toLowerCase().includes(search.toLowerCase())
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <MainCard
      title={
        <Grid container spacing={2} alignItems="center">
          {/* Unit Selection */}
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Select Unit</InputLabel>
              <Select
                value={selectedUnit}
                onChange={(e) => setSelectedUnit(e.target.value)}
                label="Select Unit"
              >
                <MenuItem value="">
                  <em>All Units</em>
                </MenuItem>
                {units.map((unit) => (
                  <MenuItem key={unit.id} value={unit.id}>
                    {unit.title}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Search Quiz */}
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Search Quiz"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Grid>
        </Grid>
      }
      content={false}
    >
      <Card>
        <Paper sx={{ width: "100%", overflow: "hidden" }}>
          <TableContainer sx={{ maxHeight: 540 }}>
            <Table stickyHeader>
              <TableHead>
                <TableRow>
                  <TableCell align="center">S No.</TableCell>
                  <TableCell align="left">Quiz Name</TableCell>
                  <TableCell align="center">Unit</TableCell>
                  <TableCell align="center">Questions</TableCell>
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="center">Created At</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading ? (
                  Array.from({ length: rowsPerPage }).map((_, index) => (
                    <TableRow key={index} hover>
                      <TableCell align="center">
                        <Skeleton width="40%" />
                      </TableCell>
                      <TableCell align="left">
                        <Skeleton variant="text" width="150px" />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton variant="text" width="100px" />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton width="40px" />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton width="80px" />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton variant="circular" width={30} height={30} />
                      </TableCell>
                    </TableRow>
                  ))
                ) : filteredQuizzes.length === 0 ? (
                  <TableRow>
                    <TableCell align="center" colSpan={7}>
                      <Typography>No quizzes found</Typography>
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredQuizzes
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((quiz, index) => (
                      <TableRow key={quiz._id} hover>
                        <TableCell align="center">
                          {page * rowsPerPage + index + 1}
                        </TableCell>
                        <TableCell align="left">{quiz.name}</TableCell>
                        <TableCell align="center">
                          {quiz.unitTitle || "—"}
                        </TableCell>
                        <TableCell align="center">
                          {quiz.questions?.length || 0}
                        </TableCell>
                        <TableCell align="center">
                          {quiz.isActive ? (
                            <Chip label="Active" color="success" />
                          ) : (
                            <Chip label="Inactive" color="default" />
                          )}
                        </TableCell>
                        <TableCell align="center">
                          {formatDate(quiz.createdAt)}
                        </TableCell>
                        <TableCell align="center">
                          <Link to={`/edit-quiz/${quiz._id}`}>
                            <IconButton color="primary">
                              <EditIcon />
                            </IconButton>
                          </Link>
                          <IconButton
                            color="error"
                            onClick={() => handleDeleteQuiz(quiz._id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={filteredQuizzes.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            onRowsPerPageChange={(e) => setRowsPerPage(+e.target.value)}
          />
        </Paper>
      </Card>
    </MainCard>
  );
};

export default QuizList;

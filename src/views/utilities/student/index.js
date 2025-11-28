import React, { useState, useEffect } from "react";
import {
  Box,
  Grid,
  TextField,
  Card,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Skeleton,
  IconButton,
  Tooltip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  FormControl,
  Select,
  MenuItem,
  Checkbox,
  Typography,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import LaunchIcon from "@mui/icons-material/Launch";
import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";

const StudentList = () => {
  // ===== Mock data =====
  const mockCourses = [
    {
      _id: "c1",
      name: "React Fundamentals",
      description: "Learn the basics of React.js",
      sections: ["Intro", "Components", "Hooks"],
    },
    {
      _id: "c2",
      name: "Node.js Mastery",
      description: "Deep dive into backend with Node.js",
      sections: ["Setup", "Express", "APIs"],
    },
    {
      _id: "c3",
      name: "Database Design",
      description: "Understand relational & NoSQL databases",
      sections: ["SQL", "MongoDB"],
    },
  ];

  const mockStudents = [
    {
      _id: "s1",
      studentName: "Alice Johnson",
      contact: "9876543210",
      courses: [mockCourses[0], mockCourses[2]],
    },
    {
      _id: "s2",
      studentName: "Bob Williams",
      contact: "9123456780",
      courses: [mockCourses[1]],
    },
    {
      _id: "s3",
      studentName: "Charlie Brown",
      contact: "9988776655",
      courses: [],
    },
  ];

  // ===== Local states =====
  const [rows, setRows] = useState(mockStudents);
  const [courses] = useState(mockCourses);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const [openViewModal, setOpenViewModal] = useState(false);
  const [selectedStudentCourses, setSelectedStudentCourses] = useState([]);

  const [openEditModal, setOpenEditModal] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [editCourses, setEditCourses] = useState([]);

  // ===== Handlers =====
  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const filteredRows = rows.filter((row) =>
    search === "" ? true : row.studentName.toLowerCase().includes(search)
  );

  const handleViewCourses = (student) => {
    setSelectedStudentCourses(student.courses || []);
    setOpenViewModal(true);
  };

  const handleEditCourses = (student) => {
    setSelectedStudent(student);
    const existingCourseIds = (student.courses || []).map((c) => c._id);
    setEditCourses(existingCourseIds);
    setOpenEditModal(true);
  };

  const handleSaveCourses = () => {
    if (!selectedStudent) return;

    const updatedRows = rows.map((student) => {
      if (student._id === selectedStudent._id) {
        const updatedCourses = courses.filter((c) =>
          editCourses.includes(c._id)
        );
        return { ...student, courses: updatedCourses };
      }
      return student;
    });

    setRows(updatedRows);
    setOpenEditModal(false);
  };

  return (
    <Card sx={{ p: 3 }}>
      <Grid container alignItems="center" spacing={2} mb={2}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Search"
            type="search"
            onChange={(e) => setSearch(e.target.value.toLowerCase())}
          />
        </Grid>
      </Grid>

      <Paper sx={{ width: "100%", overflow: "hidden" }}>
        <TableContainer sx={{ maxHeight: 540 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell align="center">S No.</TableCell>
                <TableCell align="center">Name</TableCell>
                <TableCell align="center">Contact</TableCell>
                <TableCell align="center">Progress</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loading
                ? Array.from({ length: rowsPerPage }).map((_, i) => (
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
                        <Skeleton width={80} />
                      </TableCell>
                      <TableCell align="center">
                        <Skeleton width={80} />
                      </TableCell>
                    </TableRow>
                  ))
                : filteredRows.length > 0
                ? filteredRows
                    .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                    .map((row, index) => (
                      <TableRow hover key={row._id}>
                        <TableCell align="center">{index + 1}</TableCell>
                        <TableCell align="center">{row.studentName}</TableCell>
                        <TableCell align="center">{row.contact}</TableCell>
                        <TableCell align="center">
                          <Typography variant="body2" color="primary">
                            View <LaunchIcon sx={{ fontSize: "1rem" }} />
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Tooltip title="View Courses">
                            <IconButton onClick={() => handleViewCourses(row)}>
                              <VisibilityIcon color="primary" />
                            </IconButton>
                          </Tooltip>
                          <Tooltip title="Edit Courses">
                            <IconButton onClick={() => handleEditCourses(row)}>
                              <EditIcon color="secondary" />
                            </IconButton>
                          </Tooltip>
                        </TableCell>
                      </TableRow>
                    ))
                : !loading && (
                    <TableRow>
                      <TableCell colSpan={5} align="center">
                        No students found
                      </TableCell>
                    </TableRow>
                  )}
            </TableBody>
          </Table>
        </TableContainer>
        {!loading && filteredRows.length > 0 && (
          <TablePagination
            rowsPerPageOptions={[10, 20, 100]}
            component="div"
            count={filteredRows.length}
            rowsPerPage={rowsPerPage}
            page={page}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
          />
        )}
      </Paper>

      {/* ===== View Courses Modal ===== */}
      <Dialog
        open={openViewModal}
        onClose={() => setOpenViewModal(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Student's Courses</DialogTitle>
        <DialogContent>
          {selectedStudentCourses.length === 0 ? (
            <Typography>No courses allotted to this student.</Typography>
          ) : (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Course Title</TableCell>
                    <TableCell>Description</TableCell>
                    <TableCell align="center">Sections</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {selectedStudentCourses.map((course) => (
                    <TableRow key={course._id}>
                      <TableCell>{course.name}</TableCell>
                      <TableCell>{course.description}</TableCell>
                      <TableCell align="center">
                        {course.sections.length}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenViewModal(false)}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* ===== Edit Courses Modal ===== */}
      <Dialog
        open={openEditModal}
        onClose={() => setOpenEditModal(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {selectedStudent?.courses?.length === 0
            ? `Add Courses for ${selectedStudent?.studentName}`
            : `Edit Courses for ${selectedStudent?.studentName}`}
        </DialogTitle>

        <DialogContent>
          <FormControl fullWidth margin="normal">
            <Typography mb={1}>Select Courses:</Typography>
            <Select
              multiple
              value={editCourses}
              onChange={(e) => setEditCourses(e.target.value)}
              renderValue={(selected) =>
                courses
                  .filter((c) => selected.includes(c._id))
                  .map((c) => c.name)
                  .join(", ")
              }
            >
              {courses.map((course) => (
                <MenuItem key={course._id} value={course._id}>
                  <ListItemIcon>
                    <Checkbox checked={editCourses.includes(course._id)} />
                  </ListItemIcon>
                  <ListItemText primary={course.name} />
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpenEditModal(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveCourses}>
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
};

export default StudentList;

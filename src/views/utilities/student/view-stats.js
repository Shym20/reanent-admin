import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Paper,
  Card,
  Chip,
  Modal,
  Fade,
  Backdrop,
  List,
  ListItem,
  ListItemText,
  Divider,
  CircularProgress,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Link, useParams } from "react-router-dom";
import LaunchIcon from "@mui/icons-material/Launch";
import MainCard from "ui-component/cards/MainCard";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import { useSelector } from "react-redux";
import User from "apis/user.api";
import toast from "react-hot-toast";
import Level from "apis/unit.api";
import Lesson from "apis/lecture.api";
import { resolveConfig } from "prettier";

const ViewStats = () => {
  const { id } = useParams();
  const { code } = useSelector((state) => state.user.paraAdmin_user_Info);
  const userApi = new User();
  const levelApi = new Level();
  const lessonApi = new Lesson();
  const [staticRows, setStaticRows] = useState([]);

  const [student, setStudent] = useState([]);
  const [sections, setSections] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [page, setPage] = useState(0);
  // inside component
  const [open, setOpen] = useState(false);
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [attemptsModalOpen, setAttemptsModalOpen] = useState(false);
  const [selectedAttempts, setSelectedAttempts] = useState([]);
  const [selectedSection, setSelectedSection] = useState("");
  const [selectedLesson, setSelectedLesson] = useState("");
  // const students = useSelector((state) => state.users.Users);
  // console.log("Stduents: ", students)

  const getUserData = useCallback(async () => {
    try {
      const response = await userApi.getUserById({ userId: id });
      // console.log("Get All Level Data: ", response);
      if (response && response?.status === 200) {
        // dispatch(updateAllUsers(response?.data?.data?.user));
        setStudent(response?.data?.data?.user);
        console.log("Student: ", student);
      }
    } catch (error) {
      toast.error("Something went wrong while fetching Levels...");
    }
  }, []);

  useEffect(() => {
    getUserData();
  }, [getUserData]);

  const getAllLevelData = useCallback(async () => {
    try {
      // setLoading(true);

      const response = await levelApi.allLevel({ adminCode: code });
      // console.log("response sections: ", response);
      // setLoading(false);

      if (response && response?.status === 200) {
        console.log("Sections: ", response?.data?.data?.sections);
        setSections(response?.data?.data?.sections);
      }
    } catch (error) {
      // setLoading(false);

      toast.error("Something went wrong while fetching Levels...");
    }
  }, []);

  useEffect(() => {
    getAllLevelData();
  }, [getAllLevelData]);

  const getAllLessonData = useCallback(async () => {
    try {
      // setLoading(true);
      const response = await lessonApi.allLesson({ adminCode: code });
      // setLoading(false);
      if (response && response?.status === 200) {
        console.log("Lessons: ", response?.data?.data?.lessons);
        setLessons(response?.data?.data?.lessons);
      }
    } catch (error) {
      // setLoading(false);
      toast.error("Something went wrong while fetching Lessons...");
    }
  }, []);

  useEffect(() => {
    getAllLessonData();
  }, [getAllLessonData]);

  const completedSections = useMemo(() => {
    if (!student?.ongoingSection?.length || !sections?.length) return [];
    return sections.filter((section) =>
      student.ongoingSection.includes(section?._id)
    );
  }, [student, sections]);

  const completedLessons = useMemo(() => {
    if (!student?.completedLessons?.length || !lessons?.length) return [];
    return lessons.filter((lesson) =>
      student.completedLessons.includes(lesson?._id)
    );
  }, [student, lessons]);

  // console.log("✅ Completed Sections:", completedSections);
  // console.log("✅ Completed Lessons:", completedLessons);

  const sectionOptions = [
    { id: 1, name: "Section A" },
    { id: 2, name: "Section B" },
  ];

  const lessonMap = {
    1: [
      { id: 101, name: "Lesson A1" },
      { id: 102, name: "Lesson A2" },
    ],
    2: [
      { id: 201, name: "Lesson B1" },
      { id: 202, name: "Lesson B2" },
    ],
  };

  const handleSectionChange = (event) => {
    const sectionId = event.target.value;
    setSelectedSection(sectionId);
    setSelectedLesson(""); // Reset lesson when section changes
  };

  const filteredLessons = useMemo(() => {
    if (!selectedSection || !lessons.length) return [];
    return completedLessons.filter(
      (lesson) => lesson?.section?._id === selectedSection
    );
  }, [lessons, selectedSection]);

  const handleLessonChange = async (event) => {
    const lessonId = event.target.value;
    setSelectedLesson(lessonId);

    if (!lessonId) return;

    try {
      const payload = {
        lessonId,
        userId: student._id,
      };
      const response = await userApi.getUserStats(payload);
      console.log("response: ", response);

      if (response?.data?.code === 200 && response?.data) {
        setStaticRows(response?.data?.data);
        // console.log("📈 Stats loaded:", response);
      } else {
        setStaticRows([]);
        toast.warning("No stats found for this lesson!");
      }
    } catch (error) {
      toast.error("Something went wrong while fetching lesson stats.");
      setStaticRows([]);
    }
  };

  // Sample modal question structure (you can replace with actual API data later)
  const handleOpen = (questionData) => {
    setActiveQuestion(questionData);
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAttemptsOpen = (attempts) => {
    setSelectedAttempts(attempts || []);
    setAttemptsModalOpen(true);
  };

  const handleAttemptsClose = () => {
    setAttemptsModalOpen(false);
  };

  // Example structure inside each row:
  // const staticRows = [
  //   {
  //     question: "Which color is the sky?",
  //     response: "Correct",
  //     time: "12s",
  //     options: [
  //       { text: "Blue", correct: true },
  //       { text: "Green", correct: false },
  //       { text: "Red", correct: false },
  //     ],
  //     attemptHistory: [{ attempt: 1, option: "Blue" }],
  //   },
  //   {
  //     question: "What sound does a dog make?",
  //     response: "Wrong",
  //     time: "9s",
  //     options: [
  //       { text: "Meow", correct: false },
  //       { text: "Bark", correct: true },
  //       { text: "Moo", correct: false },
  //     ],
  //     attemptHistory: [
  //       { attempt: 1, option: "Meow" },
  //       { attempt: 2, option: "Moo" },
  //     ],
  //   },
  //   {
  //     question: "Which fruit is yellow?",
  //     response: "Correct",
  //     time: "8s",
  //     options: [
  //       { text: "Banana", correct: true },
  //       { text: "Apple", correct: false },
  //       { text: "Grapes", correct: false },
  //     ],
  //     attemptHistory: [{ attempt: 1, option: "Banana" }],
  //   },
  //   {
  //     question: "What is 2 + 2?",
  //     response: "Correct",
  //     time: "6s",
  //     options: [
  //       { text: "3", correct: false },
  //       { text: "4", correct: true },
  //       { text: "5", correct: false },
  //     ],
  //     attemptHistory: [
  //       { attempt: 1, option: "3" },
  //       { attempt: 2, option: "4" },
  //     ],
  //   },
  //   {
  //     question: "Which one barks?",
  //     response: "Correct",
  //     time: "10s",
  //     options: [
  //       { text: "Cat", correct: false },
  //       { text: "Dog", correct: true },
  //       { text: "Cow", correct: false },
  //     ],
  //     attemptHistory: [{ attempt: 1, option: "Dog" }],
  //   },
  //   {
  //     question: "What shape has 3 sides?",
  //     response: "Correct",
  //     time: "11s",
  //     options: [
  //       { text: "Square", correct: false },
  //       { text: "Triangle", correct: true },
  //       { text: "Circle", correct: false },
  //     ],
  //     attemptHistory: [
  //       { attempt: 1, option: "Square" },
  //       { attempt: 2, option: "Triangle" },
  //     ],
  //   },
  //   {
  //     question: "What sound does a cow make?",
  //     response: "Wrong",
  //     time: "13s",
  //     options: [
  //       { text: "Baa", correct: false },
  //       { text: "Moo", correct: true },
  //       { text: "Neigh", correct: false },
  //     ],
  //     attemptHistory: [
  //       { attempt: 1, option: "Neigh" },
  //       { attempt: 2, option: "Baa" },
  //     ],
  //   },
  //   {
  //     question: "Which is a color of an apple?",
  //     response: "Correct",
  //     time: "7s",
  //     options: [
  //       { text: "Red", correct: true },
  //       { text: "Purple", correct: false },
  //       { text: "Orange", correct: false },
  //     ],
  //     attemptHistory: [{ attempt: 1, option: "Red" }],
  //   },
  // ];

  const progressData = [
    { label: "Accuracy", value: student?.analytics?.accuracy || 60 },
    { label: "Speed", value: student?.analytics?.speed  || 60},
    { label: "Focus", value: student?.analytics?.focus || 60 },
    { label: "Consistency", value: student?.analytics?.consistency  || 60 },
  ];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  return (
    <MainCard>
      {/* 👤 Student Name */}
      <Paper elevation={2} sx={{ mb: 3, p: 3 }}>
        <Typography variant="h2" fontWeight="bold" textAlign="center">
          Student: {student?.name}
        </Typography>
      </Paper>
      {/* 🔘 Circular Progress Section */}
      <Paper elevation={2} sx={{ mb: 3, p: 3 }}>
        <Grid container spacing={3}>
          {progressData.map((item, idx) => {
            const colors = ["primary", "secondary", "success", "warning"];
            const progressColor = colors[idx % colors.length];

            return (
              <Grid item xs={6} md={3} key={idx}>
                <Box
                  position="relative"
                  display="flex"
                  justifyContent="center"
                  alignItems="center"
                >
                  <CircularProgress
                    variant="determinate"
                    value={item.value}
                    size={100}
                    thickness={5}
                    color={progressColor}
                  />
                  <Box
                    position="absolute"
                    display="flex"
                    flexDirection="column"
                    alignItems="center"
                  >
                    <Typography
                      variant="h4"
                      fontWeight="bold"
                      color={progressColor}
                    >
                      {item.value}%
                    </Typography>
                  </Box>
                </Box>
                <Typography mt={2} align="center" variant="h4">
                  {item.label}
                </Typography>
              </Grid>
            );
          })}
        </Grid>
      </Paper>

      <Grid container spacing={2} marginBottom={2}>
        {/* Section Dropdown */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth>
            <InputLabel id="section-label">Select Section</InputLabel>
            <Select
              labelId="section-label"
              value={selectedSection}
              onChange={handleSectionChange}
              label="Select Section"
            >
              {completedSections.map((section) => (
                <MenuItem key={section._id} value={section._id}>
                  {section?.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>

        {/* Lesson Dropdown */}
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth disabled={!selectedSection}>
            <InputLabel id="lesson-label">Select Lesson</InputLabel>
            <Select
              labelId="lesson-label"
              value={selectedLesson}
              onChange={handleLessonChange}
              label="Select Lesson"
            >
              {filteredLessons.map((lesson) => (
                <MenuItem key={lesson._id} value={lesson._id}>
                  {lesson.title}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>

      {/* 📊 Table Section */}
      <Paper elevation={2}>
        {staticRows.length > 0 ? (
          <Card>
            <Paper sx={{ width: "100%", overflow: "hidden" }}>
              <TableContainer sx={{ maxHeight: 540 }}>
                <Table stickyHeader>
                  <TableHead>
                    <TableRow>
                      <TableCell align="center">S No.</TableCell>
                      <TableCell align="center">Question</TableCell>
                      <TableCell align="center">Response</TableCell>
                      <TableCell align="center">Response Time</TableCell>
                      <TableCell align="center">Attempts</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {staticRows
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((row, index) => (
                        <TableRow hover key={index}>
                          <TableCell align="center">{index + 1}</TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              cursor: "pointer",

                              color: "#1976d2",
                            }}
                            onClick={() => handleOpen(row)}
                          >
                            {row.question}
                          </TableCell>
                          <Modal
                            open={open}
                            onClose={handleClose}
                            closeAfterTransition
                            slots={{ backdrop: Backdrop }}
                            slotProps={{
                              backdrop: {
                                timeout: 200,
                                sx: {
                                  backgroundColor: "rgba(255, 255, 255, 0.2)", // 🥛 milky white
                                  backdropFilter: "blur(8px)", // 💧 deeper blur for distortion
                                  WebkitBackdropFilter: "blur(8px)", // 🧙‍♂️ Safari support
                                },
                              },
                            }}
                          >
                            <Fade in={open}>
                              <Box
                                sx={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: { xs: 300, sm: 420 },
                                  bgcolor: "#fff",
                                  borderRadius: 3,
                                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                                  p: 4,
                                  outline: "none",
                                }}
                              >
                                {/* ❌ Close Button */}
                                <IconButton
                                  onClick={handleClose}
                                  sx={{
                                    position: "absolute",
                                    top: 8,
                                    right: 8,
                                    color: "#999",
                                    "&:hover": { color: "#333" },
                                  }}
                                >
                                  <CloseIcon />
                                </IconButton>
                                {activeQuestion && (
                                  <>
                                    <Typography
                                      variant="h4"
                                      mb={4}
                                      fontWeight="bold"
                                      sx={{
                                        fontFamily:
                                          "'OpenDyslexic', 'Arial Rounded MT Bold', sans-serif",
                                        color: "#37474f",
                                        textAlign: "center",
                                      }}
                                    >
                                      Question: {activeQuestion.question}
                                    </Typography>

                                    <Grid container spacing={2}>
                                      {activeQuestion.options.map(
                                        (option, idx) => (
                                          <Grid item xs={12} key={idx}>
                                            <Box
                                              sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 1,
                                                bgcolor: option.correct
                                                  ? "#e8f5e9"
                                                  : "#ffebee",
                                                border: `1px solid ${
                                                  option.correct
                                                    ? "#66bb6a"
                                                    : "#ef5350"
                                                }`,
                                                px: 2,
                                                py: 1,
                                                borderRadius: "12px",
                                                fontWeight: option.correct
                                                  ? 600
                                                  : 400,
                                                color: option.correct
                                                  ? "#2e7d32"
                                                  : "#c62828",
                                                transition: "0.2s ease-in-out",
                                              }}
                                            >
                                              <span
                                                style={{
                                                  width: 10,
                                                  height: 10,
                                                  borderRadius: "50%",
                                                  backgroundColor:
                                                    option.correct
                                                      ? "#2e7d32"
                                                      : "#c62828",
                                                  display: "inline-block",
                                                }}
                                              ></span>
                                              <Typography
                                                sx={{
                                                  fontFamily:
                                                    "'OpenDyslexic', 'Segoe UI', sans-serif",
                                                  fontSize: "1rem",
                                                }}
                                              >
                                                {option.text}
                                              </Typography>
                                            </Box>
                                          </Grid>
                                        )
                                      )}
                                    </Grid>
                                  </>
                                )}
                              </Box>
                            </Fade>
                          </Modal>

                          <TableCell align="center">
                            {row.response ? (
                              <Chip
                                label={row.response}
                                color={
                                  row.response === "Correct"
                                    ? "success"
                                    : "error"
                                }
                                size="small"
                                variant="outlined"
                              />
                            ) : (
                              "-"
                            )}
                          </TableCell>
                          <TableCell align="center">{row.time}</TableCell>
                          <TableCell
                            align="center"
                            sx={{
                              cursor: "pointer",
                              color: "#1976d2",
                            }}
                            onClick={() =>
                              handleAttemptsOpen(row.attemptHistory)
                            }
                          >
                            {Array.isArray(row.attemptHistory) &&
                            row.attemptHistory.length > 0
                              ? row.attemptHistory.length
                              : "None"}
                          </TableCell>
                          <Modal
                            open={attemptsModalOpen}
                            onClose={handleAttemptsClose}
                            closeAfterTransition
                            slots={{ backdrop: Backdrop }}
                            slotProps={{
                              backdrop: {
                                timeout: 200,
                                sx: {
                                  backgroundColor: "rgba(255, 255, 255, 0.2)", // 🥛 milky white
                                  backdropFilter: "blur(8px)", // 💧 deeper blur for distortion
                                  WebkitBackdropFilter: "blur(8px)", // 🧙‍♂️ Safari support
                                },
                              },
                            }}
                          >
                            <Fade in={attemptsModalOpen}>
                              <Box
                                sx={{
                                  position: "absolute",
                                  top: "50%",
                                  left: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: { xs: 300, sm: 400 },
                                  bgcolor: "#fff",
                                  borderRadius: 3,
                                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                                  p: 3,
                                  outline: "none",
                                }}
                              >
                                <IconButton
                                  onClick={handleAttemptsClose}
                                  sx={{
                                    position: "absolute",
                                    top: 8,
                                    right: 8,
                                    color: "#999",
                                    "&:hover": { color: "#333" },
                                  }}
                                >
                                  <CloseIcon />
                                </IconButton>

                                <Typography
                                  variant="h4"
                                  fontWeight="bold"
                                  mb={4}
                                  textAlign="center"
                                >
                                  Attempt History
                                </Typography>

                                {selectedAttempts.length > 0 ? (
                                  <Table size="small">
                                    <TableHead>
                                      <TableRow>
                                        <TableCell align="center">
                                          Attempt No.
                                        </TableCell>
                                        <TableCell align="center">
                                          Chosen Option
                                        </TableCell>
                                      </TableRow>
                                    </TableHead>
                                    <TableBody>
                                      {selectedAttempts.map((item, idx) => (
                                        <TableRow key={idx}>
                                          <TableCell align="center">
                                            {item.attempt}
                                          </TableCell>
                                          <TableCell align="center">
                                            {item.option}
                                          </TableCell>
                                        </TableRow>
                                      ))}
                                    </TableBody>
                                  </Table>
                                ) : (
                                  <Typography variant="body2" align="center">
                                    No attempt history available.
                                  </Typography>
                                )}
                              </Box>
                            </Fade>
                          </Modal>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
              <TablePagination
                rowsPerPageOptions={[10, 20, 100]}
                component="div"
                count={staticRows.length}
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
            <Typography variant="body1" color="textSecondary">
              No Activities Completed...
            </Typography>
          </Grid>
        )}
      </Paper>
    </MainCard>
  );
};

export default ViewStats;

import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainCard from "ui-component/cards/MainCard";
import {
  Card,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Box,
  Select,
  MenuItem,
  Typography,
  FormHelperText,
  FormControl,
  RadioGroup,
  Radio,
} from "@mui/material";
import { toast } from "react-hot-toast";
import QuizApi from "apis/quiz.api";
import UnitApi from "apis/unit.api";
import CourseApi from "apis/property.api";

const AddQuiz = () => {
  const { id } = useParams();
  const quizApi = new QuizApi();
  const unitApi = new UnitApi();
  const courseApi = new CourseApi();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    courseId: "",
    unitId: "",
    isActive: true,
    questions: [
      {
        text: "",
        options: ["", "", "", ""],
        correctOption: 0,
      },
    ],
  });

  const [courses, setCourses] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all courses for dropdown
  const getCourses = useCallback(async () => {
    try {
      const res = await courseApi.allCourses();
      if (res?.status === 200) setCourses(res.data.data?.courses || []);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  }, []);

  const getUnits = useCallback(async () => {
    try {
      const res = await unitApi.allUnit();
      if (res?.status === 200) setUnits(res.data.data || []);
    } catch (error) {
      console.error("Error fetching units:", error);
    }
  }, []);

  // Fetch quiz if editing
  const getQuizById = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const res = await quizApi.quizById(id);
      setLoading(false);

      if (res?.status === 200) {
        setFormData(res.data.data);
      } else {
        toast.error("Failed to fetch quiz data");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching quiz:", error);
      toast.error("Something went wrong while fetching quiz");
    }
  }, [id]);

  useEffect(() => {
    getCourses();
    getUnits();
    getQuizById();
  }, [getUnits, getQuizById]);

  // Form handlers
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleActive = (e) => {
    setFormData((prev) => ({ ...prev, isActive: e.target.checked }));
  };

  const handleQuestionChange = (index, field, value) => {
    const updated = [...formData.questions];
    updated[index][field] = value;
    setFormData({ ...formData, questions: updated });
  };

  const handleOptionChange = (qIndex, oIndex, value) => {
    const updated = [...formData.questions];
    updated[qIndex].options[oIndex] = value;
    setFormData({ ...formData, questions: updated });
  };

  const handleCorrectOptionChange = (qIndex, value) => {
    const updated = [...formData.questions];
    updated[qIndex].correctOption = parseInt(value, 10);
    setFormData({ ...formData, questions: updated });
  };

  const addQuestion = () => {
    if (formData.questions.length >= 10) {
      toast.error("You can add a maximum of 10 questions");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      questions: [
        ...prev.questions,
        { text: "", options: ["", "", "", ""], correctOption: 0 },
      ],
    }));
  };

  const removeQuestion = (index) => {
    const updated = [...formData.questions];
    updated.splice(index, 1);
    setFormData({ ...formData, questions: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      let response;

      if (id) {
        response = await quizApi.editQuiz({ quizId: id, formData });
      } else {
        response = await quizApi.addQuiz(formData);
      }

      setLoading(false);

      if (response?.status === 200) {
        toast.success(`Quiz ${id ? "updated" : "added"} successfully!`);
        navigate("/quiz-list");
      } else {
        toast.error("Failed to save quiz");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error saving quiz:", error);
      toast.error("Something went wrong while saving quiz");
    }
  };

  return (
    <MainCard>
      <Card sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Quiz Name */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Quiz Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Grid>

            {/* Description */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                multiline
                rows={3}
                required
              />
            </Grid>

            {/* Course Dropdown */}
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  Select Course
                </Typography>
                <Select
                  name="courseId"
                  value={formData.courseId}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select Course</em>
                  </MenuItem>
                  {courses.map((course) => (
                    <MenuItem key={course._id} value={course._id}>
                      {course.title}
                    </MenuItem>
                  ))}
                </Select>
                {!formData.courseId && (
                  <FormHelperText>Please select a course</FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* Unit Dropdown */}
            <Grid item xs={12}>
              <FormControl fullWidth required>
                <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
                  Select Unit
                </Typography>
                <Select
                  name="unitId"
                  value={formData.unitId}
                  onChange={handleChange}
                  displayEmpty
                >
                  <MenuItem value="">
                    <em>Select Unit</em>
                  </MenuItem>
                  {units.map((unit) => (
                    <MenuItem key={unit._id} value={unit._id}>
                      {unit.title}
                    </MenuItem>
                  ))}
                </Select>
                {!formData.unitId && (
                  <FormHelperText>Please select a unit</FormHelperText>
                )}
              </FormControl>
            </Grid>

            {/* Questions */}
            <Grid item xs={12}>
              <Typography variant="h6" sx={{ mb: 1 }}>
                Questions ({formData.questions.length}/10)
              </Typography>

              {formData.questions.map((q, qIndex) => (
                <Box
                  key={qIndex}
                  sx={{
                    mb: 3,
                    p: 2,
                    border: "1px solid #ddd",
                    borderRadius: 2,
                  }}
                >
                  <Box
                    display="flex"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography variant="subtitle1">
                      Question {qIndex + 1}
                    </Typography>
                    {formData.questions.length > 1 && (
                      <Button
                        color="error"
                        size="small"
                        onClick={() => removeQuestion(qIndex)}
                      >
                        Remove
                      </Button>
                    )}
                  </Box>

                  {/* Question text */}
                  <TextField
                    fullWidth
                    label="Question Text"
                    value={q.text}
                    onChange={(e) =>
                      handleQuestionChange(qIndex, "text", e.target.value)
                    }
                    sx={{ mt: 2 }}
                    required
                  />

                  {/* Options */}
                  <Typography variant="subtitle2" sx={{ mt: 2 }}>
                    Options
                  </Typography>
                  <RadioGroup
                    name={`correctOption-${qIndex}`}
                    value={q.correctOption}
                    onChange={(e) =>
                      handleCorrectOptionChange(qIndex, e.target.value)
                    }
                  >
                    {q.options.map((opt, oIndex) => (
                      <Box key={oIndex} display="flex" alignItems="center" gap={2} mb={1}>
                        <Radio value={oIndex} />
                        <TextField
                          label={`Option ${oIndex + 1}`}
                          value={opt}
                          onChange={(e) =>
                            handleOptionChange(qIndex, oIndex, e.target.value)
                          }
                          fullWidth
                          required
                        />
                      </Box>
                    ))}
                  </RadioGroup>
                </Box>
              ))}

              {/* Add Question */}
              <Button
                variant="outlined"
                onClick={addQuestion}
                disabled={formData.questions.length >= 10}
              >
                Add Question
              </Button>
            </Grid>

            {/* isActive only in edit mode */}
            {id && (
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={formData.isActive}
                      onChange={handleToggleActive}
                      color="primary"
                    />
                  }
                  label="Active"
                />
              </Grid>
            )}

            {/* Submit */}
            <Grid item xs={12}>
              <Box display="flex" justifyContent="flex-end">
                <Button type="submit" variant="contained" color="primary" disabled={loading}>
                  {loading ? "Saving..." : id ? "Update Quiz" : "Add Quiz"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Card>
    </MainCard>
  );
};

export default AddQuiz;

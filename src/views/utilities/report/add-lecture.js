// import React, { useState, useEffect } from "react";
// import MainCard from "ui-component/cards/MainCard";
// import InputLabel from "ui-component/extended/Form/InputLabel";
// import { useNavigate, useParams } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import {
//   Button,
//   Grid,
//   Stack,
//   TextField,
//   MenuItem,
//   Select,
//   FormControl,
//   Card,
// } from "@mui/material";
// import LectureApi from "apis/lecture.api";
// import { useSelector } from "react-redux";
// import UnitApi from "apis/unit.api";

// function AddLecture() {
//   const lectureApi = new LectureApi();
//    const unitApi = new UnitApi();
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [formData, setFormData] = useState({
//     title: "",
//     sectionId: "",
//     description: "",
//     order: "",
//     lessonId: "",
//     status: "", // Only for update
//     instructionLanguage1: "",
//     instructionLanguage2: "",
//   });
//   const [errors, setErrors] = useState({});

//   // Fetch components on load
//   useEffect(() => {
//     const fetchComponents = async () => {
//       try {
//         const response = await unitApi.allUnit();
//         if (response?.status === 200) {
//           setLevels(response.data.data);
//         }
//       } catch (error) {
//         console.error("Error fetching components:", error);
//       }
//     };

//     fetchComponents();
//   }, []);

//   useEffect(() => {
//     if (id) {
//       const fetchLessonData = async () => {
//         try {
//           const response = await lectureApi.lectureById({ lectureId: id });
//           const data = response?.data?.data?.lesson;

//           if (data) {
//             setFormData({
//               sectionId: data.section || "",
//               title: data.title || "",
//               description: data.description || "",
//               order: data.order?.toString() || "", // Convert to string for input compatibility
//               status: data.status || "true",
//               lessonId: id,
//               instructionLanguage1: data?.instructionLanguage1 || "",
//               instructionLanguage2: data?.instructionLanguage2 || "",
//             });
//           }
//         } catch (error) {
//           toast.error(
//             error.response?.data?.message || "Failed to fetch Lesson."
//           );
//         }
//       };
//       fetchLessonData();
//     }
//   }, [id]);

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));

//     if (errors[name]) {
//       setErrors((prev) => ({ ...prev, [name]: "" }));
//     }
//   };

//   // Validate form
//   const validateForm = () => {
//     const newErrors = {};

//     if (!formData.sectionId) {
//       newErrors.sectionId = "Section is required";
//     }

//     if (!formData.title.trim()) {
//       newErrors.title = "Lesson Title is required";
//     }

//     if (!formData.instructionLanguage1.trim()) {
//       newErrors.instructionLanguage1 = "English Instruction is required";
//     }

//     if (!formData.instructionLanguage2.trim()) {
//       newErrors.instructionLanguage2 =
//         "Your Language's Instruction is required";
//     }

//     if (!formData.order.toString().trim()) {
//       newErrors.order = "Order is required and must be a number";
//     }

//     if (id && !formData.status) {
//       newErrors.status = "Status is required";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle form submit
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;

//     const payload = {
//       title: formData.title,
//       sectionId: formData.sectionId,
//       description: formData.description,
//       order: Number(formData.order),
//       instructionLanguage1: formData.instructionLanguage1,
//       instructionLanguage2: formData.instructionLanguage2,
//     };

//     try {
//       let response;
//       if (id) {
//         payload.status = formData.status;
//         payload.lessonId = formData.lessonId;
//         response = await lectureApi.editLesson(payload);
//       } else {
//         response = await lectureApi.addLecture(payload);
//       }

//       if (response?.status === 200) {
//         toast.success(
//           id ? "Lesson updated successfully!" : "Lesson added successfully!"
//         );
//         navigate("/lesson-list", { replace: true });
//       } else {
//         toast.error(response?.data?.message || "Something went wrong!");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to save lesson.");
//     }
//   };

//   return (
//     <>
//       {/* Component Selector */}
//       <Card sx={{ p: 2, mb: 2 }}>
//         <TextField
//           fullWidth
//           select
//           label="Select Level"
//           name="sectionId"
//           value={formData.sectionId}
//           onChange={handleChange}
//           error={!!errors.sectionId}
//           helperText={errors.sectionId}
//         >
//           {levels.map((component) => (
//             <MenuItem key={component._id} value={component._id}>
//               {component.title}
//             </MenuItem>
//           ))}
//         </TextField>
//       </Card>

//       {/* Only show rest of the form if a component is selected */}
//       {formData.sectionId && (
//         <MainCard>
//           <form onSubmit={handleSubmit}>
//             <Grid container spacing={2}>
//               <Grid item xs={12}>
//                 <Stack>
//                   <InputLabel required>Lesson Title</InputLabel>
//                   <TextField
//                     fullWidth
//                     name="title"
//                     value={formData.title}
//                     onChange={handleChange}
//                     error={!!errors.title}
//                     helperText={errors.title}
//                   />
//                 </Stack>
//                 {/* Description - Not Mandatory */}
//                 <Stack marginTop={1}>
//                   <InputLabel>Description</InputLabel>
//                   <TextField
//                     fullWidth
//                     name="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     multiline
//                     rows={3}
//                   />
//                 </Stack>

//                 {/* Order - Mandatory */}
//                 <Stack marginTop={1}>
//                   <InputLabel required>Order</InputLabel>
//                   <TextField
//                     fullWidth
//                     type="number"
//                     name="order"
//                     value={formData.order}
//                     onChange={handleChange}
//                     error={!!errors.order}
//                     helperText={errors.order}
//                   />
//                 </Stack>

//                 {/* English Instruction */}
//                 <Stack marginTop={1}>
//                   <InputLabel required>English Instruction</InputLabel>
//                   <TextField
//                     fullWidth
//                     name="instructionLanguage1"
//                     value={formData.instructionLanguage1}
//                     onChange={(e) => {
//                       const value = e.target.value;
//                       // Allow only English letters (a-z, A-Z), punctuation, and spaces
//                       if (
//                         /^[a-zA-Z\s.,!?;:'"()\-\[\]{}&@#$%^*+=_/\\|<>~`]*$/.test(
//                           value
//                         )
//                       ) {
//                         handleChange(e);
//                       }
//                     }}
//                     error={!!errors.instructionLanguage1}
//                     helperText={errors.instructionLanguage1}
//                     multiline
//                     rows={3}
//                   />
//                 </Stack>

//                 {/* Your Language's Instruction */}
//                 <Stack marginTop={1}>
//                   <InputLabel required>Your Language's Instruction</InputLabel>
//                   <TextField
//                     fullWidth
//                     name="instructionLanguage2"
//                     value={formData.instructionLanguage2}
//                     onChange={handleChange}
//                     error={!!errors.instructionLanguage2}
//                     helperText={errors.instructionLanguage2}
//                     multiline
//                     rows={3}
//                   />
//                 </Stack>
//               </Grid>

//               {/* 🟢 Show status only in update mode */}
//               {id && (
//                 <Grid item xs={12}>
//                   <Stack>
//                     <InputLabel required>Status</InputLabel>
//                     <FormControl fullWidth>
//                       <Select
//                         name="status"
//                         value={formData.status}
//                         onChange={handleChange}
//                         error={!!errors.status}
//                       >
//                         <MenuItem value="true">Active</MenuItem>
//                         <MenuItem value="false">Inactive</MenuItem>
//                       </Select>
//                     </FormControl>
//                     {errors.status && (
//                       <p style={{ color: "red" }}>{errors.status}</p>
//                     )}
//                   </Stack>
//                 </Grid>
//               )}

//               <Grid item xs={12}>
//                 <center>
//                   <Button variant="contained" type="submit">
//                     {id ? "Update Lesson" : "Add Lesson"}
//                   </Button>
//                 </center>
//               </Grid>
//             </Grid>
//           </form>
//         </MainCard>
//       )}
//     </>
//   );
// }

// export default AddLecture;

import React, { useState, useEffect } from "react";
import MainCard from "ui-component/cards/MainCard";
import InputLabel from "ui-component/extended/Form/InputLabel";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  Button,
  Grid,
  Stack,
  TextField,
  MenuItem,
  Select,
  FormControl,
  Typography,
  IconButton,
  Paper,
} from "@mui/material";
import { AddCircleOutline, RemoveCircleOutline } from "@mui/icons-material";
import { useSelector } from "react-redux";
import LectureApi from "apis/lecture.api";
import UnitApi from "apis/unit.api";
import UploadApi from "apis/upload.api";
import { Box } from "@mui/system";

export default function AddLecture() {
  const navigate = useNavigate();
  const { id } = useParams();
  const lectureApi = new LectureApi();
  const uploadApi = new UploadApi();
  const unitApi = new UnitApi();

  const [units, setUnits] = useState([]);
  const [formData, setFormData] = useState({
    unitId: "",
    title: "",
    description: "",
    videoUrl: "",
    duration: "",
    order: "",
    visibility: "draft",
    resources: [""],
  });
  const [errors, setErrors] = useState({});

  // 🧭 Fetch Units for dropdown
  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const response = await unitApi.allUnit();
        if (response?.status === 200) {
          setUnits(response.data.data || []);
        }
      } catch (error) {
        toast.error("Failed to fetch units");
      }
    };
    fetchUnits();
  }, []);

  // Fetch Lecture Data for Edit Mode
  useEffect(() => {
    if (id) {
      const fetchLecture = async () => {
        try {
          const response = await lectureApi.lectureById({ lectureId: id });
          const data = response?.data?.data;
          if (data) {
            setFormData({
              unitId: data.unitId || "",
              title: data.title || "",
              description: data.description || "",
              videoUrl: data.videoUrl || "",
              duration: data.duration?.toString() || "",
              order: data.order?.toString() || "",
              visibility: data.visibility || "draft",
              resources: data.resources?.map((r) => r.fileUrl) || [""],
            });
          }
        } catch (error) {
          toast.error("Failed to fetch lecture details");
        }
      };
      fetchLecture();
    }
  }, [id]);

  // 🧠 Handle Input Changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleVideoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const validFormats = ["video/mp4", "video/mkv", "video/avi"];
    if (!validFormats.includes(file.type)) {
      toast.error("Please upload a valid video file (mp4, mkv, avi)");
      return;
    }

    try {
      toast.loading("Uploading video...", { id: "video-upload" });

      // Upload video
      const response = await uploadApi.upload({
        folderName: "lecture",
        file,
      });

      const url = response?.data?.data;
      if (!url) {
        toast.error("Failed to upload video", { id: "video-upload" });
        return;
      }

      // Create a hidden video element to load metadata
      const video = document.createElement("video");
      video.src = url;
      video.preload = "metadata";

      video.onloadedmetadata = () => {
        window.URL.revokeObjectURL(video.src);

        // Convert seconds → hh:mm:ss
        const totalSeconds = Math.floor(video.duration);
        // const hours = Math.floor(totalSeconds / 3600);
        // const minutes = Math.floor((totalSeconds % 3600) / 60);
        // const seconds = totalSeconds % 60;

        // const formattedDuration = [
        //   hours > 0 ? `${hours}` : "",
        //   minutes > 0 ? `${minutes}` : "",
        //   seconds > 0 ? `${seconds}` : "",
        // ]
        //   .join(" ")
        //   .trim();

        setFormData((prev) => ({
          ...prev,
          videoUrl: url,
          duration: totalSeconds,
        }));

        toast.success("Video uploaded successfully!", { id: "video-upload" });
      };
    } catch (error) {
      console.error("Error uploading video:", error);
      toast.error("Video upload failed!", { id: "video-upload" });
    }
  };

  // Resource Add/Remove
  const handleResourceChange = (index, value) => {
    const updated = [...formData.resources];
    updated[index] = value;
    setFormData((prev) => ({ ...prev, resources: updated }));
  };

  const handleResourceUpload = async (index, file) => {
    if (!file) return;

    const validFormats = [
      "application/pdf",
      "image/png",
      "image/jpeg",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ];

    if (!validFormats.includes(file.type)) {
      toast.error("Invalid file type. Allowed: PDF, PNG, JPG, PPT");
      return;
    }

    try {
      toast.loading("Uploading resource...", { id: `resource-${index}` });
      const response = await uploadApi.upload({
        folderName: "resources",
        file,
      });
      const url = response?.data?.data;

      if (url) {
        handleResourceChange(index, url); // <-- just put URL in the array
        toast.success("Resource uploaded!", { id: `resource-${index}` });
      } else {
        toast.error("Failed to upload resource", { id: `resource-${index}` });
      }
    } catch (error) {
      console.error(error);
      toast.error("Upload failed", { id: `resource-${index}` });
    }
  };

  const addResource = () => {
    setFormData((prev) => ({ ...prev, resources: [...prev.resources, ""] }));
  };

  const removeResource = (index) => {
    const updated = formData.resources.filter((_, i) => i !== index);
    setFormData((prev) => ({ ...prev, resources: updated }));
  };

  // ✅ Validation
  const validateForm = () => {
    const newErrors = {};
    if (!formData.unitId) newErrors.unitId = "Unit is required";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.videoUrl.trim()) newErrors.videoUrl = "Video URL is required";
    if (!formData.order.toString().trim())
      newErrors.order = "Order is required";
    if (!formData.duration.toString().trim())
      newErrors.duration = "Duration is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // 🧾 Submit Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const payload = {
      unitId: formData.unitId,
      title: formData.title,
      description: formData.description,
      videoUrl: formData.videoUrl,
      order: Number(formData.order),
      duration: formData.duration,
      visibility: formData.visibility,
      resources: formData.resources
        .filter((r) => r.trim() !== "")
        .map((url) => ({
          fileUrl: url,
          title: url.split("/").pop(),
          type: url.endsWith(".pdf")
            ? "pdf"
            : url.endsWith(".jpg") || url.endsWith(".png")
            ? "image"
            : "note",
        })),
    };

    try {
      let response;
      if (id) {
        payload.lectureId = id;
        response = await lectureApi.editLecture(payload);
      } else {
        response = await lectureApi.addLecture(payload);
      }

      if (response?.status === 200) {
        toast.success(
          id ? "Lecture updated successfully!" : "Lecture added successfully!"
        );
        navigate("/lecture-list", { replace: true });
      } else {
        toast.error(response?.data?.message || "Something went wrong!");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to save lecture.");
    }
  };

  return (
    <MainCard>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={3}>
          {/* 🧭 Unit Selector */}
          <Grid item xs={12}>
            <Stack spacing={1.5}>
              <InputLabel required>Select Unit</InputLabel>
              <TextField
                select
                fullWidth
                name="unitId"
                value={formData.unitId}
                onChange={handleChange}
                error={!!errors.unitId}
                helperText={errors.unitId}
                placeholder="Choose a unit"
              >
                {units.map((unit) => (
                  <MenuItem key={unit._id} value={unit._id}>
                    {unit.title}
                  </MenuItem>
                ))}
              </TextField>
            </Stack>
          </Grid>

          {/* 🎓 Title */}
          <Grid item xs={12}>
            <Stack spacing={1.5}>
              <InputLabel required>Lecture Title</InputLabel>
              <TextField
                fullWidth
                name="title"
                placeholder="Enter lecture title"
                value={formData.title}
                onChange={handleChange}
                error={!!errors.title}
                helperText={errors.title}
              />
            </Stack>
          </Grid>

          {/* 📝 Description */}
          <Grid item xs={12}>
            <Stack spacing={1.5}>
              <InputLabel>Description</InputLabel>
              <TextField
                fullWidth
                multiline
                rows={3}
                name="description"
                placeholder="Write a short description"
                value={formData.description}
                onChange={handleChange}
              />
            </Stack>
          </Grid>

          {/* 🎥 Video Upload */}
          <Grid item xs={12}>
            <Stack spacing={1.5}>
              <InputLabel required>Lecture Video</InputLabel>
              <Box
                display="flex"
                alignItems="center"
                justifyContent="space-between"
                p={2}
                border="1px dashed rgba(0,0,0,0.2)"
                borderRadius={2}
              >
                <Button
                  variant="outlined"
                  component="label"
                  startIcon={<i className="ri-upload-cloud-line" />}
                  sx={{ textTransform: "none" }}
                >
                  {formData.videoUrl ? "Change Video" : "Upload Video"}
                  <input
                    type="file"
                    hidden
                    accept="video/*"
                    onChange={handleVideoUpload}
                  />
                </Button>

                {formData.videoUrl && (
                  <Typography variant="body2" color="primary">
                    <a
                      href={formData.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        textDecoration: "none",
                        color: "#1976d2",
                        fontWeight: 500,
                      }}
                    >
                      View Video 🔗
                    </a>
                  </Typography>
                )}
              </Box>
              {errors.videoUrl && (
                <Typography variant="caption" color="error">
                  {errors.videoUrl}
                </Typography>
              )}
            </Stack>
          </Grid>

          {/* ⏱ Duration */}
          <Grid item xs={12} sm={6}>
            <Stack spacing={1.5}>
              <InputLabel required>Duration</InputLabel>
              <TextField
                disabled
                fullWidth
                placeholder="Upload a video to auto-detect duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                error={!!errors.duration}
                helperText={errors.duration}
              />
            </Stack>
          </Grid>

          {/* 🔢 Order */}
          <Grid item xs={12} sm={6}>
            <Stack spacing={1.5}>
              <InputLabel required>Order</InputLabel>
              <TextField
                fullWidth
                type="number"
                name="order"
                placeholder="Lecture order in unit"
                value={formData.order}
                onChange={handleChange}
                error={!!errors.order}
                helperText={errors.order}
              />
            </Stack>
          </Grid>

          {/* 🌐 Visibility */}
          <Grid item xs={12} sm={6}>
            <Stack spacing={1.5}>
              <InputLabel required>Visibility</InputLabel>
              <FormControl fullWidth error={!!errors.visibility}>
                <Select
                  name="visibility"
                  value={formData.visibility}
                  onChange={handleChange}
                >
                  <MenuItem value="published">Published</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                  <MenuItem value="archived">Archived</MenuItem>
                </Select>
              </FormControl>
              {errors.visibility && (
                <Typography variant="caption" color="error">
                  {errors.visibility}
                </Typography>
              )}
            </Stack>
          </Grid>

          {/* Resources */}
          <Grid item xs={12}>
            <Stack spacing={2}>
              <InputLabel>Resources (Upload Files)</InputLabel>

              {formData.resources.map((res, index) => (
                <Paper
                  key={index}
                  variant="outlined"
                  sx={{
                    p: 1.5,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderRadius: 2,
                    gap: 1,
                  }}
                >
                  {/* File URL / input */}
                  <TextField
                    fullWidth
                    size="small"
                    value={res}
                    onChange={(e) =>
                      handleResourceChange(index, e.target.value)
                    }
                    placeholder="https://example.com/resource.pdf"
                  />

                  {/* Upload / Change Button */}
                  <Button
                    variant="outlined"
                    component="label"
                    sx={{ textTransform: "none", minWidth: 120 }}
                  >
                    {res ? "Change File" : "Upload File"}
                    <input
                      type="file"
                      hidden
                      onChange={(e) =>
                        handleResourceUpload(index, e.target.files[0])
                      }
                    />
                  </Button>

                  {/* View File Link */}
                  {res && (
                    <Button
                      variant="text"
                      color="primary"
                      href={res}
                      target="_blank"
                      sx={{ minWidth: 80 }}
                    >
                      View
                    </Button>
                  )}

                  {/* Remove Button */}
                  {formData.resources.length > 1 && (
                    <IconButton
                      color="error"
                      onClick={() => removeResource(index)}
                      size="small"
                    >
                      <RemoveCircleOutline />
                    </IconButton>
                  )}
                </Paper>
              ))}

              {/* Add Resource Button */}
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddCircleOutline />}
                onClick={addResource}
                sx={{ alignSelf: "flex-start" }}
              >
                Add Resource
              </Button>
            </Stack>
          </Grid>

          {/* 🚀 Submit Button */}
          <Grid item xs={12}>
            <Box textAlign="center" mt={2}>
              <Button
                variant="contained"
                type="submit"
                size="large"
                sx={{
                  px: 5,
                  py: 1.5,
                  borderRadius: 2,
                  fontWeight: 600,
                  textTransform: "none",
                }}
              >
                {id ? "Update Lecture" : "Add Lecture"}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </form>
    </MainCard>
  );
}

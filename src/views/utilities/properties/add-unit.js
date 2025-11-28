// import React, { useState, useEffect } from "react";
// import MainCard from "ui-component/cards/MainCard";
// import InputLabel from "ui-component/extended/Form/InputLabel";
// import { gridSpacing } from "store/constant";
// import { useNavigate, useParams } from "react-router-dom";
// import {
//   Button,
//   Grid,
//   Stack,
//   TextField,
//   MenuItem,
//   Select,
//   FormControl,
// } from "@mui/material";
// import UnitApi from "apis/unit.api";
// import { toast } from "react-hot-toast";
// import { useSelector } from "react-redux";

// function AddUnit() {
//   const unitApi = new UnitApi();
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [formData, setFormData] = useState({
//     title: "",
//     description: "",
//     order: "",
//     status: "", // Used only for updates
//   });

//   const [errors, setErrors] = useState({});
//   useEffect(() => {
//     if (id) {
//       const fetchLevelData = async () => {
//         try {
//           const response = await unitApi.unitById({ unitId: id });
//           if (response?.data?.data?.section) {
//             const data = response?.data?.data?.section;
//             setFormData({
//               title: data.title || "",
//               description: data.description || "",
//               order: data.order?.toString() || "", // Convert to string for input compatibility
//               status: data.status || "true",
//             });
//           }
//         } catch (error) {
//           toast.error(
//             error.response?.data?.message || "Failed to fetch Section."
//           );
//         }
//       };
//       fetchLevelData();
//     }
//   }, [id]);

//   // Validate form fields
//   const validateForm = () => {
//     let newErrors = {};

//     if (!formData.title.trim()) {
//       newErrors.title = "Section title is required";
//     }

//     if (!formData.order.toString().trim()) {
//       newErrors.order = "Order is required";
//     }

//     if (id && !formData.status) {
//       newErrors.status = "Status is required";
//     }

//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   // Handle input change
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));

//     if (errors[name]) {
//       setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
//     }
//   };

//   // Handle form submission
//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     if (!validateForm()) {
//       toast.error("Please fix the errors before submitting.");
//       return;
//     }

//     try {
//       let response;
//       const payload = {
//         title: formData.title,
//         description: formData.description,
//         order: Number(formData.order), // Ensure order is sent as number

//       };

//       if (id) {
//         payload.status = formData.status;
//         payload.sectionId = id;
//         response = await unitApi.editLevel(payload);
//       } else {
//         response = await unitApi.addLevel(payload);
//       }

//       if (response?.status === 200) {
//         toast.success(
//           id ? "Section updated successfully!" : "Section added successfully!"
//         );
//         navigate("/section-list", { replace: true });
//       } else {
//         toast.error(response?.data?.message || "Something went wrong!");
//       }
//     } catch (error) {
//       toast.error(error.response?.data?.message || "Failed to save Level.");
//     }
//   };

//   return (
//     <MainCard>
//       <form onSubmit={handleSubmit}>
//         <Grid container spacing={gridSpacing}>
//           <Grid item xs={12}>
//             <Stack spacing={2}>
//               {/* Level title */}
//               <Stack>
//                 <InputLabel required>Section title</InputLabel>
//                 <TextField
//                   fullWidth
//                   name="title"
//                   value={formData.title}
//                   onChange={handleChange}
//                   error={!!errors.title}
//                   helperText={errors.title}
//                 />
//               </Stack>

//               {/* Description - Not Mandatory */}
//               <Stack>
//                 <InputLabel>Description</InputLabel>
//                 <TextField
//                   fullWidth
//                   name="description"
//                   value={formData.description}
//                   onChange={handleChange}
//                   multiline
//                   rows={3}
//                 />
//               </Stack>

//               {/* Order - Mandatory */}
//               <Stack>
//                 <InputLabel required>Order</InputLabel>
//                 <TextField
//                   fullWidth
//                   type="number"
//                   name="order"
//                   value={formData.order}
//                   onChange={handleChange}
//                   error={!!errors.order}
//                   helperText={errors.order}
//                 />
//               </Stack>
//             </Stack>
//           </Grid>

//           {/* Status Dropdown - Visible only in Update Mode */}
//           {id && (
//             <Grid item xs={12}>
//               <Stack>
//                 <InputLabel required>Status</InputLabel>
//                 <FormControl fullWidth>
//                   <Select
//                     name="status"
//                     value={formData.status}
//                     onChange={handleChange}
//                     error={!!errors.status}
//                   >
//                     <MenuItem value="true">Active</MenuItem>
//                     <MenuItem value="false">Inactive</MenuItem>
//                   </Select>
//                 </FormControl>
//                 {errors.status && (
//                   <p style={{ color: "red" }}>{errors.status}</p>
//                 )}
//               </Stack>
//             </Grid>
//           )}

//           <Grid item xs={12}>
//             <center>
//               <Button variant="contained" type="submit">
//                 {id ? "Update Section" : "Add Section"}
//               </Button>
//             </center>
//           </Grid>
//         </Grid>
//       </form>
//     </MainCard>
//   );
// }

// export default AddUnit;

import React, { useState, useEffect } from "react";
import MainCard from "ui-component/cards/MainCard";
import InputLabel from "ui-component/extended/Form/InputLabel";
import { gridSpacing } from "store/constant";
import { useNavigate, useParams } from "react-router-dom";
import {
  Button,
  Grid,
  Stack,
  TextField,
  MenuItem,
  Select,
  FormControl,
  FormHelperText,
} from "@mui/material";
import UnitApi from "apis/unit.api";
import CourseApi from "apis/property.api"; // 👈 new import
import { toast } from "react-hot-toast";

function AddUnit() {
  const unitApi = new UnitApi();
  const courseApi = new CourseApi(); // 👈 instantiate course API
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    courseId: "",
    title: "",
    description: "",
    order: "",
    isPublished: false,
  });

  const [courses, setCourses] = useState([]);
  const [errors, setErrors] = useState({});

  // Fetch available courses
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await courseApi.allCourses(); // adapt to your actual method name
        const courseList = response?.data?.data?.courses || [];
        setCourses(courseList);
      } catch (err) {
        console.error(err);
        toast.error("Failed to fetch courses");
      }
    };
    fetchCourses();
  }, []);

  // Fetch unit details when editing
  useEffect(() => {
    if (id) {
      const fetchUnit = async () => {
        try {
          const response = await unitApi.unitById({ unitId: id });
          console.log("Response: ", response);
          const data = response?.data?.data || {};
          if (data) {
            setFormData({
              courseId: data.courseId || "",
              title: data.title || "",
              description: data.description || "",
              order: data.order?.toString() || "",
              isPublished: data.isPublished ?? false,
            });
          } else {
            toast.error("Unit not found");
          }
        } catch (error) {
          console.error(error);
          toast.error("Failed to fetch unit details");
        }
      };
      fetchUnit();
    }
  }, [id]);

  // Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.courseId) newErrors.courseId = "Course is required";
    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.order.toString().trim())
      newErrors.order = "Order is required";
    if (formData.isPublished === undefined || formData.isPublished === null)
      newErrors.isPublished = "Visibility is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  // Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return toast.error("Please fix form errors first");

    try {
      const payload = {
        ...formData,
        order: Number(formData.order),
      };

      let response;
      if (id) {
        payload.unitId = id;
        response = await unitApi.editUnit(payload);
      } else {
        response = await unitApi.addUnit(payload);
      }

      if (response?.status === 200) {
        toast.success(
          id ? "Unit updated successfully!" : "Unit added successfully!"
        );
        navigate("/unit-list", { replace: true });
      } else {
        toast.error(response?.data?.message || "Something went wrong!");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to save unit.");
    }
  };

  return (
    <MainCard>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12}>
            <Stack spacing={2}>
              {/* Course Selection */}
              <Stack>
                <InputLabel required>Course</InputLabel>
                <FormControl fullWidth error={!!errors.courseId}>
                  <Select
                    name="courseId"
                    value={formData.courseId}
                    onChange={handleChange}
                  >
                    {courses.map((course) => (
                      <MenuItem key={course._id} value={course._id}>
                        {course.title}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.courseId && (
                    <FormHelperText error>{errors.courseId}</FormHelperText>
                  )}
                </FormControl>
              </Stack>

              {/* Title */}
              <Stack>
                <InputLabel required>Unit Title</InputLabel>
                <TextField
                  fullWidth
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  error={!!errors.title}
                  helperText={errors.title}
                />
              </Stack>

              {/* Description */}
              <Stack>
                <InputLabel>Description</InputLabel>
                <TextField
                  fullWidth
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  multiline
                  rows={3}
                />
              </Stack>

              {/* Order */}
              <Stack>
                <InputLabel required>Order</InputLabel>
                <TextField
                  fullWidth
                  type="number"
                  name="order"
                  value={formData.order}
                  onChange={handleChange}
                  error={!!errors.order}
                  helperText={errors.order}
                />
              </Stack>

              {/* Visibility */}
              <Stack>
                <InputLabel required>Visibility</InputLabel>
                <FormControl fullWidth error={!!errors.isPublished}>
                  <Select
                    name="isPublished"
                    value={formData.isPublished}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        isPublished: e.target.value === "true",
                      })
                    }
                  >
                    <MenuItem value="true">Public</MenuItem>
                    <MenuItem value="false">Private</MenuItem>
                  </Select>
                  {errors.isPublished && (
                    <FormHelperText error>{errors.isPublished}</FormHelperText>
                  )}
                </FormControl>
              </Stack>
            </Stack>
          </Grid>

          {/* Submit */}
          <Grid item xs={12}>
            <center>
              <Button variant="contained" type="submit">
                {id ? "Update Unit" : "Add Unit"}
              </Button>
            </center>
          </Grid>
        </Grid>
      </form>
    </MainCard>
  );
}

export default AddUnit;

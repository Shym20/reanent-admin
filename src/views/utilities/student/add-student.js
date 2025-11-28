import React, { useState, useEffect } from "react";
import MainCard from "ui-component/cards/MainCard";
import InputLabel from "ui-component/extended/Form/InputLabel";
import { gridSpacing } from "store/constant";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-hot-toast";
import {
  Button,
  Grid,
  Stack,
  TextField,
  Autocomplete,
  Box,
} from "@mui/material";
import ProjectApi from "apis/upload.api";
import AmenityApi from "apis/amenity.api";
import "react-quill/dist/quill.snow.css";
import ReactQuill from "react-quill";

function AddProject() {
  const navigate = useNavigate();
  const { id } = useParams();
  const projectApi = new ProjectApi();
  const amenityApi = new AmenityApi();

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    locationLink: "",
    description: "",
    amenities: [],
    image: null, // Cover image (Binary file)
    images: [], // Array of URLs
  });

  const [errors, setErrors] = useState({});
  const [amenitiesList, setAmenitiesList] = useState([]);

  useEffect(() => {
    const fetchAmenities = async () => {
      try {
        const response = await amenityApi.allAmenity();
        setAmenitiesList(response?.data?.data || []);
      } catch (error) {
        toast.error("Failed to fetch amenities.");
      }
    };

    const fetchProjectData = async () => {
      if (id) {
        try {
          const response = await projectApi.projectById({ projectId: id });
          if (response?.data?.data) {
            setFormData({
              name: response.data.data.name,
              address: response.data.data.address,
              description: response.data.data.description,
              amenities: response.data.data.amenities || [],
              image: null, // Reset file input
              images: response.data.data.images || [], // Store existing image URLs
            });
          }
        } catch (error) {
          toast.error("Failed to fetch project details.");
        }
      }
    };

    fetchAmenities();
    fetchProjectData();
  }, [id]);

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name) newErrors.name = "Project Name is required";
    if (!formData.address) newErrors.address = "Address is required";
    if (!formData.description)
      newErrors.description = "Description is required";
    if (!formData.amenities.length)
      newErrors.amenities = "At least one amenity is required";
    if (!formData.image) newErrors.image = "Cover Image is required";
    if (!formData.images.length)
      newErrors.images = "At least one image is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleQuillChange = (value) => {
    setFormData({ ...formData, description: value });
    if (errors.description) {
      setErrors({ ...errors, description: "" });
    }
  };

  const handleCoverImageChange = (e) => {
    if (e.target.files.length > 0) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  const handleProjectImagesUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const formDataToSend = new FormData();
    files.forEach((file) => formDataToSend.append("images", file));

    try {
      const response = await projectApi.uploadProjectImages(formDataToSend);
      if (response?.data?.imageUrls) {
        setFormData({ ...formData, images: response.data.imageUrls }); // Store received URLs
        toast.success("Images uploaded successfully!");
      } else {
        toast.error("Failed to upload images.");
      }
    } catch (error) {
      toast.error("Error uploading images.");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    try {
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("address", formData.address);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("locationLink", formData.locationLink || "");
      formDataToSend.append("amenities", JSON.stringify(formData.amenities));
      formDataToSend.append("image", formData.image); // Cover image as binary
      formDataToSend.append("images", JSON.stringify(formData.images)); // Project images as URLs

      let response;
      if (id) {
        formDataToSend.append("projectId", id);
        response = await projectApi.editProject(formDataToSend);
      } else {
        response = await projectApi.addProject(formDataToSend);
      }

      toast.success(
        id ? "Project updated successfully!" : "Project added successfully!"
      );
      navigate("/projects", { replace: true });
    } catch (error) {
      toast.error("Failed to save project.");
    }
  };
  return (
    <MainCard>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={gridSpacing}>
          <Grid item xs={12}>
            <Stack>
              <InputLabel required>Project Name</InputLabel>
              <TextField
                fullWidth
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
              />
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack>
              <InputLabel required>Address</InputLabel>
              <TextField
                fullWidth
                name="address"
                value={formData.address}
                onChange={handleChange}
                error={!!errors.address}
                helperText={errors.address}
              />
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack>
              <InputLabel>Location Link</InputLabel>
              <TextField
                fullWidth
                name="locationLink"
                value={formData.locationLink || ""}
                onChange={handleChange}
                placeholder="Enter Google Maps Link"
              />
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack>
              <InputLabel required>Description</InputLabel>
              <Box
                sx={{
                  borderRadius: "8px",
                  overflow: "hidden",
                  border: "1px solid #ccc",
                  "& .ql-toolbar": {
                    borderRadius: "8px 8px 0 0",
                    backgroundColor: "#f5f5f5",
                    borderBottom: "1px solid #ccc",
                  },
                  "& .ql-container": {
                    borderRadius: "0 0 8px 8px",
                    minHeight: "140px",
                  },
                }}
              >
                <ReactQuill
                  value={formData.description}
                  onChange={handleQuillChange}
                />
              </Box>
              {errors.description && (
                <p style={{ color: "red" }}>{errors.description}</p>
              )}
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <Stack>
              <InputLabel required>Amenities</InputLabel>
              <Autocomplete
                multiple
                options={amenitiesList}
                getOptionLabel={(option) => option.name || ""}
                value={
                  amenitiesList.filter((amenity) =>
                    formData.amenities.includes(amenity._id)
                  ) || []
                }
                onChange={(event, newValue) =>
                  setFormData({
                    ...formData,
                    amenities: newValue.map((item) => item._id),
                  })
                }
                renderInput={(params) => (
                  <TextField
                    {...params}
                    error={!!errors.amenities}
                    helperText={errors.amenities}
                  />
                )}
              />
            </Stack>
          </Grid>
          <Grid item xs={12}>
            <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
              Cover Image
            </label>
            <div
              onClick={() => document.getElementById("coverImageInput").click()}
              style={{
                border: "2px dashed #ccc",
                padding: "20px",
                textAlign: "center",
                cursor: "pointer",
                borderRadius: "5px",
                backgroundColor: "#f9f9f9",
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80px",
              }}
            >
              <input
                type="file"
                accept="image/*"
                id="coverImageInput"
                onChange={handleCoverImageChange}
                style={{ display: "none" }}
              />
              <p style={{ margin: 0, fontSize: "14px", color: "#555" }}>
                Click or Drag to Upload
              </p>
            </div>
            {formData.image && (
              <div style={{ marginTop: "10px" }}>
                <img
                  src={URL.createObjectURL(formData.image)}
                  alt="Cover Preview"
                  width="100"
                  height="100"
                  style={{
                    borderRadius: "5px",
                    objectFit: "cover",
                    border: "1px solid #ddd",
                  }}
                />
              </div>
            )}
          </Grid>
          <Grid item xs={12}>
            <label style={{ fontWeight: "bold", marginBottom: "5px" }}>
              Project Images (Max 10)
            </label>
            <div
              onClick={() =>
                document.getElementById("projectImagesInput").click()
              }
              style={{
                border: "2px dashed #ccc",
                padding: "20px",
                textAlign: "center",
                cursor: "pointer",
                borderRadius: "5px",
                backgroundColor: "#f9f9f9",
                position: "relative",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80px",
              }}
            >
              <input
                type="file"
                accept="image/*"
                multiple
                id="projectImagesInput"
                onChange={handleProjectImagesUpload}
                style={{ display: "none" }}
              />
              <p style={{ margin: 0, fontSize: "14px", color: "#555" }}>
                Click or Drag to Upload
              </p>
            </div>
            {formData.images.length > 0 && (
              <div
                style={{ display: "flex", flexWrap: "wrap", marginTop: "10px" }}
              >
                {formData.images.map((image, index) => (
                  <div
                    key={index}
                    style={{ position: "relative", margin: "5px" }}
                  >
                    <img
                      src={image}
                      alt={`Project Preview ${index}`}
                      width="100"
                      height="100"
                      style={{
                        borderRadius: "5px",
                        objectFit: "cover",
                        border: "1px solid #ddd",
                      }}
                    />
                  </div>
                ))}
              </div>
            )}
          </Grid>
          <Grid item xs={12}>
            <Button variant="contained" type="submit">
              {id ? "Update Project" : "Add Project"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </MainCard>
  );
}
export default AddProject;

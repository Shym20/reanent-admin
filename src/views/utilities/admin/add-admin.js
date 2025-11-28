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
  Select,
  MenuItem,
  Switch,
  FormControlLabel,
} from "@mui/material";
import AdminApi from "apis/category.api";
import "react-quill/dist/quill.snow.css";

function AddAdmin() {
  const navigate = useNavigate();
  const { id } = useParams();
  const adminApi = new AdminApi();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    password: "", // Required only while adding
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchAdminData = async () => {
      if (id) {
        try {
          const response = await adminApi.adminById(id);
          console.log("response: ", response);
          const data = response?.data?.data?.data;
          if (data) {
            setFormData({
              name: data.name || "",
              email: data.email || "",
              contact: data.contact || "",
              password: "", // Keep empty for edit
            });
          }
        } catch (error) {
          toast.error("Failed to fetch admin details.");
        }
      }
    };

    fetchAdminData();
  }, [id]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.email) newErrors.email = "Email is required";
    if (!formData.contact) newErrors.contact = "Contact is required";
    if (!id && !formData.password) newErrors.password = "Password is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      contact: formData.contact,
    };

    if (!id) {
      payload.password = formData.password;
    } else {
      payload.adminId = id;
    }

    try {
      const response = id
        ? await adminApi.editAdmin(payload)
        : await adminApi.addAdmin(payload);

      toast.success(
        id ? "Admin updated successfully!" : "Admin added successfully!"
      );
      navigate("/admins-list", { replace: true });
    } catch (error) {
      toast.error("Failed to save admin.");
    }
  };

  return (
    <MainCard title={id ? "Edit Admin" : "Add Admin"}>
      <form onSubmit={handleSubmit}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <InputLabel required>Name</InputLabel>
            <TextField
              fullWidth
              name="name"
              value={formData.name}
              onChange={handleChange}
              error={!!errors.name}
              helperText={errors.name}
            />
          </Grid>

          <Grid item xs={12}>
            <InputLabel required>Email</InputLabel>
            <TextField
              fullWidth
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              error={!!errors.email}
              helperText={errors.email}
            />
          </Grid>

          <Grid item xs={12}>
            <InputLabel required>Contact</InputLabel>
            <TextField
              fullWidth
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              error={!!errors.contact}
              helperText={errors.contact}
            />
          </Grid>

          {!id && (
            <Grid item xs={12}>
              <InputLabel required>Password</InputLabel>
              <TextField
                fullWidth
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                error={!!errors.password}
                helperText={errors.password}
              />
            </Grid>
          )}

          <Grid item xs={12}>
            <Button variant="contained" type="submit" fullWidth>
              {id ? "Update Admin" : "Add Admin"}
            </Button>
          </Grid>
        </Grid>
      </form>
    </MainCard>
  );
}

export default AddAdmin;

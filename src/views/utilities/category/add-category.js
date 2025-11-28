import React, { useState, useEffect, useCallback } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MainCard from "ui-component/cards/MainCard";
import { Card, Grid, TextField, Button, Switch, FormControlLabel, Box } from "@mui/material";
import { toast } from "react-hot-toast";
// import categoryApi from "apis/category.api";
import CategoryApi from "apis/category.api";

const CategoryForm = () => {
  const { id } = useParams(); // id exists => edit mode
  const categoryApi = new CategoryApi
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    isActive: true, // default for edit mode
  });
  const [loading, setLoading] = useState(false);

  // Fetch category data if in edit mode
  const getCategoryById = useCallback(async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await categoryApi.categoryById(id);
      setLoading(false);

      if (response?.status === 200) {
        const data = response.data.data;
        setFormData({
          name: data.name || "",
          description: data.description || "",
          isActive: data.isActive || false,
        });
      } else {
        toast.error("Failed to fetch category data");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching category:", error);
      toast.error("Something went wrong while fetching category");
    }
  }, [id]);

  useEffect(() => {
    getCategoryById();
  }, [getCategoryById]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleToggleActive = (e) => {
    setFormData((prev) => ({ ...prev, isActive: e.target.checked }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      let response;

      if (id) {
        // Edit mode
        response = await categoryApi.editCategory({categoryId: id, formData});
      } else {
        // Add mode
        response = await categoryApi.addCategory(formData);
      }

      setLoading(false);

      if (response?.status === 200) {
        toast.success(`Category ${id ? "updated" : "added"} successfully!`);
        navigate("/category-list"); // redirect back to list
      } else {
        toast.error("Failed to save category");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error saving category:", error);
      toast.error("Something went wrong while saving category");
    }
  };

  return (
    <MainCard>
      <Card sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            {/* Name */}
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Category Name"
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
                  {loading ? "Saving..." : id ? "Update Category" : "Add Category"}
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Card>
    </MainCard>
  );
};

export default CategoryForm;

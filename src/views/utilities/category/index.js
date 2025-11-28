// import React, { useCallback, useState, useEffect } from "react";
// import MainCard from "ui-component/cards/MainCard";
// import { Link } from "react-router-dom";
// import {
//   Grid,
//   Card,
//   Paper,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   TablePagination,
//   TextField,
//   MenuItem,
//   IconButton,
//   Skeleton,
//   Switch,
//   Chip,
//   Box,
// } from "@mui/material";
// import EditIcon from "@mui/icons-material/Edit";
// import DeleteIcon from "@mui/icons-material/Delete";
// import ActivityApi from "apis/activity.api";
// import LessonApi from "apis/lecture.api";
// // import { useNavigate } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import { useDispatch, useSelector } from "react-redux";
// import { updateAllCategory } from "redux/redux-slice/category.slice";
// import Admin from "apis/category.api";
// import { updateAllAdmins } from "redux/redux-slice/admins.slice";
// import Level from "apis/unit.api";

// const CategoryList = () => {
//   const dispatch = useDispatch();
//   const [search, setSearch] = useState("");
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(10);
//   const [sections, setSections] = useState([]);
//   const [lessons, setLessons] = useState([]);
//   const [selectedLesson, setSelectedLesson] = useState("all"); // Default to "all"
//   const [loading, setLoading] = useState(true);
//   const [selectedAdmin, setSelectedAdmin] = useState("");
//   const [selectedSection, setSelectedSection] = useState("");
//   const [filteredLessons, setFilteredLessons] = useState([]);

//   const activities = useSelector((state) => state?.category?.Category);

//   const handleChangePage = (event, newPage) => setPage(newPage);
//   const handleChangeRowsPerPage = (event) => {
//     setRowsPerPage(+event.target.value);
//     setPage(0);
//   };

//   const getAllLessons = useCallback(
//     async () => {
//       try {
//         const response = await lessonApi.allLesson()

//         if (response && response.data.code === 200) {
//           setLessons(response.data.data?.lessons || []);
//         }
//       } catch (error) {
//         console.error("Error fetching lessons:", error);
//         toast.error("Failed to load lessons");
//       }
//     },
//     []
//   );

//   const getAllActivityData = useCallback(
//     async ( ) => {
//       try {
//         setLoading(true);
//         const response = await activityApi.allActivity();
//         setLoading(false);

//         if (response && response?.data?.code === 200) {
//           dispatch(updateAllCategory(response?.data?.data?.activities || []));
//         }
//       } catch (error) {
//         setLoading(false);
//         console.error("Error fetching activities:", error);
//         toast.error("Something went wrong while fetching activities");
//       }
//     },
//     [dispatch]
//   );

//   useEffect(() => {

//       getAllSections();
//       getAllLessons();
//       getAllActivityData();

//   }, [getAllActivityData]);

//   const filteredRows = activities
//     .filter((row) =>
//       selectedLesson === "all" ? true : row?.lesson?._id === selectedLesson
//     )
//     .filter((row) => {
//       const q = search.trim().toLowerCase();
//       if (!q) return true;

//       return (
//         (row?.question?.text || "").toLowerCase().includes(q) ||
//         (row?.lesson?.title || "").toLowerCase().includes(q)
//       );
//     });

//   function formatDate(dateString) {
//     const date = new Date(dateString);
//     return date.toLocaleDateString("en-US", {
//       day: "numeric",
//       month: "short",
//       year: "numeric",
//     });
//   }

//   const handleToggleStatus = async (activityId) => {
//     try {
//       const response = await activityApi.blockActivity(activityId);
//       if (response && response?.status === 200) {
//         toast.success("Activity status updated successfully");
//         await getAllActivityData(isSuperAdmin ? selectedAdmin : "");
//       } else {
//         toast.error("Failed to update activity status");
//       }
//     } catch (error) {
//       toast.error("Error updating activity status");
//     }
//   };

//   return (
//     <>
//       <MainCard
//         title={
//           <Grid container spacing={2} alignItems="center">
//             <Grid item xs={12}>
//               <TextField
//                 fullWidth
//                 label="Search Activities"
//                 type="search"
//                 onChange={(e) => setSearch(e.target.value.toLowerCase())}
//               />
//             </Grid>

//           </Grid>
//         }
//         content={false}
//       >
//         {isSuperAdmin && !selectedAdmin ? (
//           <Grid
//             container
//             justifyContent="center"
//             alignItems="center"
//             style={{ height: "200px" }}
//           >
//             <h6>Please select an admin to view activities.</h6>
//           </Grid>
//         ) : selectedLesson ? (
//           filteredRows.length > 0 ? (
//             <Card>
//               <Paper sx={{ width: "100%", overflow: "hidden" }}>
//                 <TableContainer sx={{ maxHeight: 540 }}>
//                   <Table stickyHeader>
//                     <TableHead>
//                       <TableRow>
//                         <TableCell align="center">S No.</TableCell>
//                         <TableCell align="left">Lesson Name</TableCell>
//                         <TableCell align="left">Activity Name</TableCell>
//                         <TableCell align="left">Date Created</TableCell>
//                         <TableCell align="center">Status</TableCell>
//                         <TableCell align="center">Actions</TableCell>
//                       </TableRow>
//                     </TableHead>
//                     <TableBody>
//                       {loading
//                         ? // Show skeletons while loading
//                           Array.from({ length: rowsPerPage }).map(
//                             (_, index) => (
//                               <TableRow key={index} hover>
//                                 <TableCell align="center">
//                                   <Box display="flex" justifyContent="center">
//                                     <Skeleton width="50%" />
//                                   </Box>
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   <Skeleton variant="text" width="150px" />
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   <Skeleton variant="text" width="150px" />
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   <Skeleton variant="text" width="150px" />
//                                 </TableCell>
//                                 <TableCell align="center">
//                                   <Box display="flex" justifyContent="center">
//                                     <Skeleton width="90%" />
//                                   </Box>
//                                 </TableCell>
//                                 <TableCell align="center">
//                                   <IconButton color="primary">
//                                     <Skeleton
//                                       variant="circular"
//                                       width={30}
//                                       height={30}
//                                     />
//                                   </IconButton>
//                                   {/* <IconButton color="primary">
//                                     <Skeleton
//                                       variant="circular"
//                                       width={30}
//                                       height={30}
//                                     />
//                                   </IconButton> */}
//                                 </TableCell>
//                               </TableRow>
//                             )
//                           )
//                         : filteredRows
//                             .slice(
//                               page * rowsPerPage,
//                               page * rowsPerPage + rowsPerPage
//                             )
//                             .map((activity, index) => (
//                               <TableRow key={activity._id} hover>
//                                 <TableCell align="center">
//                                   {index + 1}
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   {activity.lesson.title}
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   {activity.question.text}
//                                 </TableCell>
//                                 <TableCell align="left">
//                                   {formatDate(activity.createdAt)}
//                                 </TableCell>
//                                 <TableCell align="center">
//                                   {!activity?.isBlocked ? (
//                                     <Chip label="Active" color="success" />
//                                   ) : (
//                                     <Chip label="Blocked" color="error" />
//                                   )}
//                                 </TableCell>
//                                 <TableCell align="center">
//                                   {isSuperAdmin ? (
//                                     <Switch
//                                       checked={activity.isBlocked}
//                                       onChange={() =>
//                                         handleToggleStatus(activity._id)
//                                       }
//                                       color="success"
//                                     />
//                                   ) : (
//                                     <Link to={`/edit-activity/${activity._id}`}>
//                                       <IconButton color="primary">
//                                         <EditIcon />
//                                       </IconButton>
//                                     </Link>
//                                   )}
//                                 </TableCell>
//                               </TableRow>
//                             ))}
//                     </TableBody>
//                   </Table>
//                 </TableContainer>
//                 <TablePagination
//                   rowsPerPageOptions={[10, 50, 100, 300, 500]}
//                   component="div"
//                   count={activities.length}
//                   rowsPerPage={rowsPerPage}
//                   page={page}
//                   onPageChange={handleChangePage}
//                   onRowsPerPageChange={handleChangeRowsPerPage}
//                 />
//               </Paper>
//             </Card>
//           ) : (
//             <Grid
//               container
//               justifyContent="center"
//               alignItems="center"
//               style={{ height: "200px" }}
//             >
//               <h6>No Activities found.</h6>
//             </Grid>
//           )
//         ) : (
//           <Grid
//             container
//             justifyContent="center"
//             alignItems="center"
//             style={{ height: "200px" }}
//           >
//             <h6>Please select a lesson to view activities.</h6>
//           </Grid>
//         )}
//       </MainCard>
//     </>
//   );
// };

// export default CategoryList;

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
} from "@mui/material";
import { Link } from "react-router-dom";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CategoryApi from "apis/category.api";
import { toast } from "react-hot-toast";

const CategoryList = () => {
  const categoryApi = new CategoryApi();
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(true);

  // Fetch all categories
  const getAllCategories = useCallback(async () => {
    try {
      setLoading(true);
      const response = await categoryApi.allCategory();
      setLoading(false);

      if (response?.data?.status === "Success") {
        setCategories(response.data.data || []);
      } else {
        toast.error("Failed to fetch categories");
      }
    } catch (error) {
      setLoading(false);
      console.error("Error fetching categories:", error);
      toast.error("Something went wrong while fetching categories");
    }
  }, []);

  // Delete category
  const handleDeleteCategory = async (categoryId) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;

    try {
      const response = await categoryApi.deleteCategory({categoryId: categoryId});
      if (response?.status === 200) {
        toast.success("Category deleted successfully");
        getAllCategories();
      } else {
        toast.error("Failed to delete category");
      }
    } catch (error) {
      console.error("Error deleting category:", error);
      toast.error("Error deleting category");
    }
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  useEffect(() => {
    getAllCategories();
  }, [getAllCategories]);

  // Filtered categories
  const filteredCategories = categories.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainCard
      title={
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Search Categories"
              type="search"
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
                  <TableCell align="left">Category Name</TableCell>
                  {/* <TableCell align="left">Slug</TableCell> */}
                  <TableCell align="center">Status</TableCell>
                  <TableCell align="center">Created At</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {loading
                  ? Array.from({ length: rowsPerPage }).map((_, index) => (
                      <TableRow key={index} hover>
                        <TableCell align="center">
                          <Skeleton width="40%" />
                        </TableCell>
                        <TableCell align="left">
                          <Skeleton variant="text" width="150px" />
                        </TableCell>
                        <TableCell align="left">
                          <Skeleton variant="text" width="100px" />
                        </TableCell>
                        <TableCell align="center">
                          <Skeleton width="60px" />
                        </TableCell>
                        <TableCell align="center">
                          <Skeleton width="80px" />
                        </TableCell>
                        <TableCell align="center">
                          <Skeleton variant="circular" width={30} height={30} />
                        </TableCell>
                      </TableRow>
                    ))
                  : filteredCategories
                      .slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                      .map((category, index) => (
                        <TableRow key={category._id} hover>
                          <TableCell align="center">
                            {page * rowsPerPage + index + 1}
                          </TableCell>
                          <TableCell align="left">{category.name}</TableCell>
                          {/* <TableCell align="left">{category.slug}</TableCell> */}
                          <TableCell align="center">
                            {category.isActive ? (
                              <Chip label="Active" color="success" />
                            ) : (
                              <Chip label="Inactive" color="default" />
                            )}
                          </TableCell>
                          <TableCell align="center">
                            {formatDate(category.createdAt)}
                          </TableCell>
                          <TableCell align="center">
                            <Link to={`/edit-category/${category._id}`}>
                              <IconButton color="primary">
                                <EditIcon />
                              </IconButton>
                            </Link>
                            <IconButton
                              color="error"
                              onClick={() => handleDeleteCategory(category._id)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
              </TableBody>
            </Table>
          </TableContainer>

          <TablePagination
            rowsPerPageOptions={[10, 25, 50]}
            component="div"
            count={filteredCategories.length}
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

export default CategoryList;

import { useNavigate, useParams } from "react-router-dom";
import {
  Box,
  Card,
  Typography,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Grid,
  CircularProgress,
  Divider,
  Chip,
} from "@mui/material";

import {
  Star,
  StarBorder,
  MoreVert,
  Email,
  Phone,
  Flag,
} from "@mui/icons-material";

import { useEffect, useState } from "react";
import UserApi from "../../../apis/user.api";

export default function UserDetails() {
  const navigate = useNavigate();
  const { id: userId } = useParams();
  const userApi = new UserApi();

  const [person, setPerson] = useState(null);
  const [loading, setLoading] = useState(true);

  const [anchorEl, setAnchorEl] = useState(null);
  const menuOpen = Boolean(anchorEl);

  const handleMenuClick = (e) => setAnchorEl(e.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await userApi.searchPeopleDetail(userId);

        if (res.data.status === "success") {
          const data = res.data.data;

          const formatted = {
            id: userId,
            name: data.name,
            email: data.email,
            phone: data.phone,
            avatar: data.profilePicture || "",
            rating: 4.3,
            surveyAnswers:
              data.questionaire?.map((q) => ({
                question: q.question,
                answer: q.answer,
              })) || [],
            ownedProperties:
              data.properties?.map((p) => ({
                id: p.property_id,
                name: p.name,
                photo: p.images?.[0],
                location: `${p.city}, ${p.state}`,
              })) || [],
          };

          setPerson(formatted);
        }
      } catch (e) {
        console.log("Error loading details:", e);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [userId]);

  if (loading) {
    return (
      <Box
        sx={{
          height: "80vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (!person) return <Typography>User Not Found</Typography>;

  return (
    <Box sx={{ width: "100%", maxWidth: 1300, mx: "auto", mt: 3 }}>
      
      <Grid container spacing={4}>
        {/* LEFT SIDE: PROFILE SUMMARY */}
        <Grid item xs={12} md={4}>
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Avatar
                src={person.avatar}
                sx={{ width: 120, height: 120, mx: "auto", mb: 2 }}
              />
              <Typography variant="h5" fontWeight={700}>
                {person.name}
              </Typography>

              {/* Rating */}
              <Box sx={{ mt: 1 }}>
                {[1, 2, 3, 4, 5].map((i) =>
                  i <= person.rating ? (
                    <Star key={i} sx={{ color: "#fbc02d" }} />
                  ) : (
                    <StarBorder key={i} sx={{ color: "grey.400" }} />
                  )
                )}
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* CONTACT INFO */}
            <Box>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                sx={{ mb: 1 }}
              >
                Contact Information
              </Typography>

              {person.email && (
                <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                  <Email sx={{ mr: 1, color: "primary.main" }} />
                  <Typography>{person.email}</Typography>
                </Box>
              )}

              {person.phone && (
                <Box sx={{ display: "flex", alignItems: "center" }}>
                  <Phone sx={{ mr: 1, color: "primary.main" }} />
                  <Typography>{person.phone}</Typography>
                </Box>
              )}
            </Box>
          </Card>
        </Grid>

        {/* RIGHT SIDE CONTENT */}
        <Grid item xs={12} md={8}>
          {/* SURVEY QUESTIONS */}
          <Card
            sx={{
              p: 3,
              borderRadius: 3,
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              User Questionnaire
            </Typography>

            {person.surveyAnswers.length === 0 && (
              <Typography>No Survey Responses</Typography>
            )}

            <Grid container spacing={2}>
              {person.surveyAnswers.map((ans, i) => (
                <Grid item xs={12} key={i}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      bgcolor: "#F8F9FA",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <Typography sx={{ fontWeight: 600 }}>
                      {ans.question}
                    </Typography>

                    <Chip
                      label={ans.answer}
                      color="primary"
                      variant="outlined"
                    />
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Card>

          {/* PROPERTIES */}
          <Card
            sx={{
              mt: 4,
              p: 3,
              borderRadius: 3,
              boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
            }}
          >
            <Typography variant="h6" fontWeight={700} sx={{ mb: 2 }}>
              Owned Properties
            </Typography>

            <Grid container spacing={3}>
              {person.ownedProperties.length === 0 && (
                <Typography>No Properties Found</Typography>
              )}

              {person.ownedProperties.map((prop) => (
                <Grid item xs={12} sm={6} md={4} key={prop.id}>
                  <Card
                    sx={{
                      borderRadius: 3,
                      overflow: "hidden",
                      boxShadow: "0px 2px 8px rgba(0,0,0,0.1)",
                      height: "100%",
                    }}
                  >
                    <img
                      src={prop.photo}
                      alt={prop.name}
                      style={{
                        width: "100%",
                        height: 150,
                        objectFit: "cover",
                      }}
                    />
                    <Box sx={{ p: 2 }}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {prop.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {prop.location}
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Card>
        </Grid>
      </Grid>

      {/* BACK BUTTON */}
      <Box sx={{ textAlign: "center", mt: 4 }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            background: "#033E4A",
            color: "white",
            padding: "12px 30px",
            borderRadius: 50,
            border: "none",
            cursor: "pointer",
            fontSize: "15px",
          }}
        >
        Back
        </button>
      </Box>
    </Box>
  );
}

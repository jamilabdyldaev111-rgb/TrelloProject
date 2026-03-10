
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export const Profile = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("currentUser"));

  if (!user) {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100vh",
          gap: 2,
        }}
      >
        <Typography variant="h6">Вы не авторизованы</Typography>
        <Button onClick={() => navigate("/")}>Вернуться на вход</Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        gap: 2,
      }}
    >
      <Typography variant="h4">Профиль</Typography>
      <Typography variant="h6">Имя: {user.name}</Typography>
      <Typography variant="body1">Email: {user.email}</Typography>
      <Button
        variant="contained"
        onClick={() => {
          localStorage.removeItem("currentUser");
          navigate("/");
        }}
      >
        Выйти
      </Button>
    </Box>
  );
};

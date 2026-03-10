import React, { useState, useEffect } from "react";
import { Box, Typography, TextField, Button } from "@mui/material";

export const MyAccount = () => {
  const [user, setUser] = useState({ name: "", email: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
      setName(currentUser.name);
      setEmail(currentUser.email);
    }
  }, []);

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      setMessage("Заполните все поля");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === user.email ? { ...u, name, email } : u,
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    const updatedCurrent = { ...user, name, email };
    localStorage.setItem("currentUser", JSON.stringify(updatedCurrent));
    setUser(updatedCurrent);
    setMessage("Данные успешно обновлены!");
  };

  return (
    <Box sx={{ p: 4, display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4">My Account</Typography>
      <TextField
        label="Имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
        fullWidth
      />
      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        fullWidth
      />
      <Button variant="contained" onClick={handleSave}>
        Сохранить
      </Button>
      {message && (
        <Typography sx={{ color: "green", mt: 1 }}>{message}</Typography>
      )}
    </Box>
  );
};

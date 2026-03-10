import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  TextField,
  Button,
  Divider,
  Switch,
  FormControlLabel,
} from "@mui/material";

export const SettingApp = ({ bg, setBg }) => {
  const [activeTab, setActiveTab] = useState("account");

  
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  
  const [notifications, setNotifications] = useState(true);

  useEffect(() => {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser) {
      setUser(currentUser);
      setName(currentUser.name);
      setEmail(currentUser.email);
      setPassword(currentUser.password);
    }
  }, []);

  const handleSaveAccount = () => {
    if (!name.trim() || !email.trim()) {
      setMessage("Заполните все поля");
      return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const updatedUsers = users.map((u) =>
      u.email === user.email ? { ...u, name, email, password } : u,
    );
    localStorage.setItem("users", JSON.stringify(updatedUsers));
    const updatedCurrent = { ...user, name, email, password };
    localStorage.setItem("currentUser", JSON.stringify(updatedCurrent));
    setUser(updatedCurrent);
    setMessage("Данные успешно обновлены!");
  };

  const gradients = [
    "linear-gradient(135deg, #4a0777, #f19fef)",
    "linear-gradient(135deg, #3206b4, #e2dbda)",
    "linear-gradient(135deg, #1976d2, #64b5f6)",
    "linear-gradient(135deg, #388e3c, #81c784)",
    "linear-gradient(135deg, #d32f2f, #f08080)",
  ];

  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        Settings
      </Typography>

     
      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <Button
          variant={activeTab === "account" ? "contained" : "outlined"}
          onClick={() => setActiveTab("account")}
        >
          Account
        </Button>
        <Button
          variant={activeTab === "appearance" ? "contained" : "outlined"}
          onClick={() => setActiveTab("appearance")}
        >
          Appearance
        </Button>
        <Button
          variant={activeTab === "notifications" ? "contained" : "outlined"}
          onClick={() => setActiveTab("notifications")}
        >
          Notifications
        </Button>
      </Box>

      <Divider sx={{ mb: 4 }} />

     
      {activeTab === "account" && (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            maxWidth: 400,
          }}
        >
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
          <TextField
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
          />
          <Button variant="contained" onClick={handleSaveAccount}>
            Сохранить
          </Button>
          {message && (
            <Typography sx={{ color: "green" }}>{message}</Typography>
          )}
        </Box>
      )}

      {/* Appearance */}
      {activeTab === "appearance" && (
        <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
          {gradients.map((g, idx) => (
            <Box
              key={idx}
              sx={{
                width: 80,
                height: 80,
                borderRadius: 2,
                background: g,
                cursor: "pointer",
                border: bg === g ? "3px solid #fff" : "1px solid #ccc",
              }}
              onClick={() => setBg(g)}
            />
          ))}
        </Box>
      )}

      
    </Box>
  );
};

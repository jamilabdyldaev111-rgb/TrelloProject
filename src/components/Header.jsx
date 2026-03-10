
import React from "react";
import { Box, Button, Typography, TextField } from "@mui/material";
import { useNavigate } from "react-router-dom";
import trelloLogo from "../assets/trello.png";
import AccountMenu from "./AccountMenu";

export const Header = ({ activeTab, setActiveTab, search, setSearch }) => {
  const navigate = useNavigate();

  
  const handleLogout = () => {
    localStorage.removeItem("currentUser"); 
    navigate("/"); 
  };

  return (
    <Box
      sx={{
        width: "100vw",
        height: 64,
        backgroundColor: "#2a2a2a",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 24px",
        position: "fixed",
        top: 0,
        left: 0,
        zIndex: 1000,
        color: "#fff",
      }}
    >
    
      <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
        <img src={trelloLogo} alt="logo" width={50} />
        <Typography variant="h6">Trello</Typography>
      </Box>

    
      <TextField
        size="small"
        placeholder="Поиск задач..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        sx={{
          width: 200,
          backgroundColor: "#fff",
          borderRadius: 1,
        }}
      />

      {/* Кнопки */}
      <Box sx={{ display: "flex", gap: 2 }}>
        <Button
          variant={activeTab === "create" ? "contained" : "outlined"}
          color="secondary"
          onClick={() => setActiveTab("create")}
        >
          Создать
        </Button>

        
        <AccountMenu />
      </Box>
    </Box>
  );
};

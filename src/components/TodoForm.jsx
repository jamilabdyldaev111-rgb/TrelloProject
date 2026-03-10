

import React, { useState, useEffect } from "react";


import { Box, Button, TextField, Typography } from "@mui/material";


import { useNavigate } from "react-router-dom";


import trelloLogo from "../assets/trello.png";

export const TodoForm = () => {

  const navigate = useNavigate();



 
  const [mode, setMode] = useState("login");

 
  const [name, setName] = useState("");


  const [email, setEmail] = useState("");

 
  const [password, setPassword] = useState("");

  
  const [confirmPassword, setConfirmPassword] = useState("");

 
  const [errors, setErrors] = useState({});


  const [message, setMessage] = useState("");

 
  useEffect(() => {
   
    const users = JSON.parse(localStorage.getItem("users")) || [];

  
    if (users.length === 0) setMode("register");
  }, []);


  const handleClick = () => {
   
    let newErrors = {};

    
    setMessage("");

  

   
    if (mode === "register" && !name.trim()) newErrors.name = "Введите имя";

  
    if (!email.trim()) newErrors.email = "Введите email";
    else if (!email.includes("@")) newErrors.email = "Email должен содержать @";

   
    if (!password.trim()) newErrors.password = "Введите пароль";
    else if (password.length < 6) newErrors.password = "Минимум 6 символов";

    
    if (mode === "register") {
      if (!confirmPassword.trim())
        newErrors.confirmPassword = "Подтвердите пароль";
      else if (password !== confirmPassword)
        newErrors.confirmPassword = "Пароли не совпадают";
    }

  
    setErrors(newErrors);


    if (Object.keys(newErrors).length > 0) return;

  
    const users = JSON.parse(localStorage.getItem("users")) || [];

  
    if (mode === "register") {
      
      const emailExists = users.some((u) => u.email === email);

      if (emailExists) {
        
        setMessage("Пользователь с таким email уже существует. Войдите.");

       
        setMode("login");

        return;
      }

   
      users.push({
        name,
        email,
        password,
      });

      
      localStorage.setItem("users", JSON.stringify(users));

    
      setMessage("Регистрация успешна! Войдите.");

    
      setMode("login");

      
      setName("");
      setPassword("");
      setConfirmPassword("");
    }

  
    else {
     
      const user = users.find(
        (u) => u.email === email && u.password === password,
      );

      
      if (!user) {
        setMessage(
          "Неверный email или пароль. Если нет аккаунта — зарегистрируйтесь.",
        );

        return;
      }

      
      alert("Успешный вход!");

     
      localStorage.setItem("currentUser", JSON.stringify(user));

     
      navigate("/todolist");
    }
  };

  
  return (
    
    <Box
      sx={{
        position: "fixed", 
        top: "50%", 
        left: "50%", 
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        background: "linear-gradient(135deg, #3206b4, #e2dbda)", 
        borderRadius: 2,
        width: 350,
        padding: 4,
        boxShadow: 3,
      }}
    >
      
      <img
        src={trelloLogo}
        alt="trello logo"
        width={50}
        style={{ display: "block", margin: "0 auto" }}
      />

     
      <Typography variant="h4">
        {mode === "login" ? "Вход" : "Регистрация"}
      </Typography>

      {mode === "register" && (
        <TextField
          label="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
          size="small"
        />
      )}

   
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={!!errors.email}
        helperText={errors.email}
        fullWidth
        size="small"
      />

     
      <TextField
        label="Пароль"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={!!errors.password}
        helperText={errors.password}
        fullWidth
        size="small"
      />

      
      {mode === "register" && (
        <TextField
          label="Подтвердите пароль"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword}
          fullWidth
          size="small"
        />
      )}

      
      {message && (
        <Typography
          variant="body2"
          color="warning.main"
          sx={{ textAlign: "center" }}
        >
          {message}
        </Typography>
      )}

      
      <Button variant="contained" onClick={handleClick} fullWidth>
        {mode === "login" ? "Войти" : "Зарегистрироваться"}
      </Button>

     
      <Button
        variant="text"
        onClick={() => {
          
          setMode(mode === "login" ? "register" : "login");

         
          setErrors({});

         
          setMessage("");
        }}
        sx={{ mt: 1 }}
      >
        {mode === "login"
          ? "Нет аккаунта? Зарегистрироваться"
          : "Уже есть аккаунт? Войти"}
      </Button>
    </Box>
  );
};

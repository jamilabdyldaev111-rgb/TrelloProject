import React, { useState } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  IconButton,
  Menu,
  MenuItem,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useNavigate } from "react-router-dom";

import { Header } from "./Header";
import { TaskModal } from "./UI/TaskModal";

export const TodoList = ({
  activeTab,
  setActiveTab,
  search,
  setSearch,
  bg,
}) => {
  
  const navigate = useNavigate();



  // все контейнеры (списки)
  const [customContainers, setCustomContainers] = useState([]);

  // показывать ли форму добавления списка
  const [isAddingList, setIsAddingList] = useState(false);

  // название нового списка
  const [listTitle, setListTitle] = useState("");

  // состояние модалки
  const [open, setOpen] = useState(false);

  // выбранная задача
  const [selectedTask, setSelectedTask] = useState(null);

  // индекс задачи
  const [selectedIndex, setSelectedIndex] = useState(null);

  // индекс контейнера
  const [selectedContainer, setSelectedContainer] = useState("");

  // меню контейнера
  const [menuAnchor, setMenuAnchor] = useState(null);

  // индекс контейнера для меню
  const [selectedContainerIndex, setSelectedContainerIndex] = useState(null);

  // цвета контейнеров


  const colors = [
    "#2f2f2f",
    "#1976d2",
    "#388e3c",
    "#d32f2f",
    "#f57c00",
    "#7b1fa2",
    "#455a64",
    "#009688",
    "#c2185b",
    "#795548",
  ];

 
  // стили
 

  const buttonStyle = {
    width: "100%",
    justifyContent: "flex-start",
    padding: "6px 8px",
    color: "#fff",
    backgroundColor: "#3a3a3a",
    textTransform: "none",
    fontWeight: 500,
    borderRadius: "8px",
    "&:hover": { backgroundColor: "#4a4a4a" },
  };

  const containerStyle = {
    width: 260,
    display: "flex",
    flexDirection: "column",
    gap: 2,
    padding: 2,
    borderRadius: 2,
    boxShadow: 2,
    backgroundColor: "#2f2f2f",
    minHeight: 200,
  };

  const taskBoxStyle = {
    padding: 1,
    borderRadius: 1,
    boxShadow: 1,
    cursor: "grab",
    backgroundColor: "#444",
    color: "#fff",
    "&:hover": { backgroundColor: "#555" },
  };

 
  // Добавление списка
 

  const handleAddList = () => {
    if (!listTitle.trim()) return;

    setCustomContainers([
      ...customContainers,
      {
        title: listTitle,
        tasks: [],
        inputText: "",
        color: "#2f2f2f",
        archived: false,
      },
    ]);

    setListTitle("");
    setIsAddingList(false);
  };


  // Добавление задачи
 

  const handleAddTask = (index) => {
    const copy = [...customContainers];

    if (!copy[index].inputText.trim()) return;

    copy[index].tasks.push({
      title: copy[index].inputText,
      description: "",
      link: "",
    });

    copy[index].inputText = "";

    setCustomContainers(copy);
  };

 
  // Drag & Drop
  

  const handleDragStart = (e, index, container) => {
    e.dataTransfer.setData("taskIndex", index);
    e.dataTransfer.setData("taskContainer", container);
  };

  const handleDrop = (e, containerIndex) => {
    const index = parseInt(e.dataTransfer.getData("taskIndex"));
    const fromContainer = parseInt(e.dataTransfer.getData("taskContainer"));

    const copy = [...customContainers];

    const movingTask = copy[fromContainer].tasks[index];

    copy[fromContainer].tasks.splice(index, 1);

    copy[containerIndex].tasks.push(movingTask);

    setCustomContainers(copy);
  };

  const handleDragOver = (e) => e.preventDefault();



  const handleOpen = (task, index, container) => {
    setSelectedTask(task);
    setSelectedIndex(index);
    setSelectedContainer(container);

    setOpen(true);
  };

  const handleSave = (updatedTask) => {
    const copy = [...customContainers];

    copy[selectedContainer].tasks[selectedIndex] = updatedTask;

    setCustomContainers(copy);

    setOpen(false);
  };

 
  // Меню контейнера
  

  const handleMenuOpen = (event, index) => {
    setMenuAnchor(event.currentTarget);

    setSelectedContainerIndex(index);
  };

  const handleMenuClose = () => setMenuAnchor(null);

  const changeColor = (color) => {
    const copy = [...customContainers];

    copy[selectedContainerIndex].color = color;

    setCustomContainers(copy);

    handleMenuClose();
  };

  const renameContainer = () => {
    const newName = prompt("Новое название контейнера");

    if (!newName) return;

    const copy = [...customContainers];

    copy[selectedContainerIndex].title = newName;

    setCustomContainers(copy);

    handleMenuClose();
  };

  const archiveContainer = () => {
    const copy = [...customContainers];

    copy[selectedContainerIndex].archived = true;

    setCustomContainers(copy);

    handleMenuClose();
  };

  return (
    <Box
      sx={{
        width: "100vw",
        minHeight: "100vh",
        background: bg,
      }}
    >
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        search={search}
        setSearch={setSearch}
      />

      <Button
        onClick={() => navigate("/profile")}
        sx={{
          position: "absolute",
          top: 20,
          right: 20,
          backgroundColor: "#3a3a3a",
          color: "#fff",
          "&:hover": { backgroundColor: "#4a4a4a" },
        }}
      >
        Profile
      </Button>

      {activeTab === "create" && (
        <Box
          sx={{
            display: "flex",
            gap: 3,
            paddingTop: "90px",
            paddingX: 4,
            alignItems: "flex-start",
          }}
        >
          {customContainers
            .filter((container) => !container.archived)
            .map((container, idx) => (
              <Box
                key={idx}
                sx={{
                  ...containerStyle,
                  backgroundColor: container.color,
                }}
                onDrop={(e) => handleDrop(e, idx)}
                onDragOver={handleDragOver}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Typography
                    sx={{
                      color: "#fff",
                      fontWeight: 600,
                    }}
                  >
                    {container.title}
                  </Typography>

                  <IconButton
                    size="small"
                    onClick={(e) => handleMenuOpen(e, idx)}
                    sx={{ color: "#fff" }}
                  >
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </Box>

                <TextField
                  size="small"
                  placeholder="Новая задача"
                  value={container.inputText}
                  onChange={(e) => {
                    const copy = [...customContainers];

                    copy[idx].inputText = e.target.value;

                    setCustomContainers(copy);
                  }}
                  sx={{
                    backgroundColor: "#fff",
                    borderRadius: 1,
                  }}
                />

                <Button
                  size="small"
                  onClick={() => handleAddTask(idx)}
                  sx={buttonStyle}
                >
                  + Добавить задачу
                </Button>

                {container.tasks
                  .filter((task) =>
                    task.title.toLowerCase().includes(search.toLowerCase()),
                  )
                  .map((task, taskIndex) => (
                    <Box
                      key={taskIndex}
                      draggable
                      onDragStart={(e) => handleDragStart(e, taskIndex, idx)}
                      sx={taskBoxStyle}
                      onClick={() => handleOpen(task, taskIndex, idx)}
                    >
                      {task.title}
                    </Box>
                  ))}
              </Box>
            ))}

          <Box sx={{ width: 260 }}>
            {!isAddingList ? (
              <Button onClick={() => setIsAddingList(true)} sx={buttonStyle}>
                + Добавить список
              </Button>
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 1,
                }}
              >
                <TextField
                  size="small"
                  placeholder="Название списка"
                  value={listTitle}
                  onChange={(e) => setListTitle(e.target.value)}
                  sx={{
                    backgroundColor: "#fff",
                    borderRadius: 1,
                  }}
                />

                <Button size="small" onClick={handleAddList} sx={buttonStyle}>
                  Добавить список
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      )}

      {selectedTask && (
        <TaskModal
          open={open}
          handleClose={() => setOpen(false)}
          taskData={selectedTask}
          onSave={handleSave}
        />
      )}

      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={handleMenuClose}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "repeat(5, 30px)",
            gap: 1,
            padding: 1,
          }}
        >
          {colors.map((color, index) => (
            <Box
              key={index}
              onClick={() => changeColor(color)}
              sx={{
                width: 28,
                height: 28,
                borderRadius: 1,
                backgroundColor: color,
                cursor: "pointer",
                border: "2px solid #fff",
              }}
            />
          ))}
        </Box>

        <MenuItem onClick={renameContainer}>Изменить название</MenuItem>

        <MenuItem onClick={archiveContainer}>Архивировать</MenuItem>
      </Menu>
    </Box>
  );
};

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Box,
  Typography,
} from "@mui/material";

export const TaskModal = ({ open, handleClose, taskData, onSave }) => {
  const [editedTask, setEditedTask] = useState({
    title: "",
    description: "",
    comments: [],
  });

  const [newComment, setNewComment] = useState("");
  const [showCommentInput, setShowCommentInput] = useState(false);

  useEffect(() => {
    if (taskData) {
      setEditedTask({
        ...taskData,
        comments: taskData.comments || [],
      });
    }
  }, [taskData]);

  const handleChange = (field, value) => {
    setEditedTask({ ...editedTask, [field]: value });
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    setEditedTask({
      ...editedTask,
      comments: [...editedTask.comments, newComment],
    });

    setNewComment("");
    setShowCommentInput(false);
  };

  const handleSave = () => {
    onSave(editedTask);
    handleClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="md"
      PaperProps={{
        sx: {
          backgroundColor: "#2f2f2f",
          borderRadius: 2,
          padding: 2,
        },
      }}
    >
      <DialogTitle>
        <Typography sx={{ color: "#FFD700" }}>
          {editedTask.title || "Задача"}
        </Typography>
      </DialogTitle>

      <DialogContent>
        <Box sx={{ display: "flex", gap: 3, mt: 1 }}>
          <Box
            sx={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Название"
              value={editedTask.title}
              onChange={(e) => handleChange("title", e.target.value)}
              fullWidth
            />

            <TextField
              label="Описание"
              value={editedTask.description}
              onChange={(e) => handleChange("description", e.target.value)}
              fullWidth
              multiline
              rows={6}
            />
          </Box>

          <Box
            sx={{
              width: 300,
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            <Typography sx={{ color: "#fff" }}>Комментарии</Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 1,
                maxHeight: 250,
                overflowY: "auto",
              }}
            >
              {editedTask.comments.map((comment, index) => (
                <Box
                  key={index}
                  sx={{
                    backgroundColor: "#444",
                    padding: 1,
                    borderRadius: 1,
                    color: "#fff",
                  }}
                >
                  {comment}
                </Box>
              ))}
            </Box>

            {!showCommentInput ? (
              <Button
                size="small"
                onClick={() => setShowCommentInput(true)}
                sx={{
                  width: "fit-content",
                  color: "#FFD700",
                  textTransform: "none",
                  backgroundColor: "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(255,215,0,0.1)",
                  },
                }}
              >
                + Добавить комментарий
              </Button>
            ) : (
              <>
                <TextField
                  label="Комментарий"
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  multiline
                  rows={2}
                  fullWidth
                />

                <Box sx={{ display: "flex", gap: 1 }}>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={handleAddComment}
                  >
                    Сохранить
                  </Button>
                  <Button
                    size="small"
                    onClick={() => setShowCommentInput(false)}
                  >
                    Отмена
                  </Button>
                </Box>
              </>
            )}
          </Box>
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Отмена</Button>
        <Button variant="contained" onClick={handleSave}>
          Сохранить
        </Button>
      </DialogActions>
    </Dialog>
  );
};

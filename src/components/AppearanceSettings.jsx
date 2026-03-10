import React from "react";
import { Box, Typography, Button } from "@mui/material";

export const AppearanceSettings = ({ background, setBackground }) => {
  const colors = ["#ffffff", "#3206b4", "#4a0777", "#f19fef", "#e2dbda"];
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6">Appearance</Typography>
      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
        {colors.map((color, idx) => (
          <Button
            key={idx}
            sx={{
              backgroundColor: color,
              width: 40,
              height: 40,
              border: "1px solid #000",
            }}
            onClick={() => setBackground(color)}
          />
        ))}
      </Box>
    </Box>
  );
};

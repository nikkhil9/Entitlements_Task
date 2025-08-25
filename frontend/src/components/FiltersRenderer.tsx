import React from "react";
import { Box, TextField, MenuItem, Button } from "@mui/material";

interface Filter {
  key: string;
  label: string;
  type: "text" | "dropdown" | "date";
  options?: string[];
}

interface Props {
  filters: Filter[];
}

export default function FiltersRenderer({ filters }: Props) {
  const commonTextFieldSx = {
    // Styles common to all TextField variants
    "& .MuiInputBase-input, & .MuiInputBase-root": {
      color: "#fff", // White text color for input and select values
    },
    "& .MuiInputLabel-root": {
      color: "#bbb", // Light gray label color
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: "50px", // Adds rounded corners
      "& fieldset": {
        borderColor: "#444", // Default dark border
      },
      "&:hover fieldset": {
        borderColor: "#666", // Slightly lighter on hover
      },
      "&.Mui-focused fieldset": {
        borderColor: "#FFF", // Blue border on focus
      },
      "&.Mui-disabled fieldset": {
        borderColor: "#333", // Darker gray for disabled
      },
    },
    // For date input's calendar icon
    "& .MuiSvgIcon-root": {
      color: "#bbb", // Calendar/dropdown arrow icon color
    },
  };

  return (
    <Box
      display="flex"
      gap={2}
      flexWrap="wrap"
      alignItems="center"
      sx={{
        padding: "20px",
        backgroundColor: "#1c1c1c",
        borderRadius: "12px",
        border: "1px solid #333", // Dark outer container border
      }}
    >
      {filters.map((filter) => {
        if (filter.type === "text") {
          return (
            <TextField
              key={filter.key}
              label={filter.label}
              variant="outlined"
              size="small"
              sx={commonTextFieldSx}
            />
          );
        }

        if (filter.type === "dropdown" && filter.options) {
          return (
            <TextField
              key={filter.key}
              select
              label={filter.label}
              variant="outlined"
              size="small"
              sx={{ ...commonTextFieldSx, minWidth: 180 }}
            >
              {filter.options.map((opt) => (
                <MenuItem
                  key={opt}
                  value={opt}
                  sx={{
                    backgroundColor: "#2d2d2d",
                    color: "#fff",
                    "&:hover": { backgroundColor: "#333" }, // Dark hover effect
                  }}
                >
                  {opt}
                </MenuItem>
              ))}
            </TextField>
          );
        }

        if (filter.type === "date") {
          return (
            <TextField
              key={filter.key}
              type="date"
              label={filter.label}
              InputLabelProps={{ shrink: true }}
              size="small"
              sx={commonTextFieldSx}
            />
          );
        }

        return null;
      })}

      {/* Static Apply Filters Button */}
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#444",
          color: "#fff",
          borderRadius: "50px",
          textTransform: "none",
          padding: "6px 20px",
          "&:hover": {
            backgroundColor: "#666",
          },
        }}
      >
        Apply Filters
      </Button>
    </Box>
  );
}

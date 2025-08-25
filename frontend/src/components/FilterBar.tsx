import React, { useState } from "react";
import { TextField, Button, Box, InputAdornment } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import axios from "axios";
import { API_BASE } from "../config";

interface Props {
  setEntitlements: (data: any) => void;
  setTabs: (tabs: { key: string; label: string }[]) => void;
  setFilters: (filters: any[]) => void;
}

export default function FilterBar({ setEntitlements, setTabs, setFilters }: Props) {
  const [userId, setUserId] = useState("");

  const handleSearch = async () => {
    if (!userId) return;
    try {
      const res = await axios.get(`${API_BASE}/user/${userId}`);
      const data = res.data;

      // normalize tabs
      const sidebarTabs = Object.keys(data.tabs || {}).map(k => ({ key: k, label: k }));
      setEntitlements(data);
      setTabs(sidebarTabs);

      // normalize filters
      const active = Object.keys(data.tabs || {})[0];
      const filtersObj = data.tabs?.[active]?.filters || {};
      const filtersArray = Object.entries(filtersObj).map(([key, value]) => ({
        key,
        label: key,
        type: "text",
        options: Array.isArray(value) ? value : undefined
      }));
      setFilters(filtersArray);
    } catch (err) {
      console.error("Error fetching user:", err);
      setEntitlements(null);
      setTabs([]);
      setFilters([]);
    }
  };

  return (
    <Box
      display="flex"
      gap={2}
      alignItems="center"
      justifyContent="center"
      flexWrap="wrap"
      sx={{
        padding: '20px',
        backgroundColor: '#1c1c1c',
        borderRadius: '8px',
        border: '1px solid #444',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.2)',
      }}
    >
      <TextField
        label="Search User ID"
        value={userId}
        onChange={(e) => setUserId(e.target.value)}
        sx={{
          maxWidth: 200,
          '& .MuiInputBase-input': { color: '#bbb' },
          '& .MuiInputLabel-root': { color: '#bbb' },
          '& .MuiOutlinedInput-root': {
            borderRadius: '50px', // Makes the search bar rounded
            '& fieldset': { borderColor: '#444' },
            '&:hover fieldset': { borderColor: '#666' },
            '&.Mui-focused fieldset': { borderColor: '#fff' },
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#bbb' }} />
            </InputAdornment>
          ),
        }}
      />
      <Button
        variant="contained"
        onClick={handleSearch}
        sx={{
          backgroundColor: '#333',
          color: '#fff',
          '&:hover': {
            backgroundColor: '#555',
            borderRadius: '50px',
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
}
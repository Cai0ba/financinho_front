"use client";

import React from "react";
import { Tabs, Tab, Box } from "@mui/material";

export default function AuthTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs value={value} onChange={handleChange} aria-label="auth tabs">
        <Tab label="Login" />
        <Tab label="Signup" />
      </Tabs>
      {value === 0 && <Box p={3}>Login Form</Box>}
      {value === 1 && <Box p={3}>Signup Form</Box>}
    </Box>
  );
}

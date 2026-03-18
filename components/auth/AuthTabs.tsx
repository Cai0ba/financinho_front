"use client";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import { useState } from "react";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

export default function AuthTabs() {
  // 🔹 Estado que controla qual aba está ativa
  const [activeTab, setActiveTab] = useState("login");

  // 🔹 Função chamada quando troca de aba
  const handleChange = (event: React.SyntheticEvent, newValue: string) => {
    setActiveTab(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Tabs
        value={activeTab} // 🔹 Quem está ativo
        onChange={handleChange} // 🔹 Função ao trocar
        aria-label="auth tabs"
        centered
      >
        <Tab label="Login" value="login" />
        <Tab label="Register" value="register" />
      </Tabs>

      {activeTab === "login" && (
        <Box sx={{ p: 3 }}>
          <LoginForm />
        </Box>
      )}

      {activeTab === "register" && (
        <Box sx={{ p: 3 }}>
          <RegisterForm />
        </Box>
      )}
    </Box>
  );
}

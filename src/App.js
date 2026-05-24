import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import Container from "./components/Container";
import Categories from "./components/Categories";
import BestSeller from "./components/BestSeller";

const Home = () => (
  <>
    <Container />
    <Categories />
    <BestSeller />
  </>
);

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Menu />

      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
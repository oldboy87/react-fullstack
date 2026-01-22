import "./App.css";
import { useEffect } from "react";
import { useState } from "react";
import MainSection from "./components/MainSection";
import About from "./components/About";
import MyForm from "./components/MyForm";
import MyMap from "./components/MyMap";
import MyRobots from "./components/MyRobots";
import MyInvestors from "./components/MyInvestors";
import MyModal from "./components/MyModal";

import { Routes, Route, Link } from "react-router";

//TODO: Had planned to append the following together to form the date value for investments table:
// let myDate = new Date();
// let year = myDate.getFullYear();
// let month = myDate.getMonth();
// let day = myDate.getDate();

export default function App() {
  const [selectedRobot, setSelectedRobot] = useState([]);
  console.error("Selected Robot:");
  console.error(selectedRobot);
  return (
    <>
      <div id="map-form">
        <MyMap />
        <MyForm robot={selectedRobot[0]} robotId={selectedRobot[1]} />
      </div>
      <Routes>
        <Route element={<MainSection />} path={"/"} />
      </Routes>
      <div id="robot-invest">
        <MyRobots setSelectedRobot={setSelectedRobot} />
        <MyInvestors />
      </div>
    </>
  );
}

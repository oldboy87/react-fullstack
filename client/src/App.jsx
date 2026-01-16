import "./App.css";
import Header from "./components/Header";
import MainSection from "./components/MainSection";
import About from "./components/About";
import MyForm from "./components/MyForm";
import MyMap from "./components/MyMap";

import { Routes, Route, Link } from "react-router";

export default function App() {
  return (
    <>
      {/* Anything within these comments at the top should NOT stay here */}
      <MyMap />
      {/* Anything within these comments at the top should NOT stay here */}
      <Header />
      <h1>Company Name</h1>
      <h2>Motto</h2>
      <Link to="/">Main</Link> | <Link to="/about">About</Link> |{" "}
      <Routes>
        {/* static paths */}
        <Route element={<MainSection />} path={"/"} />
        <Route element={<About />} path={"/about"} />
        <Route element={<MyForm />} path={"/feedback"} />
      </Routes>
    </>
  );
}

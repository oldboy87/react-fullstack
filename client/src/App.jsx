import "./App.css";
import Header from "./components/Header";
import MainSection from "./components/MainSection";
import About from "./components/About";
import MyForm from "./components/MyForm";
import MyMap from "./components/MyMap";

import { Routes, Route, Link } from "react-router";

const myFocus = () => {
  console.log(document.getElementById("contestant-test02"));
  document
    .getElementById("contestant-test01")
    .scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
};

export default function App() {
  return (
    <>
      {/* Anything within these comments at the top should NOT stay here */}
      <button onClick={myFocus}>Focus on contestant-test02</button>
      <MyMap />
      <button id="focusme">Focus on me!</button>
      {/* Anything within these comments at the top should NOT stay here */}
      {/* <Header />
      <h1>Company Name</h1>
      <h2>Motto</h2>
      <Link to="/">Main</Link> | <Link to="/about">About</Link> |{" "}
      <Routes> */}
      {/* static paths */}
      {/* <Route element={<MainSection />} path={"/"} />
        <Route element={<About />} path={"/about"} />
        <Route element={<MyForm />} path={"/feedback"} />
      </Routes> */}
    </>
  );
}

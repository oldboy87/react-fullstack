import { useEffect } from "react";
import { useState } from "react";
import { Routes, Route } from "react-router";
import MyRobotHeaders from "./MyRobotHeaders";
import MyRobotRow from "./MyRobotRow";
import MyRobotParams from "./MyRobotParams";

// const checkParams = (sort, val, robotsFetch) => {
//   console.log("checkParams:");
//   console.log(robotsFetch);
//   console.log(val);

//   // if (robotsFetch.length > 0) {
//   //   console.log("robotsFetch.length > 0");

//   // //TODO: Works for strings:
//   const myStringSorter = (arr, getter, order = "asc") =>
//     arr.sort(
//       order === "desc"
//         ? (a, b) => getter(b).localeCompare(getter(a))
//         : (a, b) => getter(a).localeCompare(getter(b)),
//     );

//   // //TODO: Works for numbers:
//   const myNumberSorter = (arr, getter, order = "asc") =>
//     arr.sort(
//       order === "desc"
//         ? (a, b) => getter(b) - getter(a)
//         : (a, b) => getter(a) - getter(b),
//     );

//   //TODO: Closest I could get to figuring out how to do both in one function. Rabbit hole detected. Abandon! Abandon!
//   // const mySorter = (arr, getter, order = "asc") =>
//   //   arr.sort(
//   //     typeof g === "string"
//   //       ? order === "desc"
//   //         ? (a, b) => getter(b).localeCompare(getter(a))
//   //         : (a, b) => getter(a).localeCompare(getter(b))
//   //       : order === "desc"
//   //         ? (a, b) => getter(b) - getter(a)
//   //         : (a, b) => getter(a) - getter(b),
//   //   );

//   if (robotsFetch.length > 0) {
//     console.log("robotsFetch.length > 0");

//     switch (val) {
//       case "name":
//         console.log("case: name");
//         myStringSorter(robotsFetch, (g) => g.name, sort);
//         console.log(robotsFetch);
//         break;
//       case "health":
//         console.log("case: health");
//         myNumberSorter(robotsFetch, (g) => g.health, sort);
//         console.log(robotsFetch);
//         break;
//       case "strength":
//         console.log("case: strength");
//         myNumberSorter(robotsFetch, (g) => g.strength, sort);
//         console.log(robotsFetch);
//         break;
//       case "endurance":
//         console.log("case: endurance");
//         myNumberSorter(robotsFetch, (g) => g.endurance, sort);
//         console.log(robotsFetch);
//         break;
//       case "speed":
//         console.log("case: speed");
//         myNumberSorter(robotsFetch, (g) => g.speed, sort);
//         console.log(robotsFetch);
//         break;
//     }
//   } else {
//     console.log("robotsFetch.length = 0");
//   }
// };

// // 0: Object { id: 1, name: "Atlas", health: 85, … }

// export default function MyRobots() {
//   const [robotsFetch, setRobotsFetch] = useState([]);
//   let [searchParams] = useSearchParams();
//   const sort = searchParams.get("sort");
//   const val = searchParams.get("val");

//   // useEffect(() => {
//   //   async function fetchData() {
//   //     console.log("MyRobots Fetch:");
//   //     const response = await fetch("http://localhost:8080/robots");
//   //     const data = await response.json();
//   //     console.log(data);
//   //     setRobotsFetch(data);
//   //   }
//   //   fetchData();
//   // }, []);

//   // const { id } = searchParams;
//   // console.log("ID:");
//   // console.log(id);
//   // fetch(`http://localhost:8080/robots/${id}`, {
//   //   method: "GET",
//   //   headers: {},
//   // });

//   useEffect(() => {
//     async function fetchData() {
//       console.log("MyRobots Fetch:");
//       const response = await fetch("http://localhost:8080/robots");
//       const data = await response.json();
//       console.log(data);
//       setRobotsFetch(data);
//     }
//     fetchData();
//   }, []);

//   const fetchQuery = checkParams(sort, val, robotsFetch);

//   console.log(searchParams);
//   console.log("fetchQuery:");
//   console.log(fetchQuery);
//   return (
//     // <div id="table">
//     //   <Outlet />
//     //   <Routes>
//     //     <Route element={<MyRobotsTable />} path={"/robots?sort=asc"} />
//     //   </Routes>
//     // </div>
//     <div id="table">
//       {/* <Outlet /> */}
//       <MyRobotHeaders sort={sort} val={val} />
//       {robotsFetch.map((item, index) => (
//         <MyRobotRow
//           key={item.name}
//           name={item.name}
//           index={index}
//           health={item.health}
//           strength={item.strength}
//           endurance={item.endurance}
//           speed={item.speed}
//           image={item.image}
//         />
//       ))}
//     </div>
//   );
// }

const checkParams = (sort, val, robotsFetch) => {
  console.log("checkParams:");
  console.log(robotsFetch);
  console.log(val);
  console.log(sort);

  // //TODO: Works for strings:
  const myStringSorter = (arr, getter, order = "asc") =>
    arr.sort(
      order === "desc"
        ? (a, b) => getter(b).localeCompare(getter(a))
        : (a, b) => getter(a).localeCompare(getter(b)),
    );

  // //TODO: Works for numbers:
  const myNumberSorter = (arr, getter, order = "asc") =>
    arr.sort(
      order === "desc"
        ? (a, b) => getter(b) - getter(a)
        : (a, b) => getter(a) - getter(b),
    );

  //TODO: Closest I could get to figuring out how to do both in one function. Rabbit hole detected. Abandon! Abandon!
  // const mySorter = (arr, getter, order = "asc") =>
  //   arr.sort(
  //     typeof g === "string"
  //       ? order === "desc"
  //         ? (a, b) => getter(b).localeCompare(getter(a))
  //         : (a, b) => getter(a).localeCompare(getter(b))
  //       : order === "desc"
  //         ? (a, b) => getter(b) - getter(a)
  //         : (a, b) => getter(a) - getter(b),
  //   );

  if (robotsFetch.length > 0) {
    console.log("robotsFetch.length > 0");

    switch (val) {
      case "name":
        console.log("case: name");
        myStringSorter(robotsFetch, (g) => g.name, sort);
        console.log(robotsFetch);
        break;
      case "health":
        console.log("case: health");
        myNumberSorter(robotsFetch, (g) => g.health, sort);
        console.log(robotsFetch);
        break;
      case "strength":
        console.log("case: strength");
        myNumberSorter(robotsFetch, (g) => g.strength, sort);
        console.log(robotsFetch);
        break;
      case "endurance":
        console.log("case: endurance");
        myNumberSorter(robotsFetch, (g) => g.endurance, sort);
        console.log(robotsFetch);
        break;
      case "speed":
        console.log("case: speed");
        myNumberSorter(robotsFetch, (g) => g.speed, sort);
        console.log(robotsFetch);
        break;
    }
  } else {
    console.log("robotsFetch.length = 0");
  }
};

export default function MyRobots({ setSelectedRobot }) {
  const [robotsFetch, setRobotsFetch] = useState([]);
  const [RobotParams, setRobotParams] = useState([]);
  console.log("RobotParams");
  console.log(RobotParams);
  // let [searchParams] = useSearchParams();
  const sort = RobotParams[0];
  const val = RobotParams[1];

  useEffect(() => {
    async function fetchData() {
      console.log("MyRobots Fetch:");
      const response = await fetch(
        "https://react-fullstack-server-b2ff.onrender.com/robots",
      );
      const data = await response.json();
      console.log(data);
      setRobotsFetch(data);
    }
    fetchData();
  }, []);

  checkParams(sort, val, robotsFetch);

  return (
    <div id="table">
      <Routes>
        <Route
          element={
            <MyRobotParams
              RobotParams={RobotParams}
              setRobotParams={setRobotParams}
            />
          }
          path={":robots"}
        />
      </Routes>
      <MyRobotHeaders sort={sort} val={val} />
      {robotsFetch.map((item, index) => (
        <MyRobotRow
          key={item.name}
          robotId={item.id}
          name={item.name}
          index={index}
          health={item.health}
          strength={item.strength}
          endurance={item.endurance}
          speed={item.speed}
          image={item.image}
          setSelectedRobot={setSelectedRobot}
        />
      ))}
    </div>
  );
}

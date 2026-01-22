import { useEffect } from "react";
import { useState } from "react";
import { Outlet, Link } from "react-router";
import MyRobotRow from "./MyRobotRow";
import MyRobotHeaders from "./MyRobotHeaders";

export default function MyRobotsTable() {
  const [robotsFetch, setRobotsFetch] = useState([]);
  let [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");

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
  return (
    <div id="table">
      <MyRobotHeaders />
      {robotsFetch.map((item, index) => (
        <MyRobotRow
          key={item.name}
          name={item.name}
          index={index}
          health={item.health}
          strength={item.strength}
          endurance={item.endurance}
          speed={item.speed}
          image={item.image}
        />
      ))}
    </div>
  );
}

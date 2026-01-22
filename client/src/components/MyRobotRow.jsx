import { Routes, Route, Outlet, Link } from "react-router";

// const updateSelected = (name, setSelectedRobot) => {
//   document
//     .getElementById("contestant-test01")
//     .scrollIntoView({ behavior: "smooth", block: "center", inline: "center" });
//   setSelectedRobot(name);
// };

export default function MyRobotRow({
  index,
  robotId,
  name,
  health,
  strength,
  endurance,
  speed,
  image,
  setSelectedRobot,
}) {
  console.log("MyRobotRow:");
  console.log(index);
  let MyIndex = "even";
  if (index % 2 === 0) {
    MyIndex = "even";
  } else {
    MyIndex = "odd";
  }

  const updateSelected = () => {
    document.getElementById(name, robotId).scrollIntoView({
      behavior: "smooth",
      block: "center",
      inline: "center",
    });
    setSelectedRobot([name, robotId]);
  };

  return (
    <div className="table-row" id={`row-${MyIndex}`}>
      <div>
        <button
          onClick={updateSelected}
          className="robot-entry-button"
          id={`portrait-${name}-button`}
        >
          <img src={image} alt={image}></img>
        </button>
      </div>
      <div>
        <Link to={"/robots?sort=asc&val=name"}>{name}</Link>
      </div>
      <div>
        <Link to={"/robots?sort=asc&val=health"}>{health}</Link>
      </div>
      <div>
        <Link to={"/robots?sort=asc&val=strength"}>{strength}</Link>
      </div>
      <div>
        <Link to={"/robots?sort=asc&val=endurance"}>{endurance}</Link>
      </div>
      <div>
        <Link to={"/robots?sort=asc&val=speed"}>{speed}</Link>
      </div>
    </div>
  );
}

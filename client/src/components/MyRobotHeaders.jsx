import { Link } from "react-router";

export default function MyRobotHeaders({ sort, val }) {
  return (
    <div className="table-row" id="table-headers">
      <div></div>
      <div>
        {val === "name" ? (
          sort === "asc" ? (
            <Link to={"/robots?sort=desc&val=name"}>Name</Link>
          ) : (
            <Link to={"/robots?sort=asc&val=name"}>Name</Link>
          )
        ) : (
          <Link to={"/robots?sort=asc&val=name"}>Name</Link>
        )}
      </div>
      <div>
        {val === "health" ? (
          sort === "asc" ? (
            <Link to={"/robots?sort=desc&val=health"}>Health</Link>
          ) : (
            <Link to={"/robots?sort=asc&val=health"}>Health</Link>
          )
        ) : (
          <Link to={"/robots?sort=asc&val=health"}>Health</Link>
        )}
      </div>
      <div>
        {val === "strength" ? (
          sort === "asc" ? (
            <Link to={"/robots?sort=desc&val=strength"}>Strength</Link>
          ) : (
            <Link to={"/robots?sort=asc&val=strength"}>Strength</Link>
          )
        ) : (
          <Link to={"/robots?sort=asc&val=strength"}>Strength</Link>
        )}
      </div>
      <div>
        {val === "endurance" ? (
          sort === "asc" ? (
            <Link to={"/robots?sort=desc&val=endurance"}>Endurance</Link>
          ) : (
            <Link to={"/robots?sort=asc&val=endurance"}>Endurance</Link>
          )
        ) : (
          <Link to={"/robots?sort=asc&val=endurance"}>Endurance</Link>
        )}
      </div>
      <div>
        {val === "speed" ? (
          sort === "asc" ? (
            <Link to={"/robots?sort=desc&val=speed"}>Speed</Link>
          ) : (
            <Link to={"/robots?sort=asc&val=speed"}>Speed</Link>
          )
        ) : (
          <Link to={"/robots?sort=asc&val=speed"}>Speed</Link>
        )}
      </div>
    </div>
  );
}

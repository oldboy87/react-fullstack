import { Link } from "react-router";

export default function MyInvestorHeaders({ sort, val }) {
  return (
    <div className="table-row" id="table-headers">
      <div>
        {val === "robot" ? (
          sort === "asc" ? (
            <Link to={"/investors?sort=desc&val=robot"}>Robot</Link>
          ) : (
            <Link to={"/investors?sort=asc&val=robot"}>Robot</Link>
          )
        ) : (
          <Link to={"/investors?sort=asc&val=robot"}>Robot</Link>
        )}
      </div>
      <div>
        {val === "investor" ? (
          sort === "asc" ? (
            <Link to={"/investors?sort=desc&val=investor"}>Investor</Link>
          ) : (
            <Link to={"/investors?sort=asc&val=investor"}>Investor</Link>
          )
        ) : (
          <Link to={"/investors?sort=asc&val=investor"}>Investor</Link>
        )}
      </div>
      <div>
        {val === "money" ? (
          sort === "asc" ? (
            <Link to={"/investors?sort=desc&val=money"}>Credits</Link>
          ) : (
            <Link to={"/investors?sort=asc&val=money"}>Credits</Link>
          )
        ) : (
          <Link to={"/investors?sort=asc&val=money"}>Credits</Link>
        )}
      </div>
    </div>
  );
}

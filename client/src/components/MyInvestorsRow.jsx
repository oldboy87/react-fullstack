import { Link } from "react-router";

export default function MyInvestorRow({ index, robot, investor, money, date }) {
  console.log("MyInvestorRow:");
  console.log(index);
  let MyIndex = "even";
  if (index % 2 === 0) {
    MyIndex = "even";
  } else {
    MyIndex = "odd";
  }

  return (
    <div className="table-row" id={`row-${MyIndex}`}>
      <div>
        <Link to={"/investors?sort=asc&val=robot"}>{robot}</Link>
      </div>
      <div>
        <Link to={"/investors?sort=asc&val=investor"}>{investor}</Link>
      </div>
      <div>
        <Link to={"/investors?sort=asc&val=money"}>{money}</Link>
      </div>
    </div>
  );
}

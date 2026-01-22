import { useEffect } from "react";
import { useState } from "react";
import { Routes, Route, Outlet, Link } from "react-router";
// import { useSearchParams } from "react-router";
import MyInvestorHeaders from "./MyInvestorHeaders";
import MyInvestorRow from "./MyInvestorsRow";
import MyInvestorParams from "./MyInvestorParams";

const checkParams = (sort, val, investorsFetch) => {
  console.log("checkParams:");
  console.log(investorsFetch);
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

  if (investorsFetch.length > 0) {
    console.log("investorsFetch.length > 0");

    switch (val) {
      case "robot":
        console.log("case: robot");
        myStringSorter(investorsFetch, (g) => g.robot, sort);
        console.log(investorsFetch);
        break;
      case "investor":
        console.log("case: investor");
        myStringSorter(investorsFetch, (g) => g.investor, sort);
        console.log(investorsFetch);
        break;
      case "money":
        console.log("case: money");
        myNumberSorter(investorsFetch, (g) => g.money, sort);
        console.log(investorsFetch);
        break;
    }
  } else {
    console.log("investorsFetch.length = 0");
  }
};

export default function MyInvestors() {
  const [investorsFetch, setInvestorsFetch] = useState([]);
  const [InvestorParams, setInvestorParams] = useState([]);
  console.log("InvestorParams");
  console.log(InvestorParams);
  // let [searchParams] = useSearchParams();
  const sort = InvestorParams[0];
  const val = InvestorParams[1];

  useEffect(() => {
    async function fetchData() {
      console.log("MyInvestors Fetch:");
      const response = await fetch(
        "https://react-fullstack-server-b2ff.onrender.com/investors",
      );
      const data = await response.json();
      console.log(data);
      setInvestorsFetch(data);
    }
    fetchData();
  }, []);

  checkParams(sort, val, investorsFetch);

  // console.log(searchParams);
  // console.log("fetchQuery:");
  // console.log(fetchQuery);
  return (
    <div id="table">
      <Routes>
        <Route
          element={
            <MyInvestorParams
              InvestorParams={InvestorParams}
              setInvestorParams={setInvestorParams}
            />
          }
          path={":robots"}
        />
      </Routes>
      <MyInvestorHeaders sort={sort} val={val} />
      {investorsFetch.map((item, index) => (
        <MyInvestorRow
          key={item.id}
          investor={item.investor}
          index={index}
          robot={item.robot}
          money={item.money}
        />
      ))}
    </div>
  );
}

import { useSearchParams } from "react-router";
import { useMemo } from "react";

export default function MyRobotParams({ setRobotParams }) {
  let [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");
  const val = searchParams.get("val");
  useMemo(() => setRobotParams([sort, val]), [sort, val]);

  return;
}

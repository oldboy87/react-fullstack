import { useSearchParams } from "react-router";
import { useMemo } from "react";

export default function MyInvestorParams({ setInvestorParams }) {
  let [searchParams] = useSearchParams();
  const sort = searchParams.get("sort");
  const val = searchParams.get("val");
  useMemo(() => setInvestorParams([sort, val]), [sort, val]);

  return;
}

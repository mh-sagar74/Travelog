"use client";

import { Box } from "@mui/material";
import Pagination from "@mui/material/Pagination";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

function DynamicPagination({ total }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialPage = Number(searchParams.get("page")) || 1;
  const [pageValue, setPageValue] = useState(initialPage);

  const handlePagination = (_, value) => {
    setPageValue(value);
    router.push(`/blog?page=${value}`);
  };

  return (
    <>
      <Pagination
        count={total}
        shape="rounded"
        page={pageValue}
        onChange={handlePagination}
      />
    </>
  );
}

export default DynamicPagination;

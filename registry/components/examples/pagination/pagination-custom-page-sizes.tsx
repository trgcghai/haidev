"use client";

import { useState } from "react";
import { Pagination } from "@/registry/components/components/pagination/pagination";

const totalItems = 83;

export default function PaginationCustomPageSizes() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  return (
    <Pagination
      page={page}
      totalPages={Math.ceil(totalItems / pageSize)}
      totalItems={totalItems}
      pageSize={pageSize}
      onPageChange={setPage}
      onPageSizeChange={(size) => {
        setPageSize(size);
        setPage(1);
      }}
      pageSizeOptions={[5, 15, 30]}
    />
  );
}

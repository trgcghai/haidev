"use client";

import { useState } from "react";
import { Pagination } from "@/registry/components/components/pagination/pagination";

const totalItems = 83;
const pageSize = 10;

export default function PaginationFixedPageSize() {
  const [page, setPage] = useState(1);

  return (
    <Pagination
      page={page}
      totalPages={Math.ceil(totalItems / pageSize)}
      totalItems={totalItems}
      pageSize={pageSize}
      onPageChange={setPage}
      allowPageSizeChange={false}
    />
  );
}

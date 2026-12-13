"use client";

import { useState } from "react";
import { Pagination } from "@/registry/components/components/pagination/pagination";

export default function PaginationMultiplePagesOnly() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [singlePage, setSinglePage] = useState(false);
  const totalItems = singlePage ? 5 : 83;

  return (
    <div>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={singlePage}
          onChange={(event) => {
            setSinglePage(event.target.checked);
            setPage(1);
          }}
        />
        Limit to 5 items
      </label>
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
        showControlsOnlyWhenMultiplePages
      />
    </div>
  );
}

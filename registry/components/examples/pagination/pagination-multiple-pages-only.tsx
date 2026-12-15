"use client";

import { useState } from "react";
import { Pagination } from "@/registry/components/components/pagination/pagination";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function PaginationMultiplePagesOnly() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [singlePage, setSinglePage] = useState(false);
  const totalItems = singlePage ? 5 : 83;

  return (
    <div>
      <div className="flex justify-center items-center gap-4 mb-4">
        <Label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={singlePage}
            onCheckedChange={(checked) => {
              setSinglePage(checked);
              setPage(1);
            }}
          />
          Limit to 5 items
        </Label>
      </div>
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

"use client";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

interface PaginationProps {
  // Current page number (1-based index)
  page: number;

  // Total number of pages
  totalPages: number;

  // Total number of items across all pages
  totalItems: number;

  // Number of items per page
  pageSize: number;

  // Callback function to handle page changes
  onPageChange: (page: number) => void;

  // Callback function to handle page size changes
  onPageSizeChange?: (size: number) => void;

  // Flag to allow or disallow changing the page size
  allowPageSizeChange?: boolean;

  // Optional array of page size options to display in the dropdown
  pageSizeOptions?: number[];

  // Show pagination controls only when there are multiple pages
  showControlsOnlyWhenMultiplePages?: boolean;

  // Show items count, hide this will also hide the page size select dropdown, which means the user cannot change the page size
  showItemsCount?: boolean;

  className?: string;
}

function getPageNumbers(
  current: number,
  total: number,
): (number | "ellipsis")[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | "ellipsis")[] = [];
  const start = Math.max(2, current - 2);
  const end = Math.min(total - 1, current + 2);

  if (current <= 3) {
    pages.push(1);
  } else {
    pages.push("ellipsis");
  }

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (total - current < 3) {
    pages.push(total);
  } else {
    pages.push("ellipsis");
  }

  return pages;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  allowPageSizeChange = true,
  pageSizeOptions = PAGE_SIZE_OPTIONS,
  showControlsOnlyWhenMultiplePages = false,
  showItemsCount = true,
  className,
}: PaginationProps) {
  const offset = (page - 1) * pageSize;
  const firstItem = offset < totalItems ? offset + 1 : 0;
  const lastItem =
    firstItem === 0 ? 0 : Math.min(offset + pageSize, totalItems);
  const pageNumbers = getPageNumbers(page, totalPages);

  return (
    <div
      className={cn("flex flex-wrap items-center gap-3 sm:gap-4", className)}
    >
      {showItemsCount && (
        <div className="flex min-w-0 flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>
            {firstItem} - {lastItem} of {totalItems} items
          </span>
          {allowPageSizeChange && (
            <Select
              value={String(pageSize)}
              onValueChange={(v) => {
                if (allowPageSizeChange && onPageSizeChange) {
                  onPageSizeChange(Number(v));
                }
              }}
            >
              <SelectTrigger className="w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="min-w-20!">
                {pageSizeOptions.map((size) => (
                  <SelectItem key={size} value={String(size)}>
                    {size}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      )}

      {((showControlsOnlyWhenMultiplePages && totalPages > 1) ||
        !showControlsOnlyWhenMultiplePages) && (
        <div className="flex max-w-full flex-wrap items-center justify-end gap-1">
          <Button
            variant="outline"
            size="icon-lg"
            disabled={page <= 1}
            onClick={() => onPageChange(1)}
            aria-label="First page"
          >
            <ChevronsLeft className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
            aria-label="Previous page"
          >
            <ChevronLeft className="size-4" />
          </Button>

          {pageNumbers.map((p, i) =>
            p === "ellipsis" ? (
              <span
                key={`ellipsis-${i}`}
                className="px-1 text-muted-foreground"
              >
                ...
              </span>
            ) : (
              <Button
                key={p}
                variant={p === page ? "default" : "outline"}
                size="icon-lg"
                onClick={() => onPageChange(p)}
              >
                {p}
              </Button>
            ),
          )}

          <Button
            variant="outline"
            size="icon-lg"
            disabled={page >= totalPages}
            onClick={() => onPageChange(page + 1)}
            aria-label="Next page"
          >
            <ChevronRight className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon-lg"
            disabled={page >= totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label="Last page"
          >
            <ChevronsRight className="size-4" />
          </Button>
        </div>
      )}
    </div>
  );
}

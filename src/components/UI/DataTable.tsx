import { useEffect, useState, type ReactNode } from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type Cell,
  type ColumnDef,
  type ColumnFiltersState,
  type PaginationState,
  type RowData,
  type SortingState,
} from "@tanstack/react-table";
import theme from "../../theme/Theme";

declare module "@tanstack/react-table" {
  interface ColumnMeta<TData extends RowData, TValue> {
    widthPt?: number | string;
    align?: "left" | "center" | "right";
    headerAlign?: "left" | "center" | "right";
    noWrap?: boolean;
  }
}

type TanStackDataTableColumnDef<TData extends RowData> = ColumnDef<
  TData,
  unknown
>;

type DataTableAliasKey<TData extends RowData> = Extract<keyof TData, string>;

export interface DataTableAliasColumnDef<TData extends RowData> {
  id?: string;
  key?: DataTableAliasKey<TData>;
  field?: DataTableAliasKey<TData>;
  accessorKey?: DataTableAliasKey<TData>;
  accessorFn?: (row: TData) => unknown;
  header?: TanStackDataTableColumnDef<TData>["header"];
  body?: (row: TData) => ReactNode;
  cell?: TanStackDataTableColumnDef<TData>["cell"];
  enableSorting?: boolean;
  meta?: TanStackDataTableColumnDef<TData>["meta"];
}

export type DataTableColumnDef<TData extends RowData> =
  | TanStackDataTableColumnDef<TData>
  | DataTableAliasColumnDef<TData>;

export interface DataTableProps<TData extends RowData> {
  data: TData[];
  columns: DataTableColumnDef<TData>[];
  columnFilters?: ColumnFiltersState;
  globalFilter?: string;
  paginate?: boolean;
  initialSorting?: SortingState;
  formatPagination?: boolean;
  onClick?: (row: TData) => void;
  dynamicHeight?: boolean;
  tableMaxHeight?: number | string;
}

const defaultPagination: PaginationState = {
  pageIndex: 0,
  pageSize: 10,
};

const defaultSorting: SortingState = [];

const formatPaginationValue = (value: number, shouldFormat: boolean) => {
  if (!shouldFormat) {
    return String(value);
  }

  return value.toString().padStart(2, "0");
};

const getColumnWidth = (widthPt?: number | string) => {
  if (typeof widthPt === "number") {
    return `${widthPt}px`;
  }

  return widthPt;
};

const isAliasColumn = <TData extends RowData>(
  column: DataTableColumnDef<TData>,
): column is DataTableAliasColumnDef<TData> => {
  return "key" in column || "body" in column || "field" in column;
};

const normalizeColumns = <TData extends RowData>(
  columns: DataTableColumnDef<TData>[],
): TanStackDataTableColumnDef<TData>[] => {
  return columns.map((column, index) => {
    if (!isAliasColumn(column)) {
      return column;
    }

    const accessorKey = column.accessorKey ?? column.key ?? column.field;
    const resolvedCell =
      column.cell ??
      (column.body
        ? ({ row }) => {
            return column.body?.(row.original);
          }
        : undefined);

    return {
      id: column.id ?? accessorKey ?? `column_${index + 1}`,
      accessorKey,
      accessorFn: column.accessorFn,
      header: column.header,
      cell: resolvedCell,
      enableSorting:
        column.enableSorting ?? Boolean(accessorKey || column.accessorFn),
      meta: column.meta,
    };
  });
};

const renderCellValue = <TData extends RowData>(cell: Cell<TData, unknown>) => {
  const value = cell.getValue();

  if (value === null || value === undefined) {
    return "";
  }

  if (value instanceof Date) {
    return value.toLocaleString();
  }

  if (typeof value === "string" || typeof value === "number") {
    return value;
  }

  if (typeof value === "boolean") {
    return value ? "true" : "false";
  }

  return String(value);
};

export const DataTable = <TData extends RowData>({
  data,
  columns,
  columnFilters,
  globalFilter,
  paginate = true,
  initialSorting = defaultSorting,
  formatPagination = false,
  onClick,
  dynamicHeight = false,
  tableMaxHeight,
}: DataTableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState>(initialSorting);
  const [activeColumnFilters, setActiveColumnFilters] =
    useState<ColumnFiltersState>(columnFilters ?? []);
  const [activeGlobalFilter, setActiveGlobalFilter] = useState<string>(
    globalFilter ?? "",
  );
  const [pagination, setPagination] =
    useState<PaginationState>(defaultPagination);

  useEffect(() => {
    setSorting(initialSorting);
  }, [initialSorting]);

  useEffect(() => {
    setActiveColumnFilters(columnFilters ?? []);
  }, [columnFilters]);

  useEffect(() => {
    setActiveGlobalFilter(globalFilter ?? "");
  }, [globalFilter]);

  const normalizedColumns = normalizeColumns(columns);

  const table = useReactTable({
    data,
    columns: normalizedColumns,
    state: {
      sorting,
      columnFilters: activeColumnFilters,
      globalFilter: activeGlobalFilter,
      pagination,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setActiveColumnFilters,
    onGlobalFilterChange: setActiveGlobalFilter,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: paginate ? getPaginationRowModel() : undefined,
  });

  const rows = table.getRowModel().rows;
  const visibleColumnCount = table.getVisibleLeafColumns().length;
  const containerMaxHeight =
    tableMaxHeight ?? (dynamicHeight ? "calc(100vh - 320px)" : 520);

  return (
    <Paper
      elevation={0}
      sx={{
        overflow: "hidden",
        borderRadius: 3,
        border: "1px solid",
        borderColor: theme.palette.secondary.light,
        backgroundColor: "background.paper",
        marginTop: 2,
      }}
    >
      <TableContainer
        sx={{
          maxHeight: containerMaxHeight,
          minHeight: 100,
        }}
      >
        <Table stickyHeader size="medium" sx={{ minWidth: "100%" }}>
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  const align = meta?.headerAlign ?? meta?.align ?? "left";

                  return (
                    <TableCell
                      key={header.id}
                      align={align}
                      sortDirection={header.column.getIsSorted() || false}
                      sx={{
                        width: getColumnWidth(meta?.widthPt),
                        backgroundColor: theme.palette.primary.light,
                        fontWeight: 700,
                        color: theme.palette.primary.contrastText,
                        borderBottomColor: "divider",
                        whiteSpace: meta?.noWrap ? "nowrap" : "normal",
                      }}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <TableSortLabel
                          active={header.column.getIsSorted() !== false}
                          direction={
                            header.column.getIsSorted() === "desc"
                              ? "desc"
                              : "asc"
                          }
                          onClick={header.column.getToggleSortingHandler()}
                          sx={{
                            "& .MuiTableSortLabel-icon": {
                              opacity: 0,
                            },
                            "&:hover .MuiTableSortLabel-icon": {
                              opacity: 0,
                            },
                            "&.Mui-active .MuiTableSortLabel-icon": {
                              opacity: 1,
                            },
                          }}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                        </TableSortLabel>
                      ) : (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableHead>

          <TableBody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <TableRow
                  key={row.id}
                  hover={Boolean(onClick)}
                  onClick={onClick ? () => onClick(row.original) : undefined}
                  sx={{
                    cursor: onClick ? "pointer" : "default",
                    "&:last-child td": { borderBottom: 0 },
                  }}
                >
                  {row.getVisibleCells().map((cell) => {
                    const meta = cell.column.columnDef.meta;

                    return (
                      <TableCell
                        key={cell.id}
                        align={meta?.align ?? "left"}
                        sx={{
                          width: getColumnWidth(meta?.widthPt),
                          whiteSpace: meta?.noWrap ? "nowrap" : "normal",
                          color: "text.secondary",
                          borderBottomColor: "divider",
                        }}
                      >
                        {cell.column.columnDef.cell
                          ? flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )
                          : renderCellValue(cell)}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={visibleColumnCount || 1}
                  align="center"
                  sx={{ py: 6 }}
                >
                  <Box>
                    <Typography
                      variant="subtitle1"
                      fontWeight={600}
                      color="text.primary"
                    >
                      No records found
                    </Typography>
                  </Box>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {paginate ? (
        <TablePagination
          sx={{
            overflow: "hidden", 
            "& .MuiTablePagination-toolbar": {
              flexWrap: "wrap", 
              justifyContent: "center",
              gap: 1,
            },
            "& .MuiTablePagination-spacer": {
              display: "none", 
            },
            "& .MuiTablePagination-selectLabel": {
              margin: 0,
            },
            "& .MuiTablePagination-displayedRows": {
              margin: 0,
            },
          }}
          component="div"
          count={table.getFilteredRowModel().rows.length}
          page={pagination.pageIndex}
          onPageChange={(_, nextPage) => {
            table.setPageIndex(nextPage);
          }}
          rowsPerPage={pagination.pageSize}
          onRowsPerPageChange={(event) => {
            const nextPageSize = Number(event.target.value);

            table.setPageSize(nextPageSize);
          }}
          rowsPerPageOptions={[5, 10, 25, 50]}
          labelDisplayedRows={({ from, to, count }) => {
            const formattedFrom = formatPaginationValue(from, formatPagination);
            const formattedTo = formatPaginationValue(to, formatPagination);
            const formattedCount = formatPaginationValue(
              count,
              formatPagination,
            );

            return `${formattedFrom}-${formattedTo} of ${formattedCount}`;
          }}
        />
      ) : null}
    </Paper>
  );
};

export default DataTable;

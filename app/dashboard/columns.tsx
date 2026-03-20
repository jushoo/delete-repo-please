"use client";

import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { ColumnDef } from "@tanstack/react-table";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export type Repo = {
  id: number;
  name: string;
  isPrivate: boolean;
  description: string;
  createdAt: string;
  updatedAt: string;
  owner: string;
};

export const columns: ColumnDef<Repo>[] = [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
  },
  {
    accessorKey: "name",
    header: "Name",
  },

  {
    accessorKey: "description",
    header: "Description",
    cell: ({ row }) => {
      const description = row.original.description;
      if (!description) return null;

      return (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="block max-w-[300px] truncate cursor-help">
              {description}
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-md">{description}</p>
          </TooltipContent>
        </Tooltip>
      );
    },
  },
  {
    accessorKey: "isPrivate",
    header: "Private",
    cell: ({ row }) => (
      <Badge
        variant={row.original.isPrivate ? "secondary" : "outline"}
        className="capitalize"
      >
        {row.original.isPrivate ? "Private" : "Public"}
      </Badge>
    ),
  },
  {
    accessorKey: "createdAt",
    header: "Created At",
    cell: ({ row }) => {
      const date = new Date(row.original.createdAt);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Updated At",
    cell: ({ row }) => {
      const date = new Date(row.original.updatedAt);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    },
  },
];

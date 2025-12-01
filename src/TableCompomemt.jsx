import React, { useMemo, useState } from "react";
import { useMaterialReactTable, MaterialReactTable } from "material-react-table";
import { Typography, IconButton, Tooltip } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

import { useNavigate } from "react-router-dom";
const TableComponent = ({ tableRows = [], columns, state = false, error }) => {

  const navigate = useNavigate();

const handleView = (row) => {
  navigate(`/users/${row.id}`);
};
  const handleDelete = (row) => {
 
    navigate(`/delete/${row.id}`);
  };
  const handleEdit=(row)=>{
    navigate(`/edit/${row.id}`)

  }
  


 
  const enhancedColumns = useMemo(() => [
    ...columns,
    {
      id: "actions",
      header: "Actions",
      size: 120,
      Cell: ({ row }) => (
        <div style={{ display: "flex", gap: "0.25rem" }}>
          <Tooltip title="Edit">
            <IconButton size="small" color="primary" onClick={() => handleEdit(row.original)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" color="error" onClick={() => handleDelete(row.original)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="View">
            <IconButton size="small" color="secondary" onClick={() => handleView(row.original)}>
              <VisibilityIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </div>
      ),
    },
  ], [columns]);

  const table = useMaterialReactTable({
    columns: enhancedColumns,
    data: tableRows,
    state: { isLoading: state },
    enableSorting: true,
    defaultColumn: {
      sortingFn: "alphanumeric",
      maxSize: 300,
      minSize: 80,
      size: 180,
      grow: true,
    },
  });

  return (
    <>
      <Typography variant="h6" gutterBottom>Residents Management</Typography>
      {error && <p style={{ color: "red" }}>❌ Failed to load data: {error.message}</p>}
      <MaterialReactTable table={table} />

     
     
    </>
  );
};

export default TableComponent;

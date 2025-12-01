import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Button, Typography } from "@mui/material";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const UserDeletePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const handleDelete = async () => {
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete user");
      const data = await res.json();
      console.log("Deleted user:", data);
      alert("User deleted successfully!");
      navigate("/"); // redirect back to table after deletion
    } catch (err) {
      console.error(err);
      alert("Failed to delete user");
    }
  };

  return (
    <div
      style={{
        height: "300px",
        width: "400px",
        backgroundColor: "rgba(102, 14, 80, 1)",
        color: "white",
        textAlign: "center",
        borderRadius: "20px",
        margin: "50px auto",
        paddingTop: "50px",
      }}
    >
      <Typography variant="h5" gutterBottom>
        Are you sure you want to delete this user?
      </Typography>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px", marginTop: "30px" }}>
        <Button variant="contained" color="error" onClick={handleDelete}>
          Delete
        </Button>
        <Button variant="contained" color="primary" component={Link} to="/">
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default UserDeletePage;

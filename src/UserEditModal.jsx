import  { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button, TextField, Typography } from "@mui/material";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const UserEditModal = () => {
  const { id } = useParams();
  const navigate = useNavigate();
 const handleEdit = async () => {
    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to update user");
      const updatedUser = await res.json();
      console.log("Updated user:", updatedUser);
      navigate(`/users/${id}`); // Redirect to view page after edit
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };
 const { data, isLoading, error } = useQuery({
  queryKey: ["user", id],
  queryFn: async () => {
    const res = await fetch(`${BASE_URL}/${id}`);
    if (!res.ok) throw new Error("Failed to fetch user");
    return res.json();
  }
});


  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    age: "",
    gender: "",
    email: "",
    phone: "",
    username: "",
    birthDate: "",
  });

  // Populate form with fetched data
  useEffect(() => {
    if (data) {
      setFormData({
        firstName: data.firstName || "",
        lastName: data.lastName || "",
        age: data.age || "",
        gender: data.gender || "",
        email: data.email || "",
        phone: data.phone || "",
        username: data.username || "",
        birthDate: data.birthDate || "",
      });
    }
  }, [data]);

  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading user</h2>;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

 

  return (
    <div style={{ width: "400px", margin: "50px auto", textAlign: "center" }}>
      <Typography variant="h5" gutterBottom>Edit User</Typography>
      {Object.keys(formData).map((key) => (
        <TextField
          key={key}
          label={key}
          name={key}
          value={formData[key]}
          onChange={handleChange}
          variant="outlined"
          fullWidth
          margin="normal"
        />
      ))}
      <Button
        variant="contained"
        color="primary"
        onClick={handleEdit}
        style={{ marginTop: "20px" }}
      >
        Save Changes
      </Button>
      <Button
        variant="outlined"
        color="secondary"
        onClick={() => navigate(-1)}
        style={{ marginTop: "10px", marginLeft: "10px" }}
      >
        Cancel
      </Button>
    </div>
  );
};

export default UserEditModal;

import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Button, Typography } from "@mui/material";

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const UserViewPage = () => {
  const { id } = useParams();

  
  const { data, isLoading, error } = useQuery({
    queryKey: ["user", id],
    queryFn: async () => {
      const res = await fetch(`${BASE_URL}/${id}`);
      if (!res.ok) throw new Error("Failed to fetch user");
      return res.json();
    }
  });
const user = data;
  if (isLoading) return <h2>Loading...</h2>;
  if (error) return <h2>Error loading user</h2>;
 return (
  <>
  <div style={{height:"500px" ,width:"400px",backgroundColor:"rgba(102, 14, 80, 1)",color:"white",alignItems:"center",marginTop:"50px",textAlign:"center",borderRadius:"20px",marginLeft:"30%"}}>

      <img src={user.image} alt="" style={{height:"150px",width:"180px"}} />
<div>
  <h4>{user.firstName}</h4>
   <h4>{user.lasttname}</h4>
    <h4>{user.age}</h4>
     <h4>{user.gender}</h4>
      <h4>{user.phone}</h4>
      <h4>{user.role}</h4>
      <h4>{user.height}</h4>
      <h4>{user.university}</h4>
 
      <h4>{user.macAddress}</h4>
</div>
  
  
        <Button
        variant="contained"
        color="primary"
        style={{ marginTop: "20px" ,}}
        component={Link}
        to="/"

        
      >
        Back
      </Button>
        </div>
      </>
  );
};

export default UserViewPage;

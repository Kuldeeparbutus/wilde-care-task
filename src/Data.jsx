import React from 'react'
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
const Data = () => {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL;

  const fetchUsers = async () => {
    const res = await fetch(`${BASE_URL}`);
    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
  };

  const querykey = "get-users";

  const columns = useMemo(
    () => [
      { accessorKey: "id", header: "ID", enableSorting: true },
      { accessorKey: "firstName", header: "First Name", enableSorting: true },
      { accessorKey: "lastName", header: "Last Name", enableSorting: true },
    
      { accessorKey: "gender", header: "Gender", enableSorting: true },
      { accessorKey: "email", header: "Email", enableSorting: true },
      { accessorKey: "phone", header: "Phone", enableSorting: true },
    ],
    []
  );
  

  const { data, isLoading, error } = useQuery({
    queryKey: [querykey],
    queryFn: fetchUsers,
  });

  const tableRows = useMemo(() => {
    return (
      data?.users?.map((user) => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
     img:user.image,
        gender: user.gender,
        email: user.email,
        phone: user.phone,
      })) || []
    );
  }, [data]);
  return (
    <div>
      
    </div>
  )
}

export default Data

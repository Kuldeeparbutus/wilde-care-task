import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import TableComponent from "./TableCompomemt";


const PeopleList = () => {
  const BASE_URL = import.meta.env.VITE_API_BASE_URL;

 

  const querykey = "users";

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
      queryFn: async () => {
      const res = await fetch(`${BASE_URL}`);
      if (!res.ok) throw new Error("Failed to fetch user");
      const json=await res.json()
      return json.users;
    }
  });

  const tableRows = useMemo(() => {
    return (
      data?.map((user) => ({
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        image:user.image,
        gender: user.gender,
        email: user.email,
        phone: user.phone,
      })) || []
    );
  }, [data]);

  return (
    <div>
      <TableComponent columns={columns} tableRows={tableRows} state={isLoading} error={error} />
    </div>
  );
};

export default PeopleList;

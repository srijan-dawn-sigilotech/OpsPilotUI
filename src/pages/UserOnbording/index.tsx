import { Box } from "@mui/material"
import { useNavigate } from "react-router-dom"
import { ROUTES } from "../../routes/Routes";
import { DataTable, type DataTableColumnDef } from "../../components/UI/DataTable";
import DataTableContainer from "../../components/UI/DataTableContainer";

type User = {
  userId: number;
  email: string;
  username: string;
  createdAt: string;
  roleName: string;
  companyName: string;
};

const UserOnboarding = () => {
    const navigate = useNavigate();
    const handleClick = () => { navigate(ROUTES.formUserOnboarding) }

    const columns: DataTableColumnDef<User>[] = [
      {
        key: "username",
        header: "User Name"
      },
      {
        key: "email",
        header: "Email",
      },
      {
        key: "roleName",
        header: "Role",
      },
      {
        key: "companyName",
        header: "Company",
      },
      {
        key: "createdAt",
        header: "Created At",
        body: (row) => new Date(row.createdAt).toLocaleString(),
      },
    ];

    const users: User[] = [
      {
        userId: 31,
        email: "riya+c1@sigilotech.com",
        username: "Riya",
        createdAt: "2026-03-17T05:15:23.254Z",
        roleName: "COMMANDER",
        companyName: "c",
      },
      {
        userId: 32,
        email: "riya+a3@sigilotech.com",
        username: "Riya",
        createdAt: "2026-03-17T05:40:20.908Z",
        roleName: "OPERATOR",
        companyName: "c",
      },
      {
        userId: 33,
        email: "riya+c2@sigilotech.com",
        username: "Riya",
        createdAt: "2026-03-17T05:45:04.221Z",
        roleName: "OPERATOR",
        companyName: "c",
      },
      {
        userId: 34,
        email: "riya+c4@sigilotech.com",
        username: "RiyaC4",
        createdAt: "2026-03-17T07:19:09.980Z",
        roleName: "COMMANDER",
        companyName: "c",
      }
    ];

  return (
       <>
    
        <Box className="w-full flex">
          <div className="ml-auto mb-2">
            <button 
              className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
              onClick={()=>handleClick()}
            >
              User Onboard
            </button>
          </div>
        </Box>
        
        <DataTableContainer title="User Table">
          <DataTable<User> data={users} columns={columns} />
        </DataTableContainer>
      </>
  )
}

export default UserOnboarding
import { Box } from "@mui/material";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { DataTable, type DataTableColumnDef } from "../../components/UI/DataTable";
import DataTableContainer from "../../components/UI/DataTableContainer";
import { axiosClient } from "../../services/axios";
import OnboardUsers from "./UserOnboardingForm";
import NotificationAppSnackbar from "../../components/UI/NotificationAppSnackbar";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CancelIcon from "@mui/icons-material/Cancel";
import axios from "axios";

type User = {
  userId: number;
  email: string;
  username: string;
  createdAt: string;
  roleName: string;
  companyName: string;
};

const UserOnboarding = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [openModal, setOpenModal] = useState(false);

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [snackBarMessage, setSnackBarMessage] = useState("");

  const { control, handleSubmit, reset } = useForm();

  // 🔥 Fetch Users
  const fetchUsers = async () => {
    try {
      const meRes = await axiosClient().get("auth/me");
      const companyId = meRes.data.user.company.companyId;

      const usersRes = await axiosClient().get(
        `/users/getUsersByCompanyId/${companyId}`
      );

      setUsers(usersRes.data);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // 🔥 Submit Handler
  const onSubmitHandler = async (data: any) => {
    try {
      await axiosClient().post("/auth/register", {
        role: data.role,
        email: data.email,
        password: "12345",
        username: data.username,
      });

      setOpenModal(false);
      reset();
      fetchUsers();

      setIsSuccess(true);
      setSnackBarMessage("User Registered Successfully");
      setOpenSnackbar(true);

    } catch (error: unknown) {
      setIsSuccess(false);
      setSnackBarMessage("Registration Failed");
      setOpenSnackbar(true);

      if (axios.isAxiosError(error)) {
        console.error(error.response?.data);
      }
    }
  };

  const columns: DataTableColumnDef<User>[] = [
    { key: "username", header: "User Name" },
    { key: "email", header: "Email" },
    { key: "roleName", header: "Role" },
    { key: "companyName", header: "Company" },
    {
      key: "createdAt",
      header: "Created At",
      body: (row) => new Date(row.createdAt).toLocaleString(),
    },
  ];

  return (
    <>
      {/* Button */}
      <Box className="w-full flex">
        <div className="ml-auto mb-2">
          <button
            className="bg-blue-500 text-white px-4 py-2 mb-3 rounded-md hover:bg-blue-600"
            onClick={() => setOpenModal(true)}
          >
            User Onboard
          </button>
        </div>
      </Box>

      {/* Table */}
      <DataTableContainer title="User Table">
        {loading ? (
          <div className="text-center py-4">Loading...</div>
        ) : (
          <DataTable<User> data={users} columns={columns} />
        )}
      </DataTableContainer>

      {/* Modal */}
      <OnboardUsers
        open={openModal}
        title="Onboard User"
        onClose={() => setOpenModal(false)}
        onSubmit={handleSubmit(onSubmitHandler)}
        control={control}
      />

      {/* Snackbar */}
      <NotificationAppSnackbar
        openSnackbar={openSnackbar}
        onClose={() => setOpenSnackbar(false)}
        messageSnackBar={snackBarMessage}
        backgroundcolor={
          isSuccess
            ? "rgba(46, 125, 50, 0.95)"
            : "rgba(211, 47, 47, 0.95)"
        }
        icon={isSuccess ? CheckCircleOutlineIcon : CancelIcon}
      />
    </>
  );
};

export default UserOnboarding;
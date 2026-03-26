import React, { useEffect } from "react"
import { Box, Button } from "@mui/material"
import { set, useForm } from "react-hook-form";
import CreateRunbook from "./CreateRunbookForm";
import { Dayjs } from "dayjs";
import { createRunbook, getAllRunbooks } from "../../services/runbook";
import RunbookDataCard from "../../components/UI/runbookDataCards";



type RunbookFormValues = {
  runbookName: string;
  runbookDescription: string;
  startDate: Dayjs | null;
  estimatedEndDate: Dayjs | null;
};
const defaultValues: RunbookFormValues = {
  runbookName: "",
  runbookDescription: "",
  startDate: null,
  estimatedEndDate: null,
};

const MyRunbook = () => {
  const { control, handleSubmit, reset } = useForm<RunbookFormValues>({
    defaultValues,
  });
  const [openModal, setOpenModal] = React.useState(false)
  const [runbooks, setRunbooks] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  console.log(runbooks);

  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {
      console.log(data)
      if (!data.startDate || !data.estimatedEndDate) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate:data.startDate?.format("YYYY-MM-DD"),
        estimatedEndDate: data.estimatedEndDate?.format("YYYY-MM-DD"),
      }; 
      console.log(payload) ;    
       await createRunbook(payload);
       handleRunbookFetch();
       setOpenModal(false);
       reset(defaultValues);
    }catch (error) {
      console.error("Create Runbook Error:", error);
  }}

  const handleRunbookFetch = async () => {
    try {
      setLoading(true);
      const data = await getAllRunbooks();
      setRunbooks(data.data);
    } catch (error) {
      console.error("Failed to fetch runbooks:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleRunbookFetch();
  }, []);

  return (
   <>
      {/* Button */}
      <Box className="w-full flex">
        <div className="ml-auto mb-2">
          <Button
            variant="contained"
            onClick={() => setOpenModal(true)}
          >
            New Runbook
          </Button>
        </div>
      </Box>

      <CreateRunbook
        open={openModal}
        title="Create Runbook"
        onClose={() => { setOpenModal(false); reset(); }}
        onSubmit={handleSubmit(onCreateRunbook)}
        control={control}
        // isLoading={isSubmitting}
      />

      <RunbookDataCard data={runbooks}/>
   </>
  )
}

export default MyRunbook;
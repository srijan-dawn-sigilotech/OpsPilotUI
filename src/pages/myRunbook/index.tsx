import React from "react"
import { Box, Button } from "@mui/material"
import { useForm } from "react-hook-form";
import CreateRunbook from "./CreateRunbookForm";
import { Dayjs } from "dayjs";
import { createRunbook } from "../../services/runbook";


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
  

  const onCreateRunbook = async (data: RunbookFormValues) => {
    try {

      if (!data.startDate || !data.estimatedEndDate) return;
      const payload = {
        runbookName: data.runbookName,
        description: data.runbookDescription,
        startDate:data.startDate?.format("YYYY-MM-DD"),
        estimatedEndDate: data.estimatedEndDate?.toISOString().split("T")[0],
      };      
       await createRunbook(payload);
       setOpenModal(false);
       reset(defaultValues);
    }catch (error) {
      console.error("Create Runbook Error:", error);
  }}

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

      {/* <RunbookDataCard data={runbooks}/> */}
   </>
  )
}

export default MyRunbook;
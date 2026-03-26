import React from "react"
import { Box, Button } from "@mui/material"
import { useForm } from "react-hook-form";
import CreateRunbook from "./CreateRunbookForm";
import RunbookDataCard from "../../components/UI/runbookDataCards"

const runbooks = [
  {
    runbookId: 0,
    title: "New Employee Onboarding — Engineering",
    desc: "HR Onboarding",
    status: "Draft",
    createdAt: "2026-03-24T12:28:50.784Z",
  },
  {
    runbookId: 1,
    title: "Server Deployment",
    desc: "DevOps",
    status: "Active",
    createdAt: "2026-03-20T10:00:00.000Z",
  },
  {
    runbookId: 2,
    title: "Security Audit",
    desc: "Compliance",
    status: "Complete",
    createdAt: "2026-03-18T09:00:00.000Z",
  },
  {
    runbookId: 3,
    title: "Release Checklist",
    desc: "Pre-production validation",
    status: "Ready",
    createdAt: "2026-03-22T08:30:00.000Z",
  },
  {
    runbookId: 4,
    title: "Quarterly Backup Plan",
    desc: "Infrastructure",
    status: "Draft",
    createdAt: "2026-03-25T09:15:00.000Z",
  },
  {
    runbookId: 5,
    title: "Backup Verification",
    desc: "Infrastructure",
    status: "Upcoming",
    createdAt: "2026-03-25T10:00:00.000Z",
  },
];


const myRunbook = () => {
  const { control, handleSubmit, reset } = useForm();
  const [openModal, setOpenModal] = React.useState(false)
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
        onSubmit={handleSubmit((data: any) => setOpenModal(false))}
        control={control}
        // isLoading={isSubmitting}
      />

      <RunbookDataCard data={runbooks}/>
   </>
  )
}

export default myRunbook
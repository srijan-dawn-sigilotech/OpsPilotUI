import { Box } from "@mui/material"
import DraftRunbookCard from "../../components/UI/runbookDataCards/DraftRunbookCard"
import UpcomingRunbookCard from "../../components/UI/runbookDataCards/UpcomingRunbookCard"
import LinearProgressCountUp from "../../components/UI/RunbookProgressBar"
import ReadyRunbookCard from "../../components/UI/runbookDataCards/ReadyRunbookCard"
import ActiveRunbookCard from "../../components/UI/runbookDataCards/ActiveRunbookCard"
import CompleteRunbookCard from "../../components/UI/runbookDataCards/CompleteRunbookCard"
import RunbookDataCard from "../../components/UI/runbookDataCards"


export const draftrunbook=[{
  runbookId:0,
  title:"New Employee Onboarding — Engineering",
  desc:"HR Onboarding",
  status:"Draft",
  createdAt:"2026-03-24T12:28:50.784Z",
  
},
{
  runbookId:1,
  title:"Weekly Marketing Campaign — Wk 10",
  desc:"Operations",
  status:"Draft",
  createdAt:"2026-03-24T12:28:50.784Z"
}

]
export const upcomingrunbook=[{
  runbookId:0,
  title:"Weekly Marketing Campaign — Wk 10",
  desc:" Marketing",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z",
  
},
{
  runbookId:1,
  title:"New Employee Onboarding — Sarah K",
  desc:"HR",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z"
}

]
export const readyrunbookcard=[{
  runbookId:0,
  title:"Azure Failover — Contingency Plan",
  desc:"HR",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z",
  
},
{
  runbookId:1,
  title:"Weekly Marketing Campaign — Wk 10",
  desc:"Upcoming",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z"
}

]
export const activerunbookcard=[{
  runbookId:0,
  title:"Datacentre to Azure Migration",
  desc:"HR",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z",
  
},
{
  runbookId:1,
  title:"Q3 Security Patch Deployment",
  desc:"HR",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z"
}

]

export const completerunbookcard=[{
  runbookId:0,
  title:"Q2 Product Launch Campaign",
  desc:"abch",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z",
  
},
{
  runbookId:1,
  title:"Datacentre to Azure Migration (Pilot)",
  desc:"asdasd",
  status:"Upcoming",
  createdAt:"2026-03-24T12:28:50.784Z"
}

]

const index = () => {
  return (
   <>
     {/* <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {draftrunbook.map((item) => {
    return (
      <DraftRunbookCard
        key={item.runbookId}
        title={item.title}
        createdBy={item.createdAt}
        desc={item.desc}
      />
    );
  })}
    {upcomingrunbook.map((item) => {
    return (
      <UpcomingRunbookCard
        key={item.runbookId}
        title={item.title}
        createdBy={item.createdAt}
        desc={item.desc}
      />
    );
  })}
   {readyrunbookcard.map((item) => {
    return (
      <ReadyRunbookCard
        key={item.runbookId}
        title={item.title}
        createdBy={item.createdAt}
        desc={item.desc}
      />
    );
  })}
     {activerunbookcard.map((item) => {
    return (
    <ActiveRunbookCard
      key={item.runbookId}
        title={item.title}
        createdBy={item.createdAt}
        desc={item.desc}
        />
    );
  })}

       {completerunbookcard.map((item) => {
    return (
    <CompleteRunbookCard
      key={item.runbookId}
        title={item.title}
        createdBy={item.createdAt}
        desc={item.desc}
        />
    );
  })}

    </Box> */}

    <RunbookDataCard/>
   </>
  )
}

export default index
import { Box, Button, Chip, Divider, Paper, Typography } from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { RunbookHeader } from "../../../components/UI/RunbookHeader/RunbookHeader";
import { getAllAssignedTasks } from "../../../services/task";
import { getAllGates, editGateById } from "../../../services/gate";
import { completeGateSimulation } from "../../../services/simulation";
import { completeGate } from "../../../services/execution";
import { RunbookStatus } from "../../../components/UI/runbookDataCards/RunbookStatus";

type Runbook = {
  runbookId: number;
  runbookName: string;
  description?: string;
  executionPaused?:boolean;
  runbookStatus: {
    statusName: string;
  };
  stages?: Array<{
    stageId: number;
    stageName?: string;
    gates?: any[];
  }>;
};

export const MyTaskGateFeedback = () => {
  const { id, gateId } = useParams<{ id: string; gateId: string }>();
  const [searchParams] = useSearchParams();
  const isSimulation = searchParams.get("simulate") === "true";
  const navigate = useNavigate();
  const [runbookData, setRunbookData] = useState<Runbook | null>(null);
  const [gate, setGate] = useState<any | null>(null);
  const [submitting, setSubmitting] = useState(false);
  
  const refresh = async () => {
    if (!id || !gateId) return;
    try {
      const response = await getAllAssignedTasks(Number(id));
      const payload = response.data as Runbook | undefined;
      setRunbookData(payload ?? null);

      const mapGate = (g: any) => ({
        ...g,
        displayStatus:
          g.simStatus === "APPROVE"
            ? "APPROVED"
            : g.simStatus === "REJECT"
              ? "REJECTED"
              : g.approved === true
                ? "APPROVED"
                : g.approved === false
                  ? "REJECTED"
                  : "",
      });

      const gateIdNum = Number(gateId);
      const stages = payload?.stages ?? [];
      for (const stage of stages) {
        const found = stage?.gates?.find(
          (g: any) => Number(g?.gateId) === gateIdNum,
        );
        if (found) {
          setGate(mapGate(found));
          return;
        }
      }

      // Fallback: gates might not be embedded under stages for this endpoint.
      const gatesRes = await getAllGates(Number(id));
      const found = (gatesRes.data ?? []).find(
        (g: any) => Number(g?.gateId) === gateIdNum,
      );
      setGate(mapGate(found) ?? null);
    } catch (error) {
      console.error("Failed to fetch gate details:", error);
      setRunbookData(null);
      setGate(null);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, gateId, isSimulation]);

  const currentStatus = useMemo(() => {
    if (!gate) return "";
    if (isSimulation) {
      if (gate?.simStatus === "APPROVE") return "APPROVED";
      if (gate?.simStatus === "REJECT") return "REJECTED";
      else return gate?.simStatus;
    }
    if (gate?.approved === true) return "APPROVED";
    if (gate?.approved === false) return "REJECTED";
    return "";
  }, [gate, isSimulation]);

  const canAct = useMemo(() => {
    if (!gate) return false;
    if (submitting) return false;
    if (!currentStatus) return true;
    const key = String(currentStatus).toUpperCase();
    return key === "ACTIVE" || key === "RUNNING";
  }, [currentStatus, gate, submitting]);

  const showDecisionButtons = useMemo(() => {
    if (!gate) return false;
    if (!isSimulation) return true;
    return String(gate?.simStatus || "").toUpperCase() === "ACTIVE";
  }, [gate, isSimulation]);

  const handleDecision = async (decision: "APPROVE" | "REJECT") => {
    if (!id || !gateId || !gate) return;

    setSubmitting(true);
    try {
      setGate((prev: any) => ({
        ...prev,
        approved: decision === "APPROVE",
        simStatus: isSimulation
          ? decision === "APPROVE"
            ? "APPROVED"
            : "REJECTED"
          : prev.simStatus,
      }));
   
      if (isSimulation) {
        await completeGateSimulation({
          gateId: Number(gateId),
          status: decision ,
        });
      } else if (!runbookData?.executionPaused) {
        let status = "";
        if (decision === "APPROVE")     { status = "APPROVED"; }
        else if (decision === "REJECT") { status = "REJECTED"; }
        else { console.error("Wrong Decision"); }
        await completeGate({ gateId: Number(gateId), status });
      } else {
        await editGateById(Number(gateId), {
          assignedToId: gate?.assignedToId ?? null,
          gateStatus: (decision === "APPROVE" ? "APPROVED" : "REJECTED") as any,
          gateName: gate?.gateName ?? null,
          decisionMaker: gate?.decisionMaker ?? null,
          stageId: gate?.stageId ?? null,
        });
      }
      refresh();
      navigate(-1);
    } catch (error) {
      console.error("Failed to submit gate decision:", error);
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <>
      {runbookData && (
        <RunbookHeader
          runbookId={id}
          runbookData={runbookData}
          title={runbookData.runbookName}
          status={isSimulation ? "READY" : runbookData.runbookStatus.statusName}
          description={runbookData.description}
          onBack={() => navigate(-1)}
          isSimulation={isSimulation}
          isMyTaskView={true}
        />
      )}

      <Box sx={{ p: 2 }}>
        <Paper sx={{ p: 3, borderRadius: 3 }}>
          <Typography variant="h5" fontWeight={700}>
            {gate?.gateName || "Gate"}
          </Typography>

          <Typography color="text.secondary" mt={1}>
            {gate?.decisionMaker
              ? `Decision maker: ${gate.decisionMaker}`
              : "Decision maker: -"}
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Box display="flex" gap={1} alignItems="center" mb={2}>
            {currentStatus||gate?.gateStatus ? (
              <Box display="flex">
            <Typography sx={{"mr":1.5}}>
              <b>Status:</b>
            </Typography>
              <RunbookStatus status={currentStatus||gate?.gateStatus} />
              </Box>
            ) : (
              <Chip label="-" />
            )}
          </Box>
          {((currentStatus=== "ACTIVE" || gate?.gateStatus === "ACTIVE") && (
            <Box display="flex" gap={1.5}>
              <Button
                variant="contained"
                color="success"
                //disabled={!canAct}
                onClick={() => handleDecision("APPROVE")}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                //disabled={!canAct}
                onClick={() => handleDecision("REJECT")}
              >
                Reject
              </Button>
            </Box>
          ))}
          {/* {showDecisionButtons 
          && !runbookData?.executionPaused 
          && gate?.gateStatus==="ACTIVE" 
          ? (
            <Box display="flex" gap={1.5}>
              <Button
                variant="contained"
                color="success"
                disabled={!canAct}
                onClick={() => handleDecision("APPROVE")}
              >
                Approve
              </Button>
              <Button
                variant="contained"
                color="error"
                disabled={!canAct}
                onClick={() => handleDecision("REJECT")}
              >
                Reject
              </Button>
            </Box>
          ) : null} */}
        </Paper>
      </Box>
    </>
  );
};

import DownloadIcon from '@mui/icons-material/Download';
import { type ChangeEvent, useEffect, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Card, CardContent, CircularProgress, Divider, Grid2 as Grid, List, ListItem, ListItemText, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useParams } from 'react-router-dom';
import { addAttachmentMetadata, addComment, approveCase, closeCase, exportEvidencePack, setCaseDecision, updateCaseStatus } from '../api/cases';
import { useAttachments, useCase, useComments, useTimeline } from '../hooks/useCases';
import type { Attachment, CaseComment, CaseEvent, CaseStatus, RiskLevel } from '../types/cases';

export default function CaseDetailsPage() {
  const queryClient = useQueryClient();
  const { id = '' } = useParams();
  const { data: amlCase, isLoading, error } = useCase(id);
  const { data: timeline } = useTimeline(id);
  const { data: comments } = useComments(id);
  const { data: attachments } = useAttachments(id);

  const [status, setStatus] = useState<CaseStatus>('InReview');
  const [decision, setDecision] = useState('Clear');
  const [reason, setReason] = useState('No suspicious pattern found after review.');
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('Medium');
  const [comment, setComment] = useState('');

  useEffect(() => {
    if (!amlCase) {
      return;
    }

    setStatus(amlCase.status);
    setRiskLevel(amlCase.riskLevel);
    setDecision(amlCase.decision ?? '');
    setReason(amlCase.decisionReason ?? '');
  }, [amlCase]);

  const refresh = () => {
    queryClient.invalidateQueries({ queryKey: ['case', id] });
    queryClient.invalidateQueries({ queryKey: ['cases'] });
    queryClient.invalidateQueries({ queryKey: ['timeline', id] });
    queryClient.invalidateQueries({ queryKey: ['comments', id] });
    queryClient.invalidateQueries({ queryKey: ['attachments', id] });
  };

  const statusMutation = useMutation({
    mutationFn: () => updateCaseStatus(id, status),
    onSuccess: refresh
  });

  const decisionMutation = useMutation({
    mutationFn: () => setCaseDecision(id, { decision, reason, riskLevel }),
    onSuccess: refresh
  });

  const approveMutation = useMutation({
    mutationFn: () => approveCase(id),
    onSuccess: refresh
  });

  const closeMutation = useMutation({
    mutationFn: () => closeCase(id),
    onSuccess: refresh
  });

  const commentMutation = useMutation({
    mutationFn: () => addComment(id, comment),
    onSuccess: () => {
      setComment('');
      refresh();
    }
  });

  const attachmentMutation = useMutation({
    mutationFn: () =>
      addAttachmentMetadata(id, {
        fileKey: `cases/${id}/${Date.now()}`,
        fileName: `analyst-note-${Date.now()}.txt`,
        contentType: 'text/plain',
        size: 128,
        tagsJson: '{"step":"Sanctions rationale"}'
      }),
    onSuccess: refresh
  });

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error || !amlCase) {
    return <Alert severity="error">Case not found.</Alert>;
  }

  return (
    <Stack spacing={2}>
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">{amlCase.caseNumber}</Typography>
        <Button
          variant="contained"
          startIcon={<DownloadIcon />}
          onClick={() => exportEvidencePack(amlCase.id)}
        >
          Export Evidence Pack
        </Button>
      </Stack>

      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
            <CardContent>
              <Typography variant="h6">Summary</Typography>
              <Divider sx={{ my: 1 }} />
              <Typography>Status: {amlCase.status}</Typography>
              <Typography>Risk: {amlCase.riskLevel}</Typography>
              <Typography>Priority: {amlCase.priority}</Typography>
              <Typography>Customer: {amlCase.customerFullName}</Typography>
              <Typography>Decision: {amlCase.decision ?? 'N/A'}</Typography>
              <Typography>Reason: {amlCase.decisionReason ?? 'N/A'}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
            <CardContent>
              <Typography variant="h6">Workflow Actions</Typography>
              <Divider sx={{ my: 1 }} />

              <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
                <TextField
                  select
                  label="Status"
                  value={status}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setStatus(e.target.value as CaseStatus)}
                  size="small"
                >
                  {['New', 'InReview', 'Escalated', 'Approved', 'Closed', 'Rejected'].map((s) => (
                    <MenuItem key={s} value={s}>{s}</MenuItem>
                  ))}
                </TextField>
                <Button variant="outlined" onClick={() => statusMutation.mutate()}>
                  Update Status
                </Button>
              </Stack>

              <Stack spacing={1}>
                <TextField label="Decision" value={decision} onChange={(e: ChangeEvent<HTMLInputElement>) => setDecision(e.target.value)} size="small" />
                <TextField label="Decision Reason" value={reason} onChange={(e: ChangeEvent<HTMLInputElement>) => setReason(e.target.value)} size="small" multiline minRows={2} />
                <TextField
                  select
                  label="Risk"
                  value={riskLevel}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setRiskLevel(e.target.value as RiskLevel)}
                  size="small"
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Medium">Medium</MenuItem>
                  <MenuItem value="High">High</MenuItem>
                </TextField>
                <Button variant="outlined" onClick={() => decisionMutation.mutate()}>Save Decision</Button>
              </Stack>

              <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                <Button variant="contained" onClick={() => approveMutation.mutate()}>Approve</Button>
                <Button color="secondary" variant="contained" onClick={() => closeMutation.mutate()}>Close</Button>
              </Stack>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
            <CardContent>
              <Typography variant="h6">Timeline (Audit)</Typography>
              <Divider sx={{ my: 1 }} />
              <List dense>
                {timeline?.map((event: CaseEvent) => (
                  <ListItem key={event.id} disableGutters>
                    <ListItemText
                      primary={`${event.type} by ${event.actorUserId}`}
                      secondary={new Date(event.at).toLocaleString()}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 6 }}>
          <Card elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
            <CardContent>
              <Typography variant="h6">Comments</Typography>
              <Divider sx={{ my: 1 }} />
              <Stack spacing={1}>
                <TextField
                  value={comment}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => setComment(e.target.value)}
                  placeholder="Add investigation comment"
                  multiline
                  minRows={2}
                />
                <Button variant="outlined" onClick={() => commentMutation.mutate()} disabled={!comment.trim()}>
                  Add Comment
                </Button>
              </Stack>
              <List dense>
                {comments?.map((item: CaseComment) => (
                  <ListItem key={item.id} disableGutters>
                    <ListItemText primary={item.text} secondary={new Date(item.at).toLocaleString()} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Card elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
            <CardContent>
              <Typography variant="h6">Evidence Attachments</Typography>
              <Divider sx={{ my: 1 }} />
              <Button variant="outlined" onClick={() => attachmentMutation.mutate()}>
                Add Mock Attachment Metadata
              </Button>
              <List dense>
                {attachments?.map((file: Attachment) => (
                  <ListItem key={file.id} disableGutters>
                    <ListItemText
                      primary={`${file.fileName} (${file.size} bytes)`}
                      secondary={`Uploaded ${new Date(file.uploadedAt).toLocaleString()} | SHA ${file.sha256 ?? 'n/a'}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Stack>
  );
}

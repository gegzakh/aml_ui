import { type ChangeEvent, useEffect, useState } from 'react';
import { Alert, Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { fetchSlaSettings, updateSlaSettings } from '../api/cases';

export default function AdminPage() {
  const [lowRiskHours, setLowRiskHours] = useState(72);
  const [mediumRiskHours, setMediumRiskHours] = useState(48);
  const [highRiskHours, setHighRiskHours] = useState(24);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchSlaSettings().then((settings) => {
      setLowRiskHours(settings.lowRiskHours);
      setMediumRiskHours(settings.mediumRiskHours);
      setHighRiskHours(settings.highRiskHours);
    });
  }, []);

  async function save() {
    await updateSlaSettings({ lowRiskHours, mediumRiskHours, highRiskHours });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h4">Admin</Typography>
      <Paper elevation={0} sx={{ p: 3, border: '1px solid #d9e2ec' }}>
        <Stack spacing={2}>
          <Typography variant="h6">SLA Settings (Hours)</Typography>
          <TextField label="Low risk" type="number" value={lowRiskHours} onChange={(e: ChangeEvent<HTMLInputElement>) => setLowRiskHours(Number(e.target.value))} />
          <TextField label="Medium risk" type="number" value={mediumRiskHours} onChange={(e: ChangeEvent<HTMLInputElement>) => setMediumRiskHours(Number(e.target.value))} />
          <TextField label="High risk" type="number" value={highRiskHours} onChange={(e: ChangeEvent<HTMLInputElement>) => setHighRiskHours(Number(e.target.value))} />
          <Button variant="contained" onClick={save}>Save SLA</Button>
          {saved ? <Alert severity="success">SLA settings updated.</Alert> : null}
        </Stack>
      </Paper>
    </Stack>
  );
}

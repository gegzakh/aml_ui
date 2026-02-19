import { type ChangeEvent, useState } from 'react';
import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
import { importAlertsCsv } from '../api/cases';

export default function ImportPage() {
  const [result, setResult] = useState<{ imported: number; skipped: number; createdCases: number } | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setBusy(true);
    try {
      const response = await importAlertsCsv(file);
      setResult(response);
    } finally {
      setBusy(false);
      event.target.value = '';
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h4">Import Alerts (CSV)</Typography>
      <Paper elevation={0} sx={{ p: 3, border: '1px solid #d9e2ec' }}>
        <Stack spacing={2}>
          <Typography variant="body1">
            MVP supports manual CSV upload with columns: ExternalAlertId, CustomerExternalId, CustomerName, AlertType, AlertDate, RiskHint, Description.
          </Typography>
          <Button variant="contained" component="label" disabled={busy}>
            {busy ? 'Importing...' : 'Upload CSV'}
            <input type="file" hidden accept=".csv" onChange={handleImport} />
          </Button>
          <Alert severity="info">Upload a CSV to create/attach alerts into cases.</Alert>
          {result ? (
            <Alert severity="success">
              Imported: {result.imported} | Skipped: {result.skipped} | Created cases: {result.createdCases}
            </Alert>
          ) : null}
        </Stack>
      </Paper>
    </Stack>
  );
}

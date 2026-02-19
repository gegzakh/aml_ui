import { Alert, CircularProgress, Grid2 as Grid, Stack, Typography } from '@mui/material';
import KpiCard from '../components/KpiCard';
import { useDashboard } from '../hooks/useCases';

export default function DashboardPage() {
  const { data, isLoading, error } = useDashboard();

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error || !data) {
    return <Alert severity="error">Failed to load dashboard.</Alert>;
  }

  const total = data.openCases;
  const overdue = data.overdueCases;
  const inReview = data.inReviewCases;
  const highRisk = data.highRiskCases;

  return (
    <Stack spacing={2}>
      <Typography variant="h4">SLA Dashboard</Typography>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard label="Open Cases" value={String(total)} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard label="Overdue" value={String(overdue)} hint="Cases breaching SLA" />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard label="In Review" value={String(inReview)} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard label="High Risk" value={String(highRisk)} />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <KpiCard label="Avg Time to Close" value={`${data.averageHoursToClose}h`} />
        </Grid>
      </Grid>
    </Stack>
  );
}

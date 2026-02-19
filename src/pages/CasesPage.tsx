import { type ChangeEvent, useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Alert, Button, Chip, CircularProgress, MenuItem, Paper, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { createCase } from '../api/cases';
import { useCases } from '../hooks/useCases';
import type { RiskLevel } from '../types/cases';

export default function CasesPage() {
  const queryClient = useQueryClient();
  const { data, isLoading, error } = useCases();
  const [customerFullName, setCustomerFullName] = useState('');
  const [priority, setPriority] = useState(3);
  const [riskLevel, setRiskLevel] = useState<RiskLevel>('Medium');

  const createMutation = useMutation({
    mutationFn: createCase,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cases'] });
      setCustomerFullName('');
    }
  });

  if (isLoading) {
    return <CircularProgress />;
  }

  if (error) {
    return <Alert severity="error">Failed to load cases.</Alert>;
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h4">Cases</Typography>

      <Paper elevation={0} sx={{ p: 2, border: '1px solid #d9e2ec' }}>
        <Stack spacing={2} direction={{ xs: 'column', md: 'row' }}>
          <TextField
            label="Customer full name"
            value={customerFullName}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setCustomerFullName(e.target.value)}
            fullWidth
          />
          <TextField
            label="Priority"
            type="number"
            value={priority}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setPriority(Number(e.target.value))}
            inputProps={{ min: 1, max: 5 }}
            sx={{ width: 130 }}
          />
          <TextField
            select
            label="Risk"
            value={riskLevel}
            onChange={(e: ChangeEvent<HTMLInputElement>) => setRiskLevel(e.target.value as RiskLevel)}
            sx={{ width: 170 }}
          >
            <MenuItem value="Low">Low</MenuItem>
            <MenuItem value="Medium">Medium</MenuItem>
            <MenuItem value="High">High</MenuItem>
          </TextField>
          <Button
            variant="contained"
            onClick={() => createMutation.mutate({ customerFullName, priority, riskLevel, slaDueAt: null })}
            disabled={!customerFullName.trim() || createMutation.isPending}
          >
            Create Case
          </Button>
        </Stack>
      </Paper>

      <Paper elevation={0} sx={{ border: '1px solid #d9e2ec' }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Case #</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Risk</TableCell>
              <TableCell>Priority</TableCell>
              <TableCell>SLA</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {data?.map((item) => (
              <TableRow key={item.id} hover>
                <TableCell>
                  <Link to={`/cases/${item.id}`}>{item.caseNumber}</Link>
                </TableCell>
                <TableCell>{item.customerFullName}</TableCell>
                <TableCell>
                  <Chip label={item.status} size="small" color={item.isOverdue ? 'warning' : 'default'} />
                </TableCell>
                <TableCell>{item.riskLevel}</TableCell>
                <TableCell>{item.priority}</TableCell>
                <TableCell>{item.slaDueAt ? new Date(item.slaDueAt).toLocaleString() : '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Stack>
  );
}

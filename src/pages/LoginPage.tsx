import { type ChangeEvent, useState } from 'react';
import { Alert, Button, Card, CardContent, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { login } from '../api/auth';

export default function LoginPage() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('analyst1');
  const [password, setPassword] = useState('Pass@123');
  const [role, setRole] = useState('ComplianceAdmin');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit() {
    setLoading(true);
    setError(null);
    try {
      await login({ username, password, role });
      navigate('/cases', { replace: true });
    } catch {
      setError('Login failed. Use password Pass@123 for local MVP.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Stack alignItems="center" justifyContent="center" sx={{ minHeight: '100vh', p: 2 }}>
      <Card elevation={0} sx={{ width: 420, maxWidth: '100%', border: '1px solid #d9e2ec' }}>
        <CardContent>
          <Stack spacing={2}>
            <Typography variant="h5">AML Ops Login</Typography>
            <TextField label="Username" value={username} onChange={(e: ChangeEvent<HTMLInputElement>) => setUsername(e.target.value)} />
            <TextField label="Password" type="password" value={password} onChange={(e: ChangeEvent<HTMLInputElement>) => setPassword(e.target.value)} />
            <TextField select label="Role" value={role} onChange={(e: ChangeEvent<HTMLInputElement>) => setRole(e.target.value)}>
              <MenuItem value="Analyst">Analyst</MenuItem>
              <MenuItem value="Lead">Lead</MenuItem>
              <MenuItem value="ComplianceAdmin">ComplianceAdmin</MenuItem>
              <MenuItem value="Auditor">Auditor</MenuItem>
            </TextField>
            <Button variant="contained" onClick={submit} disabled={loading}>Sign In</Button>
            {error ? <Alert severity="error">{error}</Alert> : null}
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}

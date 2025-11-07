import { useEffect, useState } from 'react';
import {
  Button,
  IconButton,
  List,
  ListItem,
  ListItemText,
  TextField,
  Paper,
  Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { orgsApi } from '../api';

interface Org {
  _id: string;
  name: string;
}

interface OrgListProps {
  onSelect: (orgId?: string) => void;
}

export default function OrgList({ onSelect }: OrgListProps) {
  const [orgs, setOrgs] = useState<Org[]>([]);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedId, setSelectedId] = useState<string | undefined>(undefined);

  const refresh = async () => {
    try {
      setError('');
      const { data } = await orgsApi.list();
      setOrgs(data);
    } catch (err: any) {
      setError('Failed to load organizations');
    }
  };

  useEffect(() => {
    refresh();
  }, []);

  const handleAdd = async () => {
    if (!name.trim()) return;
    try {
      setError('');
      setLoading(true);
      await orgsApi.create(name);
      setName('');
      await refresh();
    } catch (err: any) {
      setError('Failed to create organization');
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    try {
      setError('');
      await orgsApi.remove(id);
      await refresh();
      if (selectedId === id) {
        setSelectedId(undefined);
        onSelect(undefined);
      }
    } catch (err: any) {
      setError('Failed to delete organization');
    }
  };

  const handleSelect = (id?: string) => {
    setSelectedId(id);
    onSelect(id);
  };

  return (
    <Paper className="p-4">
      <h2 className="text-xl font-semibold mb-4">Organizations</h2>

      {error && <Alert severity="error" className="mb-4">{error}</Alert>}

      <div className="flex gap-2 mb-4">
        <TextField
          fullWidth
          size="small"
          label="New Organization"
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={loading}
          onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
        />
        <Button
          variant="contained"
          onClick={handleAdd}
          disabled={loading || !name.trim()}
        >
          Add
        </Button>
      </div>

      <List className="space-y-1">
        <ListItem
          button
          selected={selectedId === undefined}
          onClick={() => handleSelect(undefined)}
          className={selectedId === undefined ? 'bg-blue-50' : ''}
        >
          <ListItemText primary="All Organizations" />
        </ListItem>

        {orgs.map((org) => (
          <ListItem
            key={org._id}
            button
            selected={selectedId === org._id}
            onClick={() => handleSelect(org._id)}
            className={selectedId === org._id ? 'bg-blue-50' : ''}
            secondaryAction={
              <IconButton
                edge="end"
                size="small"
                color="error"
                onClick={(e) => handleRemove(e, org._id)}
              >
                <DeleteIcon fontSize="small" />
              </IconButton>
            }
          >
            <ListItemText primary={org.name} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

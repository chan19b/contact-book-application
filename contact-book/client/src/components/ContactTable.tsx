import { useEffect, useState } from 'react';
import {
  Button,
  IconButton,
  Paper,
  Alert,
  CircularProgress,
  Box,
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import MailOutlineIcon from '@mui/icons-material/MailOutline';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ContactForm from './ContactForm';
import { contactsApi, ContactDTO } from '../api';

interface Contact extends ContactDTO {
  _id: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ContactTableProps {
  orgId?: string;
}

export default function ContactTable({ orgId }: ContactTableProps) {
  const [rows, setRows] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [modal, setModal] = useState<{ open: boolean; initial?: Contact }>({
    open: false,
  });

  const refresh = async () => {
    try {
      setError('');
      setLoading(true);
      const { data } = await contactsApi.list(orgId);
      setRows(data);
    } catch (err: any) {
      setError('Failed to load contacts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refresh();
  }, [orgId]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }
    try {
      setError('');
      await contactsApi.remove(id);
      await refresh();
    } catch (err: any) {
      setError('Failed to delete contact');
    }
  };

  const handleSave = async (form: ContactDTO) => {
    if (modal.initial) {
      await contactsApi.update(modal.initial._id, form);
    } else {
      await contactsApi.create(form);
    }
    await refresh();
  };

  const columns: GridColDef[] = [
    { field: 'firstName', headerName: 'First Name', flex: 1, minWidth: 120 },
    { field: 'lastName', headerName: 'Last Name', flex: 1, minWidth: 120 },
    { field: 'phone', headerName: 'Phone', flex: 1, minWidth: 120 },
    {
      field: 'createdAt',
      headerName: 'Date Added',
      flex: 1,
      minWidth: 120,
      type: 'dateTime',
      valueGetter: (params) => params.value ? new Date(params.value) : null,
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1.5,
      minWidth: 150,
      renderCell: (params) => (
        <div className="flex items-center gap-2">
          <span>{params.value}</span>
          <IconButton
            size="small"
            onClick={(e) => {
              e.preventDefault();
              const link = document.createElement('a');
              link.href = `https://mail.google.com/mail/?view=cm&fs=1&to=${params.value}`;
              link.target = '_blank';
              link.rel = 'noopener noreferrer';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            title="Send email via Gmail"
          >
            <MailOutlineIcon fontSize="small" />
          </IconButton>
        </div>
      ),
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <div className="flex gap-1">
          <IconButton
            size="small"
            onClick={() => setModal({ open: true, initial: params.row })}
            title="Edit"
          >
            <EditIcon fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            color="error"
            onClick={() => handleDelete(params.row._id)}
            title="Delete"
          >
            <DeleteIcon fontSize="small" />
          </IconButton>
        </div>
      ),
    },
  ];

  return (
    <Paper className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold">
          Contacts {orgId ? '(filtered)' : '(all)'}
        </h2>
        <Button
          variant="contained"
          onClick={() => setModal({ open: true })}
          disabled={loading}
        >
          Add Contact
        </Button>
      </div>

      {error && <Alert severity="error" className="mb-4">{error}</Alert>}

      {loading ? (
        <Box className="flex justify-center py-8">
          <CircularProgress />
        </Box>
      ) : (
        <div style={{ height: 500, width: '100%' }}>
          <DataGrid
            key={`contacts-${orgId || 'all'}`}
            rows={rows}
            columns={columns}
            getRowId={(row) => row._id}
            pageSizeOptions={[5, 10, 25]}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } },
              sorting: { sortModel: [{ field: 'createdAt', sort: 'desc' }] },
            }}
            sortingOrder={['desc', 'asc']}
          />
        </div>
      )}

      <ContactForm
        open={modal.open}
        initial={modal.initial}
        orgId={orgId}
        onClose={() => setModal({ open: false })}
        onSave={handleSave}
      />
    </Paper>
  );
}

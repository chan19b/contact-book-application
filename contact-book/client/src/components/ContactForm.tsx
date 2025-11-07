import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import { ContactDTO } from '../api';

interface Contact extends ContactDTO {
  _id?: string;
}

interface ContactFormProps {
  open: boolean;
  initial?: Contact;
  orgId?: string;
  onClose: () => void;
  onSave: (form: ContactDTO) => Promise<void>;
}

export default function ContactForm({
  open,
  initial,
  orgId,
  onClose,
  onSave,
}: ContactFormProps) {
  const [form, setForm] = useState<ContactDTO>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    orgId: orgId || '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initial) {
      setForm({
        firstName: initial.firstName,
        lastName: initial.lastName,
        email: initial.email,
        phone: initial.phone || '',
        orgId: initial.orgId,
      });
    } else {
      setForm({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        orgId: orgId || '',
      });
    }
    setError('');
  }, [initial, orgId, open]);

  const handleSave = async () => {
    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim()) {
      setError('First name, last name, and email are required');
      return;
    }

    try {
      setError('');
      setLoading(true);
      await onSave(form);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save contact');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {initial ? 'Edit Contact' : 'New Contact'}
      </DialogTitle>
      <DialogContent className="flex flex-col gap-4 mt-4">
        {error && <Alert severity="error">{error}</Alert>}

        <TextField
          fullWidth
          label="First Name"
          value={form.firstName}
          onChange={(e) => setForm({ ...form, firstName: e.target.value })}
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Last Name"
          value={form.lastName}
          onChange={(e) => setForm({ ...form, lastName: e.target.value })}
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          disabled={loading}
        />
        <TextField
          fullWidth
          label="Phone"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          disabled={loading}
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} disabled={loading}>
          Cancel
        </Button>
        <Button
          variant="contained"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? 'Saving...' : 'Save'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

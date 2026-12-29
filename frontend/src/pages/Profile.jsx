import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import PageHeader from '../components/layout/PageHeader';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import Loader from '../components/ui/Loader';
import ConfirmDialog from '../components/ui/ConfirmDialog';
import { Input, Select } from '../components/ui/Input';
import { getProfile, updateProfile } from '../api/profileApi';
import { deleteAllDrafts } from '../api/draftApi';
import { getErrorMessage, getFieldErrors } from '../api/axios';
import { useAuth } from '../context/AuthContext';
import { LANGUAGES, TONES } from '../utils/options';
import { validateProfile } from '../utils/validators';

const emptyForm = {
  fullName: '',
  designation: '',
  institution: '',
  idNumber: '',
  phone: '',
  defaultTone: 'Formal',
  outputLanguage: 'English',
};

const toForm = (profile, user) => ({
  fullName: profile?.fullName ?? user?.fullName ?? '',
  designation: profile?.designation ?? '',
  institution: profile?.institution ?? '',
  idNumber: profile?.idNumber ?? '',
  phone: profile?.phone ?? '',
  defaultTone: profile?.defaultTone || 'Formal',
  outputLanguage: profile?.outputLanguage || 'English',
});

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [saved, setSaved] = useState(emptyForm);
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setLoadError('');
    try {
      const profile = await getProfile();
      const values = toForm(profile, user);
      setSaved(values);
      setForm(values);
    } catch (err) {
      setLoadError(getErrorMessage(err, 'Could not load your profile.'));
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const isDirty = JSON.stringify(form) !== JSON.stringify(saved);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateProfile(form);
    setErrors(found);
    if (Object.keys(found).length) return;

    setSaving(true);
    try {
      const payload = { ...form, fullName: form.fullName.trim(), phone: form.phone.trim() };
      const profile = await updateProfile(payload);
      const values = toForm({ ...payload, ...profile }, user);
      setSaved(values);
      setForm(values);
      updateUser({ fullName: values.fullName });
      toast.success('Profile updated');
    } catch (err) {
      const fieldErrors = getFieldErrors(err);
      if (Object.keys(fieldErrors).length) setErrors(fieldErrors);
      toast.error(getErrorMessage(err, 'Could not save your profile.'));
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteAll = async () => {
    setDeleting(true);
    try {
      await deleteAllDrafts();
      toast.success('All history deleted');
      setConfirmOpen(false);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Could not delete your history.'));
    } finally {
      setDeleting(false);
    }
  };

  if (loading) return <Loader text="Loading your profile..." />;

  if (loadError) {
    return (
      <Card className="text-center">
        <p className="text-sm text-danger">{loadError}</p>
        <Button variant="secondary" className="mt-4" onClick={load}>
          Try again
        </Button>
      </Card>
    );
  }

  return (
    <>
      <PageHeader title="Profile Settings" subtitle="Your details and default settings for AI generation." />

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
        <Card>
          <h2 className="text-[17px] font-bold">Personal details</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-x-6">
            <Input id="fullName" name="fullName" label="Full name" value={form.fullName} onChange={handleChange} error={errors.fullName} autoComplete="name" />
            <Input id="designation" name="designation" label="Designation" placeholder="Student, Dept. of CSE" value={form.designation} onChange={handleChange} error={errors.designation} />
            <Input id="institution" name="institution" label="Institution" placeholder="University or company" value={form.institution} onChange={handleChange} error={errors.institution} />
            <Input id="idNumber" name="idNumber" label="ID number" placeholder="Student or employee ID" value={form.idNumber} onChange={handleChange} error={errors.idNumber} />
            <Input id="email" label="Email" value={user?.email || ''} disabled hint="Email cannot be changed." />
            <Input id="phone" name="phone" type="tel" label="Phone (optional)" placeholder="+880" value={form.phone} onChange={handleChange} error={errors.phone} autoComplete="tel" />
          </div>
        </Card>

        <Card>
          <h2 className="text-[17px] font-bold">Default settings for AI generation</h2>
          <p className="mt-1 text-[13px] text-ink-muted">These are pre-selected every time you write a message.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-2 md:gap-x-6">
            <Select id="defaultTone" name="defaultTone" label="Default tone" options={TONES} value={form.defaultTone} onChange={handleChange} />
            <Select id="outputLanguage" name="outputLanguage" label="Output language" options={LANGUAGES} value={form.outputLanguage} onChange={handleChange} />
          </div>
        </Card>

        <Card className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-[17px] font-bold">Privacy</h2>
            <p className="mt-1 text-[13px] text-ink-muted">Permanently delete all saved drafts and history.</p>
          </div>
          <Button variant="danger" onClick={() => setConfirmOpen(true)}>
            Delete all history
          </Button>
        </Card>

        <div className="flex justify-end gap-3">
          <Button variant="secondary" size="lg" disabled={!isDirty || saving} onClick={() => { setForm(saved); setErrors({}); }}>
            Cancel
          </Button>
          <Button type="submit" size="lg" loading={saving} disabled={!isDirty}>
            Save changes
          </Button>
        </div>
      </form>

      <ConfirmDialog
        open={confirmOpen}
        title="Delete all history?"
        message="All of your saved drafts will be deleted permanently. This cannot be undone."
        confirmText="Delete all"
        loading={deleting}
        onConfirm={handleDeleteAll}
        onCancel={() => setConfirmOpen(false)}
      />
    </>
  );
}

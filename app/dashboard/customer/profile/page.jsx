'use client';
import DashboardShell from '@/components/DashboardShell';
import ProfileForm from '@/components/ProfileForm';

export default function CustomerProfile() {
  return (
    <DashboardShell role="customer" title="My Profile" subtitle="Account Settings">
      <ProfileForm />
    </DashboardShell>
  );
}

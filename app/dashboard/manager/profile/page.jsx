'use client';
import DashboardShell from '@/components/DashboardShell';
import ProfileForm from '@/components/ProfileForm';

export default function ManagerProfile() {
  return (
    <DashboardShell role="manager" title="Manager Profile" subtitle="Business & Account">
      <ProfileForm isManager />
    </DashboardShell>
  );
}

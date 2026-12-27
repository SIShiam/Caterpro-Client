import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="wrap py-20 text-center max-w-xl">
      <p className="text-xs font-bold uppercase tracking-widest text-flame">403 · Access Restricted</p>
      <h1 className="font-head text-4xl sm:text-5xl font-extrabold uppercase mt-2">Unauthorized Access</h1>
      <p className="mt-4 text-ink/75">
        You do not have permission to view this page. Please log in with an authorized account or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-flame">Go to homepage</Link>
        <Link href="/dashboard" className="btn btn-outline">My dashboard</Link>
        <Link href="/admin/login" className="btn btn-outline">Admin sign in</Link>
      </div>
    </div>
  );
}

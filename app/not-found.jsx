import Link from 'next/link';
export default function NotFound() {
  return <div className="wrap py-20"><h1 className="text-4xl font-bold mb-4">Page not found</h1><Link href="/" className="btn">Go to homepage</Link></div>;
}

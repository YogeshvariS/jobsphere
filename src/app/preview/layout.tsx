import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/dashboard/Navbar";

export default function PreviewLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (process.env.NODE_ENV !== "development") notFound();
  return (
    <div className="min-h-screen bg-gray-100 text-slate-900">
      <nav className="flex flex-wrap items-center gap-6 bg-slate-900 p-5 text-white">
        <Link href="/">JobSphere</Link>
        <Link href="/preview">Dashboard</Link>
        <Link href="/preview/jobs">Jobs</Link>
        <Link href="/preview/jobs/create">Post Job</Link>
        <span className="text-sm text-indigo-200">
          Preview ? Sample data only
        </span>
      </nav>
      <Navbar name="Demo Employer" role="Employer" />
      <main className="p-6">{children}</main>
    </div>
  );
}

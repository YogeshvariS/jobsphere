import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth.config";
import CreateJobForm from "@/components/jobs/CreateJobForm";

export default async function CreateJobPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");
  if (session.user.role !== "EMPLOYER") redirect("/dashboard/jobs");
  return (
    <div className="mx-auto max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">
          Post a New Job
        </h1>

        <p className="mt-2 text-gray-500">
          Create a new job opening for candidates.
        </p>
      </div>

      <CreateJobForm />
    </div>
  );
}
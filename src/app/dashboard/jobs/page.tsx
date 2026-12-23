import JobsList from "@/components/jobs/JobsList";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth/auth.config";
import { connectDB } from "@/lib/db/mongodb";
import { listOpenJobs } from "@/modules/jobs/services/job.service";

type Params = Record<string, string | string[] | undefined>;

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  const params = await searchParams;
  const query =
    typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const page =
    typeof params.page === "string" && /^[1-9]\d{0,7}$/.test(params.page)
      ? Number(params.page)
      : 1;
  const result = await connectDB()
    .then(() => listOpenJobs(query, page))
    .catch((error) => {
      console.error("Unable to load jobs", error);
      return null;
    });

  return (
    <JobsList
      result={result}
      query={query}
      page={page}
      employer={session.user.role === "EMPLOYER"}
    />
  );
}

import Link from "next/link";
import type { JobDocument } from "@/database/models/Job";

type Listing = Pick<
  JobDocument,
  "title" | "location" | "company" | "description" | "skills" | "salary"
> & { _id: unknown; employmentType: string; experienceLevel: string };

function label(value: string) {
  return value[0] + value.slice(1).toLowerCase().replaceAll("_", " ");
}

export default function JobsList({
  result,
  query,
  page,
  employer,
  base = "/dashboard/jobs",
}: {
  result: { jobs: Listing[]; hasNext: boolean } | null;
  query: string;
  page: number;
  employer: boolean;
  base?: string;
}) {
  const href = (n: number) =>
    base + "?q=" + encodeURIComponent(query) + "&page=" + n;

  return (
    <section className="mx-auto max-w-4xl space-y-5 text-slate-900">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Open jobs</h1>
        {employer && (
          <Link
            className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
            href={base + "/create"}
          >
            Post a job
          </Link>
        )}
      </header>
      <form action={base} className="flex flex-wrap items-center gap-3">
        <input
          key={query}
          type="search"
          name="q"
          aria-label="Search jobs"
          defaultValue={query}
          maxLength={100}
          placeholder="Title, company, location or skill"
          className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-4 py-2"
        />
        <button className="rounded-lg bg-slate-900 px-5 py-2 text-white hover:bg-slate-700">
          Search
        </button>
        {query && (
          <Link className="text-indigo-700 underline" href={base}>
            Clear
          </Link>
        )}
      </form>
      {!result ? (
        <p role="alert">
          Jobs could not be loaded.{" "}
          <a className="underline" href={href(page)}>
            Try again
          </a>
        </p>
      ) : (
        <>
          {!result.jobs.length && (
            <p>
              {page > 1
                ? "No more jobs on this page."
                : query
                  ? "No matching jobs. Try another search."
                  : "There are no open jobs yet."}
            </p>
          )}
          {result.jobs.map((job) => (
            <article
              key={String(job._id)}
              className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm wrap-anywhere"
            >
              <div>
                <h2 className="text-xl font-semibold">{job.title}</h2>
                <p className="text-slate-600">
                  {job.company} · {job.location}
                </p>
              </div>
              <p className="text-sm font-medium">
                {label(job.employmentType)} · {label(job.experienceLevel)} · ₹
                {job.salary.toLocaleString("en-IN")} per year
              </p>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="rounded-full bg-indigo-50 px-3 py-1 text-sm text-indigo-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
              <details>
                <summary className="cursor-pointer font-medium text-indigo-700">
                  Job description
                </summary>
                <p className="mt-3 whitespace-pre-line text-slate-700">
                  {job.description}
                </p>
              </details>
            </article>
          ))}
          {(page > 1 || result.hasNext) && (
            <nav aria-label="Jobs pages" className="flex justify-center gap-5">
              {page > 1 && (
                <Link
                  className="text-indigo-700 underline"
                  href={href(page - 1)}
                >
                  Previous
                </Link>
              )}
              Page {page}
              {result.hasNext && (
                <Link
                  className="text-indigo-700 underline"
                  href={href(page + 1)}
                >
                  Next
                </Link>
              )}
            </nav>
          )}
        </>
      )}
    </section>
  );
}

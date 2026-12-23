import JobsList from "@/components/jobs/JobsList";
const jobs = [
  {
    _id: "1",
    title: "Frontend Developer",
    company: "River Studio",
    location: "Pune",
    employmentType: "FULL_TIME",
    experienceLevel: "JUNIOR",
    salary: 800000,
    skills: ["React", "TypeScript"],
    description:
      "Build accessible interfaces for our design and reporting tools.",
  },
  {
    _id: "2",
    title: "Backend Engineer",
    company: "Maple Labs",
    location: "Remote",
    employmentType: "FULL_TIME",
    experienceLevel: "MID_LEVEL",
    salary: 1400000,
    skills: ["Node.js", "MongoDB"],
    description:
      "Design APIs and improve database performance for our logistics platform.",
  },
  {
    _id: "3",
    title: "Product Design Intern",
    company: "Lime Works",
    location: "Bengaluru",
    employmentType: "INTERNSHIP",
    experienceLevel: "FRESHER",
    salary: 300000,
    skills: ["Figma", "UI design"],
    description: "Prototype mobile screens and help run usability tests.",
  },
];
export default async function PreviewJobs({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim().slice(0, 100) : "";
  const matches = jobs.filter((job) =>
    [job.title, job.company, job.location, ...job.skills].some((value) =>
      value.toLowerCase().includes(query.toLowerCase()),
    ),
  );
  return (
    <JobsList
      base="/preview/jobs"
      result={{ jobs: matches, hasNext: false }}
      query={query}
      page={1}
      employer
    />
  );
}

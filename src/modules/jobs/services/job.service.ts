import Job from "@/database/models/Job";
import { CreateJobSchema } from "../schemas/job.schema";

export async function listOpenJobs(query: string, page: number) {
  const size = 10;
  const filter = { isActive: true };
  const jobs = Job.find(filter);
  if (query) {
    const pattern = new RegExp(query.replace(/[.*+?^$()|[\]\\]/g, "\\$&"), "i");
    jobs.or([
      { title: pattern },
      { company: pattern },
      { location: pattern },
      { skills: pattern },
    ]);
  }

  const results = await jobs
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * size)
    .limit(size + 1)
    .lean();

  return { jobs: results.slice(0, size), hasNext: results.length > size };
}

export async function createJob(
  data: CreateJobSchema,
  employerId: string
) {
  const job = await Job.create({
    ...data,
    employer: employerId,
  });

  return job;
}

export async function getAllJobs() {
  return Job.find()
    .populate("employer", "name email")
    .sort({
      createdAt: -1,
    });
}

export async function getJobById(id: string) {
  return Job.findById(id).populate(
    "employer",
    "name email"
  );
}

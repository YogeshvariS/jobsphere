import Link from "next/link";
import RegisterForm from "@/modules/auth/components/RegisterForm";
import { UserRound, ShieldCheck, Zap, Heart } from "lucide-react";

export default function RegisterPage() {
  return (
    <main className="min-h-screen bg-[#f8f8fc] p-4 sm:p-8 lg:p-12">
      <div className="mx-auto grid min-h-[850px] max-w-6xl overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl lg:grid-cols-2">
        {/* Left Section */}
        <section className="relative hidden overflow-hidden bg-gradient-to-br from-[#f4f2ff] via-[#eeecff] to-[#e7e3ff] p-12 lg:flex lg:flex-col">
          {/* Logo */}
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#6d4aff] to-[#4b2bbd] text-white shadow-lg">
            <UserRound size={24} />
          </div>

          {/* Heading */}
          <div className="mt-12">
            <h1 className="max-w-xs text-5xl font-bold leading-tight text-[#1e293b]">
              Create your account
            </h1>

            <p className="mt-5 max-w-sm text-lg leading-8 text-gray-600">
              Find your next job or hire for your team.
            </p>
          </div>

          {/* Features */}
          <div className="mt-14 space-y-7">
            <Feature
              icon={<ShieldCheck size={22} />}
              title="Secure & Private"
              description="Your data is safe with us"
            />

            <Feature
              icon={<Zap size={22} />}
              title="Quick & Easy"
              description="Create your account in minutes"
            />

            <Feature
              icon={<Heart size={22} />}
              title="Designed for You"
              description="Experience a product you'll love"
            />
          </div>

          {/* Bottom Illustration */}
          <div className="relative mt-auto flex items-end justify-center pt-16">
            <div className="absolute bottom-2 left-8 h-28 w-28 rounded-full bg-purple-300/30 blur-2xl" />

            <div className="relative rotate-[-8deg] rounded-3xl border border-white/60 bg-white/50 p-6 shadow-xl backdrop-blur-sm">
              <div className="flex h-24 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e3dcff] to-[#b8a8ff]">
                <UserRound size={50} className="text-[#6544d8]" />
              </div>

              <div className="mt-5 h-3 w-full rounded-full bg-white/80" />
              <div className="mt-3 h-3 w-3/4 rounded-full bg-white/70" />
              <div className="mt-3 h-3 w-1/2 rounded-full bg-white/60" />
            </div>

            <div className="absolute bottom-[-10px] right-12 h-16 w-16 rounded-full bg-[#7152e8] shadow-xl" />
          </div>
        </section>

        {/* Right Section */}
        <section className="flex items-center justify-center px-6 py-10 sm:px-12 lg:px-14">
          <div className="w-full max-w-md">
            {/* Header */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900">Sign up</h2>

              <p className="mt-3 text-gray-500">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#6544d8] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </div>

            <RegisterForm />
          </div>
        </section>
      </div>
    </main>
  );
}

function Feature({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/70 bg-white/50 text-[#6544d8] shadow-sm backdrop-blur">
        {icon}
      </div>

      <div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>
    </div>
  );
}

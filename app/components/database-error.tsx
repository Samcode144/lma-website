import Link from "next/link";

interface DatabaseErrorProps {
  title?: string;
  message?: string;
}

export default function DatabaseError({
  title = "Content temporarily unavailable",
  message = "We're experiencing connectivity issues. Please try again later or contact the administrator if the problem persists.",
}: DatabaseErrorProps) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-12 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
        <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
          />
        </svg>
      </div>
      <h2 className="mt-6 text-2xl font-bold text-slate-900">{title}</h2>
      <p className="mt-3 text-slate-600">{message}</p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#064515] px-6 py-3 font-semibold text-white transition hover:bg-[#064515]/90"
      >
        Return to homepage
      </Link>
    </div>
  );
}

import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-6 text-center bg-[#1E0409]">
      <div className="petal-bg-fixed" aria-hidden="true" />
      <div className="petal-bg-overlay" aria-hidden="true" />

      <div className="relative z-10 burgundy-glass-card rounded-3xl p-10 max-w-md w-full">
        <p className="font-body text-[10px] tracking-[0.35em] uppercase text-[#D4AF6A] font-semibold mb-3">
          404
        </p>
        <h1 className="font-heading text-3xl sm:text-4xl text-[#FAF5EE] font-light mb-3">
          Page Not Found
        </h1>
        <p className="font-body text-xs sm:text-sm text-[#EADFD7]/80 font-light mb-8">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-block py-3 px-7 rounded-full bg-[#D4AF6A] hover:bg-[#E4C588] text-[#1E0409] font-body text-[11px] font-semibold tracking-[0.22em] uppercase transition-all"
        >
          Return to Invitation
        </Link>
      </div>
    </div>
  );
}


type AdBannerProps = {
  className?: string;
  label?: string;
};

export default function AdBanner({
  className = "",
  label = "Advertisement",
}: AdBannerProps) {
  return (
    <section className={`w-full ${className}`}>
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex min-h-[110px] w-full items-center justify-center rounded-xl border border-dashed border-gray-300 bg-[#F8FAFC] px-4 py-8 text-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
              {label}
            </p>

            <p className="mt-2 text-sm text-gray-500">
              Advertisement space
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

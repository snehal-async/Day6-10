export default function CountryCardSkeleton() {
  return (
    <div
      className="flex flex-col h-full bg-white rounded-2xl overflow-hidden border border-sand/80 animate-pulse"
      aria-hidden="true"
    >
      <div className="aspect-[16/10] w-full bg-cream-deep border-b border-sand/50 relative">
        <div className="absolute top-3.5 left-3.5 h-6 w-20 rounded-full bg-sand/70" />
        <div className="absolute top-3.5 right-3.5 h-6 w-12 rounded-full bg-sand/60" />
      </div>

      <div className="flex flex-col flex-1 justify-between p-5 sm:p-6">
        <div>
          <div className="h-7 w-2/3 rounded-md bg-sand/70 mb-4" />
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-sand/60 shrink-0" />
              <div className="h-4 w-1/2 rounded bg-cream-deep" />
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-sand/60 shrink-0" />
              <div className="h-4 w-2/5 rounded bg-cream-deep" />
            </div>
          </div>
        </div>

        <div className="pt-4 mt-5 border-t border-sand/70 flex items-center justify-between">
          <div className="h-3.5 w-24 rounded bg-cream-deep" />
          <div className="h-4 w-20 rounded bg-sand/70" />
        </div>
      </div>
    </div>
  );
}

const Block = ({ className }: { className: string }) => (
  <div className={`bg-slate-200 animate-pulse rounded-xl ${className}`} />
);

const TextLine = ({ className = '' }: { className?: string }) => (
  <div className={`bg-slate-200 animate-pulse rounded ${className}`} />
);

const ArchiveSkeleton = () => (
  <section className="max-w-7xl mx-auto px-6 md:px-20 pb-24">
    {/* Row 1 */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
      {/* Featured skeleton */}
      <div className="md:col-span-8 space-y-4">
        <Block className="w-full h-64 md:h-[500px]" />
        <TextLine className="h-3 w-24" />
        <TextLine className="h-8 w-3/4" />
        <TextLine className="h-8 w-1/2" />
        <TextLine className="h-4 w-full" />
        <TextLine className="h-4 w-5/6" />
      </div>

      {/* Sidebar skeleton */}
      <div className="md:col-span-4 flex flex-col gap-10">
        {[0, 1].map((i) => (
          <div key={i} className="space-y-3">
            <Block className="w-full aspect-[4/3]" />
            <TextLine className="h-3 w-16" />
            <TextLine className="h-6 w-3/4" />
            <TextLine className="h-6 w-1/2" />
          </div>
        ))}
      </div>
    </div>

    {/* Row 2 */}
    <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mt-10">
      {[0, 1, 2].map((i) => (
        <div key={i} className="md:col-span-4 space-y-3">
          <Block className="w-full aspect-video" />
          <TextLine className="h-3 w-16" />
          <TextLine className="h-6 w-3/4" />
          <TextLine className="h-4 w-full" />
          <TextLine className="h-4 w-5/6" />
        </div>
      ))}
    </div>
  </section>
);

export default ArchiveSkeleton;

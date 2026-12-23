import { orgChart } from "@/data/aboutData";

const line = "bg-brand/35";
const Down = ({ className = "h-5" }) => <span aria-hidden="true" className={`mx-auto block w-px ${line} ${className}`} />;

const Box = ({ strong, children }) => (
  <p className={`flex min-h-12 items-center justify-center rounded-md border border-brand px-3 py-2 text-center text-xs font-semibold leading-snug ${strong ? "bg-brand text-white" : "bg-white"}`}>
    {children}
  </p>
);

// A horizontal line from the centre of the first of `count` columns to the centre of the last.
const Bar = ({ count }) => <div aria-hidden="true" className={`h-px ${line}`} style={{ marginInline: `${50 / count}%` }} />;

// Equal columns with no gap, so their centres line up with the bars.
const Row = ({ items, top, bottom }) => (
  <ul className="grid" style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}>
    {items.map((item, i) => (
      <li key={i} className="flex flex-col px-1.5">
        {top && <Down />}
        <div className="grid flex-1">
          <Box>{item}</Box>
        </div>
        {bottom && <Down />}
      </li>
    ))}
  </ul>
);

export default function OrgChart() {
  const { assembly, advisory, leaders, executive, officers, healthPost, services, assistant } = orgChart;

  return (
    // Scrolls sideways on small screens, so the boxes stay readable
    <div className="overflow-x-auto pb-3">
      <div className="mx-auto min-w-[46rem] max-w-5xl">
        <div className="mx-auto w-52">
          <Box strong>{assembly}</Box>
        </div>

        <div className="relative h-20">
          <Down className="h-full" />
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 w-1/4 border-t border-dashed border-brand/60" />
          <p className="absolute left-3/4 top-1/2 flex min-h-12 w-44 -translate-y-1/2 items-center justify-center rounded-md border border-dashed border-brand bg-white px-3 text-center text-xs font-semibold">
            {advisory}
          </p>
        </div>

        {leaders.map((leader) => (
          <div key={leader}>
            <div className="mx-auto w-52">
              <Box strong>{leader}</Box>
            </div>
            <Down className="h-7" />
          </div>
        ))}

        <Bar count={executive.length} />
        <Row items={executive} top bottom />
        {/* One bar joins both rows: it spans the wider of the two */}
        <Bar count={executive.length} />
        <Row items={officers} top />

        {/* The health post sits under the third officer, the health committee */}
        <div className="ml-[50%] w-1/4 px-1.5">
          <Down className="h-7" />
          <Box>{healthPost}</Box>
        </div>
        <div aria-hidden="true" className={`ml-[62.5%] h-6 w-px ${line}`} />

        <Bar count={services.length} />
        <Row items={services} top bottom />
        <Bar count={services.length} />
        <Down />
        <div className="mx-auto w-52">
          <Box>{assistant}</Box>
        </div>
      </div>
    </div>
  );
}

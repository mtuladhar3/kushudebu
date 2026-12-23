import Image from "next/image";

export const headingId = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function List({ as: Tag, items }) {
  return (
    <Tag className="space-y-3">
      {items.map((item, i) => (
        <li key={item} className="flex gap-4">
          {Tag === "ol" ? (
            <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-white">{i + 1}</span>
          ) : (
            <span aria-hidden="true" className="mt-3 size-2 shrink-0 rounded-full bg-brand-red" />
          )}
          <span>{item}</span>
        </li>
      ))}
    </Tag>
  );
}

function Block({ block }) {
  switch (block.type) {
    case "lead":
      return <p className="text-xl leading-9 text-brand">{block.text}</p>;
    case "h2":
      return <h2 id={headingId(block.text)} className="scroll-mt-28 pt-6 text-2xl font-bold leading-tight text-brand sm:text-3xl">{block.text}</h2>;
    case "h3":
      return <h3 className="pt-2 text-xl font-semibold text-brand">{block.text}</h3>;
    case "ul":
    case "ol":
      return <List as={block.type} items={block.items} />;
    case "quote":
      return (
        <blockquote className="rounded-r-2xl border-l-4 border-brand-red bg-mist p-6 sm:p-8">
          <p className="font-note text-xl italic leading-relaxed text-brand sm:text-2xl">“{block.text}”</p>
          <footer className="mt-4 text-sm font-semibold">— {block.by}</footer>
        </blockquote>
      );
    case "table":
      return (
        <figure>
          <div className="overflow-x-auto rounded-2xl border border-edge">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand text-white">
                <tr>
                  {block.head.map((cell) => (
                    <th key={cell} scope="col" className="px-3 py-4 sm:px-5 font-semibold">{cell}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row[0]} className="border-t border-edge even:bg-mist">
                    <th scope="row" className="px-3 py-4 sm:px-5 font-semibold text-brand">{row[0]}</th>
                    {row.slice(1).map((cell, i) => (
                      <td key={i} className="px-3 py-4 sm:px-5 tabular-nums">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption className="mt-3 text-sm">{block.caption}</figcaption>
        </figure>
      );
    case "image":
      return (
        <figure>
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
            <Image src={block.src} alt="" fill sizes="(min-width: 1024px) 780px, 100vw" className="object-cover" />
          </div>
          <figcaption className="mt-3 text-sm">{block.caption}</figcaption>
        </figure>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default function ArticleBody({ blocks }) {
  return (
    <div className="space-y-6 text-[1.0625rem] leading-8 text-muted">
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </div>
  );
}

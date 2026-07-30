import { Tag } from "./Tag";

type AbilityRow = {
  category: string;
  tags: string[];
};

const abilities: AbilityRow[] = [
  {
    category: "system",
    tags: ["proxmox", "linux"],
  },
  {
    category: "programming",
    tags: ["c++", "python"],
  },
  {
    category: "web",
    tags: ["next.js", "react"],
  },
];

export function AbilityTable() {
  return (
    <div className="mx-auto mt-8 w-[1000px] max-w-full font-body text-of-text">
      {abilities.map((row) => (
        <div
          key={row.category}
          className="
            grid
            grid-cols-[180px_1fr]
            items-start
            border-b-2
            border-of-stroke/60
            py-5
          "
        >
          <div className="font-cute text-body-big text-of-text">
            {row.category}
          </div>

          <div className="flex flex-wrap gap-x-4 gap-y-3">
            {row.tags.map((tag) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

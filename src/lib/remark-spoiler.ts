import type { Emphasis, Root, Text } from "mdast";
import type { Parent } from "unist";
import { visit } from "unist-util-visit";

export function remarkSpoiler() {
  return (tree: Root) => {
    visit(tree, "text", (node, index, parent) => {
      if (index === undefined || parent === undefined) {
        return;
      }

      // 目前限定 spoiler 不跨行，也不允許內容中出現 |
      const pattern = /\|\|([^|\n]+?)\|\|/g;

      const replacements: Array<Text | Emphasis> = [];
      let cursor = 0;
      let match: RegExpExecArray | null;

      while ((match = pattern.exec(node.value)) !== null) {
        // spoiler 前面的普通文字
        if (match.index > cursor) {
          replacements.push({
            type: "text",
            value: node.value.slice(cursor, match.index),
          });
        }

        // 暫時借用 emphasis node，
        // 再透過 hName 將它輸出成 <mark>
        replacements.push({
          type: "emphasis",
          data: {
            hName: "mark",
            hProperties: {
              className: ["markdown-spoiler"],
            },
          },
          children: [
            {
              type: "text",
              value: match[1].trim(),
            },
          ],
        } as Emphasis);

        cursor = match.index + match[0].length;
      }

      // 沒找到 spoiler
      if (replacements.length === 0) {
        return;
      }

      // spoiler 後面的普通文字
      if (cursor < node.value.length) {
        replacements.push({
          type: "text",
          value: node.value.slice(cursor),
        });
      }

      (parent as Parent).children.splice(
        index,
        1,
        ...replacements,
      );
    });
  };
}

"""Apply a JSON array of tables (rows of [text, hex color or '-'] cells) to Markdown."""
import html
import json
from pathlib import Path
import re
import sys


PALETTE = {
    "blue": "4a86e8 6d9eeb 3c78d8 a4c2f4 0070c0 95b3d7 b8cce4 6fa8dc 548dd4",
    "green": "6aa84f 93c47d b6d7a8 00b050",
    "red": "e06666 ea9999 ff0000 cc4125 dd7e6b",
    "gold": "ffd966 ffe599 f1c232 ffff00",
}
TONES = {code: name for name, codes in PALETTE.items() for code in codes.split()}


def pair_maps(source):
    """Group adjacent aspect/function matrices in the ARP article."""
    def pair(match):
        first, second = match.group(1, 2)
        return (
            '<figure class="arp-map">\n'
            '  <div><span class="arp-label">Аспектон</span>\n'
            f'{first}\n  </div>\n'
            '  <span class="arp-arrow">→</span>\n'
            '  <div><span class="arp-label">Функцион</span>\n'
            f'{second}\n  </div>\n'
            '</figure>'
        )

    matrix = r'(<table id="diagram-\d+" class="color-diagram">\n(?:  <tr>.*</tr>\n)'
    return re.sub(
        r'(?:Аспектон→Функцион\n\n)?' + matrix + r'{2}</table>)\s*(?:→\s*)?' +
        matrix + r'{4}</table>)', pair, source
    )


def convert(source, tables, arp=False):
    blocks = list(re.finditer(r"(?m)^\|[^\n]*\n\| :----[^\n]*(?:\n\|[^\n]*)+", source))
    result = []
    end = 0
    for number, (block, table) in enumerate(zip(blocks, tables, strict=True), 1):
        lines = block.group().splitlines()
        rows = []
        colored = False
        for line, row in zip(lines[:1] + lines[2:], table, strict=True):
            cells = []
            for raw, (expected, color) in zip(line.strip()[1:-1].split("|"), row, strict=True):
                value = re.sub(r"\\([-+=])", r"\1", raw.strip())
                emphasis = re.fullmatch(r"\*\*\*(\w+)\*\*\*(.*)", value)
                if emphasis:
                    value = "".join(emphasis.groups())
                if value != expected:
                    raise ValueError(f"Table {number}: {value!r} != {expected!r}")
                content = html.escape(value)
                if emphasis:
                    content = f"<em><strong>{emphasis[1]}</strong></em>{html.escape(emphasis[2])}"
                attr = ""
                if color not in ("-", "ffffff"):
                    if not re.fullmatch("[0-9a-f]{6}", color):
                        raise ValueError(color)
                    colored = True
                    attr = f' class="{TONES[color]}"'
                cells.append(f"<td{attr}>{content}</td>")
            rows.append("  <tr>" + "".join(cells) + "</tr>")
        if colored or (arp and (len(table), len(table[0])) in ((2, 4), (4, 2))):
            result.append(source[end:block.start()])
            result.append(f'<table id="diagram-{number}" class="color-diagram">\n' +
                          "\n".join(rows) + "\n</table>")
            end = block.end()
    output = "".join(result) + source[end:]
    return pair_maps(output) if arp else output


if __name__ == "__main__":
    article, data = map(Path, sys.argv[1:])
    original = article.read_bytes()
    newline = "\r\n" if b"\r\n" in original else "\n"
    converted = convert(article.read_text("utf-8"), json.loads(data.read_text("utf-8")),
                        arp=article.stem == "formuly-dihotomij-arp")
    article.write_bytes(converted.replace("\n", newline).encode("utf-8"))

#!/usr/bin/env python3
# 用法：python3 scripts/make-favicon.py src/data/taiwan-outline.json src/app/favicon.ico
# 由 taiwan-outline.json 畫一個 32x32 的台灣島形 favicon（PNG 包在 ICO 裡），只用標準函式庫。
import json, struct, zlib, sys

src, out = sys.argv[1], sys.argv[2]
poly = json.load(open(src))["polygon"]
xs = [p[0] for p in poly]; ys = [p[1] for p in poly]
x0, x1, y0, y1 = min(xs), max(xs), min(ys), max(ys)
N = 32
sc = 24 / (y1 - y0)
ox = N / 2 - (x1 - x0) * sc / 2
pts = [((p[0] - x0) * sc + ox, (y1 - p[1]) * sc + 4) for p in poly]

def inside(x, y):
    c = False
    j = len(pts) - 1
    for i in range(len(pts)):
        xi, yi = pts[i]; xj, yj = pts[j]
        if (yi > y) != (yj > y) and x < (xj - xi) * (y - yi) / (yj - yi) + xi:
            c = not c
        j = i
    return c

SEA, LAND, EDGE = (143, 211, 207, 255), (242, 166, 90, 255), (196, 95, 60, 255)
rows = []
for y in range(N):
    row = bytearray([0])
    for x in range(N):
        # 圓角方形底
        r = 7
        cx = min(max(x + .5, r), N - r); cy = min(max(y + .5, r), N - r)
        if (x + .5 - cx) ** 2 + (y + .5 - cy) ** 2 > r * r:
            row += bytes((0, 0, 0, 0)); continue
        # 4x 取樣，邊緣抗鋸齒
        n = sum(inside(x + (i + .5) / 4, y + (j + .5) / 4) for i in range(4) for j in range(4))
        if n == 0: px = SEA
        elif n == 16: px = LAND
        else: px = EDGE
        row += bytes(px)
    rows.append(bytes(row))

def chunk(t, d):
    return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d) & 0xffffffff)

png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", N, N, 8, 6, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(b"".join(rows), 9)) + chunk(b"IEND", b"")
ico = struct.pack("<HHH", 0, 1, 1) + struct.pack("<BBBBHHII", N, N, 0, 0, 1, 32, len(png), 22) + png
open(out, "wb").write(ico)
print(len(ico))

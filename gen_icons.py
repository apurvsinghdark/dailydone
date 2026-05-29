#!/usr/bin/env python3
"""Generate simple icon PNGs for the PWA"""
import struct, zlib, base64

def make_png(size, bg_rgb, text_char='✦'):
    """Create a minimal PNG with a colored background and centered symbol"""
    try:
        from PIL import Image, ImageDraw, ImageFont
        img = Image.new('RGBA', (size, size), (*bg_rgb, 255))
        draw = ImageDraw.Draw(img)
        # Draw rounded rect background
        margin = size // 8
        draw.rounded_rectangle([margin, margin, size-margin, size-margin],
                                radius=size//5, fill=(124, 106, 247, 255))
        # Draw star symbol
        try:
            font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
                                       size=size//2)
        except:
            font = ImageFont.load_default()
        bbox = draw.textbbox((0,0), '✦', font=font)
        tw, th = bbox[2]-bbox[0], bbox[3]-bbox[1]
        draw.text(((size-tw)//2 - bbox[0], (size-th)//2 - bbox[1]),
                  '✦', font=font, fill=(255,255,255,255))
        img.save(f'/home/claude/apurv-habit-pwa/icon-{size}.png')
        print(f"Generated icon-{size}.png")
    except Exception as e:
        print(f"PIL failed ({e}), generating fallback PNG for size {size}")
        generate_fallback_png(size)

def generate_fallback_png(size):
    """Pure Python minimal PNG — solid purple square"""
    def png_chunk(name, data):
        crc = zlib.crc32(name + data) & 0xffffffff
        return struct.pack('>I', len(data)) + name + data + struct.pack('>I', crc)

    w, h = size, size
    header = b'\x89PNG\r\n\x1a\n'
    ihdr_data = struct.pack('>IIBBBBB', w, h, 8, 2, 0, 0, 0)
    ihdr = png_chunk(b'IHDR', ihdr_data)

    r, g, b = 124, 106, 247  # purple
    raw_rows = b''
    for y in range(h):
        row = b'\x00'
        for x in range(w):
            # Rounded corners + lighter center diamond
            cx = abs(x - w//2) / (w//2)
            cy = abs(y - h//2) / (h//2)
            if cx > 0.85 and cy > 0.85:
                pr, pg, pb = 15, 15, 26  # corner bg
            elif cx + cy < 0.7:
                pr, pg, pb = min(255, r+40), min(255, g+30), 255
            else:
                pr, pg, pb = r, g, b
            row += bytes([pr, pg, pb])
        raw_rows += row

    compressed = zlib.compress(raw_rows)
    idat = png_chunk(b'IDAT', compressed)
    iend = png_chunk(b'IEND', b'')

    with open(f'/home/claude/apurv-habit-pwa/icon-{size}.png', 'wb') as f:
        f.write(header + ihdr + idat + iend)
    print(f"Generated fallback icon-{size}.png")

make_png(192, (15, 15, 26))
make_png(512, (15, 15, 26))

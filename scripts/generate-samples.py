#!/usr/bin/env python3
"""Generate clearly marked placeholder panorama and orthophoto samples.

These are abstract graphics, not photographs or survey products.
"""

from __future__ import annotations

import math
import os
import shutil
import subprocess
import sys
from pathlib import Path

import numpy as np
from osgeo import gdal, osr
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
PANO_DIR = ROOT / "public" / "panoramas"
ORTHO_DIR = ROOT / "public" / "orthophotos"
# Current upstream generate.py (Pillow 10+ compatible). The copy shipped in
# pannellum 2.5.7 still calls Image.ANTIALIAS, which modern Pillow removed.
GENERATE_PY = ROOT / "scripts" / "pannellum-generate.py"


def font(size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in (
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
    ):
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    return ImageFont.load_default()


def make_equirectangular(path: Path, width: int, label: str, hue_shift: int) -> None:
    height = width // 2
    img = Image.new("RGB", (width, height))
    pixels = img.load()
    for y in range(height):
        v = y / (height - 1)
        for x in range(width):
            u = x / width
            if v < 0.5:
                t = v / 0.5
                r = int(28 + 40 * t + 18 * math.sin(u * math.tau * 2 + hue_shift))
                g = int(42 + 50 * t)
                b = int(68 + 40 * (1 - t))
            else:
                t = (v - 0.5) / 0.5
                r = int(46 + 30 * t)
                g = int(58 + 20 * (1 - t))
                b = int(48 + 10 * math.sin(u * math.tau * 3))
            pixels[x, y] = (r, g, b)

    draw = ImageDraw.Draw(img)
    horizon = height // 2
    draw.line((0, horizon, width, horizon), fill=(212, 165, 116), width=3)

    compass = [("N", 0.00), ("E", 0.25), ("S", 0.50), ("W", 0.75), ("N", 1.00)]
    mark_font = font(max(28, width // 28))
    for name, frac in compass:
        x = int(frac * width) % width
        draw.line((x, horizon - 40, x, horizon + 40), fill=(236, 232, 225), width=2)
        draw.text((x + 8, horizon + 48), name, fill=(236, 232, 225), font=mark_font)

    title_font = font(max(36, width // 18))
    note_font = font(max(18, width // 48))
    draw.text((40, 40), "PLACEHOLDER", fill=(212, 165, 116), font=title_font)
    draw.text((40, 40 + title_font.size + 12), label, fill=(236, 232, 225), font=note_font)
    draw.text(
        (40, height - 70),
        "Generated sample — not a photograph",
        fill=(200, 196, 188),
        font=note_font,
    )
    path.parent.mkdir(parents=True, exist_ok=True)
    img.save(path, quality=85, optimize=True)


def make_preview(src: Path, dest: Path) -> None:
    img = Image.open(src)
    img.thumbnail((1400, 700))
    dest.parent.mkdir(parents=True, exist_ok=True)
    img.save(dest, quality=80, optimize=True)


def generate_multires(src: Path, dest: Path) -> None:
    if dest.exists():
        shutil.rmtree(dest)
    subprocess.check_call(
        [
            sys.executable,
            str(GENERATE_PY),
            str(src),
            "-o",
            str(dest),
            "-s",
            "512",
            "-c",
            "512",
            "-q",
            "72",
            "-a",
        ]
    )


def make_orthophoto_geotiff(path: Path) -> tuple[float, float, float, float]:
    # Small placeholder raster over Mariehamn, Åland — location only, not a survey.
    west, south, east, north = 19.920, 60.090, 19.960, 60.112
    width, height = 1024, 768
    rgb = np.zeros((3, height, width), dtype=np.uint8)
    for y in range(height):
        for x in range(width):
            checker = ((x // 64) + (y // 64)) % 2
            rgb[0, y, x] = 70 + checker * 40
            rgb[1, y, x] = 90 + checker * 30
            rgb[2, y, x] = 78 + checker * 20
    # Crosshair so the overlay is obvious on the OSM base map.
    rgb[:, height // 2 - 2 : height // 2 + 3, :] = 212
    rgb[1, height // 2 - 2 : height // 2 + 3, :] = 165
    rgb[2, height // 2 - 2 : height // 2 + 3, :] = 116
    rgb[:, :, width // 2 - 2 : width // 2 + 3] = 212
    rgb[1, :, width // 2 - 2 : width // 2 + 3] = 165
    rgb[2, :, width // 2 - 2 : width // 2 + 3] = 116

    driver = gdal.GetDriverByName("GTiff")
    ds = driver.Create(str(path), width, height, 3, gdal.GDT_Byte)
    srs = osr.SpatialReference()
    srs.ImportFromEPSG(4326)
    ds.SetProjection(srs.ExportToWkt())
    ds.SetGeoTransform(
        [west, (east - west) / width, 0, north, 0, -(north - south) / height]
    )
    for band in range(3):
        ds.GetRasterBand(band + 1).WriteArray(rgb[band])
    ds.FlushCache()
    ds = None
    return west, south, east, north


def tile_orthophoto(src: Path, dest: Path) -> None:
    if dest.exists():
        shutil.rmtree(dest)
    dest.mkdir(parents=True, exist_ok=True)
    gdal2tiles = shutil.which("gdal2tiles.py") or shutil.which("gdal2tiles")
    if not gdal2tiles:
        raise SystemExit("gdal2tiles is required to build the sample orthophoto tiles")
    subprocess.check_call(
        [
            gdal2tiles,
            "--xyz",
            "-z",
            "13-16",
            "-w",
            "none",
            "--tilesize=256",
            str(src),
            str(dest),
        ]
    )


def main() -> None:
    PANO_DIR.mkdir(parents=True, exist_ok=True)
    ORTHO_DIR.mkdir(parents=True, exist_ok=True)

    equirect = PANO_DIR / "placeholder-equirect.jpg"
    multi_src = PANO_DIR / "placeholder-multires-src.jpg"
    make_equirectangular(equirect, 2048, "Equirectangular panorama sample", 0)
    make_equirectangular(multi_src, 1024, "Multires panorama sample", 2)
    make_preview(equirect, PANO_DIR / "placeholder-equirect-preview.jpg")
    make_preview(multi_src, PANO_DIR / "placeholder-multires-preview.jpg")
    generate_multires(multi_src, PANO_DIR / "placeholder-multires")
    multi_src.unlink(missing_ok=True)

    geotiff = Path("/tmp/placeholder-ortho.tif")
    bounds = make_orthophoto_geotiff(geotiff)
    tile_orthophoto(geotiff, ORTHO_DIR / "placeholder-ortho")
    geotiff.unlink(missing_ok=True)
    print("Wrote panorama and orthophoto samples")
    print("Orthophoto bounds WGS84:", bounds)


if __name__ == "__main__":
    main()

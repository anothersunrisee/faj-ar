#!/usr/bin/env python3
"""
Validator Model 3D (.glb) Ringan Tanpa Blender — memeriksa:
1. Validitas header glTF 2.0 binary
2. Ukuran file untuk kelancaran WebAR seluler
3. Ada-tidaknya kompresi Draco (wajib NON-DRACO untuk Three.js r149 default di webar/)
4. Daftar nama node / Part_* yang bisa langsung dipakai pada klik & Exploded View
"""
import argparse
import json
import struct
from pathlib import Path


def inspect_glb(path: Path):
    if not path.exists():
        raise FileNotFoundError(f"File tidak ditemukan: {path}")
    size_bytes = path.stat().st_size
    size_mb = size_bytes / (1024 * 1024)

    with open(path, "rb") as f:
        header = f.read(12)
        if len(header) < 12:
            raise ValueError("File terlalu kecil untuk header GLB valid.")
        magic, version, total_len = struct.unpack("<4sII", header)
        if magic != b"glTF" or version != 2:
            raise ValueError(f"Bukan file glTF 2.0 binary valid (magic={magic}, version={version}).")

        chunk_len, chunk_type = struct.unpack("<II", f.read(8))
        if chunk_type != 0x4E4F534A:  # 'JSON'
            raise ValueError("Chunk pertama bukan JSON glTF.")
        gltf = json.loads(f.read(chunk_len).decode("utf-8"))

    ext_req = gltf.get("extensionsRequired", [])
    ext_used = gltf.get("extensionsUsed", [])
    has_draco = "KHR_draco_mesh_compression" in ext_req or "KHR_draco_mesh_compression" in ext_used

    nodes = gltf.get("nodes", [])
    node_names = [n.get("name", f"<unnamed_{i}>") for i, n in enumerate(nodes)]
    part_nodes = [n for n in node_names if n.startswith("Part_")]
    mesh_nodes = [n.get("name", f"<mesh_node_{i}>") for i, n in enumerate(nodes) if "mesh" in n or "children" in n]
    images = gltf.get("images", [])
    mime_types = sorted({img.get("mimeType", "embedded/uri") for img in images})

    print(f"=== GLB REPORT: {path.name} ===")
    print(f"Size         : {size_mb:.2f} MB ({size_bytes:,} bytes)")
    if size_mb > 4.0:
        print("Status Size  : [PERINGATAN] > 4 MB, disarankan kompresi tekstur (WebP) atau sederhanakan poligon agar loading HP cepat.")
    elif size_mb > 2.5:
        print("Status Size  : [CUKUP] 2.5 - 4.0 MB (target ideal WebAR < 2.0 MB).")
    else:
        print("Status Size  : [OPTIMAL] Ringan untuk kamera WebAR mobile.")

    print(f"Draco Mesh   : {'[ERROR - TERDETEKSI DRACO!] Harus ekspor ulang NON-DRACO agar Three.js MindAR tidak error.' if has_draco else '[OK - Non-Draco, siap MindAR]'}")
    print(f"Textures     : {len(images)} gambar ({', '.join(mime_types) if mime_types else 'tidak ada/vertex color'})")
    print(f"Part_* Nodes : {len(part_nodes)} -> {part_nodes}")
    print(f"Semua Node   : {mesh_nodes[:20]}")
    if not part_nodes:
        print("Tips         : Belum ada node berawalan 'Part_'. Kamu masih bisa memakai nama node yang ada di 'Semua Node' pada cards-config.js, atau minta Gemini/Blender memisahkannya per 'Part_Nama'.")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Validasi file .glb sebelum dimasukkan ke folder webar/models/.")
    p.add_argument("glb", help="Path ke berkas .glb")
    args = p.parse_args()
    inspect_glb(Path(args.glb))

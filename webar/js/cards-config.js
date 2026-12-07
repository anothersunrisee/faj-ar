/**
 * Konfigurasi 6 Kartu Flashcard AR — Pembelajaran Komputer
 * Seluruh meshName & explodeVecGltfYUp disinkronkan langsung dari Blender export (models-manifest.json).
 */
export const CARDS = [
  {
    id: "CARD-01",
    targetIndex: 0,
    code: "01",
    shortName: "Full PC",
    title: "Full PC Setup",
    category: "Ekosistem Workstation",
    accent: "#0B5E75",
    emissive: "#06B6D4",
    glb: "./models/CARD-01_full-pc.glb",
    markerImg: "./markers/CARD-01_full-pc.png",
    previewScale: 1.45,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    summary: "Satu kesatuan perangkat input, pemrosesan (system unit), dan output yang bekerja bersama.",
    parts: {
      Part_Monitor: {
        title: "Monitor (Output Visual)",
        description: "Menampilkan antarmuka grafis, teks, dan hasil rendering visual dari GPU ke pengguna.",
        explode: [-0.10, 0.22, -0.12]
      },
      Part_Webcam: {
        title: "Webcam (Input Optik)",
        description: "Kamera digital untuk menangkap citra video dan komunikasi visual real-time.",
        explode: [-0.10, 0.44, -0.12]
      },
      Part_PC_Case: {
        title: "PC Case (System Unit)",
        description: "Casing pelindung komponen inti (Motherboard, CPU, GPU, RAM, Storage, PSU) lengkap dengan sirkulasi udara.",
        explode: [0.28, 0.18, -0.06]
      },
      Part_Keyboard: {
        title: "Keyboard (Input Teks & Perintah)",
        description: "Papan ketik mekanikal untuk memasukkan karakter, angka, dan pintasan perintah sistem.",
        explode: [-0.10, 0.14, 0.24]
      },
      Part_Mouse: {
        title: "Mouse (Input Penunjuk)",
        description: "Perangkat penunjuk untuk menggerakkan kursor, memilih objek, dan menavigasi antarmuka 3D.",
        explode: [0.16, 0.14, 0.24]
      },
      Part_Speakers: {
        title: "Speaker Stereo (Output Audio)",
        description: "Mengubah sinyal audio digital dari motherboard menjadi gelombang suara yang dapat didengar.",
        explode: [-0.24, 0.20, -0.12]
      },
      Part_Desk_Mat: {
        title: "Desk Pad",
        description: "Alas meja kerja anti-slip sebagai area penataan seluruh perangkat komputer.",
        explode: [0.0, -0.10, 0.0]
      }
    }
  },
  {
    id: "CARD-02",
    targetIndex: 1,
    code: "02",
    shortName: "Motherboard",
    title: "Motherboard",
    category: "Arsitektur Inti",
    accent: "#1C4B3B",
    emissive: "#2E7D5B",
    glb: "./models/CARD-02_motherboard.glb",
    markerImg: "./markers/CARD-02_motherboard.png",
    previewScale: 1.55,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    summary: "Papan sirkuit induk (ATX) tempat CPU, RAM, GPU, storage, dan daya saling terhubung.",
    parts: {
      Part_Motherboard_PCB: {
        title: "Papan Sirkuit PCB",
        description: "Papan fiberglass berlapis jalur tembaga yang menyalurkan daya dan sinyal antar semua komponen.",
        explode: [0.0, -0.06, 0.0]
      },
      Part_CPU_Socket: {
        title: "Socket CPU (LGA)",
        description: "Dudukan pin presisi berpelindung mekanisme pengunci baja untuk memasang prosesor utama.",
        explode: [0.0, 0.22, 0.0]
      },
      Part_RAM_Slots: {
        title: "Slot RAM (4x DIMM)",
        description: "Empat kanal memori berkecepatan tinggi tempat modul DDR RAM ditancapkan.",
        explode: [0.14, 0.25, -0.04]
      },
      Part_PCIe_Slots: {
        title: "Slot PCIe x16 & M.2",
        description: "Jalur ekspansi berbandwidth tinggi untuk kartu grafis (GPU) dan SSD NVMe.",
        explode: [0.0, 0.22, 0.14]
      },
      Part_VRM_Heatsinks: {
        title: "Heatsink VRM & Chipset",
        description: "Blok pendingin aluminium dan pipa tembaga untuk menjaga suhu regulator daya serta chipset.",
        explode: [-0.10, 0.30, -0.10]
      },
      Part_CMOS_And_IO: {
        title: "Panel I/O & Baterai CMOS",
        description: "Kumpulan port eksternal (USB, LAN, Audio) serta baterai CMOS penyimpan pengaturan BIOS.",
        explode: [-0.18, 0.22, -0.08]
      }
    }
  },
  {
    id: "CARD-03",
    targetIndex: 2,
    code: "03",
    shortName: "CPU",
    title: "Processor (CPU)",
    category: "Logika & Komputasi",
    accent: "#1A54B8",
    emissive: "#3B82F6",
    glb: "./models/CARD-03_cpu.glb",
    markerImg: "./markers/CARD-03_cpu.png",
    previewScale: 1.75,
    arScale: 1.05,
    arRotX: Math.PI / 2,
    summary: "Otak komputasi yang menjalankan siklus Fetch–Decode–Execute miliaran kali per detik.",
    parts: {
      Part_IHS_Heat_Spreader: {
        title: "Integrated Heat Spreader (IHS)",
        description: "Pelat logam nikel-tembaga pelindung die silikon yang menyebarkan panas ke cooler/heatsink.",
        explode: [0.0, 0.36, 0.0]
      },
      Part_Silicon_Die: {
        title: "Silicon Die (Core & Cache)",
        description: "Keping silikon tempat miliaran transistor bekerja membentuk Core pemroses dan memori Cache L1/L2/L3.",
        explode: [0.0, 0.16, 0.0]
      },
      Part_CPU_Substrate: {
        title: "Substrat PCB CPU",
        description: "Papan sirkuit multi-lapis yang menghubungkan inti silikon mikroskopis menuju ribuan kontak emas.",
        explode: [0.0, -0.02, 0.0]
      },
      Part_Gold_Contact_Array: {
        title: "Pin Kontak Emas (LGA Pads)",
        description: "Ratusan titik kontak berlapis emas di sisi bawah untuk menyalurkan daya dan sinyal data ke socket motherboard.",
        explode: [0.0, -0.22, 0.0]
      }
    }
  },
  {
    id: "CARD-04",
    targetIndex: 3,
    code: "04",
    shortName: "RAM",
    title: "RAM Memory",
    category: "Memori Cepat (Volatile)",
    accent: "#734900",
    emissive: "#F59E0B",
    glb: "./models/CARD-04_ram.glb",
    markerImg: "./markers/CARD-04_ram.png",
    previewScale: 1.55,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    summary: "Memori kerja sementara berkecepatan nanodetik bagi sistem operasi dan aplikasi aktif.",
    parts: {
      Part_Heat_Spreader_Front: {
        title: "Heatsink Depan & Light Bar",
        description: "Pelat aluminium anodized penyebar panas dari chip DRAM dilengkapi diffuser pencahayaan.",
        explode: [0.0, 0.12, 0.22]
      },
      Part_Heat_Spreader_Back: {
        title: "Heatsink Belakang",
        description: "Pelindung logam sisi belakang yang menyalurkan panas chip memori ke aliran udara casing.",
        explode: [0.0, 0.12, -0.22]
      },
      Part_RAM_PCB_And_Chips: {
        title: "Chip DRAM & PCB",
        description: "Keping IC memori tempat data aplikasi aktif disimpan dan diakses dalam hitungan nanodetik.",
        explode: [0.0, 0.04, 0.0]
      },
      Part_Gold_Edge_Pins: {
        title: "Konektor Pin Emas & Notch",
        description: "Barisan pin berlapis emas dengan lekukan kunci (notch) asimetris pencegah salah pasang pada slot DIMM.",
        explode: [0.0, -0.15, 0.0]
      }
    }
  },
  {
    id: "CARD-05",
    targetIndex: 4,
    code: "05",
    shortName: "GPU",
    title: "Graphics Card (GPU)",
    category: "Pemrosesan Paralel & Grafis",
    accent: "#B54B27",
    emissive: "#EF4444",
    glb: "./models/CARD-05_gpu.glb",
    markerImg: "./markers/CARD-05_gpu.png",
    previewScale: 1.5,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    spinParts: [
      { meshName: "Part_Fan_Left", axis: "z", speed: 6.5 },
      { meshName: "Part_Fan_Right", axis: "z", speed: 6.5 }
    ],
    summary: "Akselerator ribuan core paralel untuk merender geometri 3D, shader, tekstur, dan AI.",
    parts: {
      Part_Fan_Left: {
        title: "Kipas Pendingin Kiri",
        description: "Kipas pendingin aksial ganda untuk mendorong udara dingin menembus sirip heatsink.",
        explode: [0.0, 0.0, 0.36]
      },
      Part_Fan_Right: {
        title: "Kipas Pendingin Kanan",
        description: "Kipas pendingin aksial ganda untuk mendorong udara dingin menembus sirip heatsink.",
        explode: [0.0, 0.0, 0.36]
      },
      Part_GPU_Shroud: {
        title: "Shroud Pengarah Aliran Udara",
        description: "Penutup aerodinamis yang mengarahkan aliran udara dari kipas agar melewati sirip heatsink secara optimal.",
        explode: [0.0, 0.0, 0.22]
      },
      Part_Heatsink_And_Heatpipes: {
        title: "Heatsink & Heatpipe Tembaga",
        description: "Jajaran sirip aluminium dan pipa tembaga penghantar panas cepat dari chip GPU & VRAM.",
        explode: [0.0, 0.0, 0.06]
      },
      Part_GPU_PCB_And_Core: {
        title: "PCB, GPU Die & VRAM",
        description: "Papan sirkuit utama yang memuat chip GPU berinti ribuan shader, memori VRAM GDDR6, dan konektor PCIe.",
        explode: [0.0, 0.0, -0.08]
      },
      Part_Backplate: {
        title: "Backplate Pelindung",
        description: "Pelat logam penguat struktur PCB kartu grafis sekaligus membantu disipasi panas pasif.",
        explode: [0.0, 0.04, -0.26]
      }
    }
  },
  {
    id: "CARD-06",
    targetIndex: 5,
    code: "06",
    shortName: "SSD & HDD",
    title: "Storage (SSD & HDD)",
    category: "Penyimpanan Permanen",
    accent: "#0F766E",
    emissive: "#14B8A6",
    glb: "./models/CARD-06_storage.glb",
    markerImg: "./markers/CARD-06_storage.png",
    previewScale: 1.55,
    arScale: 1.0,
    arRotX: Math.PI / 2,
    spinParts: [
      { meshName: "Part_HDD_Magnetic_Platter", axis: "y", speed: 3.2 }
    ],
    summary: "Perbandingan NVMe SSD berbasis flash elektronik vs HDD bermedia piringan magnetik berputar.",
    parts: {
      Part_NVMe_Heatsink: {
        title: "Heatsink SSD NVMe",
        description: "Pelat pendingin beralur untuk meredam panas controller NVMe saat transfer data berkecepatan gigabyte per detik.",
        explode: [-0.14, 0.32, 0.0]
      },
      Part_NVMe_SSD_PCB: {
        title: "NVMe SSD (PCB, Controller & NAND)",
        description: "Penyimpanan solid-state elektronik ultra-cepat tanpa komponen mekanis, memakai chip memori flash NAND.",
        explode: [-0.14, 0.12, 0.0]
      },
      Part_HDD_Top_Cover: {
        title: "Penutup Pelindung HDD (Cutaway)",
        description: "Tutup baja pelindung ruang piringan magnetik kedap udara (ditampilkan terbuka untuk inspeksi).",
        explode: [0.10, 0.38, 0.0]
      },
      Part_HDD_Actuator_Arm: {
        title: "Lengan Aktuator (Read/Write Head)",
        description: "Lengan mekanis penggerak kepala baca/tulis elektromagnetik melintasi trek piringan HDD.",
        explode: [0.10, 0.24, 0.0]
      },
      Part_HDD_Magnetic_Platter: {
        title: "Piringan Magnetik (Platter)",
        description: "Cakram logam berlapis material magnetik yang berputar ribuan RPM untuk menyimpan bit data permanen.",
        explode: [0.10, 0.14, 0.0]
      },
      Part_HDD_Base_Chassis: {
        title: "Rangka & Konektor SATA HDD",
        description: "Rangka aluminium cor kedap debu dan papan konektor SATA penghubung daya serta transfer data.",
        explode: [0.10, -0.08, 0.0]
      }
    }
  }
];

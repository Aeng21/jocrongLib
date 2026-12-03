# JOCRONG MASCOT v4

## CARA PASANG (2 langkah)

1. Salin file `jocrong-mascot.js` ke folder website kamu.
2. Tempel baris ini sebelum `</body>`:

```html
<script src="jocrong-mascot.js"></script>
```

(kalau filenya di folder lain, ganti, mis. `src="assets/jocrong-mascot.js"`)

Selesai. Maskot muncul di tengah layar.

## CARA ATUR (tambah di tag script)

| Atribut | Fungsi |
|---|---|
| `data-size="200"` | ukuran (px), default 180 |
| `data-position="bottom-right"` | posisi: `center` (default), `bottom-right`, `bottom-left`, `top-right`, `top-left` |
| `data-offset="20"` | jarak dari tepi layar (px) |
| `data-target="#kotak"` | pasang di dalam elemen, bukan melayang (div-nya harus ditulis sebelum script) |

Contoh:

```html
<script src="jocrong-mascot.js" data-size="150" data-position="bottom-right"></script>
```

Maskot tidak muncul? Cek alamat `src` sudah benar, lalu tekan Ctrl+F5.
Coba dulu: buka `demo.html`.

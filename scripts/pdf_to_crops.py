"""
أداة استخلاص وتنقية صور الأسئلة من ملفات PDF المستقبلية للقدرات (١٠١، ١٠٢، ...)
تستخدم PyMuPDF و OpenCV لقص منطقة السؤال وعزل النص الداكن وإزالة العلامات المائية الفاتحة.

الاستخدام:
    python scripts/pdf_to_crops.py 101.pdf --out crops_101
"""

import argparse
import os
import cv2
import numpy as np
import pymupdf


def process_pdf(pdf_path: str, out_dir: str, dpi: int = 320, dark_threshold: int = 115) -> int:
    os.makedirs(out_dir, exist_ok=True)
    doc = pymupdf.open(pdf_path)

    for idx, page in enumerate(doc, start=1):
        r = page.rect
        # اقتصاص منطقة السؤال والرسوم والخيارات مع استبعاد الترويسة السفلية والعلوية وغلاف الكتاب الجانبي
        clip = pymupdf.Rect(r.width * 0.21, r.height * 0.37, r.width * 0.92, r.height * 0.59)
        pix = page.get_pixmap(dpi=dpi, clip=clip)
        img = np.frombuffer(pix.samples, dtype=np.uint8).reshape(pix.height, pix.width, pix.n)
        if pix.n == 4:
            img = img[:, :, :3]

        # عزل البكسلات الداكنة لإزالة العلامات المائية الرمادية والملونة الفاتحة
        hsv = cv2.cvtColor(img, cv2.COLOR_RGB2HSV)
        mask = hsv[:, :, 2] < dark_threshold
        clean = np.full_like(img, 255)
        clean[mask] = img[mask]

        out_path = os.path.join(out_dir, f"q{idx:03d}_clean.png")
        cv2.imwrite(out_path, cv2.cvtColor(clean, cv2.COLOR_RGB2BGR))

    return len(doc)


def main() -> None:
    parser = argparse.ArgumentParser(description="Clean Qudrat PDF question cropper")
    parser.add_argument("pdf", help="Path to input PDF file (e.g., 101.pdf)")
    parser.add_argument("--out", default="scratch_crops", help="Output directory")
    parser.add_argument("--dpi", type=int, default=320, help="Render DPI")
    args = parser.parse_args()

    total = process_pdf(args.pdf, args.out, dpi=args.dpi)
    print(f"Processed {total} pages into {args.out}")


if __name__ == "__main__":
    main()

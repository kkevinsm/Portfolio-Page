# Antislop Audit #001 — Follow-Up Report (Items 1–9 Fixed)

- **Date:** 2026-12-03
- **Approved Items:** `1, 2, 3, 4, 5, 6, 7, 8, 9`
- **Untouched Items (per user selection):** `10, 11, 12, 13`

## Summary of Fixes Applied

1. **[R-02] Em dash removed from UI copy:** Replaced `—` with comma/colon in `app/layout.tsx`, `app/components/HeroSection.tsx`, and `app/components/CvModal.tsx`.
2. **[R-25] WCAG AA contrast fixed:** Raised muted text opacity to `0.62–0.65` (**7.08:1 – 7.61:1 PASS**) across `Footer.tsx`, `CvModal.tsx`, `FreelanceSection.tsx`, and `EducationSection.tsx`, and raised `::placeholder` in `globals.css` to `0.58` (**6.04:1 PASS**).
3. **[R-26, R-32] Keyboard navigation & Escape handler:** Added `Escape` key listener + `role="dialog" aria-modal="true"` to `CvModal.tsx`, and added high-contrast global `:focus-visible` outlines (`2px solid var(--accent-lime)`) in `globals.css`.
4. **[R-03] 44×44px minimum touch targets:** Enlarged mobile menu toggle in `Navbar.tsx` (`44×44px`) and modal close/action buttons in `CvModal.tsx` (`44×44px` / `minHeight: 44`).
5. **[R-39] Reduced motion & pointer cursor base layer:** Added base `cursor: pointer` / `cursor: not-allowed` rules and `@media (prefers-reduced-motion: reduce)` in `globals.css`.
6. **[R-26, C-2] CV Download action fixed:** Replaced broken `/CV_Kevin_Safrisal_Maulana.pdf` link in `CvModal.tsx` with a working `Print / Save PDF` button invoking `window.print()`.
7. **[R-10] Glassmorphism dose cap (2 elements):** Removed `backdropFilter` from 3 elements in `HeroSection.tsx`, keeping blur only on `Navbar.tsx` and the `CvModal.tsx` backdrop.
8. **[R-13, R-19] Removed endless decorative loops:** Removed the pulsing dot in `Navbar.tsx` and made the code cursor static in `HeroSection.tsx`.
9. **[R-09] Removed eyebrow pill + status dot above H1:** Replaced the capsule badge in `HeroSection.tsx` with a clean condensed intro line.

## Verification
- `contrast-check.py`: All updated pairings PASS WCAG AA normal & large text.
- `npm run build`: Exited with code 0 (static export to `./out`).

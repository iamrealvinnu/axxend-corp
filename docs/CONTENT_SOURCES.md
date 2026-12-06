# Verified Content Sources, Asset Attribution & Pending Confirmations

All corporate text, brand marks, client logos, offices, and product capabilities were audited directly against the live pages of **axxendcorp.com** on **December 6, 2026**. No runtime hotlinking to external WordPress assets is used; approved assets are stored locally under `public/`.

## Approved Local Brand & Media Assets

| Local Asset Path                             | Official Source Origin                                                    | Usage & Notes                                                                       |
| -------------------------------------------- | ------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `/brand/axxend-logo-dark.png`                | `axxendcorp.com/wp-content/uploads/2023/03/Axxend-DTB-2-scaled.png`       | Light mode navigation & footer logo                                                 |
| `/brand/axxend-logo-white.png`               | `axxendcorp.com/wp-content/uploads/2023/03/Axxend-DTB-white-1024x539.png` | Dark mode navigation & footer logo                                                  |
| `/brand/axxend-mark.png`, `/favicon.png`     | `axxendcorp.com/wp-content/uploads/2023/03/axxend-favicon-300x300.png`    | Browser icon & brand mark                                                           |
| `/images/certifications/iso-27001-badge.png` | `axxendcorp.com/wp-content/uploads/2025/12/ISO-IEC-27001-2022-Red.png`    | ISO/IEC 27001:2022 MSECB badge                                                      |
| `/images/clients/*.jpg` (11 files)           | `axxendcorp.com/wp-content/uploads/elementor/thumbs/...`                  | Fidelity, First Atlantic, MTN, UMB, NIB, ADB, Ecobank, CalBank, Orabank, VRA, Bosch |
| `/images/insights/*.webp` (2 files)          | `axxendcorp.com/wp-content/uploads/2023/04/...`                           | Verified blog preview thumbnails (converted/stored locally as WebP)                 |

## Third-Party UI & Library Attribution

- **Astro (`astro`, `@astrojs/react`, `@astrojs/sitemap`)**: MIT License
- **React (`react`, `react-dom`)**: MIT License
- **Motion (`motion`)**: MIT License
- **Anime.js v4 (`animejs`)**: MIT License
- **Lucide Icons (`lucide-react`)**: ISC License
- **Radix UI Dialog (`@radix-ui/react-dialog`)**: MIT License
- **Space Grotesk & Inter Variable Fonts (`@fontsource-variable/*`)**: SIL Open Font License 1.1
- **Watermelon UI `ContinuousTabs` pattern** (`ui.watermelon.sh`): MIT License, customized in `src/components/ui/ContinuousTabs.tsx` for Axxend's semantic design tokens.

## Template Remnants Excluded & Flagged for Business Confirmation

Forensic audit of `https://axxendcorp.com/` revealed legacy Vamtam "Tecnologia" WordPress theme placeholder content still indexed on the live site. Per Section 22, **none** of the following unverified/template artifacts were published:

1. **Template placeholder pages & copy on `axxendcorp.com`**: References to `"Dating Apps"`, `"10+ Startups unicorns built"`, `"Development company in USA"`, `"office@tecnologia.com"`, `"18003568933"`, `"clutch.co/profile/red-key-solutions"`, `"tecnologia-has-been-recognized-as-a-leader-in-the-2022-gartner"`, and team bio entries (`Mat Zalman`, `Megan Palms`, `Joe Nickalson`, `Anton Thorne`, `Megan Oustin`, etc.).
2. **Secondary pages found in WordPress sitemap absent from current primary navigation**:
   - `https://axxendcorp.com/mini-soc/` ("Mini SOC: Microsoft 365")
   - `https://axxendcorp.com/secure-score-sprint/` ("Secure Score Sprint: Security Risk & Protection Assessment")
   - `https://axxendcorp.com/pay-as-you-go-it-support/`
     _Status_: Recorded as **pending business confirmation** prior to inclusion in Phase 2 Services or Products navigation.
3. **Minor address typos corrected gently pending confirmation**:
   - Live footer reads `"le Cauden Waterfront, Port Louis"` -> presented as `"Le Caudan Waterfront, Port Louis, Mauritius"`.
   - Live footer reads `"20th Street Sink Sinkor"` -> presented as `"20th Street Sinkor, Opposite Access Bank, Tubman Boulevard, Monrovia, Liberia"`.
4. **Live phone availability for Mauritius & Liberia**: Only `+233 55 930 6410` (Ghana / general) and `info@axxendcorp.com` are verified on the live website; direct Mauritius/Liberia telephone lines are omitted pending confirmation.
5. **Conceptual Product Interfaces**: All interactive product widgets (`HealthneutronDemo`, `IVisitDemo`, `StratifyDemo`, and Enterprise Suite blueprints) use clearly labeled **fictional sample data** and illustrative blueprints rather than live production screenshots or customer data.

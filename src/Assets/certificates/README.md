# Certificates Configuration

Update `certificates.json` in this folder to control the certificates shown on the Certificates page and their display order.

## Example (Adding & Highlighting Databricks Certificate)

Place the PDF or image file inside `src/Assets/certificates/course/` (or `participation/`), then add an entry at the top of `certificates.json`:

```json
{
  "title": "Databricks Certified Data Engineer Associate",
  "description": "Industry certification validating core skills in Databricks Lakehouse, Apache Spark, Delta Lake, and production data pipelines.",
  "category": "Professional",
  "file": "professional/Databricks associate.pdf",
  "issuer": "Databricks",
  "date": "October 16, 2026",
  "priority": 4,
  "featured": true,
  "highlightLabel": "Professional Certification"
}
```

## Fields
- `title` (required): Certificate title.
- `description` (required): Short description shown on the card.
- `category` (required): `"Professional"`, `"Course"`, or `"Participation"`.
- `file` (required): File path relative to `src/Assets/certificates/` (supports `.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`).
- `priority` (optional): Higher numbers are shown first (e.g., `10` > `3` > `2` > `1`). Entries without a priority appear after prioritized items in JSON order.
- `featured` (optional): Set `true` to highlight the card with a featured border and badge label.
- `highlightLabel` (optional): Custom pill text when `featured` is `true` (defaults to `"Featured Certification"`).
- `issuer` / `date` (optional): Metadata shown on the card.

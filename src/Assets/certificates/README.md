# Certificates Configuration

Each category lives in its own folder with its own JSON list:

- `professional/professional.json` (default `priority: 400`)
- `course/courses.json` (default `priority: 300`)
- `badge/badges.json` (default `priority: 200`)
- `participation/participation.json` (default `priority: 100`)

## Priority Scale (Higher Number = Shown First)

Use multiples of 100 per tier (`400`, `300`, `200`, `100`) so you have room to fine-tune individual items (e.g., `410`, `350`, `220`, `150`). Items with the same priority keep their order in the JSON file.

## Example Certificate Entry

```json
{
  "title": "Databricks Certified Data Engineer Associate",
  "description": "Industry certification validating core skills in the Databricks Lakehouse Platform.",
  "category": "Professional",
  "file": "Databricks associate.pdf",
  "issuer": "Databricks",
  "date": "October 16, 2026",
  "link": "https://credentials.databricks.com/...",
  "priority": 400,
  "featured": true,
  "highlightLabel": "Professional Certification"
}
```

### Fields
- `title` (required): Certificate title.
- `description` (required): Short description shown on the card.
- `category` (required): `"Professional"`, `"Course"`, or `"Participation"`.
- `file` (optional if `link` is provided): Filename inside the category folder (supports `.pdf`, `.png`, `.jpg`, `.jpeg`, `.webp`).
- `link` (optional): Public verification URL. When set, a **Verify** button appears beside **View** and **Download**.
- `priority` (optional): Higher numbers are shown first (`400` > `300` > `200` > `100`).
- `featured` (optional): Set `true` to highlight the card.
- `highlightLabel` (optional): Custom pill text when `featured` is `true`.
- `issuer` / `date` (optional): Metadata shown on the card.

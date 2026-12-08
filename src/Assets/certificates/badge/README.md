# Badges Configuration

Update `badges.json` in this folder to control the badges displayed on the Certificates page.

## Format

Add objects to the JSON array in `badges.json`. Each badge requires `name` (or `title`) and `link`:

```json
[
  {
    "name": "Databricks Certified Data Engineer Associate",
    "link": "https://credentials.databricks.com/your-badge-id",
    "issuer": "Databricks",
    "date": "2026-10-01",
    "priority": 10,
    "featured": true
  }
]
```

### Fields
- `name` or `title` (required): Display name of the badge.
- `link` (required): Public verification or badge URL.
- `issuer` (optional): Organization name shown on the card.
- `date` (optional): Date earned shown on the card.
- `description` (optional): Custom text shown on the card (defaults to a generated summary using the issuer or link domain).
- `image` (optional): External image URL **or** filename inside `src/Assets/certificates/badge/` (e.g., `"Knowledge Badge - Databricks Data Privacy.png"`). Falls back to a styled badge icon when omitted.
- `priority` (optional): Higher numbers appear first (e.g., `10` > `3` > `2` > `1`), respected in both **All Certificates** and **Badges**.
- `featured` (optional): Set `true` to highlight the badge card.

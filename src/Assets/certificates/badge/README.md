# Badges Configuration

Update `badges.json` in this folder to control the badges displayed on the Certificates page.

## Format

```json
[
  {
    "title": "Knowledge Badge - Databricks Data Privacy",
    "issuer": "Databricks",
    "image": "Knowledge Badge - Databricks Data Privacy.png",
    "link": "https://credentials.databricks.com/your-badge-id",
    "priority": 200
  }
]
```

### Fields
- `title` or `name` (required): Display name of the badge.
- `link` (optional if `image` is provided): Public verification or badge URL.
- `image` (optional): External image URL **or** filename inside `src/Assets/certificates/badge/`.
- `issuer` (optional): Organization name shown on the card.
- `date` (optional): Date earned shown on the card.
- `description` (optional): Custom text shown on the card.
- `priority` (optional): Higher numbers appear first (`400` Professional > `300` Courses > `200` Badges > `100` Participation). Use numbers like `250`, `210`, `205` to order badges within or above other tiers.
- `featured` (optional): Set `true` to highlight the badge card.

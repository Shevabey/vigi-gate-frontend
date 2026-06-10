# Vigi-Gate API Contract

Base URL:

```text
http://localhost:8080/api/v1
```

All endpoints use JSON and return the same response envelope:

```json
{
  "success": true,
  "message": "Message text",
  "data": {},
  "timestamp": "2026-06-10T08:35:37"
}
```

Error envelope:

```json
{
  "success": false,
  "message": "Error message",
  "timestamp": "2026-06-10T08:35:37"
}
```

## Visitor

### Register Visitor

`POST /visitors`

Request body:

```json
{
  "name": "Budi Santoso",
  "nik": "3174012312900001",
  "destination": "HR Department - Floor 3",
  "photoUrl": "https://storage.example.com/photos/budi.jpg"
}
```

Validation:

| Field | Type | Required | Rule |
| --- | --- | --- | --- |
| `name` | string | yes | max 100 chars |
| `nik` | string | yes | max 30 chars |
| `destination` | string | yes | max 150 chars |
| `photoUrl` | string | no | max 255 chars |

Success status: `201 Created`

Response data:

```json
{
  "id": 1,
  "name": "Budi Santoso",
  "nik": "3174012312900001",
  "destination": "HR Department - Floor 3",
  "photoUrl": "https://storage.example.com/photos/budi.jpg",
  "riskScore": 20,
  "riskStatus": "GREEN",
  "visitCount": 1,
  "checkIn": "2026-06-10T08:30:00",
  "checkOut": null,
  "visitorStatus": "INSIDE"
}
```

### Get All Visitors

`GET /visitors`

Success status: `200 OK`

Response data: array of `VisitorResponse`.

### Get Visitor By ID

`GET /visitors/{id}`

Path params:

| Name | Type | Required |
| --- | --- | --- |
| `id` | number | yes |

Success status: `200 OK`

Response data: `VisitorResponse`.

Not found status: `404 Not Found`

### Get Active Visitors

`GET /visitors/active`

Returns visitors with `visitorStatus = INSIDE`.

Success status: `200 OK`

Response data: array of `VisitorResponse`.

### Checkout Visitor

`PUT /visitors/{id}/checkout`

Path params:

| Name | Type | Required |
| --- | --- | --- |
| `id` | number | yes |

Success status: `200 OK`

Response data: updated `VisitorResponse` with `checkOut` filled and `visitorStatus = OUTSIDE`.

## Dashboard

### Get Dashboard Statistics

`GET /dashboard/statistics`

Success status: `200 OK`

Response data:

```json
{
  "totalVisitors": 42,
  "greenVisitors": 30,
  "yellowVisitors": 8,
  "redVisitors": 4,
  "activeVisitors": 12
}
```

## Report

### Generate AI Summary

`POST /reports/summary`

Legacy/statistics-based endpoint. Use `POST /reports/summary/daily` for the recommended daily report that includes complete visitor rows from the database.

Request body:

```json
{
  "totalVisitors": 42,
  "greenVisitors": 30,
  "yellowVisitors": 8,
  "redVisitors": 4,
  "activeVisitors": 12
}
```

Success status: `200 OK`

Response data:

```json
{
  "executiveSummary": "Today's visitor activity was stable with 42 registered visitors.",
  "riskObservation": "Most visitors were GREEN risk, with 4 RED visitors requiring attention.",
  "recommendation": "Review RED visitor entries and ensure checkout compliance."
}
```

AI provider errors are mapped to `502 Bad Gateway`.

### Generate Daily AI Summary From Database

`POST /reports/summary/daily`

Recommended endpoint for the frontend daily report page. The frontend does not need to send visitor rows. Backend loads today's visitor records from the `visitors` table, sends the complete data to AI, and returns both AI narrative plus the structured visitor list.

Request body: none.

Success status: `200 OK`

Response data:

```json
{
  "executiveSummary": "Today's visitor activity was stable with 3 registered visitors.",
  "riskObservation": "There was 1 high-risk visitor and 2 active visitors still inside.",
  "recommendation": "Security should verify checkout completion for active visitors.",
  "reportDate": "2026-06-10",
  "totalVisitors": 3,
  "greenVisitors": 1,
  "yellowVisitors": 1,
  "redVisitors": 1,
  "activeVisitors": 2,
  "visitors": [
    {
      "id": 1,
      "name": "Budi Santoso",
      "nik": "3174012312900001",
      "destination": "HR Department - Floor 3",
      "photoUrl": "https://storage.example.com/photos/budi.jpg",
      "riskScore": 20,
      "riskStatus": "GREEN",
      "visitCount": 1,
      "checkIn": "2026-06-10T08:30:00",
      "checkOut": null,
      "visitorStatus": "INSIDE",
      "createdAt": "2026-06-10T08:30:00",
      "updatedAt": "2026-06-10T08:30:00"
    }
  ]
}
```

## Enums

`riskStatus`:

```text
GREEN | YELLOW | RED
```

`visitorStatus`:

```text
INSIDE | OUTSIDE
```

## Frontend Integration Notes

Recommended frontend flow:

1. Submit visitor form to `POST /visitors`.
2. Read current visitors from `GET /visitors/active` for the real-time log/dashboard table.
3. Read counters from `GET /dashboard/statistics`.
4. Call `POST /reports/summary/daily` when the user clicks Generate Summary.
5. Render `executiveSummary`, `riskObservation`, `recommendation`, and the `visitors` table from the response.
6. Call `PUT /visitors/{id}/checkout` from an action button in the active visitor table.

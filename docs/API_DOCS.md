# TadobaRoar — API Documentation

Base URL: `http://localhost:3000/api`

## Auth Headers
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

## Endpoints

### POST /auth/register
```json
Request:  { "name":"Harshal", "email":"h@x.com", "mobile":"9876543210", "password":"pass123" }
Response: { "success":true, "token":"...", "user":{...} }
```

### POST /auth/login
```json
Request:  { "email":"admin@tadobaroar.in", "password":"admin123" }
Response: { "success":true, "token":"...", "user":{"role":"admin",...} }
```

### GET /zones
```json
Response: { "success":true, "data":[{ "id":"moharli","name":"Moharli Gate","availability":{"morning":8,"evening":6} },...] }
```

### GET /zones/:id/slots?date=2025-10-15
```json
Response: { "success":true, "data":[{"id":"morning","label":"06:00 AM–10:00 AM","available":8,"status":"available"},{"id":"evening","label":"03:00 PM–07:00 PM","available":3,"status":"limited"}] }
```

### POST /bookings/preview
```json
Request:  { "zoneId":"moharli","vehicle":"jeep","visitors":2,"visitorType":"indian" }
Response: { "success":true, "data":{ "breakdown":{"vehicleCharge":2500,"entryFee":400,"guideFee":400,"total":3300} } }
```

### POST /bookings  [AUTH REQUIRED]
```json
Request:  { "zoneId":"moharli","date":"2025-10-15","slot":"morning","visitors":2,"vehicle":"jeep","visitorType":"indian","visitorName":"Harshal","email":"h@x.com","mobile":"9876543210","idType":"aadhar","idNumber":"1234-5678-9012" }
Response: { "success":true, "data":{ "id":"TBR-2025-0016","status":"confirmed",...} }
```

### GET /bookings/my  [AUTH REQUIRED]
```json
Response: { "success":true, "data":[{booking1},{booking2},...] }
```

### PUT /bookings/:id/cancel  [AUTH REQUIRED]
```json
Response: { "success":true, "message":"Booking cancelled. Refund in 5-7 days.", "data":{...} }
```

### GET /admin/dashboard  [ADMIN REQUIRED]
```json
Response: { "success":true, "data":{ "overview":{"total":15,"confirmed":11,"revenue":68450,...}, "zoneStats":[...], "recentBookings":[...] } }
```

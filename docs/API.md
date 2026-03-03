# Match-Me API Documentation

## Overview
This document provides comprehensive API documentation for the Match-Me backend service. The API is built with Go using the Gin framework and provides endpoints for user authentication, profile management, spatial queries, and user connections.

## Base URL
```
http://localhost:8080
```

## Authentication
The API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header for protected endpoints:

```
Authorization: Bearer <your-jwt-token>
```

## Response Format
All API responses are in JSON format. Error responses include an `error` field with a descriptive message.

## Endpoints

### Health Check
#### GET /health
**Description:** Basic service health check
**Authentication:** Not required
**Response:**
```json
{
  "status": "ok"
}
```

### Authentication

#### POST /api/auth/register
**Description:** Register a new user
**Authentication:** Not required
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "first_name": "John",
  "last_name": "Doe",
  "username": "johndoe"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2025-08-29T19:34:41.211601Z",
    "updated_at": "2025-08-29T19:34:41.211601Z"
  }
}
```

#### POST /api/auth/login
**Description:** Authenticate existing user
**Authentication:** Not required
**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```
**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "created_at": "2025-08-29T19:34:41.211601Z",
    "updated_at": "2025-08-29T19:34:41.211601Z"
  }
}
```

#### POST /api/logout
**Description:** Logout authenticated user
**Authentication:** Required
**Response:**
```json
{
  "message": "Successfully logged out",
  "user_id": 3,
  "email": "user@example.com"
}
```
**Note:** This endpoint requires authentication and validates the JWT token before logout.

### Protected Endpoints

#### GET /api/me
**Description:** Get authenticated user's basic information
**Authentication:** Required
**Response:**
```json
{
  "id": 3,
  "name": "Test User1",
  "profile_picture": {
    "String": "",
    "Valid": true
  }
}
```

#### GET /api/me/profile
**Description:** Get authenticated user's profile
**Authentication:** Required
**Response:**
```json
{
  "id": 3,
  "user_id": 0,
  "first_name": {
    "String": "Test",
    "Valid": true
  },
  "last_name": {
    "String": "User1",
    "Valid": true
  },
  "username": "testuser1",
  "about_me": {
    "String": "",
    "Valid": false
  },
  "profile_pic": {
    "String": "",
    "Valid": false
  },
  "updated_at": "0001-01-01T00:00:00Z"
}
```

#### PUT /api/me/profile
**Description:** Update authenticated user's profile
**Authentication:** Required
**Request Body:**
```json
{
  "first_name": "Updated",
  "last_name": "Name",
  "username": "updateduser",
  "about_me": "I am a developer"
}
```
**Response:**
```json
{
  "message": "Profile updated successfully",
  "profile": {
    "id": 3,
    "user_id": 0,
    "first_name": {
      "String": "Updated",
      "Valid": true
    },
    "last_name": {
      "String": "Name",
      "Valid": true
    },
    "username": "updateduser",
    "about_me": {
      "String": "I am a developer",
      "Valid": true
    },
    "profile_pic": {
      "String": "",
      "Valid": false
    },
    "updated_at": "0001-01-01T00:00:00Z"
  }
}
```

#### POST /api/me/profile/pic
**Description:** Upload profile picture
**Authentication:** Required
**Content-Type:** `multipart/form-data`
**Request Body:**
- `profile_pic` (file): Image file (JPG, PNG, etc.)

**Response:**
```json
{
  "message": "Profile picture uploaded successfully",
  "profile_pic_url": "/uploads/profile_pics/user_5_20250918_143022.jpg"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid file format or missing file
- `413 Payload Too Large`: File too large
- `500 Internal Server Error`: Upload failed

#### GET /api/me/bio
**Description:** Get authenticated user's bio
**Authentication:** Required
**Response:**
```json
{
  "id": 3,
  "user_id": 0,
  "tech_stacks": ["Go", "Python", "JavaScript"],
  "prim_prog_lang": {
    "String": "Go",
    "Valid": true
  },
  "experience_level": {
    "String": "Mid",
    "Valid": true
  },
  "interests": ["Web Development", "AI"],
  "looking_for": ["Pair Programming", "Project Building"],
  "location": {
    "String": "Helsinki",
    "Valid": true
  },
  "latitude": {
    "Float64": 60.1699,
    "Valid": true
  },
  "longitude": {
    "Float64": 24.9384,
    "Valid": true
  },
  "max_radius": 100,
  "updated_at": "2025-10-03T11:05:19.944497Z"
}
```

#### PUT /api/me/bio
**Description:** Update authenticated user's bio
**Authentication:** Required
**Request Body:**
```json
{
  "tech_stacks": ["Go", "Python", "JavaScript"],
  "prim_prog_lang": "Go",
  "experience_level": "Mid",
  "interests": ["Web Development", "AI"],
  "looking_for": ["Pair Programming", "Project Building"],
  "location": "Helsinki",
  "latitude": 60.1699,
  "longitude": 24.9384,
  "max_radius": 100
}
```
**Response:**
```json
{
  "bio": {
    "id": 3,
    "user_id": 1,
    "tech_stacks": ["Go", "Python", "JavaScript"],
    "prim_prog_lang": {
      "String": "Go",
      "Valid": true
    },
    "experience_level": {
      "String": "Mid",
      "Valid": true
    },
    "interests": ["Web Development", "AI"],
    "looking_for": ["Pair Programming", "Project Building"],
    "location": {
      "String": "Helsinki",
      "Valid": true
    },
    "latitude": {
      "Float64": 60.1699,
      "Valid": true
    },
    "longitude": {
      "Float64": 24.9384,
      "Valid": true
    },
    "max_radius": 100,
    "updated_at": "2025-10-03T11:05:19.944497Z"
  },
  "message": "Bio updated successfully"
}
```

#### PUT /api/me/location
**Description:** Update authenticated user's location
**Authentication:** Required
**Request Body:**
```json
{
  "latitude": 60.1699,
  "longitude": 24.9384,
  "location": "Helsinki, Finland"
}
```
**Response:**
```json
{
  "location": {
    "latitude": 60.1699,
    "location": "Helsinki, Finland",
    "longitude": 24.9384
  },
  "message": "Location updated successfully"
}
```

#### PUT /api/me/profile/settings
**Description:** Update authenticated user's account settings (email and/or password)
**Authentication:** Required
**Request Body:**
```json
{
  "password": "current_password123",
  "new_email": "newemail@example.com",
  "new_password": "newpassword456"
}
```
**Response:**
```json
{
  "message": "Account settings updated"
}
```
**Validation Rules:**
- `password` (required): Current password for verification
- `new_email` (optional): New email address (must not be already in use)
- `new_password` (optional): New password (will be hashed)
- At least one of `new_email` or `new_password` should be provided

**Error Responses:**
- `400 Bad Request`: Invalid request data
- `400 Bad Request`: Invalid password (current password incorrect)
- `400 Bad Request`: Email already in use

### Recommendation Weights

#### GET /api/me/recommendation-weights
**Description:** Get authenticated user's recommendation weights
**Authentication:** Required
**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "location_weight": 0.4,
  "tech_weight": 0.3,
  "interest_weight": 0.2,
  "looking_for_weight": 0.1,
  "filter_by_primary_lang": false,
  "wanted_primary_lang": {
    "String": "",
    "Valid": false
  },
  "created_at": "2025-10-03T11:11:12.896925Z",
  "updated_at": "2025-10-03T11:11:12.896925Z"
}
```

#### PUT /api/me/recommendation-weights
**Description:** Update authenticated user's recommendation weights
**Authentication:** Required
**Request Body:**
```json
{
  "location_weight": 0.4,
  "tech_weight": 0.3,
  "interest_weight": 0.2,
  "looking_for_weight": 0.1,
  "filter_by_primary_lang": true,
  "wanted_primary_lang": "Go"
}
```
**Response:**
```json
{
  "id": 1,
  "user_id": 1,
  "location_weight": 0.4,
  "tech_weight": 0.3,
  "interest_weight": 0.2,
  "looking_for_weight": 0.1,
  "filter_by_primary_lang": true,
  "wanted_primary_lang": {
    "String": "Go",
    "Valid": true
  },
  "created_at": "2025-10-03T11:11:12.896925Z",
  "updated_at": "2025-10-03T11:28:40.853952Z"
}
```
**Validation Rules:**
- All weights must sum to 1.0 (with floating point tolerance)
- If `filter_by_primary_lang` is `true`, `wanted_primary_lang` must be provided
- Each weight must be between 0.0 and 1.0

**Error Responses:**
- `400 Bad Request`: Weights don't sum to 1.0 or invalid data
- `400 Bad Request`: Filter enabled but no primary language specified

### User Endpoints

#### GET /api/users/:id
**Description:** Get another user's basic information
**Authentication:** Required
**Parameters:**
- `id` (path): User ID
**Response:**
```json
{
  "id": 4,
  "name": "Test User2",
  "profile_picture": {
    "String": "",
    "Valid": true
  }
}
```

#### GET /api/users/:id/profile
**Description:** Get another user's profile
**Authentication:** Required
**Parameters:**
- `id` (path): User ID
**Response:**
```json
{
  "id": 4,
  "user_id": 0,
  "first_name": {
    "String": "Test",
    "Valid": true
  },
  "last_name": {
    "String": "User2",
    "Valid": true
  },
  "username": "testuser2",
  "about_me": {
    "String": "",
    "Valid": false
  },
  "profile_pic": {
    "String": "",
    "Valid": false
  },
  "updated_at": "0001-01-01T00:00:00Z"
}
```

#### GET /api/users/:id/bio
**Description:** Get another user's bio
**Authentication:** Required
**Parameters:**
- `id` (path): User ID
**Response:**
```json
{
  "id": 4,
  "user_id": 2,
  "tech_stacks": ["Python", "Go", "TypeScript"],
  "prim_prog_lang": {
    "String": "Python",
    "Valid": true
  },
  "experience_level": {
    "String": "Senior",
    "Valid": true
  },
  "interests": ["AI", "Data Science"],
  "looking_for": ["Project Building", "Studying"],
  "location": {
    "String": "Tampere",
    "Valid": true
  },
  "latitude": {
    "Float64": 61.4991,
    "Valid": true
  },
  "longitude": {
    "Float64": 23.7871,
    "Valid": true
  },
  "max_radius": 150,
  "updated_at": "2025-10-03T11:05:56.793634Z"
}
```

### Spatial Endpoints

#### GET /api/users/:id/distance
**Description:** Calculate distance between authenticated user and another user
**Authentication:** Required
**Parameters:**
- `id` (path): Target user ID
**Response:**
```json
{
  "distance_km": 160.84482745414897
}
```
**Note:** Distance is calculated using the Haversine formula and returned in kilometers.

#### GET /api/users/nearby
**Description:** Find users within authenticated user's max_radius (default: 50km)
**Authentication:** Required
**Response:**
```json
{
  "users": [
    {
      "id": 3,
      "user_id": 3,
      "tech_stacks": ["Go", "JavaScript", "Python"],
      "prim_prog_lang": {
        "String": "Go",
        "Valid": true
      },
      "experience_level": {
        "String": "Junior",
        "Valid": true
      },
      "interests": ["Web Development", "AI"],
      "looking_for": ["Pair Programming", "Studying"],
      "location": {
        "String": "Espoo",
        "Valid": true
      },
      "latitude": {
        "Float64": 60.2055,
        "Valid": true
      },
      "longitude": {
        "Float64": 24.6559,
        "Valid": true
      },
      "max_radius": 200,
      "updated_at": "2025-10-03T11:06:27.9462Z"
    }
  ]
}
```

#### GET /api/users/nearby/radius
**Description:** Find users within specified radius from authenticated user
**Authentication:** Required
**Query Parameters:**
- `radius` (required): Radius in kilometers
**Response:**
```json
{
  "radius_km": 200,
  "users": [
    {
      "id": 3,
      "user_id": 3,
      "tech_stacks": ["Go", "JavaScript", "Python"],
      "prim_prog_lang": {
        "String": "Go",
        "Valid": true
      },
      "experience_level": {
        "String": "Junior",
        "Valid": true
      },
      "interests": ["Web Development", "AI"],
      "looking_for": ["Pair Programming", "Studying"],
      "location": {
        "String": "Espoo",
        "Valid": true
      },
      "latitude": {
        "Float64": 60.2055,
        "Valid": true
      },
      "longitude": {
        "Float64": 24.6559,
        "Valid": true
      },
      "max_radius": 200,
      "updated_at": "2025-10-03T11:06:27.9462Z"
    }
  ]
}
```

### Recommendations

#### GET /api/recommendations
**Description:** Get personalized user recommendations based on user-defined weights for location, tech stack, interests, and compatibility
**Authentication:** Required
**Response:**
```json
{
  "recommendations": [
    {
      "user_id": 3,
      "score": 0.8855561957544755,
      "reasons": ["Nearby user", "Similar techs", "Common interests"],
      "distance_km": 16.110951061381147
    }
  ],
  "count": 1,
  "user_id": 1
}
```

**Scoring Algorithm:**
Uses user-defined weights from `/api/me/recommendation-weights`:
- **Location Weight**: Distance-based score with linear decay (default: 40%)
- **Tech Weight**: Overlap coefficient of common technologies (default: 30%)
- **Interest Weight**: Overlap coefficient of common interests (default: 20%)
- **Looking For Weight**: Overlap coefficient of what users are looking for (default: 10%)

**Custom Features:**
- **Primary Language Filter**: If enabled, only shows users with matching primary programming language
- **User-Defined Weights**: Each user can customize how much each factor affects their recommendations
- **Weight Validation**: All weights must sum to 1.0 (with floating point tolerance)
- **Dismissed Recommendations**: Users can dismiss recommendations, which will not be shown again
- **Bio Completion Check**: Users must complete their bio before receiving recommendations

#### POST /api/recommendations/:user_id/dismiss
**Description:** Dismiss a recommendation so it won't be shown again
**Authentication:** Required
**Parameters:**
- `user_id` (path): User ID to dismiss
**Response:**
```json
{
  "message": "Recommendation dismissed successfully"
}
```
**Error Responses:**
- `400 Bad Request`: Invalid user ID or cannot dismiss yourself
- `500 Internal Server Error`: Failed to dismiss recommendation

**Example:**
```bash
# Dismiss user with ID 2
curl -X POST http://localhost:8080/api/recommendations/2/dismiss \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Connection Endpoints

#### GET /api/connections
**Description:** Get authenticated user's connections
**Authentication:** Required
**Response:**
```json
{
  "connections": null
}
```

#### GET /api/connections/pending
**Description:** Get pending connection requests for authenticated user
**Authentication:** Required
**Response:**
```json
{
  "connections": [
    {
      "id": 3
    }
  ]
}
```

#### POST /api/connections/:id
**Description:** Send connection request to another user
**Authentication:** Required
**Parameters:**
- `id` (path): Target user ID
**Request Body:**
```json
{
  "target_user_id": 4,
  "message": "Hi! I'd like to connect with you!"
}
```
**Response:**
```json
{
  "connection": {
    "created_at": "2025-08-29T19:36:09.162740801Z",
    "id": 1,
    "status": "pending",
    "target_id": 4,
    "updated_at": "2025-08-29T19:36:09.162740801Z",
    "user_id": 3
  },
  "message": "Connection request sent successfully"
}
```

#### PUT /api/connections/:id
**Description:** Update connection status (accept/reject)
**Authentication:** Required
**Parameters:**
- `id` (path): Connection ID
**Request Body:**
```json
{
  "status": "accepted"
}
```

### Chat Endpoints

#### GET /api/chats
**Description:** Get all chat conversations for the authenticated user
**Authentication:** Required
**Response:**
```json
{
  "chats": [
    {
      "id": 1,
      "user_id": 5,
      "target_id": 10,
      "message": "Hey, how are you?",
      "is_read": false,
      "created_at": "2025-09-18T13:56:41.955177Z"
    }
  ],
  "count": 1
}
```

#### GET /api/chats/:target_id
**Description:** Get messages between current user and target user
**Authentication:** Required
**Parameters:**
- `target_id` (path): Target user ID
**Response:**
```json
{
  "messages": [
    {
      "id": 1,
      "user_id": 5,
      "target_id": 10,
      "message": "Hey, how are you?",
      "is_read": false,
      "created_at": "2025-09-18T13:56:41.955177Z"
    },
    {
      "id": 2,
      "user_id": 5,
      "target_id": 10,
      "message": "How's programming?",
      "is_read": false,
      "created_at": "2025-09-18T13:57:00.196533Z"
    }
  ],
  "count": 2
}
```
**Error Responses:**
- `403 Forbidden`: No connection with this user
- `400 Bad Request`: Invalid target_id

#### POST /api/chats/:target_id
**Description:** Send a message to target user
**Authentication:** Required
**Parameters:**
- `target_id` (path): Target user ID
**Request Body:**
```json
{
  "message": "Hey, how are you?"
}
```
**Response:**
```json
{
  "message": "Message sent successfully",
  "data": {
    "id": 1,
    "user_id": 5,
    "target_id": 10,
    "message": "Hey, how are you?",
    "is_read": false,
    "created_at": "2025-09-18T13:56:41.955177Z"
  }
}
```
**Error Responses:**
- `403 Forbidden`: No connection with this user
- `400 Bad Request`: Invalid request data

### WebSocket Endpoints

#### GET /api/ws
**Description:** Establish WebSocket connection for real-time chat
**Authentication:** Required (via JWT token in query parameter or header)
**Protocol:** WebSocket
**Connection:** `ws://localhost:8080/api/ws?token=<jwt-token>`

**Message Types:**

**Outgoing (Client → Server):**
```json
{
  "type": "chat",
  "target_id": 10,
  "content": "Hey, how are you?"
}
```

**Incoming (Server → Client):**
```json
{
  "type": "chat",
  "user_id": 5,
  "target_id": 10,
  "content": "Hey, how are you?",
  "timestamp": "2025-09-18T13:56:41.955177Z"
}
```

**Other Message Types:**
- `join`: User joined chat
- `leave`: User left chat  
- `error`: Error message

#### GET /api/online-users
**Description:** Get list of currently online users
**Authentication:** Required
**Response:**
```json
{
  "online_users": [5, 10, 15],
  "count": 3,
  "you_are_online": true
}
```

## Data Types

### Nullable Fields
Many fields use Go's `sql.NullString` and `sql.NullFloat64` types to handle NULL values from the database:

```json
{
  "String": "actual value",
  "Valid": true
}
```

When `Valid` is `false`, the field is NULL in the database.

### Array Fields
Array fields like `tech_stacks`, `interests`, and `looking_for` are stored as PostgreSQL arrays and returned as JSON arrays.

### Location Data
- `latitude` and `longitude`: WGS84 coordinates (decimal degrees)
- `location`: Human-readable location string
- `max_radius`: User's preferred search radius in kilometers
- Distance calculations use Go-based Haversine formula (PostGIS removed)

## Error Handling

### Common HTTP Status Codes
- `200 OK`: Request successful
- `400 Bad Request`: Invalid request data
- `401 Unauthorized`: Missing or invalid authentication token
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

### Error Response Format
```json
{
  "error": "Descriptive error message"
}
```

## Rate Limiting
Currently no rate limiting is implemented.

## CORS
CORS is enabled for all origins with the following headers:
- `Access-Control-Allow-Origin: *`
- `Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS`
- `Access-Control-Allow-Headers: Origin, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization`

## Testing
The API can be tested using curl commands. All endpoints have been tested and verified to work correctly.

## Notes
- All spatial calculations use the Haversine formula implemented in Go for accurate distance calculations
- PostGIS dependency has been removed - all spatial operations use Go-based calculations
- User profiles and bios are automatically created during registration
- Recommendation weights allow users to customize how suggestions are calculated
- Primary language filtering enables precise matching for programming language preferences
- Dismissed recommendations are permanently hidden from the user's recommendation list
- Bio completion is validated before recommendations can be retrieved
- WebSocket support provides real-time chat functionality
- Account settings (email/password) require current password verification
- The logout endpoint (`POST /api/logout`) is properly implemented and requires authentication 


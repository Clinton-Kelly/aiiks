# AIIKS Content Management API Documentation

## Spring Boot Backend Endpoints for Admin Content Management

### Base URL: `http://localhost:8080/api/admin`

### Authentication
All admin endpoints require JWT authentication with ADMIN role.

```
Authorization: Bearer <jwt_token>
```

## Content Management Endpoints

### 1. Home Page Content

#### GET `/content/home`
Get home page content including hero section, vision, mission, and statistics.

**Response:**
```json
{
  "id": 1,
  "heroTitle": "African Indigenous Knowledge Systems",
  "heroSubtitle": "Preserving and Promoting African Heritage",
  "heroDescription": "The main objective of AIIKS is to ensure continued IKS relevance...",
  "vision": "An African Indigenous Knowledge Hub for the Advancement...",
  "mission": "To promote and support the contribution of African Indigenous...",
  "statistics": {
    "research": "500+ Research Projects",
    "community": "200+ Communities",
    "excellence": "50+ Years Experience"
  },
  "heroImage": "/uploads/aiiks-hero.jpg",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### PUT `/content/home`
Update home page content.

**Request Body:**
```json
{
  "heroTitle": "Updated Title",
  "heroSubtitle": "Updated Subtitle",
  "heroDescription": "Updated description...",
  "vision": "Updated vision...",
  "mission": "Updated mission...",
  "statistics": {
    "research": "600+ Research Projects",
    "community": "300+ Communities",
    "excellence": "60+ Years Experience"
  }
}
```

### 2. About Us Pages

#### GET `/content/about/{page}`
Get specific about page content.
- `{page}` can be: background, rationale, vision-mission, governance, sustainability, gender, transformation, focus-areas, initiatives, references

**Response:**
```json
{
  "id": 1,
  "page": "background",
  "title": "Background",
  "content": "Detailed content about AIIKS background...",
  "images": [
    {
      "url": "/uploads/background-1.jpg",
      "alt": "AIIKS Background Image",
      "caption": "Our heritage and history"
    }
  ],
  "sections": [
    {
      "heading": "Our History",
      "content": "Content about history..."
    }
  ],
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### PUT `/content/about/{page}`
Update specific about page content.

**Request Body:**
```json
{
  "title": "Updated Background",
  "content": "Updated content...",
  "sections": [
    {
      "heading": "Updated Section",
      "content": "Updated section content..."
    }
  ]
}
```

### 3. Services Pages

#### GET `/content/services/{service}`
Get specific service page content.
- `{service}` can be: coverage, governance, organogram

**Response:**
```json
{
  "id": 1,
  "service": "coverage",
  "title": "Geographical Coverage",
  "content": "Details about our geographical coverage...",
  "data": {
    "countries": ["South Africa", "Kenya", "Nigeria"],
    "regions": ["East Africa", "West Africa", "Southern Africa"]
  },
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### PUT `/content/services/{service}`
Update specific service page content.

### 4. Image Management

#### POST `/media/upload`
Upload new image for content.

**Request:** `multipart/form-data`
```
file: <image_file>
category: "hero" | "about" | "services" | "general"
alt: "Alt text for image"
```

**Response:**
```json
{
  "id": 1,
  "filename": "uploaded-image.jpg",
  "url": "/uploads/uploaded-image.jpg",
  "alt": "Alt text for image",
  "category": "hero",
  "uploadedAt": "2024-01-01T00:00:00Z"
}
```

#### GET `/media/images`
Get all uploaded images with pagination.

**Query Parameters:**
- `page`: Page number (default: 0)
- `size`: Page size (default: 20)
- `category`: Filter by category

#### DELETE `/media/images/{id}`
Delete specific image.

### 5. Site Settings

#### GET `/settings`
Get global site settings.

**Response:**
```json
{
  "siteName": "AIIKS",
  "siteDescription": "African Institute in Indigenous Knowledge Systems",
  "contactEmail": "info@aiiks.org",
  "contactPhone": "+27 11 123 4567",
  "socialMedia": {
    "facebook": "https://facebook.com/aiiks",
    "twitter": "https://twitter.com/aiiks",
    "linkedin": "https://linkedin.com/company/aiiks"
  },
  "footer": {
    "copyrightText": "© 2024 AIIKS. All rights reserved.",
    "links": [
      {"text": "Privacy Policy", "url": "/privacy"},
      {"text": "Terms of Service", "url": "/terms"}
    ]
  }
}
```

#### PUT `/settings`
Update site settings.

### 6. Navigation Management

#### GET `/navigation/menu`
Get navigation menu structure.

**Response:**
```json
{
  "mainMenu": [
    {
      "label": "Home",
      "url": "/",
      "order": 1
    },
    {
      "label": "About Us",
      "url": "#",
      "order": 2,
      "children": [
        {"label": "Background", "url": "/about/background", "order": 1},
        {"label": "Rationale", "url": "/about/rationale", "order": 2}
      ]
    }
  ]
}
```

#### PUT `/navigation/menu`
Update navigation menu structure.

## Error Responses

### 400 Bad Request
```json
{
  "error": "Bad Request",
  "message": "Invalid request data",
  "details": ["Field 'title' is required"]
}
```

### 401 Unauthorized
```json
{
  "error": "Unauthorized",
  "message": "Authentication required"
}
```

### 403 Forbidden
```json
{
  "error": "Forbidden",
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "error": "Not Found",
  "message": "Content not found"
}
```

## Database Schema

### Content Table
```sql
CREATE TABLE content (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  page VARCHAR(50) NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT,
  data JSON,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### Media Table
```sql
CREATE TABLE media (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  filename VARCHAR(255) NOT NULL,
  original_name VARCHAR(255) NOT NULL,
  url VARCHAR(500) NOT NULL,
  alt_text VARCHAR(255),
  category VARCHAR(50),
  file_size BIGINT,
  mime_type VARCHAR(100),
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Settings Table
```sql
CREATE TABLE settings (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

## Implementation Notes

1. Use Spring Security with JWT for authentication
2. Implement file upload with validation (size, type)
3. Add input validation and sanitization
4. Use caching for frequently accessed content
5. Implement audit logging for admin actions
6. Add rate limiting for API endpoints
7. Use database transactions for data consistency
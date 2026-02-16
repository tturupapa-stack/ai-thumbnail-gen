# API Contracts - ThumbAI

## Internal API Routes

### GET `/api/og`
**Description:** Generate OG/thumbnail image using @vercel/og
**Query Parameters:**
```typescript
{
  title: string,           // Image title text
  style: string,           // Style preset (minimal, gradient, dark, tech, news, mood)
  bgColor?: string,        // Optional background color
  textColor?: string       // Optional text color
}
```

**Response:** PNG image (1200x630 or 1280x720)

---

### POST `/api/enhance-title`
**Description:** AI-powered title enhancement
**Request Body:**
```typescript
{
  title: string,
  language: "ko" | "en"
}
```

**Response (Success):**
```typescript
{
  enhanced: string
}
```

**Response (Error):**
```typescript
{
  error: string
}
```

---

## Style Presets

### Available Styles
- `minimal`: White background + bold black text
- `gradient`: Purple-pink gradient
- `dark`: Black background + neon text
- `tech`: Code/tech style with monospace
- `news`: Newsletter/article style
- `mood`: Pastel + handwritten feel

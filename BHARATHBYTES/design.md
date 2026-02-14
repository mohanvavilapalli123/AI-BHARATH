# AI Content Assistant - Design Document

## System Architecture

### High-Level Architecture
```
┌─────────────────────────────────────────────────────────┐
│                     Client Layer                         │
│  (React SPA - Vite Dev Server - Port 5173)              │
│  - Components  - Pages  - Services  - Routing           │
└─────────────────┬───────────────────────────────────────┘
                  │ HTTP/REST
┌─────────────────▼───────────────────────────────────────┐
│                  Application Layer                       │
│         (Flask API Server - Port 5000)                   │
│  - Routes  - Controllers  - Middleware                   │
└─────────────────┬───────────────────────────────────────┘
                  │
        ┌─────────┴─────────┐
        │                   │
┌───────▼────────┐  ┌──────▼──────────┐
│  Data Layer    │  │  External APIs  │
│  (Database)    │  │  - OpenAI       │
│  - PostgreSQL  │  │  - Gemini       │
│  - MongoDB     │  │  - Claude       │
└────────────────┘  └─────────────────┘
```

## Frontend Architecture

### Component Structure
```
src/
├── components/          # Reusable UI components
│   ├── Card.jsx        # Card container component
│   ├── Header.jsx      # Top navigation header
│   ├── Sidebar.jsx     # Side navigation menu
│   └── Layout.jsx      # Main layout wrapper
├── pages/              # Route-level page components
│   ├── Dashboard.jsx
│   ├── ContentCreator.jsx
│   ├── ContentTransformer.jsx
│   ├── TaggingDiscovery.jsx
│   ├── Personalization.jsx
│   ├── Scheduler.jsx
│   └── Analytics.jsx
├── services/           # API and business logic
│   └── aiService.js    # AI API integration
├── hooks/              # Custom React hooks (to be added)
├── context/            # React Context providers (to be added)
├── utils/              # Utility functions (to be added)
└── App.jsx             # Root application component
```

### State Management Strategy
- **Local State**: Component-level state using `useState` for UI interactions
- **Global State**: React Context API for user preferences, auth, and shared data
- **Server State**: Consider React Query or SWR for API data caching and synchronization
- **Form State**: React Hook Form for complex forms with validation

### Routing Structure
```
/ (root)
├── / (Dashboard)
├── /create (Content Creator)
├── /transform (Content Transformer)
├── /discovery (Tagging & Discovery)
├── /personalization (Personalization Engine)
├── /schedule (Content Scheduler)
└── /analytics (Analytics Dashboard)
```

## Backend Architecture

### API Design

#### Endpoints Structure
```
/api/v1/
├── /auth
│   ├── POST /register
│   ├── POST /login
│   └── POST /logout
├── /content
│   ├── POST /generate          # Generate new content
│   ├── POST /transform         # Transform existing content
│   ├── GET /list               # List user's content
│   ├── GET /:id                # Get specific content
│   ├── PUT /:id                # Update content
│   └── DELETE /:id             # Delete content
├── /discovery
│   ├── POST /hashtags          # Generate hashtags
│   ├── GET /trends             # Get trending topics
│   └── POST /keywords          # Suggest keywords
├── /schedule
│   ├── POST /create            # Schedule a post
│   ├── GET /list               # List scheduled posts
│   ├── PUT /:id                # Update scheduled post
│   └── DELETE /:id             # Cancel scheduled post
└── /analytics
    ├── GET /overview           # Dashboard metrics
    ├── GET /performance        # Content performance
    └── GET /trends             # Engagement trends
```

#### Request/Response Format

**Generate Content Request:**
```json
{
  "prompt": "Write about AI in healthcare",
  "type": "blog_post",
  "tone": "professional",
  "length": "medium",
  "platform": "linkedin"
}
```

**Generate Content Response:**
```json
{
  "id": "content_123",
  "content": "Generated content text...",
  "metadata": {
    "word_count": 450,
    "estimated_read_time": "2 min",
    "suggested_hashtags": ["#AI", "#Healthcare"],
    "engagement_score": 85
  },
  "created_at": "2026-02-14T10:30:00Z"
}
```

### Database Schema

#### Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(255),
    preferences JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Content Table
```sql
CREATE TABLE content (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    title VARCHAR(500),
    body TEXT NOT NULL,
    content_type VARCHAR(50),
    platform VARCHAR(50),
    status VARCHAR(50),
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Scheduled Posts Table
```sql
CREATE TABLE scheduled_posts (
    id UUID PRIMARY KEY,
    content_id UUID REFERENCES content(id),
    user_id UUID REFERENCES users(id),
    scheduled_time TIMESTAMP NOT NULL,
    platform VARCHAR(50),
    status VARCHAR(50),
    posted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT NOW()
);
```

#### Analytics Table
```sql
CREATE TABLE analytics (
    id UUID PRIMARY KEY,
    content_id UUID REFERENCES content(id),
    platform VARCHAR(50),
    views INTEGER DEFAULT 0,
    likes INTEGER DEFAULT 0,
    shares INTEGER DEFAULT 0,
    comments INTEGER DEFAULT 0,
    engagement_rate DECIMAL(5,2),
    recorded_at TIMESTAMP DEFAULT NOW()
);
```

## AI Service Integration

### Service Abstraction Layer
```javascript
// Abstract AI Provider Interface
class AIProvider {
    async generateContent(prompt, options) {}
    async summarize(text, options) {}
    async analyze(text) {}
}

// OpenAI Implementation
class OpenAIProvider extends AIProvider {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.client = new OpenAI({ apiKey });
    }
    
    async generateContent(prompt, options) {
        // OpenAI-specific implementation
    }
}

// Gemini Implementation
class GeminiProvider extends AIProvider {
    // Gemini-specific implementation
}

// Factory Pattern
class AIServiceFactory {
    static getProvider(type = 'openai') {
        switch(type) {
            case 'openai': return new OpenAIProvider();
            case 'gemini': return new GeminiProvider();
            default: throw new Error('Unknown provider');
        }
    }
}
```

### Prompt Engineering Strategy
- Store prompt templates in configuration
- Use system prompts to define AI behavior
- Implement few-shot learning examples
- Version control for prompt templates
- A/B test different prompt variations

### Rate Limiting & Caching
- Implement request queuing for AI calls
- Cache common responses (Redis)
- Rate limit per user (e.g., 50 requests/hour)
- Implement exponential backoff for retries
- Monitor API usage and costs

## UI/UX Design

### Design System

#### Color Palette
```css
:root {
    --primary: #6366f1;      /* Indigo */
    --secondary: #8b5cf6;    /* Purple */
    --success: #10b981;      /* Green */
    --warning: #f59e0b;      /* Amber */
    --error: #ef4444;        /* Red */
    --background: #ffffff;
    --surface: #f9fafb;
    --text-primary: #111827;
    --text-secondary: #6b7280;
    --border: #e5e7eb;
}
```

#### Typography
- Headings: System font stack (SF Pro, Segoe UI, Roboto)
- Body: System font stack
- Code: Monospace (Consolas, Monaco, Courier New)

#### Spacing Scale
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px
- 2xl: 48px

### Component Design Patterns

#### Card Component
- Consistent padding and border radius
- Subtle shadow for depth
- Hover states for interactive cards
- Loading skeleton states

#### Form Components
- Clear labels and placeholders
- Inline validation with helpful messages
- Loading states during submission
- Success/error feedback

#### Navigation
- Persistent sidebar with active state indicators
- Breadcrumbs for deep navigation
- Mobile: Collapsible hamburger menu

### Responsive Breakpoints
```css
/* Mobile First */
--mobile: 320px;
--tablet: 768px;
--desktop: 1024px;
--wide: 1440px;
```

## Security Design

### Authentication Flow
1. User submits credentials
2. Server validates and generates JWT
3. JWT stored in httpOnly cookie
4. Client includes JWT in subsequent requests
5. Server validates JWT on protected routes

### API Security
- CORS configuration for allowed origins
- Rate limiting per IP and per user
- Input validation and sanitization
- SQL injection prevention (parameterized queries)
- XSS prevention (content escaping)

### Data Protection
- Encrypt sensitive data at rest
- Use HTTPS for all communications
- Secure API key storage (environment variables)
- Regular security audits

## Performance Optimization

### Frontend
- Code splitting by route
- Lazy loading for heavy components
- Image optimization and lazy loading
- Debounce user inputs
- Memoization for expensive computations
- Virtual scrolling for long lists

### Backend
- Database query optimization (indexes)
- Response caching (Redis)
- Connection pooling
- Async processing for heavy tasks
- CDN for static assets

### Monitoring
- Error tracking (Sentry)
- Performance monitoring (Web Vitals)
- API response time tracking
- User analytics (privacy-focused)

## Deployment Architecture

### Development Environment
- Local Vite dev server (port 5173)
- Local Flask server (port 5000)
- Local database instance

### Production Environment
```
┌──────────────┐
│   Cloudflare │  CDN & DDoS Protection
│   / Nginx    │
└──────┬───────┘
       │
┌──────▼───────┐
│  React SPA   │  Static hosting (Vercel/Netlify)
└──────┬───────┘
       │ API Calls
┌──────▼───────┐
│  Flask API   │  Container (Docker)
└──────┬───────┘
       │
┌──────▼───────┐
│  PostgreSQL  │  Managed DB (AWS RDS/Supabase)
└──────────────┘
```

## Testing Strategy

### Frontend Testing
- Unit tests: Jest + React Testing Library
- Component tests: Storybook
- E2E tests: Playwright or Cypress
- Visual regression: Chromatic

### Backend Testing
- Unit tests: pytest
- Integration tests: pytest with test database
- API tests: pytest + requests
- Load tests: Locust or k6

### Test Coverage Goals
- Unit tests: 80%+ coverage
- Integration tests: Critical paths
- E2E tests: User journeys

## Migration Path

### Phase 1: Current State
- React frontend with mock services
- Flask backend with basic endpoints
- No database, no authentication

### Phase 2: Core Features
- Implement real AI integration
- Add database layer
- Build out ContentCreator fully
- Add basic authentication

### Phase 3: Enhanced Features
- Complete all page implementations
- Add scheduling functionality
- Implement analytics tracking
- User preferences and personalization

### Phase 4: Advanced Features
- Social media API integrations
- Team collaboration features
- Advanced analytics and ML predictions
- Mobile app (React Native)

## Technical Debt & Considerations

### Current Issues
- Dual architecture (Flask templates + React) needs consolidation
- No state management solution
- Mock AI services need replacement
- No error handling or loading states
- No authentication system
- No database layer

### Recommended Refactoring
1. Remove Flask template rendering, use Flask as pure API
2. Implement proper state management
3. Add comprehensive error boundaries
4. Implement loading states throughout
5. Add proper TypeScript types
6. Set up proper environment configuration

# Grievance Tracker API

A RESTful API for tracking and managing personal grievances, moods, and solutions. Built with Express.js, MongoDB, and Mongoose.

## Features

- Create, read, update, and delete grievances
- Track mood, severity, and status
- Add notes to grievances
- Filter and sort grievances
- Get statistics and analytics
- Automatic timestamp tracking

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your MongoDB database (local or Atlas)
4. Configure environment variables in `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/grievance_tracker
   PORT=3000
   ```
5. Start the server:
   ```bash
   npm run dev  # For development with auto-restart
   npm start    # For production
   ```

## API Endpoints

### Base URL: `http://localhost:3000`

### Grievances

#### Get All Grievances
```
GET /api/grievances
```

**Query Parameters:**
- `status` - Filter by status (open, in-progress, resolved, closed)
- `mood` - Filter by mood (angry, frustrated, sad, etc.)
- `severity` - Filter by severity (low, medium, high)
- `sortBy` - Sort field (dateCreated, dateUpdated, title)
- `order` - Sort order (asc, desc)

**Example:**
```
GET /api/grievances?status=open&mood=frustrated&sortBy=dateCreated&order=desc
```

#### Get Single Grievance
```
GET /api/grievances/:id
```

#### Create New Grievance
```
POST /api/grievances
Content-Type: application/json

{
  "title": "Issue with communication",
  "explanation": "We need to talk more about daily plans",
  "mood": "frustrated",
  "howToFix": "Schedule daily check-ins",
  "severity": "medium",
  "tags": "communication, daily-routine"
}
```

#### Update Grievance
```
PUT /api/grievances/:id
Content-Type: application/json

{
  "status": "resolved",
  "howToFix": "Updated solution approach"
}
```

#### Add Note to Grievance
```
POST /api/grievances/:id/notes
Content-Type: application/json

{
  "content": "Had a good conversation about this today"
}
```

#### Delete Grievance
```
DELETE /api/grievances/:id
```

#### Get Statistics
```
GET /api/grievances/stats/summary
```

## Data Schema

### Grievance Model

```javascript
{
  title: String (required, max 100 chars),
  explanation: String (required, max 1000 chars),
  mood: String (required, enum: [
    'angry', 'frustrated', 'sad', 'disappointed', 
    'hurt', 'confused', 'annoyed', 'upset', 'other'
  ]),
  howToFix: String (required, max 500 chars),
  severity: String (enum: ['low', 'medium', 'high'], default: 'medium'),
  status: String (enum: ['open', 'in-progress', 'resolved', 'closed'], default: 'open'),
  tags: [String],
  dateCreated: Date (auto),
  dateUpdated: Date (auto),
  resolvedDate: Date (auto when status = 'resolved'),
  notes: [{
    content: String (required, max 300 chars),
    dateAdded: Date (auto)
  }]
}
```

## Available Moods

- angry
- frustrated  
- sad
- disappointed
- hurt
- confused
- annoyed
- upset
- other

## Status Workflow

1. **open** - New grievance
2. **in-progress** - Being worked on
3. **resolved** - Solution implemented
4. **closed** - Archived/completed

## Example Usage

### Creating a grievance:
```bash
curl -X POST http://localhost:3000/api/grievances \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Date night planning",
    "explanation": "We should plan more creative date nights together",
    "mood": "disappointed",
    "howToFix": "Take turns planning surprise dates each week",
    "severity": "low",
    "tags": "dates, planning, creativity"
  }'
```

### Getting all open grievances:
```bash
curl "http://localhost:3000/api/grievances?status=open"
```

### Adding a note:
```bash
curl -X POST http://localhost:3000/api/grievances/[ID]/notes \
  -H "Content-Type: application/json" \
  -d '{"content": "Planned a surprise picnic this weekend!"}'
```

## Development

- The API includes validation for all required fields
- Automatic timestamp management
- Error handling with descriptive messages
- RESTful design principles
- MongoDB indexes for better performance

## Future Enhancements

- User authentication and authorization
- Email notifications for status changes
- Export data to PDF/CSV
- Mobile app integration
- Mood tracking analytics
- Recurring grievance detection

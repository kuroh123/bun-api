#!/bin/bash

# Test script for Bun's Love & Complaints API
# Make sure your server is running on port 5000

BASE_URL="http://localhost:5000/api"

echo "🧪 Testing Bun's Love & Complaints API"
echo "======================================="

# Test 1: Health check
echo ""
echo "1️⃣ Testing health check..."
curl -X GET "$BASE_URL/health" | jq '.'

# Test 2: Send a miss you notification
echo ""
echo "2️⃣ Sending miss you notification..."
curl -X POST "$BASE_URL/notifications" \
  -H "Content-Type: application/json" \
  -d '{
    "targetUser": "girlfriend",
    "title": "💕 Someone Misses You!",
    "message": "Your bun misses you so much! Come give cuddles! 🥺💕",
    "type": "miss_you"
  }' | jq '.'

# Test 3: Send a grievance notification
echo ""
echo "3️⃣ Sending grievance notification..."
curl -X POST "$BASE_URL/notifications" \
  -H "Content-Type: application/json" \
  -d '{
    "targetUser": "boyfriend",
    "title": "💔 New Complaint Filed!",
    "message": "Your partner filed a \"annoyed\" grievance: \"Left dishes in sink again\"",
    "type": "grievance_created",
    "data": {
      "grievanceTitle": "Left dishes in sink again",
      "mood": "annoyed"
    }
  }' | jq '.'

# Test 4: Get notifications for girlfriend
echo ""
echo "4️⃣ Getting notifications for girlfriend..."
curl -X GET "$BASE_URL/notifications/girlfriend" | jq '.'

# Test 5: Get notifications for boyfriend
echo ""
echo "5️⃣ Getting notifications for boyfriend..."
curl -X GET "$BASE_URL/notifications/boyfriend" | jq '.'

# Test 6: Get all notifications
echo ""
echo "6️⃣ Getting all notifications..."
curl -X GET "$BASE_URL/notifications" | jq '.'

echo ""
echo "✅ Testing complete!"
echo ""
echo "💡 Tips:"
echo "   - Make sure your server is running: npm start"
echo "   - Check server logs for notification messages"
echo "   - Update IP address in Flutter app to match your server"

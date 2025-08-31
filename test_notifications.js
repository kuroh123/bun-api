// Simple test file for the notification API
// Run with: node test_notifications.js

const BASE_URL = 'http://localhost:5000/api';

async function testAPI() {
  console.log('🧪 Testing Notification API...\n');

  // Test 1: Send miss you notification
  try {
    console.log('1️⃣ Sending miss you notification...');
    const response1 = await fetch(`${BASE_URL}/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUser: 'girlfriend',
        title: '💕 Someone Misses You!',
        message: 'Emergency: Need immediate attention and probably snacks! 🍪',
        type: 'miss_you'
      })
    });
    const data1 = await response1.json();
    console.log('Response:', data1);
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  // Test 2: Send grievance notification
  try {
    console.log('2️⃣ Sending grievance notification...');
    const response2 = await fetch(`${BASE_URL}/notifications`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        targetUser: 'boyfriend',
        title: '💔 New Complaint Filed!',
        message: 'Your partner filed a "furious" grievance: "Forgot to put toilet seat down"',
        type: 'grievance_created',
        data: {
          grievanceTitle: 'Forgot to put toilet seat down',
          mood: 'furious'
        }
      })
    });
    const data2 = await response2.json();
    console.log('Response:', data2);
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  // Test 3: Get notifications for girlfriend
  try {
    console.log('3️⃣ Getting notifications for girlfriend...');
    const response3 = await fetch(`${BASE_URL}/notifications/girlfriend`);
    const data3 = await response3.json();
    console.log('Response:', data3);
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  // Test 4: Get all notifications
  try {
    console.log('4️⃣ Getting all notifications...');
    const response4 = await fetch(`${BASE_URL}/notifications`);
    const data4 = await response4.json();
    console.log('Response:', data4);
    console.log('');
  } catch (error) {
    console.error('Error:', error);
  }

  console.log('✅ Testing complete!');
}

// Run the tests
testAPI();

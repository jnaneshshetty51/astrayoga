/**
 * Test utilities for push notifications
 * Use these during development to test notification functionality
 */

import notificationService from './NotificationService';

/**
 * Test sending a local notification immediately
 */
export async function testImmediateNotification() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'Test Notification 🧘',
    body: 'This is a test notification from AstraYoga!',
    data: {
      type: 'general',
    },
  });
  console.log('Scheduled immediate notification:', id);
  return id;
}

/**
 * Test class reminder notification (5 seconds from now for testing)
 */
export async function testClassReminder() {
  const futureTime = new Date(Date.now() + 10 * 1000); // 10 seconds from now
  
  const id = await notificationService.scheduleClassReminder(
    'test-class-1',
    'Morning Vinyasa',
    futureTime,
    0 // 0 minutes before = at class time
  );
  
  console.log('Scheduled class reminder:', id);
  return id;
}

/**
 * Test booking confirmation notification
 */
export async function testBookingConfirmation() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'Booking Confirmed! ✅',
    body: 'You are booked for Morning Vinyasa on Jan 5 at 7:00 AM',
    data: {
      type: 'booking_confirmed',
      classId: '1',
      bookingId: 'booking-123',
    },
  });
  console.log('Scheduled booking confirmation:', id);
  return id;
}

/**
 * Test waitlist notification
 */
export async function testWaitlistAvailable() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'Spot Available! 🎉',
    body: 'A spot opened up for Power Flow. Book now before it fills up!',
    data: {
      type: 'waitlist_available',
      classId: '3',
    },
  });
  console.log('Scheduled waitlist notification:', id);
  return id;
}

/**
 * Test payment notification
 */
export async function testPaymentSuccess() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'Payment Successful 💳',
    body: 'Your payment of ₹2,500 for Monthly Unlimited has been processed.',
    data: {
      type: 'payment_success',
      paymentId: 'pay-123',
    },
  });
  console.log('Scheduled payment notification:', id);
  return id;
}

/**
 * Test membership expiring notification
 */
export async function testMembershipExpiring() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'Membership Expiring Soon ⏰',
    body: 'Your Monthly Unlimited expires in 3 days. Renew now to avoid interruption.',
    data: {
      type: 'membership_expiring',
    },
  });
  console.log('Scheduled membership expiring notification:', id);
  return id;
}

/**
 * Test promotion notification
 */
export async function testPromotion() {
  const id = await notificationService.scheduleLocalNotification({
    title: 'New Year Special! 🎊',
    body: 'Get 20% off on annual memberships. Limited time offer!',
    data: {
      type: 'promotion',
    },
  });
  console.log('Scheduled promotion notification:', id);
  return id;
}

/**
 * Test scheduled notification (in 5 seconds)
 */
export async function testScheduledNotification() {
  const trigger = new Date(Date.now() + 5 * 1000); // 5 seconds from now
  
  const id = await notificationService.scheduleLocalNotification(
    {
      title: 'Scheduled Test 📅',
      body: 'This notification was scheduled 5 seconds ago!',
      data: { type: 'general' },
    },
    { date: trigger }
  );
  
  console.log('Scheduled notification for:', trigger.toLocaleTimeString());
  return id;
}

/**
 * Get all scheduled notifications
 */
export async function getAllScheduled() {
  const scheduled = await notificationService.getAllScheduledNotifications();
  console.log('Scheduled notifications:', scheduled.length);
  scheduled.forEach((n, i) => {
    console.log(`${i + 1}. ${n.content.title} - ${n.identifier}`);
  });
  return scheduled;
}

/**
 * Cancel all scheduled notifications
 */
export async function cancelAll() {
  await notificationService.cancelAllScheduledNotifications();
  console.log('All scheduled notifications cancelled');
}

/**
 * Run all notification tests
 */
export async function runAllTests() {
  console.log('\n=== Running Notification Tests ===\n');
  
  await testImmediateNotification();
  await new Promise(r => setTimeout(r, 1000));
  
  await testBookingConfirmation();
  await new Promise(r => setTimeout(r, 1000));
  
  await testWaitlistAvailable();
  await new Promise(r => setTimeout(r, 1000));
  
  await testPaymentSuccess();
  await new Promise(r => setTimeout(r, 1000));
  
  await testMembershipExpiring();
  await new Promise(r => setTimeout(r, 1000));
  
  await testPromotion();
  
  console.log('\n=== Tests Complete ===\n');
}

// Export for use in dev menu or console
export default {
  testImmediateNotification,
  testClassReminder,
  testBookingConfirmation,
  testWaitlistAvailable,
  testPaymentSuccess,
  testMembershipExpiring,
  testPromotion,
  testScheduledNotification,
  getAllScheduled,
  cancelAll,
  runAllTests,
};


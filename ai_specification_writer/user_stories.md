
# User Stories – Carpool Connect

## 1. User Registration

As a new user, I want to create an account so that I can access Carpool Connect's ride-sharing services.

**Acceptance Criteria:**
- Users can register using their name, email address, and password.
- The system validates the information and prevents duplicate email registrations.
- Users receive confirmation when their accounts are successfully created.

**Priority**: MVP

---

## 2. User Login

As a registered user, I want to log in securely so that I can access my personal account and manage my rides.

**Acceptance Criteria:**
- Users can log in using their registered email and password.
- Invalid credentials display an appropriate error message.
- Users can securely log out of their accounts.

**Priority**: MVP

---

## 3. Create a Driver Profile

As a driver, I want to create a profile with my vehicle information so that passengers can learn about me before booking a ride.

**Acceptance Criteria:**
- Drivers can enter their vehicle make, model, color, and license plate information.
- Drivers can update their personal and vehicle information.
- The system displays driver profiles to passengers.

**Priority**: MVP

---

## 4. Publish Available Rides

As a driver, I want to publish available rides so that passengers traveling in the same direction can find and book my trips.

**Acceptance Criteria:**
- Drivers can enter departure location, destination, date, and departure time.
- Drivers can specify the number of available seats and the estimated cost.
- Published rides appear in passenger search results.

**Priority**: MVP

---

## 5. Search for Available Rides

As a passenger, I want to search for available rides so that I can find affordable transportation to my destination.

**Acceptance Criteria:**
- Passengers can enter pickup location, destination, and preferred travel date.
- The system displays rides matching the selected route and schedule.
- Search results display driver information, available seats, departure time, and estimated cost.

**Priority**: MVP

---

## 6. Book a Ride

As a passenger, I want to reserve an available seat so that I can secure transportation for my journey.

**Acceptance Criteria:**
- Passengers can select a ride and request an available seat.
- The system confirms the booking and updates the remaining seat availability.
- Passengers receive a booking confirmation.

**Priority**: MVP

---

## 7. Cancel a Ride Booking

As a passenger, I want to cancel a reservation so that I can manage unexpected changes to my travel plans.

**Acceptance Criteria:**
- Passengers can cancel an eligible upcoming booking.
- The system updates the ride's available seat count after cancellation.
- The passenger receives a cancellation confirmation.

**Priority**: High

---

## 8. Secure Ride Payments

As a passenger, I want to pay for my booked ride securely so that I can complete my transportation arrangements conveniently.

**Acceptance Criteria:**
- Passengers can view the ride cost before making a payment.
- The system processes payments through an approved payment provider.
- Passengers receive payment confirmation after a successful transaction.

**Priority**: High

---

## 9. Rate and Review Users

As a passenger or driver, I want to rate and review other users after a completed ride so that I can help build a trustworthy ride-sharing community.

**Acceptance Criteria:**
- Users can submit a rating and written review after a completed ride.
- Ratings are displayed on the corresponding user profile.
- Users cannot submit multiple reviews for the same completed ride.

**Priority**: Medium

---

## 10. Receive Ride Notifications

As a passenger or driver, I want to receive notifications about ride activities so that I can stay informed about important booking updates.

**Acceptance Criteria:**
- Users receive notifications when a booking is confirmed or canceled.
- Drivers receive notifications about new booking requests.
- Users receive reminders before their scheduled rides.

**Priority**: High

---

## 11. Schedule Recurring Rides

As a commuter, I want to schedule recurring rides so that I can organize my daily transportation to work or school.

**Acceptance Criteria:**
- Users can select recurring travel days and preferred departure times.
- The system allows users to review and manage recurring ride schedules.
- Users can modify or cancel future recurring trips.

**Priority**: Medium

---

## 12. Track Environmental Impact

As an environmentally conscious user, I want to track the environmental impact of my shared rides so that I can understand my contribution to reducing carbon emissions.

**Acceptance Criteria:**
- The system tracks the number of completed shared rides.
- Users can view an estimated amount of carbon emissions avoided.
- The system displays accumulated environmental impact on the user's profile.

**Priority**: Low

---

## Priority Summary

| Priority | User Stories | Purpose |
|----------|--------------|---------|
| MVP | 1–6 | Essential registration, ride publishing, searching, and booking |
| High | 7–8, 10 | Booking management, payments, and notifications |
| Medium | 9, 11 | Community trust and recurring schedules |
| Low | 12 | Environmental impact tracking |

## Conclusion

These 12 user stories define the main functional requirements of Carpool Connect from the perspectives of drivers, passengers, and commuters.

The MVP priorities establish the essential functionality needed to launch the platform. Additional features can be introduced incrementally based on user feedback and business requirements.

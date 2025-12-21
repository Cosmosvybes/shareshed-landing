# ShareShed 🚜
### Empowering Agriculture, One Connection at a Time.

**ShareShed** is Nigeria's premier "Offline-First" marketplace for agricultural resources. It connects farmers needing equipment with owners, and seed suppliers with buyers, solving the critical problems of access, monetization, and trust in the agricultural ecosystem.

> **"Uber for Tractors, Amazon for Seeds."**

---

##  The ShareShed Experience (Key Features)

### 1.  Security & Onboarding
*   **Biometric Login:** Sign in instantly using FaceID or Fingerprint (secured via `expo-secure-store`).
*   **Localized Access:** Use the app in your language. Full support for **English, Hausa, Igbo, Yoruba, French, and Pidgin**.
*   **Verified Identity:** "Green Tick" verification system. Users submit government IDs (NIN, Voters Card), which are vetted by Admins before trusted transactions can occur.

### 2.  Dual Marketplace
*   **Equipment Rental:** Find nearby tractors, ploughs, and harvesters. Filter by Category and **36 States**.
*   **Seed & Inputs Store:** A dedicated toggle for "Seed Sales". Buy high-quality inputs (Fertilizer, Seeds) with stock tracking and unit pricing (e.g., ₦5,000/bag).
*   **Smart Search:** Search by item name, location, or provider.

### 3. Communication Suite
*   **Real-Time Chat:** Instant messaging between Renters and Providers.
*   **Presence System:** Know when a provider is **Online**, or see their **Last Seen** status (critical for areas with poor connectivity).
*   **Offline-First Notifications:** 
    *   **Push Notifications:** Instant alerts for new messages and bookings (via Expo/Firebase).
    *   **Email Fallback:** offline users receive email summaries of missed messages.
*   **Live Support:** A built-in "Support Channel" connecting every user directly to the Admin team.

### 4. Secure Payments & Escrow
*   **Paystack Integration:** Bank-grade payment processing tailored for Nigeria.
*   **Trust-First Escrow:** 
    *   Renter pays -> Money is held by ShareShed.
    *   **Verify Return:** The Provider MUST confirm the equipment is returned safely before funds are released.
    *   **Auto-Payout:** Earnings are instantly transferred to the Provider's bank account (90% Payout, 10% Commission).

### 5. 📊 Provider Power Tools
*   **Inventory Dashboard:** A "Business in a Box" for owners.
    *   **Analytics:** Track "Total Earnings", "Utilization Rate".
    *   **Visual Charts:** See monthly performance trends.
*   **PDF Reporting:** Generate and share professional financial reports directly from the app.
*   **Logistics Management:** Toggle "Delivery Available" on listings to offer logistics services.

### 6. Utility Extras
*   **Agri-Weather:** Localized weather widget showing Temperature, Wind, and Rain forecasts for the farm location.
*   **Referral System:** Earn **₦500 Wallet Credit** for inviting friends. Seamless "Copy Code" and wallet usage logic.

### 7. Admin Superpowers
*   **User Management:** View all users, ban/suspend bad actors, and approve verification requests.
*   **Support Inbox:** Centralized dashboard to view and reply to all user support tickets.

### 8. 🤖 AI Intelligence Suite
*   **Crop Doctor:** Snap a photo of a sick plant, and our Computer Vision AI (Gemini Vision) diagnoses the disease and recommends a cure.
*   **Farmy Assistant:** A 24/7 personal chatbot expert.
    *   **Context Aware:** Remembers your conversation history.
    *   **Expert Persona:** Specifically trained for Nigerian agriculture (planting seasons, pest control, local tools).



## Technical Highlights
*   **Offline-First Architecture:** Caches listings and bookings for use in low-network farms.
*   **Tech Stack:** React Native (Expo), Firebase (Firestore, Auth, Functions), Paystack API.
*   **Design System:** Modern "Glassmorphism" UI with robust Dark Mode support.

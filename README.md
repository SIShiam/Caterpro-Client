# CaterPro — Client

CaterPro is an online catering service management platform connecting customers with professional catering businesses across Bangladesh. Customers can compare packages and menus, submit event booking requests, track live event progress, pay after service completion via Stripe, and get package recommendations from the CaterPro AI Assistant.

## Key Features
- **Public Catalog**: Responsive landing page, About Us, Contact Us, and All Catering Packages (`/packages`) with backend search, category filtering, price range filtering, sorting, and pagination.
- **Role-Based Dashboards**:
  - **Customer (`/dashboard/customer`)**: Overview stats, booking tracking, Stripe checkout after completion, payment history, reviews, and profile management.
  - **Catering Manager (`/dashboard/manager`)**: Business overview with MongoDB aggregation charts, full package & menu item CRUD, booking request approvals, 4-stage event workflow (`Confirmed` → `Preparation` → `In Progress` → `Completed`), and revenue tracking.
  - **Admin (`/dashboard/admin`)**: Platform analytics, user & role management, manager activation/deactivation, package moderation, category CRUD, booking monitor, and transaction logs.
- **CaterPro AI Assistant**: Floating conversational assistant grounded in live MongoDB package data.
- **Authentication**: BetterAuth with MongoDB adapter, email/password, Google OAuth, and JWT verification.

## Tech Stack & npm Packages
- `next`, `react`, `react-dom`, `tailwindcss`, `@tailwindcss/postcss`
- `better-auth`, `mongodb`

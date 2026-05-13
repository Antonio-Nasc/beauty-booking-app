# BeautyBookingApp

Portfolio-ready Angular application for beauty service scheduling, built for manicure, pedicure, and eyebrow appointments.

## Overview

BeautyBookingApp is a modular Angular application designed to manage beauty salon bookings with a professional UI, reactive state, local persistence, and a strong focus on maintainability. It uses a feature-based architecture, lazy loading, strict TypeScript, and Angular Material.

## Key Features

- Full booking CRUD: create, edit, cancel, view, and delete
- Professional directory with availability slots
- Dashboard with booking summary, service demand, and weekly occupancy chart
- Filters by professional, service, date, and status
- Toast and modal feedback for confirmations and cancellations
- Dark mode toggle with persisted preference
- Responsive and accessible UI
- Local persistence via IndexedDB
- Unit tests with Jasmine and Karma

## Tech Stack

- Angular 21
- TypeScript
- RxJS
- Angular Material
- IndexedDB
- Jasmine + Karma
- ESLint + Prettier

## Architecture

```text
src/app/
├─ core/
├─ shared/
├─ features/
│  ├─ booking/
│  └─ services/
├─ pages/
└─ app-routing.module.ts
```

## State and Data Flow

- `BookingService` manages CRUD, filters, statistics, and local persistence.
- `ProfessionalService` provides professionals and available time slots.
- RxJS `Observable` streams and `async` pipes keep the UI reactive.
- IndexedDB simulates a backend without requiring a server.

## Getting Started

```bash
npm install
npm start
```

Open `http://localhost:4200`.

## Available Scripts

```bash
npm run build
npm test
npm run lint
npm run format
```

## Testing

The project includes unit and basic integration coverage for services, components, and pipes using Jasmine + Karma.

## Future Improvements

- Real authentication flow
- Backend API integration
- Calendar integration
- Email/SMS notifications
- Role-based access control

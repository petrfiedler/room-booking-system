# Room Booking System - Full-Stack Web App

This project is a dummy room booking system created as a school project in collaboration with Ludvík Prokopec.

## Overview

The application is a full-stack platform built for managing and booking rooms within different buildings. It provides a comprehensive system for users to search for available rooms, create bookings, manage visitors, and handle administrative access rights for specific groups and locations.

## Tech Stack

- **Framework**: Next.js (React)
- **API**: tRPC for end-to-end typesafe data fetching
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: NextAuth.js
- **State Management**: React Query (via tRPC)
- **Validation**: Zod (with zod-prisma-types)
- **Testing**: Vitest
- **Styling**: CSS Modules

## Database Schema and Architecture

The application relies on a well-structured relational database schema managed by Prisma. The domain is divided into several core components:

### Users and Authentication
- Implements standard NextAuth.js tables (`Account`, `Session`, `VerificationToken`).
- `User`: Stores user details, global administrator flags, and handles relations to rooms, groups, and bookings.

### Infrastructure and Organization
- `Building`: Represents physical buildings that house various rooms.
- `Room`: The primary resource. Rooms belong to a specific building and can optionally be tied to a `Group`. Rooms include flags such as `isPublic` and `isLocked` to control visibility and access.
- `Group`: Represents organizational units (e.g., faculties, departments). Groups are self-referential and hierarchical, supporting infinite nesting via `parentGroup` and `groupChildren` relations.

### Access Control (ACL)
- `GroupOnUser`: Many-to-many mapping connecting users to groups, including an `isAdministrator` flag to delegate group management.
- `RoomOnUser`: Many-to-many mapping connecting users directly to rooms with an administrative flag, bypassing standard group-based access if necessary.

### Booking System
- `RoomBooking`: Represents a reservation instance with a definitive start (`bookFrom`) and end (`bookTo`) time. Bookings pass through a status lifecycle defined by `RoomBookingState` (`WAITING`, `ACCEPTED`, `DECLINED`).
- `RoomBookingVisitor`: A many-to-many mapping linking additional users (visitors) to a specific `RoomBooking`.

## API Possibilities & Integration

The system leverages **tRPC** primarily, but it also exposes a full REST API through the **trpc-openapi** plugin. This provides a dual-interface approach, catering both to the internal frontend application and any external client/integration.

### 1. Extensible tRPC API (Internal)
Located heavily in `src/server/api/routers/`, tRPC endpoints provide end-to-end type safety directly to the Next.js React frontend without the need for code generation. The primary routers include:
- `user`: Manage user profiles, lists, and auth synchronization.
- `room`: Retrieve room attributes, public/locked status, and update entities.
- `building`: Aggregate collections of rooms by physical locations.
- `group`: Manage hierarchical organizational trees and delegations.

### 2. RESTful OpenAPI (External)
Through `trpc-openapi` and Catch-All Next.js API Routes (`src/pages/api/[...trpc].ts`), tRPC procedures are automatically published as standard REST endpoints.
- Base REST path: `/api/*` (e.g., `/api/rooms`, `/api/users/`).
- External mobile apps, third-party systems, or testing scripts can consume standard JSON payloads over HTTP.
- Swagger-UI and next-swagger-doc integrations map these endpoints out into an interactive developer documentation page.

## Running Locally

### 1. Start the Database
The project includes a Docker Compose file to quickly spin up a local PostgreSQL instance:
```bash
docker compose up -d
```

### 2. Install Dependencies
```bash
yarn install
```

### 3. Database Sync
Push the current Prisma schema to the database:
```bash
yarn db:push
```

### 4. Development Server
Run the next.js development server:
```bash
yarn dev
```

### 5. Build Project
To build the application for production:
```bash
yarn build
```

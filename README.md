# Nexus ERP - Configurable ERP Platform

This is a professional, metadata-driven ERP platform built with Angular 18. It allows organizations to configure branding, design forms via drag-and-drop, and automate workflows without writing code.

## Key Features
- **Dynamic Branding**: Configure logo and theme colors via UI; changes apply instantly globally.
- **Low-Code Form Builder**: Visual designer to create business forms stored as JSON metadata.
- **Workflow Automation**: Define multi-stage approval chains for any business process.
- **Metadata Runtime**: A generic engine that renders forms and manages states at runtime.
- **Mock Security**: Fully offline Auth system using LocalStorage and RxJS.

## Prerequisites
- Node.js: `v22.4.1`
- npm: `10.8.1`
- Angular CLI: `18.1.0`

## Installation

1. Install project dependencies:
    npm install

2. Run the application:
    ng serve

3. Open your browser:
    Navigate to `http://localhost:4200`

## Default Login Credentials
- **Administrator Role**: 
  - Username: `admin`
  - Password: `any` (Mocked)
- **Manager Role**:
  - Username: `mgr`
  - Password: `any` (Mocked)

## User Journey
1. **Login**: Use `admin`.
2. **Branding**: Go to "Branding" in sidebar, change the primary color and save.
3. **Build Form**: Go to "Form Builder", drag "Short Text" and "Currency" fields. Click "Publish".
4. **Automate**: Go to "Workflows", add an approval stage for "MANAGER". Save.
5. **Data Entry**: Go to "Live Forms", select your new form, fill it out, and "Submit".
6. **Approve**: Go to "My Inbox" to see the pending transaction. Use the context menu to "Approve" it.

## Technical Architecture
- **Framework**: Angular 18 (Standalone Components)
- **UI Library**: Angular Material 18
- **Drag & Drop**: Angular CDK
- **Data Persistence**: LocalStorage (Simulated Backend)
- **States**: Reactive Forms & RxJS Signals

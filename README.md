# Configurable ERP Platform (Angular 18.1)

A professional, module-driven ERP UI framework where branding, modules, and forms can be defined at runtime.

## Core Features
- **Dynamic Module Management**: Add/remove ERP modules (Purchasing, HR, etc.) instantly.
- **Low-Code Form Renderer**: Generic renderer for JSON-based form definitions.
- **Branding Engine**: Dynamically update app theme colors, logos, and titles.
- **Record Lifecycle**: Create, update, and archive records.
- **Mock Auth**: Simulated roles (Admin, Manager, User) and JWT-like flows.
- **Modern UI**: Built with Angular Material 18 and SCSS.

## Prerequisites
- **Node.js**: v22.4.1 (or compatible 20+)
- **npm**: v10.8.1
- **Angular CLI**: v18.1.0

## Installation

1. Install dependencies:
    npm install

2. Start the application:
    npm start

3. Open in browser:
    http://localhost:4200

## Login Credentials
- **Admin**: `admin` / `admin123` (Can manage branding/modules)
- **Manager**: `mgr` / `mgr123`
- **Standard User**: `user` / `user123`

## Configuration
- **Branding**: Navigate to Administration > Branding. Changing the colors here updates the CSS variables used across the UI in real-time.
- **Modules**: Navigate to Administration > Manage Modules. Added modules will appear in the sidebar automatically.
- **Local Storage**: All data is persisted in the browser's `localStorage` for zero-backend dependency.

## Troubleshooting
- **Material Theme Not Loading**: Ensure `@angular/material` is installed correctly. Note the `@angular/material/prebuilt-themes/azure-blue.css` import in `angular.json`.
- **Node Version Issue**: If running on older Node versions, use `nvm` to switch to v22.

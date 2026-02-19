# User Management App

A production-ready React application for managing users, built with clean architecture and zero external dependencies beyond React itself.

## Folder Structure

```
user-management/
├── public/
│   └── index.html              # HTML entry point
├── src/
│   ├── components/
│   │   ├── UserTable.js        # Table with avatar, badges, actions
│   │   ├── UserModal.js        # Create/Edit modal with validation
│   │   ├── DeleteConfirm.js    # Delete confirmation dialog
│   │   ├── Toolbar.js          # Search, filter, add button
│   │   └── Toast.js            # Success/error notifications
│   ├── hooks/
│   │   ├── useUsers.js         # API state management (CRUD)
│   │   └── useFilters.js       # Search + filter logic (memoized)
│   ├── services/
│   │   └── mockApi.js          # Mock REST API with localStorage
│   ├── utils/
│   │   └── validators.js       # Email validation, form validation
│   ├── styles/
│   │   └── global.css          # Full design system
│   ├── App.js                  # Root component, modal orchestration
│   └── index.js                # ReactDOM entry
├── package.json
└── README.md
```

## Features

- **CRUD** — Create, Edit, Delete users via modal dialogs
- **Mock API** — Simulated REST endpoints with 400ms delay; data persists via localStorage
- **Validation** — Required fields, email format checked on blur and submit
- **Search** — Live filter by name or email
- **Filters** — Dropdown filters by Role and Status
- **Responsive** — Mobile-friendly, email column hidden on small screens
- **Accessible** — Labels, aria-labels, keyboard-friendly modals

## Getting Started

```bash
npm install
npm start
```

## Architecture Notes

| Concern       | Location                    |
|---------------|----------------------------|
| API calls     | `services/mockApi.js`       |
| State + CRUD  | `hooks/useUsers.js`         |
| Filtering     | `hooks/useFilters.js`       |
| Validation    | `utils/validators.js`       |
| UI            | `components/`               |
| Orchestration | `App.js`                    |

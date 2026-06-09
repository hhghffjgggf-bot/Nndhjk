---
title: "Dashboard Component Documentation"
description: "Technical overview and component structure for the User Dashboard in the investment application."
---

# Dashboard Component (`app/dashboard/page.tsx`)

This file implements the primary user dashboard for the application. It acts as the central hub for authenticated users, providing an overview of their account status and access to core investment functionality.

## Overview
The dashboard is built using Next.js, leveraging a custom `useStore` hook for global state management and various modular components to provide a responsive interface.

## Key Components

### 1. State Management (`useStore`)
- **`currentUser`**: Tracks balance, total invested amount, and other user-specific data.
- **`investments`**: Maintains a global list of all user investments.
- **`processDailyROI`**: A background logic handler that simulates daily ROI generation.
- **`plans`**: Reference to available investment products.

### 2. Layout Structure
- **`AuthGuard`**: Wrapper component ensuring only authenticated users can access the dashboard.
- **`Sidebar`**: Navigation component for switching between 'overview', 'invest', 'deposit', and 'withdraw' modules.
- **Main Content Area**: Dynamically renders views based on the `activeTab` state.

## Functionality Breakdown

### Statistics Summary
The top section of the dashboard aggregates key financial metrics:
* **Balance**: Current liquid funds in the account.
* **Active Investments**: Number of currently running investment contracts.
* **Total Earnings**: Cumulative payouts from all investments.
* **Total Invested**: Lifetime capital committed to the platform.

### Modules
| Tab | Component | Function |
| :--- | :--- | :--- |
| `overview` | Inline logic | Displays list of active investment contracts and their progress. |
| `invest` | `InvestmentStore` | Interface for purchasing new investment plans. |
| `deposit` | `DepositModule` | Form for adding funds to the account balance. |
| `withdraw` | `WithdrawalModule` | Interface for requesting fund withdrawals. |

## Implementation Notes
- The component uses `useEffect` to trigger the `processDailyROI` function at one-hour intervals, ensuring investment payouts remain synchronized.
- UI styling uses Tailwind CSS classes with a dark-themed aesthetic (`slate-900` background).
- Investment data is computed dynamically based on the current user's ID to ensure data privacy.

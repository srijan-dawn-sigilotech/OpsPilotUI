# OpsPilot Frontend — Complete Knowledge Transfer Guide

> **Generated from committed baseline:** `856c19b919a418f41d711518433f8d600f792b95`  
> **Scope:** committed frontend source only; unstaged and untracked source changes are excluded.

This document is the single source of truth for understanding the OpsPilot React frontend. It is written for product users, QA, support, and developers. The first sections explain the product in plain language; later sections explain the implementation.

## Contents

1. [Product overview](#1-product-overview)
2. [Technology and architecture](#2-technology-and-architecture)
3. [Complete source inventory](#3-complete-source-inventory)
4. [Startup and application lifecycle](#4-startup-and-application-lifecycle)
5. [Routing, roles, and authentication](#5-routing-roles-and-authentication)
6. [Shell, navigation, and shared UI](#6-shell-navigation-and-shared-ui)
7. [Complete runbook workflow](#7-complete-runbook-workflow)
8. [Runbook pages and components](#8-runbook-pages-and-components)
9. [Tasks, simulation, and execution](#9-tasks-simulation-and-execution)
10. [Services and API operations](#10-services-and-api-operations)
11. [Hooks, stores, and server state](#11-hooks-stores-and-server-state)
12. [Forms, files, notifications, and styling](#12-forms-files-notifications-and-styling)
13. [Configuration, build, and deployment](#13-configuration-build-and-deployment)
14. [Troubleshooting and change impact](#14-troubleshooting-and-change-impact)
15. [KT and QA checklists](#15-kt-and-qa-checklists)

---

## 1. Product overview

OpsPilot helps organizations define and carry out repeatable operational procedures.

| Business concept | Frontend meaning |
|---|---|
| Company | The organization/tenant using OpsPilot |
| User | A person who designs, manages, or performs work |
| Runbook | The complete procedure or playbook |
| Stage | A major phase in a runbook |
| Task | A unit of work assigned to a person/team |
| Gate | An approval or decision checkpoint |
| Simulation | A rehearsal that does not represent live work |
| Execution | The live operation of the runbook |

### Personas

- **Administrator:** manages the company and users and has broad management access.
- **Commander:** designs runbooks, assigns work, publishes/schedules procedures, and controls simulations/executions.
- **Operator:** works from **My Tasks**, starts work, provides feedback, blocks/restarts tasks, and completes tasks/gates.
- **Manager:** receives the route access configured for the manager role.

The frontend provides navigation, forms, status displays, dialogs, loading states, success/error feedback, and API calls. It does not replace backend security: backend authorization remains the final authority.

---

## 2. Technology and architecture

### Technology stack

- React 19 and React DOM.
- TypeScript.
- Vite and React SWC.
- React Router for single-page navigation.
- Material UI, Joy UI, icons, date pickers, and a custom theme.
- TanStack React Query for server data/cache/mutations.
- Zustand for persistent authentication and cross-component UI state.
- Axios for HTTP requests.
- React Hook Form for forms.
- Day.js for date values.
- React PDF and React Markdown for document/content display.
- Tailwind CSS utilities and global CSS.

### Layered architecture

```text
Browser
  ↓
Routes / protected routes
  ↓
Pages
  ↓
Reusable components
  ↓
React Query hooks or Zustand stores
  ↓
Axios service wrappers
  ↓
NestJS backend API
```

| Layer | Folder | Responsibility |
|---|---|---|
| Entry/providers | `src/main.tsx`, `src/App.tsx` | Creates React root and global providers |
| Routing | `src/router`, `src/routes` | Maps URLs and protects pages |
| Pages | `src/pages` | Screen-level workflow orchestration |
| Components | `src/components` | Reusable UI and interaction behavior |
| Hooks | `src/hooks` | Queries, mutations, notification synchronization |
| Services | `src/services` | Backend endpoint wrappers |
| Stores | `src/store` | Auth persistence and small shared state |
| Constants | `src/constants` | Roles, route permissions, statuses, redirects |
| Utilities | `src/utils` | Query client, access checks, local-storage helpers |
| Theme/assets | `src/theme`, `src/assets`, `public` | Visual system and static files |

### State ownership

- React Query owns server state such as runbooks, stages, tasks, gates, and notifications.
- `AuthStore` owns persisted token/user/session state.
- `runbookStore` owns selected runbook context, assignment lists, counts, and snackbars.
- `executionStore` owns execution feedback state and payload types.
- `simulateStore` owns the simulation UI flag.
- `notificationPopupStore`, `MyTaskStore`, and `RunbookChatbotStore` own focused UI state.

---

## 3. Complete source inventory

### Application/core

- `src/main.tsx` — React root, `BrowserRouter`, boot-loader removal.
- `src/App.tsx` — auth hydration gate, React Query provider, date localization, router.
- `src/index.css`, `src/style.css` — global styles.
- `src/theme/Theme.ts` — Material UI theme.
- `src/config/appConfig.ts` — public client configuration; company name is currently Riyaso.

### Routes and constants

- `src/routes/Routes.ts` — URL constants.
- `src/routes/RouteConfig.ts` — route/role configuration.
- `src/router/Routers.tsx` — route tree and lazy runbook detail route.
- `src/router/ProtectedRoute.tsx` — token and role route guard.
- `src/constants/roles.ts` — ADMIN, COMMANDER, OPERATOR, MANAGER.
- `src/constants/permissions.ts` — role-to-route permissions.
- `src/constants/roleRedirect.ts` — role landing routes.
- `src/constants/constants.ts` — shared status/constants.

### Pages

- `pages/home/index.tsx` — home/dashboard.
- `pages/sign-in/index.tsx` — login.
- `pages/LoginForms/ChangePasswordForm/ChangePasswordForm.tsx` — password change.
- `pages/LoginForms/CompanyOnboardingSignIN/CompanyOnboardingSignIN.tsx` — company onboarding sign-in.
- `pages/LoginForms/forgetPasswordForm/ForgetPasswordForm.tsx` — forgot password.
- `pages/myRunbook/index.tsx` — runbook list/dashboard.
- `pages/myRunbook/CreateRunbookForm.tsx` — create runbook.
- `pages/myRunbook/RunbookStatusFilter.tsx` — runbook filter.
- `pages/runbookDetails/index.tsx` — runbook editor/detail/monitor.
- `pages/runbookDetails/RunbookAddStageForm.tsx` — add stage.
- `pages/runbookDetails/RunbookAddTaskForm.tsx` — add task/files.
- `pages/runbookDetails/RunbookAddGateForm.tsx` — add gate.
- `pages/runbookDetails/RunbookAIChatbot.tsx` — AI interaction.
- `pages/runbookDetails/runbookStage/RunbookStage.tsx` — stage display/actions.
- `pages/runbookDetails/runbookTask/RunbookTask.tsx` — task display/actions.
- `pages/myTask/index.tsx` — assigned task list.
- `pages/myTask/MyTaskStatusFilter.tsx` — task status filter.
- `pages/myTaskDetails/index.tsx` — operator task context.
- `pages/myTaskDetails/myTaskStage/MyTaskStage.tsx` — operator stage context.
- `pages/myTaskDetails/myTaskStep/MyTaskStep.tsx` — operator step list.
- `pages/myTaskDetails/myTaskStepDetails/index.tsx` — task action detail.
- `pages/myTaskDetails/myTaskStepDetails/FeedbackForm.tsx` — task completion feedback.
- `pages/myTaskDetails/myTaskStepDetails/BlockFeedbackForm.tsx` — blocked-task feedback.
- `pages/myTaskDetails/gateFeedback/index.tsx` — gate feedback.
- `pages/settingsUser/index.tsx` — settings layout.
- `pages/settingsUser/GeneralSettingsForm.tsx` — profile settings.
- `pages/UserOnbording/index.tsx`, `UserOnboardingForm.tsx` — admin user onboarding.

### Components

- `AppLoader` — initial loading screen.
- `Auth/SessionExpireDialogue` — session-expiry feedback.
- `Header/Header` — user header, avatar, role, notifications.
- `Header/AccountPopover` — account actions.
- `Header/NotificationDrawer` — notification list drawer.
- `Header/NotificationPopupContainer` — transient notification popup.
- `HeroSection/HeroSection` — hero/dashboard content.
- `NavBarComponent/SideMenuBar` — responsive sidebar and logout.
- `NavBarComponent/MenuConfig/MenuConfig` — menu definitions.
- `NavBarComponent/NavItem/NavItem`, `SubNavItem` — navigation item units.
- `SettingsComponent/SettingsHeader` — settings header.
- `SettingsComponent/SettingsSideMenu` — desktop settings navigation.
- `SettingsComponent/SettingsMobileViewSideMenu` — mobile settings navigation.
- `UI/CommonFormModal` — shared form modal.
- `UI/DataCardContainer`, `HeroCards` — cards/dashboard summaries.
- `UI/DataTable`, `DataTableContainer` — table UI.
- `UI/InputFields` — shared inputs.
- `UI/NotificationAppSnackbar` — toast feedback.
- `UI/PdfViewerModal` — PDF viewer.
- `UI/RunbookDrawer` — runbook drawer.
- `UI/RunbookProgressBar` — progress display.
- `UI/RunbookHeader/RunbookHeader` — runbook action header.
- `UI/RunbookHeader/useRunbookActions` — status-based action policy.
- `UI/RunbookHeader/modals/*` — activity, draft, delete, schedule, stop-simulation dialogs.
- `UI/runbookDataCards/*` — draft, ready, active, upcoming, completed cards, status/button/mobile menu.

### Hooks, services, stores, utilities

- Hooks: runbook, stage, task, gate, execution, notification hooks.
- Services: `axios`, `login`, `user`, `runbook`, `stage`, `task`, `gate`, `simulation`, `execution`, `notification`, `activitylog`, `AI-chatbot`.
- Stores: `AuthStore`, `runbookStore`, `executionStore`, `simulateStore`, `MyTaskStore`, `notificationPopupStore`, `RunbookChatbotStore`.
- Utilities: `queryClient`, `localstorage`, `hasAccess`.

---

## 4. Startup and application lifecycle

### `main.tsx`

Finds the HTML `root`, renders `App` inside `BrowserRouter`, then fades/removes `app-boot-loader` from `index.html`.

### `App.tsx`

Reads `AuthStore._hasHydrated`. Before persisted state is restored it renders `AppLoader`; afterward it provides:

1. TanStack `QueryClientProvider`.
2. MUI `LocalizationProvider` with Day.js adapter.
3. `Routers`.

### Axios request lifecycle

`services/axios.ts` creates a client with `VITE_BACKEND_URI` and `withCredentials: true`.

- Request interceptor reads the current token and adds `Authorization: Bearer <token>`.
- Response interceptor handles 401 responses.
- Login and refresh calls are not recursively retried.
- `_retry` prevents retry loops.
- One shared `refreshPromise` prevents concurrent requests from refreshing repeatedly.
- Successful refresh updates auth and retries the original request.
- Failed refresh clears user/token and navigates to `/login`.

---

## 5. Routing, roles, and authentication

### Routes

| URL | Page |
|---|---|
| `/login` | Login |
| `/forgetPassword` | Forgot password |
| `/companyOnBoarding` | Company onboarding sign-in |
| `/` | Home |
| `/myrunbook` | My Runbooks |
| `/myrunbook/:id` | Runbook details; lazy-loaded |
| `/mytask` | My Tasks |
| `/mytask/:id` | Task detail context |
| `/mytask/:id/task/:taskId` | Individual task step |
| `/mytask/:id/gate/:gateId` | Gate feedback |
| `/settings/general` | General settings |
| `/settings/password` | Password settings |
| `/setPassword` | Initial/temporary password change |
| `/userOnBoarding` | Admin onboarding |

`Routers.tsx` places public pages outside protection, wraps protected pages in `ProtectedRoute`, and puts application pages inside `MainLayout`.

### `ProtectedRoute`

1. Missing token redirects to login.
2. Existing user role is compared against `ROLE_PERMISSIONS`.
3. Disallowed path redirects to the role fallback in `ROLE_REDIRECT`.
4. Allowed path renders `AuthFeedback` and child `Outlet`.

### Roles

| Role | Route access configured in the frontend |
|---|---|
| ADMIN | Home, runbooks, tasks, general settings, user onboarding |
| COMMANDER | Home, runbooks, tasks, general settings |
| OPERATOR | Tasks, general settings, password settings |
| MANAGER | Home, runbooks, general settings |

The sidebar uses `MenuConfig` plus `hasAccess`; route protection and menu permissions must be changed together.

### AuthStore

`AuthStore` is persisted as `API_token` and contains token, user, expiry, hydration flag, and methods `setToken`, `setUser`, `fetchMe`, and `logout`.

- Rehydration marks `_hasHydrated`.
- Missing/expired token is cleared.
- `fetchMe` calls the current-user service and updates user state.
- `logout` clears memory and local storage.

---

## 6. Shell, navigation, and shared UI

### `MainLayout`

Renders `SideMenuBar`, `Header`, notification synchronization, popup container, page outlet, and the conditional notification drawer. It refreshes the current user and redirects the root path to the role landing page.

### `SideMenuBar`

Responsive MUI drawer: open on desktop, collapsed on tablet/mobile, filtered by role, active-path highlighted, and protected by a logout confirmation dialog.

### `Header`

Shows username, role, initials/avatar, unread notification badge, notification drawer trigger, and account popover.

### Shared UI behavior

`CommonFormModal`, `DataCardContainer`, `DataTable`, `DataTableContainer`, `HeroCards`, `InputFields`, `NotificationAppSnackbar`, `PdfViewerModal`, `RunbookDrawer`, and `RunbookProgressBar` provide common layout/feedback/presentation primitives.

---

## 7. Complete runbook workflow

```text
Login → My Runbooks → Create/template/AI → DRAFT
  → add stages → add tasks/files → add gates/decision makers
  → edit/assign/delete → Publish → READY
      ├─ Back to Draft
      ├─ Schedule → UPCOMING
      ├─ Simulate → rehearsal
      └─ Run → ACTIVE
           → task/gate progression → pause/resume/abort
           → COMPLETED → use as template
```

| Status | Meaning | Typical action |
|---|---|---|
| `DRAFT` | Still being designed | Publish |
| `READY` | Published and available | Simulate, schedule, run, back to draft |
| `UPCOMING` | Scheduled for future | Run/view |
| `ACTIVE` | Live procedure | Pause/resume, abort, monitor |
| `COMPLETED` | Finished | View/use template |

### Detailed journey

1. `myRunbook/index.tsx` loads runbooks, status counts, templates, filters, cards, and create/AI entry points.
2. `CreateRunbookForm` collects name, description, and dates with React Hook Form/Day.js and calls `createRunbook`.
3. Template actions call `getRunbookTemplates` and `useRunbookTemplate`. AI calls `POST ai/chat`; the same detail renderer handles returned runbook data.
4. `runbookDetails/index.tsx` reads `:id`, loads parent/children, and composes header, stages, tasks, gates, progress, forms, activity, and chatbot.
5. Stage form calls `useCreateStage`; stage edit/delete use matching hooks. Deleting a stage refreshes stages, tasks, and gates.
6. Task form creates multipart `FormData` with task name, description, stage, duration, department, assignee, dependency, and files.
7. Gate form sends name, decision maker, and stage. Gate mutations refresh gate/task-related data.
8. Edit/delete operations call service hooks and invalidate queries so cards/detail data refresh.
9. Publish is shown only for `DRAFT` and moves the runbook toward `READY`.
10. Schedule opens `ScheduleRunbookModal`, submits a date, and produces `UPCOMING` behavior.
11. READY runbooks can start or stop simulation. Confirmation dialogs prevent accidental stop/back-to-draft actions.
12. READY/UPCOMING runbooks can become ACTIVE. Active runbooks show pause/resume and abort.
13. Task/gate completion refreshes status/progress and eventually displays COMPLETED.
14. Completed runbooks can be saved as reusable templates.

### `useRunbookActions`

This central policy determines button visibility. Start/stop simulate depend on READY and simulation flag; back-to-draft/schedule depend on READY; run depends on READY/UPCOMING; publish depends on DRAFT; pause/resume/abort depend on ACTIVE; template actions depend on COMPLETED. `isMyTaskView` hides commander design actions in operator views.

---

## 8. Runbook pages and components

### Pages

- `myRunbook/index.tsx`: list, counts, status filter, templates, create modal, AI entry, responsive cards.
- `CreateRunbookForm.tsx`: create payload and dates.
- `RunbookStatusFilter.tsx`: selected status.
- `runbookDetails/index.tsx`: runbook detail composition and orchestration.
- `RunbookAddStageForm.tsx`: create stage.
- `RunbookAddTaskForm.tsx`: create task and attachments.
- `RunbookAddGateForm.tsx`: create gate.
- `RunbookAIChatbot.tsx`: AI conversation/request UI.
- `runbookStage/RunbookStage.tsx`: stage presentation and actions.
- `runbookTask/RunbookTask.tsx`: task presentation, dependency/assignment/status actions.

### Header and modal components

- `RunbookHeader`: receives state/callbacks and renders action policy.
- `ActivityLogDrawer`: displays runbook audit events.
- `BackToDraftModal`: confirms draft reversal.
- `DeleteRunbookModal`: confirms runbook deletion.
- `ScheduleRunbookModal`: collects schedule date.
- `StopSimulationModal`: confirms simulation stop.

### Status cards

`runbookDataCards` contains `ActiveRunbookCard`, `CompleteRunbookCard`, `DraftRunbookCard`, `ReadyRunbookCard`, `UpcomingRunbookCard`, `RunbookStatus`, `RunbookButton`, `MobileActionMenu`, and an index selector. Status-specific cards should use the shared action rules rather than reimplementing state conditions.

---

## 9. Tasks, simulation, and execution

### My Tasks

`myTask/index.tsx` is the operator work queue. `MyTaskStatusFilter` filters it. `myTaskDetails/index.tsx` composes stage and step context; `MyTaskStage` shows the stage, `MyTaskStep` shows the step list, `FeedbackForm` completes a task, `BlockFeedbackForm` records a block reason, and `gateFeedback/index.tsx` handles a gate response.

```text
My Tasks → assigned runbook/task → Start
  ├─ Block → reason → blocked
  ├─ Activate/restart when permitted
  └─ Complete → feedback/output/files
→ gate feedback → refreshed next work
```

### Simulation service operations

| Function | API | Purpose |
|---|---|---|
| `getSimulateRunbooks` | `GET simulation/my-tasks` | Assigned simulation work |
| `startSimulation(id)` | `POST simulation/:id/start` | Begin rehearsal |
| `stopSimulation(id)` | `POST simulation/:id/stop` | Stop rehearsal |
| `completeTaskSimulation(data)` | `POST simulation/complete-task` | Task feedback/completion |
| `completeGateSimulation(data)` | `POST simulation/complete-gate` | Gate status |

### Execution service operations

| Function | API | Purpose |
|---|---|---|
| `executionStart(id)` | `POST execution/:id/start` | Start live runbook |
| `executionStop(id)` | `POST execution/:id/stop` | Stop/abort live runbook |
| `startTask(id)` | `POST execution/start-task/:id` | Start task |
| `completeTask(formData)` | `POST execution/complete-task` | Complete task/files |
| `completeGate(data)` | `POST execution/complete-gate` | Complete gate |
| `pauseResumeRunbook(id)` | `POST execution/:id/pause` | Pause/resume |
| `blockTask(data)` | `POST execution/block-task` | Block with feedback |
| `executionActiveTaskByID(id)` | `POST execution/activate-task/:id` | Reactivate blocked task |

Execution hooks invalidate task, gate, and runbook keys after mutations. Backend state controls eligibility; the frontend only presents the allowed interaction.

---

## 10. Services and API operations

All services use the shared Axios client. Service wrappers keep URLs and payloads outside page components.

### Runbook service

`createRunbook`, `getAllRunbooks`, `scheduleUpcomingRunbook`, `countRunbooksByStatus`, `getRunbookDetailsById`, `getAssignedRunbooks`, `publishRunbook`, `getRunbookTemplates`, `createRunbookTemplate`, `useRunbookTemplate`, `editRunbookById`, and `deleteRunbookById` map respectively to runbook create/list/schedule/count/detail/assigned/publish/template/update/delete endpoints.

### Stage service

`postRunbookStage`, `getAllStage`, `editStageById`, and `deleteStageById` create/list/update/delete stages. Stage list requests include `runbookId` as a query parameter.

### Task service

`postRunbookTask` and `editTaskById` send multipart data. Other operations are `getAllTask`, `getAllTasksInsideAStage`, `getDependencyOptions`, `getTaskDetailsById`, `deleteTaskById`, `getAllAssignedTasks`, `getSameDepartment`, `multipleUserAssign`, and `assignUser`.

### Gate service

`postRunbookGate`, `getAllGates`, `editGateById`, and `deleteGateById` provide gate CRUD.

> **Important integration check:** the frontend service currently constructs `gate/...`, while the backend controller in the related repository is documented as `gates/...`. Verify the deployed route/proxy contract before diagnosing or changing 404 behavior.

### Notifications and audit

- `getUserNotification({isRead,cursor})` lists user notifications.
- `readAllNotification`, `readOneNotification`, `deleteAllNotification`, and `deleteOneNotification` mutate notification state.
- `syncUserNotification` refreshes synchronization/unread data.
- `getActivitylog(runbookId)` loads `activity-logs/runbook/:runbookId`.

### Login/users/AI

`services/login.ts` owns login/current-user/password-related calls. `services/user.ts` owns company users, commander lists, registration/profile calls. `getAIResponse(prompt,runbookId?)` calls `POST ai/chat`.

---

## 11. Hooks, stores, and server state

### React Query keys

Key relationships include `['runbooks']`, `['runbook',id]`, `['stages',id]`, `['tasks',id]`, `['task',id]`, `['gates',id]`, and notification keys. A successful mutation must invalidate the same key used by the reader.

### Hooks

- Runbook: update, delete, schedule, create-template.
- Stage: `useStages`, create, update, delete.
- Task: `useTasks`, task details, create, update, delete.
- Gate: `useGates`, create, update, delete.
- Execution: stop, start task, complete gate, activate task.
- Notification: list/sync/read/delete behavior.

Stage/gate mutations show `runbookStore` snackbars. Stage deletion refreshes tasks/gates too. Execution mutations invalidate broad keys to avoid stale workflow state.

### Stores

#### `runbookStore`

Stores users, commanders, stages, tasks, gates, `runbookData`, selected ID, status counts, selected status filter, and snackbar. Methods include `fetchUsers`, `fetchCommender`, `fetchRunbookDetails`, `fetchCounts`, collection setters, `setSelectedFilterStatus`, `setSnack`, and `closeSnack`.

#### `executionStore`

Stores execution snackbar state and exports complete-task/complete-gate payload interfaces.

#### `simulateStore`

Stores `isStartSimulate`, set/reset functions, and a gate-completion wrapper.

#### Other stores

`MyTaskStore` supports task screens; `notificationPopupStore` supports unread/popup display; `RunbookChatbotStore` supports chatbot UI state.

---

## 12. Forms, files, notifications, and styling

### Forms

React Hook Form manages registration, validation, and submit state. Date pickers use Day.js and must be converted to backend-compatible strings. Task create/edit/complete forms use `FormData`:

1. Create `FormData`.
2. Append scalar fields using backend names.
3. Append files under the expected key.
4. Send multipart Axios configuration.

Never JSON-stringify a `FormData` request. Watch for empty-string versus `null`, enum casing, numeric IDs, and date/time formatting.

### Notifications

`MainLayout` mounts `NotificationSyncProvider`. Header badge state comes from `notificationPopupStore`; drawer actions use notification service functions. Snackbars are provided through runbook/execution stores and `NotificationAppSnackbar`.

### Styling/responsive behavior

The UI combines Material UI `sx`, Joy UI, Tailwind utilities, global CSS, and `theme/Theme.ts`. The sidebar collapses on tablet/mobile; runbook actions become mobile menus; cards, tables, dialogs, and forms must work across desktop/tablet/mobile widths.

### Assets

Brand assets include `public/logo.svg`, `src/assets/logo.svg`, and Riyaso PNG variants. `notificationSound.mp3` supports notification sound. Vite/React SVGs are starter/static assets.

---

## 13. Configuration, build, and deployment

### Environment

`VITE_BACKEND_URI` is the Axios backend base URL. Vite variables are shipped to the browser; never place private credentials in frontend environment variables. `clientConfig.companyName` in `appConfig.ts` is currently `Riyaso`.

### Commands

```bash
npm install
npm run dev
npm run build
npm run preview
npm run lint
```

`npm run build` runs TypeScript build and Vite production bundling. The Azure Static Web Apps workflow is under `.github/workflows`; the correct `VITE_BACKEND_URI` must be present at build time and `dist` must be published.

---

## 14. Troubleshooting and change impact

| Symptom | First checks |
|---|---|
| Blank screen | Browser console, `main.tsx`, `index.html` root, Vite build |
| Redirect to login | `API_token`, expiry, `/auth/refresh`, `meService`, CORS/cookies |
| Missing menu | User role, `ROLE_PERMISSIONS`, `MenuConfig`, `hasAccess` |
| API 404 | Service path, backend controller prefix, singular/plural route, base URL |
| Stale UI | Query key and mutation invalidation/refetch |
| Upload failure | `FormData`, file field, multipart headers, backend limits |
| Date failure | Day.js conversion/timezone/backend format |
| Missing runbook action | Status, simulation flag, active/pause flag, `useRunbookActions` |
| Wrong notification count | Sync provider, popup store, sync endpoint |

### Change impact

| Change | Review |
|---|---|
| New page | Routes, router, route permissions, menu, page folder |
| New role | Roles, permissions, redirects, ProtectedRoute, menu, backend contract |
| New API | Service, hook, payload/response shape, invalidation, loading/error UI |
| New runbook status/action | Constants, cards, header action policy, modals, filters |
| New task field | Store types, forms, FormData, task display, backend DTO |
| Notification change | Service, hook/provider, drawer/popup, unread count, sound |
| Auth change | AuthStore, Axios interceptor, ProtectedRoute, session dialogue |
| Styling change | Theme, CSS, responsive breakpoints, shared components |

---

## 15. KT and QA checklists

### Developer checklist

- [ ] Identify the page, component, hook, store, service, and backend endpoint involved.
- [ ] Register routes and role access consistently.
- [ ] Keep raw API calls inside services.
- [ ] Invalidate/refetch the correct query after mutations.
- [ ] Preserve token refresh/logout behavior.
- [ ] Handle loading, empty, success, validation, 401, 403, 404, and server-error states.
- [ ] Test desktop/tablet/mobile layouts.
- [ ] Inspect multipart requests in the browser network tab.
- [ ] Test every runbook status action and confirmation modal.
- [ ] Test operator block/restart/complete and gate feedback.
- [ ] Test simulation separately from live execution.
- [ ] Run `npm run build` and `npm run lint`.

### QA checklist

- [ ] Login, logout, refresh, expiry, and temporary password.
- [ ] Role-based routes and sidebar visibility.
- [ ] Company/user onboarding.
- [ ] Runbook create/filter/details/edit/delete.
- [ ] Stage/task/gate CRUD, assignment, dependencies, and files.
- [ ] Publish, back-to-draft, schedule, simulate, stop, run, pause/resume, abort.
- [ ] My Tasks and individual task/gate feedback.
- [ ] Notifications and unread badge.
- [ ] AI chat and AI-generated runbook rendering.
- [ ] Nested-route refresh and responsive layouts.

### Final handoff summary

The frontend is a role-aware React application with protected routes, a shared shell, Axios authentication, React Query server state, and focused Zustand stores. The central workflow is: create a draft runbook, build stages/tasks/gates, publish, schedule or simulate, execute live work, monitor progress, and reuse completed procedures as templates. Changes to this workflow must be reviewed across routes, action visibility, forms, API payloads, query invalidation, stores, and backend status transitions.

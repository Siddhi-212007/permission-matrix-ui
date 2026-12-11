# Implementation notes

## Approach
The interface is a simulated role-based access-control (RBAC) dashboard. All data is local mock data; no real service or company system is connected.

## Component design
`PermissionMatrix` is a reusable presentational component. It receives typed role data, permission groups, the selected role ID, a toggle callback and an optional disabled flag. State is owned by `App.tsx`, keeping the matrix reusable and easy to test with another dataset.

## State and interactions
- `roles`: current editable permissions.
- `savedRoles`: last locally saved snapshot.
- `selectedRoleId`: currently selected role.
- `dataset`: active mock dataset.
- `status`: idle, loading or error.
- `notice`: accessible feedback message.
- `changedCount`: derived by comparing current roles with saved roles.

Save is intentionally simulated with a short delay. Reset restores the last saved snapshot. The dataset selector replaces the mock data and demonstrates reuse with a second dataset.

## Accessibility and responsive behaviour
- Semantic buttons, navigation, table headers and labels.
- Native checkbox inputs exposed as switches with descriptive accessible names.
- Visible keyboard focus styles.
- Status and error feedback use ARIA live-region roles.
- Responsive sidebar/content layout and horizontally scrollable table on small screens.

## Suggested test coverage
Follow the manual checklist in README.md. The production build command runs TypeScript checks before bundling.

## Known scope limits
This is a frontend prototype only. Save does not persist to a server or database, and the displayed role permissions do not control actual application access.

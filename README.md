# AccessHub — Permission Matrix UI

A standalone React + TypeScript prototype for managing mock role permissions.

## Requirements
- Node.js 18+ (recommended)
- npm
- Git (for submission)

## Run locally
1. Extract the ZIP.
2. Open the extracted `permission-matrix-ui` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build check
```bash
npm run build
```

## Features
- Four selectable roles in the Northstar Studio dataset.
- Permission toggles for View, Create, Edit, Delete and Export.
- Unsaved-change counter, save simulation and reset.
- Second dataset to demonstrate component reuse.
- Loading, empty and error states.
- CSV export.
- Responsive layout and keyboard-accessible native checkbox switches.
- No real API, database or company integration.

## Reusable component API
`src/components/PermissionMatrix.tsx` exports `PermissionMatrix`.

Required props:
- `roles: Role[]`
- `groups: PermissionGroup[]`
- `selectedRoleId: string`
- `onToggle: (roleId: string, permission: PermissionKey) => void`

Optional prop:
- `disabled?: boolean` (defaults to `false`)

Example:
```tsx
<PermissionMatrix
  roles={roles}
  groups={permissionGroups}
  selectedRoleId="admin"
  onToggle={(roleId, permission) => {
    // Update the selected role's permission in the parent.
  }}
/>
```

## Project structure
```text
src/
  components/PermissionMatrix.tsx
  App.tsx
  data.ts
  types.ts
  main.tsx
  styles.css
```

## Manual test checklist
- [ ] Switch between all roles.
- [ ] Toggle a permission and verify the pending count changes.
- [ ] Save changes and verify the pending count returns to zero.
- [ ] Make a change and press Reset.
- [ ] Change the dataset and verify the roles and permissions update.
- [ ] Use Simulate loading, Simulate error, Try again and Clear state.
- [ ] Export CSV.
- [ ] Resize browser to mobile width.
- [ ] Run `npm run build` and confirm no TypeScript/build errors.

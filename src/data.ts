import type { PermissionGroup, Role } from "./types";

export const permissionGroups: PermissionGroup[] = [
  {
    title: "Workspace",
    description: "Access to general workspace information.",
    permissions: [
      { key: "view", label: "View", hint: "See workspace content" },
      { key: "create", label: "Create", hint: "Add new workspace content" },
      { key: "edit", label: "Edit", hint: "Modify existing content" },
      { key: "delete", label: "Delete", hint: "Remove workspace content" },
    ],
  },
  {
    title: "Reports & data",
    description: "Manage reports and data exports.",
    permissions: [
      { key: "export", label: "Export", hint: "Download reports and data" },
    ],
  },
];

export const primaryRoles: Role[] = [
  {
    id: "admin", name: "Administrator", description: "Full workspace control",
    initials: "AD", color: "purple",
    permissions: { view: true, create: true, edit: true, delete: true, export: true },
  },
  {
    id: "manager", name: "Manager", description: "Manage daily team activity",
    initials: "MG", color: "blue",
    permissions: { view: true, create: true, edit: true, delete: false, export: true },
  },
  {
    id: "editor", name: "Editor", description: "Create and update content",
    initials: "ED", color: "green",
    permissions: { view: true, create: true, edit: true, delete: false, export: false },
  },
  {
    id: "viewer", name: "Viewer", description: "Read-only workspace access",
    initials: "VW", color: "orange",
    permissions: { view: true, create: false, edit: false, delete: false, export: false },
  },
];

// A second dataset proves that the reusable matrix works with different input data.
export const alternateRoles: Role[] = [
  {
    id: "owner", name: "Project owner", description: "Full project access",
    initials: "PO", color: "purple",
    permissions: { view: true, create: true, edit: true, delete: true, export: true },
  },
  {
    id: "contributor", name: "Contributor", description: "Can contribute to projects",
    initials: "CT", color: "blue",
    permissions: { view: true, create: true, edit: false, delete: false, export: false },
  },
  {
    id: "guest", name: "Guest", description: "Limited read access",
    initials: "GS", color: "orange",
    permissions: { view: true, create: false, edit: false, delete: false, export: false },
  },
];

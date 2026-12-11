export type PermissionKey = "view" | "create" | "edit" | "delete" | "export";

export type Role = {
  id: string;
  name: string;
  description: string;
  initials: string;
  color: "purple" | "blue" | "green" | "orange";
  permissions: Record<PermissionKey, boolean>;
};

export type PermissionGroup = {
  title: string;
  description: string;
  permissions: { key: PermissionKey; label: string; hint: string }[];
};

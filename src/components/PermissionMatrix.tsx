import type { PermissionGroup, PermissionKey, Role } from "../types";

type PermissionMatrixProps = {
  roles: Role[];
  groups: PermissionGroup[];
  selectedRoleId: string;
  onToggle: (roleId: string, permission: PermissionKey) => void;
  disabled?: boolean;
};

/**
 * Reusable permission matrix.
 * Required inputs: roles, groups, selectedRoleId and onToggle.
 * Optional input: disabled (defaults to false).
 */
export function PermissionMatrix({
  roles,
  groups,
  selectedRoleId,
  onToggle,
  disabled = false,
}: PermissionMatrixProps) {
  const selectedRole = roles.find((role) => role.id === selectedRoleId);

  if (roles.length === 0) {
    return (
      <div className="empty-state" role="status">
        <span className="empty-icon">◎</span>
        <h3>No roles available</h3>
        <p>Add a role to start managing permissions.</p>
      </div>
    );
  }

  if (!selectedRole) {
    return (
      <div className="empty-state" role="alert">
        <span className="empty-icon">!</span>
        <h3>Role not found</h3>
        <p>Please select an available role.</p>
      </div>
    );
  }

  return (
    <div className="matrix-wrap">
      <div className="matrix-intro">
        <div>
          <h2>Permission settings</h2>
          <p>Choose what this role can access in your workspace.</p>
        </div>
        <span className="role-pill">{selectedRole.name}</span>
      </div>

      <div className="table-scroll">
        <table className="permission-table">
          <thead>
            <tr>
              <th scope="col" className="resource-heading">RESOURCE / ACTION</th>
              {groups.flatMap((group) => group.permissions).map((permission) => (
                <th scope="col" key={permission.key}>{permission.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {groups.map((group) => (
              <tr className="group-row" key={group.title}>
                <th scope="rowgroup" colSpan={groups.reduce((count, item) => count + item.permissions.length, 1) + 1}>
                  <span>{group.title}</span>
                  <small>{group.description}</small>
                </th>
              </tr>
            ))}
            <tr>
              <th scope="row" className="resource-cell">
                <strong>Workspace content</strong>
                <small>Main workspace resources</small>
              </th>
              {groups.flatMap((group) => group.permissions).map((permission) => {
                const checked = selectedRole.permissions[permission.key];
                return (
                  <td key={permission.key}>
                    <label className="switch-label" title={permission.hint}>
                      <input
                        type="checkbox"
                        role="switch"
                        aria-label={`${permission.label} permission for ${selectedRole.name}`}
                        checked={checked}
                        disabled={disabled}
                        onChange={() => onToggle(selectedRole.id, permission.key)}
                      />
                      <span className="switch-track" aria-hidden="true"><span /></span>
                    </label>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="table-note"><span className="dot" /> Changes are local to this demo until you save them.</p>
    </div>
  );
}

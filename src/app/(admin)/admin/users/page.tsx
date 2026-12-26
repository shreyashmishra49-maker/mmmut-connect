import { ROLE_LABELS, USER_ROLES } from "@/lib/auth/roles";
import { listAllProfiles } from "@/features/admin/queries";
import { updateUserRoleAction } from "@/features/admin/actions";

export const metadata = {
  title: "Users & Roles",
};

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const { items, error } = await listAllProfiles();

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-xl font-semibold text-slate-900">
          Users &amp; Roles
        </h1>
        <p className="text-xs text-slate-500">
          Every role or verification update is written to{" "}
          <code className="font-mono">audit_logs</code>.
        </p>
      </header>

      {error ? (
        <p className="rounded-xl border border-red-200 bg-red-50 p-4 text-xs text-red-700">
          Could not load profiles: {error}
        </p>
      ) : null}

      {items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No user profiles found yet.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="px-4 py-3">Profile UUID</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Verified</th>
                <th className="px-4 py-3">Update</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {items.map((profile) => (
                <tr key={profile.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">
                      {profile.full_name || "Unnamed"}
                    </p>
                    <p className="text-slate-500">{profile.email}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-[11px] text-slate-500">
                    {profile.id}
                  </td>
                  <td className="px-4 py-3" colSpan={3}>
                    <form
                      action={updateUserRoleAction}
                      className="flex items-center gap-3"
                    >
                      <input type="hidden" name="userId" value={profile.id} />
                      <select
                        name="role"
                        defaultValue={profile.role}
                        aria-label={`Role for ${profile.email}`}
                        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
                      >
                        {USER_ROLES.map((r) => (
                          <option key={r} value={r}>
                            {ROLE_LABELS[r]}
                          </option>
                        ))}
                      </select>
                      <select
                        name="isVerified"
                        defaultValue={profile.is_verified ? "true" : "false"}
                        aria-label={`Verification for ${profile.email}`}
                        className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs"
                      >
                        <option value="false">Unverified</option>
                        <option value="true">Verified</option>
                      </select>
                      <button
                        type="submit"
                        className="rounded-md bg-[#2563eb] px-3 py-1 text-xs font-semibold text-white hover:bg-[#1d4ed8]"
                      >
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

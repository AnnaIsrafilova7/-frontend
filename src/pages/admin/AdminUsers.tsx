import { useState } from "react";
import { useDeleteUserMutation, useGetUsersQuery, useUpdateUserRoleMutation } from "@/api/usersApi";
import { useAppSelector } from "@/app/hooks";
import type { Role } from "@/types";
import { btnDanger, getErrorMessage } from "@/lib/utils";

export default function AdminUsers() {
  const me = useAppSelector((s) => s.auth.user);
  const { data = [], isLoading } = useGetUsersQuery();
  const [updateRole] = useUpdateUserRoleMutation();
  const [remove] = useDeleteUserMutation();
  const [error, setError] = useState("");

  const changeRole = async (id: string, role: Role) => {
    setError("");
    try {
      await updateRole({ id, role }).unwrap();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("İstifadəçi silinsin?")) return;
    setError("");
    try {
      await remove(id).unwrap();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div>
      <h1 className="font-serif text-3xl font-semibold">Users</h1>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
      <div className="mt-6 overflow-x-auto rounded-2xl bg-white shadow-md">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-forest/10 text-forest/70">
            <tr><th className="p-3">Ad</th><th className="p-3">Email</th><th className="p-3">Rol</th><th className="p-3" /></tr>
          </thead>
          <tbody>
            {isLoading && <tr><td className="p-3" colSpan={4}>Yüklənir...</td></tr>}
            {data.map((u) => (
              <tr key={u.id} className="border-b border-forest/5">
                <td className="p-3 font-medium">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">
                  <select
                    value={u.role}
                    disabled={u.id === me?.id}
                    onChange={(e) => changeRole(u.id, e.target.value as Role)}
                    className="rounded-lg border border-forest/20 px-2 py-1"
                  >
                    <option value="user">user</option>
                    <option value="admin">admin</option>
                  </select>
                </td>
                <td className="p-3">
                  {u.id !== me?.id && <button onClick={() => handleDelete(u.id)} className={btnDanger}>Sil</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

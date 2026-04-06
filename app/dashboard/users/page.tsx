"use client";

import { useState } from "react";
import { users as initialUsers } from "@/data/mockData";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function UsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // 👉 Delete User
  const deleteUser = (id: string) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  // 👉 Open Edit Modal
  const openEdit = (user: any) => {
    setSelectedUser(user);
    setName(user.name);
    setEmail(user.email);
    setOpen(true);
  };

  // 👉 Update User
  const updateUser = () => {
    const updated = users.map((u) =>
      u.id === selectedUser.id ? { ...u, name, email } : u
    );

    setUsers(updated);
    setOpen(false);
  };

  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Users</h1>

      {/* TABLE */}
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>{user.id}</TableCell>
              <TableCell>{user.name}</TableCell>
              <TableCell>{user.email}</TableCell>

              <TableCell>
                <span
                  className={`px-2 py-1 rounded text-white text-sm ${
                    user.role === "admin"
                      ? "bg-blue-500"
                      : "bg-gray-500"
                  }`}
                >
                  {user.role}
                </span>
              </TableCell>

              <TableCell>
                <span
                  className={`px-2 py-1 rounded text-white text-sm ${
                    user.status === "active"
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {user.status}
                </span>
              </TableCell>

              {/* ACTIONS */}
              <TableCell className="space-x-2">
                <Button size="sm" onClick={() => openEdit(user)}>
                  Edit
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => deleteUser(user.id)}
                >
                  Delete
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {/* EDIT MODAL */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit User</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <Input
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <Button onClick={updateUser}>Save Changes</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
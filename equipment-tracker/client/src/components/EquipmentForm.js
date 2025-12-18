import { useState, useEffect } from "react";

export default function EquipmentForm({ onSubmit, editing }) {
  const [form, setForm] = useState({
    name: "",
    type: "Machine",
    status: "Active",
    lastCleaned: ""
  });

  useEffect(() => {
    if (editing) setForm(editing);
  }, [editing]);

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.name) return alert("Name required");
    onSubmit(form);
    setForm({ name: "", type: "Machine", status: "Active", lastCleaned: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={form.name}
        onChange={e => setForm({ ...form, name: e.target.value })} />

      <select value={form.type}
        onChange={e => setForm({ ...form, type: e.target.value })}>
        <option>Machine</option>
        <option>Vessel</option>
        <option>Tank</option>
        <option>Mixer</option>
      </select>

      <select value={form.status}
        onChange={e => setForm({ ...form, status: e.target.value })}>
        <option>Active</option>
        <option>Inactive</option>
        <option>Under Maintenance</option>
      </select>

      <input type="date" value={form.lastCleaned}
        onChange={e => setForm({ ...form, lastCleaned: e.target.value })} />

      <button type="submit">{editing ? "Update" : "Add"}</button>
    </form>
  );
}

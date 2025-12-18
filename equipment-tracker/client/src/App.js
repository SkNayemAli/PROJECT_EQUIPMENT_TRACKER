import { useEffect, useState } from "react";
import EquipmentForm from "./components/EquipmentForm";
import EquipmentTable from "./components/EquipmentTable";
import "./App.css";
import {
  getEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment
} from "./services/api";

function App() {
  const [equipment, setEquipment] = useState([]);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const load = async () => {
      const data = await getEquipment();
      setEquipment(data);
    };
    load();
  }, []);

  const handleSubmit = async (data) => {
    if (editing) {
      await updateEquipment(editing.id, data);
      setEditing(null);
    } else {
      await addEquipment(data);
    }

    const updated = await getEquipment();
    setEquipment(updated);
  };

  const handleDelete = async (id) => {
    await deleteEquipment(id);
    const updated = await getEquipment();
    setEquipment(updated);
  };

  return (
  <div className="container">
    <div className="header-box">
      EQUIPMENT TRACKER
    </div>

    <div className="made-by">___Developed by Nayem!!</div>

    <div className="form-box">
      <EquipmentForm onSubmit={handleSubmit} editing={editing} />
    </div>

    <EquipmentTable
      equipment={equipment}
      onEdit={setEditing}
      onDelete={handleDelete}
    />
  </div>
);

}

export default App;

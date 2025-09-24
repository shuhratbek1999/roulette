import React, { useState } from "react";
import { Button, Card } from "antd";
import RoomsTable from "./components/RoomsTable";
import RoomFormModal from "./components/RoomFormModal";
import FilterBar from "./components/FilterBar";
import { PlusOutlined } from "@ant-design/icons";
import "./index.style.scss";

// Demo data
const initialRooms = [
  { id: 1, name: "Зал №1", capacity: 100, building: "Building A" },
  { id: 2, name: "Зал №2", capacity: 50, building: "Building B" },
  { id: 3, name: "Зал №3", capacity: 200, building: "Building A" },
];

export default function Rooms() {
  const [rooms, setRooms] = useState(initialRooms);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingRoom, setEditingRoom] = useState(null);

  const handleAdd = () => {
    setEditingRoom(null);
    setModalVisible(true);
  };

  const handleEdit = (room) => {
    setEditingRoom(room);
    setModalVisible(true);
  };

  const handleDelete = (id) => {
    setRooms(rooms.filter((r) => r.id !== id));
  };

  const handleSubmit = (values) => {
    if (editingRoom) {
      setRooms(
        rooms.map((r) =>
          r.id === editingRoom.id ? { ...r, ...values } : r
        )
      );
    } else {
      const newRoom = { id: Date.now(), ...values };
      setRooms([...rooms, newRoom]);
    }
    setModalVisible(false);
  };

  const handleSearch = (filters) => {
    let filtered = initialRooms;
    if (filters.name) {
      filtered = filtered.filter((r) =>
        r.name.toLowerCase().includes(filters.name.toLowerCase())
      );
    }
    if (filters.building) {
      filtered = filtered.filter((r) => r.building === filters.building);
    }
    setRooms(filtered);
  };

  const handleReset = () => {
    setRooms(initialRooms);
  };

  return (
    <div className="p-4">
      <Card
        title="Управление залами"
        extra={
          <Button type="primary" onClick={handleAdd}>
            <PlusOutlined /> Добавить зал
          </Button>
        }
      >
        <FilterBar onSearch={handleSearch} onReset={handleReset} />
        <RoomsTable data={rooms} onEdit={handleEdit} onDelete={handleDelete} />
      </Card>

      <RoomFormModal
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        onSubmit={handleSubmit}
        initialValues={editingRoom}
      />
    </div>
  );
}

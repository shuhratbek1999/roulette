import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import CardList from "./components/CardsList";
import { useNavigate, useLocation } from "react-router-dom";

const Rooms = () => {
  const [halls, setHalls] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (location.state?.newHall) {
      const { newHall, isEditing } = location.state;

      setHalls((prev) => {
        if (isEditing) {
          return prev.map((h) => (h.id === newHall.id ? newHall : h));
        } else {
          const exists = prev.some((h) => h.id === newHall.id);
          return exists ? prev : [...prev, newHall];
        }
      });

      navigate("/main/rooms", { replace: true });
    }
  }, [location.state, navigate]);

  const handleDelete = (id) => {
    setHalls((prev) => prev.filter((h) => h.id !== id));
    message.success("Hall successfully deleted!");
  };

  return (
    <div>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
        title="List of Halls"
        extra={
          <Button type="primary" onClick={() => navigate("/main/rooms/form")}>
            Add New Hall
          </Button>
        }
      >
        <CardList
          halls={halls}
          onEdit={(hall) =>
            navigate(`/main/rooms/edit/${hall.id}`, { state: hall })
          }
          onDelete={handleDelete}
        />
      </Card>
    </div>
  );
};

export default Rooms;

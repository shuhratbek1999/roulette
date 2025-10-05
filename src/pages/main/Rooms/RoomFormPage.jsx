import React from "react";
import { Card, Button } from "antd";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import RoomForm from "./components/RoomForm";

const RoomFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state: editingHall } = useLocation(); 

  const handleSave = (newHall, isEditing) => {
    navigate("/main/rooms", { state: { newHall, isEditing } });
  };

  return (
    <Card
      title={id ? "Edit Hall" : "Add a New Hall"}
      extra={<Button onClick={() => navigate("/main/rooms")}>Back</Button>}
    >
      <RoomForm
        onSave={handleSave}
        editingHall={editingHall} 
        onCancelEdit={() => navigate("/main/rooms")}
      />
    </Card>
  );
};

export default RoomFormPage;

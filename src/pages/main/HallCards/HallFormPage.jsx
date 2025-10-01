import React from "react";
import { Card, Button } from "antd";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import HallForm from "./components/HallForm";

const HallFormPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state: editingHall } = useLocation(); // ✅ editingBlog emas, editingHall bo‘lishi kerak

  const handleSave = (newHall, isEditing) => {
    navigate("/main/hall", { state: { newHall, isEditing } });
  };

  return (
    <Card
      title={id ? "Edit Hall" : "Add a New Hall"}
      extra={<Button onClick={() => navigate("/main/hall")}>Back</Button>}
    >
      <HallForm
        onSave={handleSave}
        editingHall={editingHall} 
        onCancelEdit={() => navigate("/main/hall")}
      />
    </Card>
  );
};

export default HallFormPage;

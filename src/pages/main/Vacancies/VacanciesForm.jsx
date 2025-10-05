import React from "react";
import { Card, Button } from "antd";
import FormWrap from "./components/FormWrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const VacanciesFormPage = ({ vacancies, setvacancies }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state: editingBlog } = useLocation();

  const handleSave = (newBlog, isEditing) => {
    navigate("/main/vacancies", { state: { newBlog, isEditing } });
  };

  return (
    <Card
      title={id ? "Edit Blog" : "Add a New Blog"}
      extra={<Button onClick={() => navigate("/main/vacancies")}>Back</Button>}
    >
      <FormWrap
        onSave={handleSave}
        editingBlog={editingBlog}
        onCancelEdit={() => navigate("/main/vacancies")}
      />
    </Card>
  );
};


export default VacanciesFormPage;

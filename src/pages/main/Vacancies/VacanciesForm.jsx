import React from "react";
import { Card, Button } from "antd";
import FormWrap from "./components/FormWrap";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const VacanciesFormPage = ({ vacancies, setvacancies, refetch }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state: editingVacancy } = useLocation();

  const handleSave = (newVacancy, isEditing) => {
    refetch?.();
    navigate("/main/vacancies", { state: { newVacancy, isEditing } });
  };

  return (
    <Card
      title={id ? "Edit Vacancy" : "Add a New Vacancy"}
      extra={<Button onClick={() => navigate("/main/vacancies")}>Back</Button>}
    >
      <FormWrap
        onSave={handleSave}
        editingVacancy={editingVacancy}
        onCancelEdit={() => navigate("/main/vacancies")}
      />
    </Card>
  );
};


export default VacanciesFormPage;

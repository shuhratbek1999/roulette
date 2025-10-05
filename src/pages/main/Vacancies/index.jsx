import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import VacanciesList from "./components/TableList";
import { useNavigate, useLocation } from "react-router-dom";

const VacanciesPage = () => {
  const [vacancies, setVacancies] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.state?.newVacancies) {
      const { newVacancies, isEditing } = location.state;

      setVacancies((prev) => {
        if (isEditing) {
          return prev.map((b) => (b.id === newVacancies.id ? newVacancies : b));
        } else {
          const exists = prev.some((b) => b.id === newVacancies.id);
          return exists ? prev : [...prev, newVacancies];
        }
      });

      navigate("/main/vacancies", { replace: true });
    }
  }, [location.state, navigate]);

  const handleDelete = (id) => {
    setVacancies((prev) => prev.filter((b) => b.id !== id));
    message.success("Vacancies successfully deleted!");
  };

  return (
    <div>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
        title="List of vacancies"
        extra={
          <Button
            type="primary"
            onClick={() => navigate("/main/vacancies/form")}
          >
            Add New Vacancies
          </Button>
        }
      >
        <VacanciesList
          vacancies={vacancies}
          onEdit={(vacancies) =>
            navigate(`/main/vacancies/edit/${vacancies.id}`, {
              state: vacancies,
            })
          }
          onDelete={handleDelete}
        />
      </Card>
    </div>
  );
};

export default VacanciesPage;

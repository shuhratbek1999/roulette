import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import VacanciesList from "./components/TableList";
import { useNavigate, useLocation } from "react-router-dom";
import Get from "../../../hooks/modules/getModule";

const VacanciesPage = () => {
  const [vacancies, setVacancies] = useState([]);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setVacancies(vacancies.filter((u) => u.id !== id));
    message.success("Deleted successfully");
    refetch?.();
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
        <Get name="vacancies" url="/vacancies" dataKey="result">
          {({ items = [], isDataLoading, isDataEmpty, refetch }) => (
            <VacanciesList
              vacancies={items}
              onEdit={
                (vacancy) =>
                  navigate(`/main/vacancies/edit/${vacancy.id}`, {
                    state: vacancy,
                  }) 
              }
              onDelete={(id) => {
                message.success("Deleted successfully");
                refetch?.();
              }}
              refetch={refetch}
            />
          )}
        </Get>
      </Card>
    </div>
  );
};

export default VacanciesPage;

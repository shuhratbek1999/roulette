import React, { useState } from "react";
import { Button, Row, Col, Card } from "antd";
import { useNavigate } from "react-router-dom";
import TableList from "./components/TableList";

const PartnersPage = () => {
  const [partners, setPartners] = useState([]);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setPartners(partners.filter((u) => u.id !== id));
  };

  return (
    <Card
      style={{
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "10px",
      }}
    >
      <Row justify="space-between" style={{ marginBottom: 16 }}>
        <Col>
          <h2>Partners List</h2>
        </Col>
        <Col>
          <Button type="primary" onClick={() => navigate("/main/partners/form")}>
            Add Partner
          </Button>
        </Col>
      </Row>

      <TableList
        partners={partners}
        onEdit={(partners) =>
          navigate(`/main/partners/${partners.id}/edit`, { state: partner })
        }
        onDelete={handleDelete}
      />
    </Card>
  );
};

export default PartnersPage;
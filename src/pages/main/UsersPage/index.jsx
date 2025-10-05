import React, { useState } from "react";
import { Button, Row, Col, Card } from "antd";
import { useNavigate } from "react-router-dom";
import TableList from "./components/TableList";

const UserPage = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const handleDelete = (id) => {
    setUsers(users.filter((u) => u.id !== id));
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
          <h2>User List</h2>
        </Col>
        <Col>
          <Button type="primary" onClick={() => navigate("/main/users/form")}>
            Add User
          </Button>
        </Col>
      </Row>

      <TableList
        users={users}
        onEdit={(user) =>
          navigate(`/main/users/${user.id}/edit`, { state: user })
        }
        onDelete={handleDelete}
      />
    </Card>
  );
};

export default UserPage;

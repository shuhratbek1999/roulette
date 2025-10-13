import React, { useState } from "react";
import { Button, Row, Col, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";
import { usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";

const RoomTypePage = () => {
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const { mutate, isPending } = usePost();
  const queryClient = useQueryClient();

  // Modal send
  const handleSubmit = ({ name }) => {
    if (!name?.trim()) return message.warning("Please enter a name");
    const isEdit = Boolean(editingItem);

    mutate(
      {
        url: isEdit ? `/room-types/${editingItem.id}` : "/room-types",
        method: isEdit ? "PUT" : "POST",
        data: { name },
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Room types updated!" : "Room types added!");
          queryClient.invalidateQueries(["room-types"]);
          setOpen(false);
          setEditingItem(null);
        },
        onError: (err) => {
          console.error(err);
          message.error(err?.response?.data?.message || "Operation failed");
        },
      }
    );
  };

  return (
    <Card
      style={{
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: 10,
      }}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
        <Col>
          <h2 style={{ marginBottom: 0 }}>Room types</h2>
        </Col>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => {
              setEditingItem(null);
              setOpen(true);
            }}
          >
            Add Room types
          </Button>
        </Col>
      </Row>

      <TableList
        onEdit={(record) => {
          setEditingItem(record);
          setOpen(true);
        }}
      />

      <ModalForm
        open={open}
        onCancel={() => {
          setOpen(false);
          setEditingItem(null);
        }}
        onSubmit={handleSubmit}
        loading={isPending}
        editData={editingItem}
      />
    </Card>
  );
};

export default RoomTypePage;
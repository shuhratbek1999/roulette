import React, { useState } from "react";
import { Button, Row, Col, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";
import { usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";

const CasesPage = () => {
  const [open, setOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const { mutate, isPending } = usePost();
  const queryClient = useQueryClient();

  // YouTube link validation
  const isValidYouTubeLink = (link) => {
    if (!link) return false;
    return (
      link.includes("youtube.com/watch?v=") ||
      link.includes("youtu.be/") ||
      link.includes("youtube.com/embed/")
    );
  };

  // Modal send
  const handleSubmit = ({ title, youtube_link }) => {
    if (!title?.trim()) return message.warning("Please enter a title");
    if (!youtube_link?.trim())
      return message.warning("Please enter a YouTube link");
    if (!isValidYouTubeLink(youtube_link))
      return message.error("Invalid YouTube link!");

    const isEdit = Boolean(editingItem);

    mutate(
      {
        url: isEdit ? `/cases/${editingItem.id}` : "/cases",
        method: isEdit ? "PATCH" : "POST",
        data: { title, youtube_link },
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Cases updated!" : "Cases added!");
          queryClient.invalidateQueries(["cases"]);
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
          <h2 style={{ marginBottom: 0 }}>Cases</h2>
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
            Add cases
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

export default CasesPage;
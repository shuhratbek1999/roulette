import React, { useState } from "react";
import { Button, Row, Col, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";
import { usePost } from "../../../hooks";
import { useQueryClient } from "@tanstack/react-query";

const ReviewPage = () => {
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
      link.includes("youtube.com/embed/") ||
      link.includes("youtube.com/shorts/") 
    );
  };

  // Modal send
  const handleSubmit = (link) => {
    if (!link?.trim()) {
      return message.warning("Please enter a YouTube link");
    }

    if (!isValidYouTubeLink(link)) {
      return message.error("Invalid YouTube link! Must be from YouTube.");
    }

    const isEdit = Boolean(editingItem);

    mutate(
      {
        url: isEdit ? `/reviews/${editingItem.id}` : "/reviews",
        method: isEdit ? "PUT" : "POST",
        data: { youtube_link: link },
      },
      {
        onSuccess: () => {
          message.success(isEdit ? "Review updated!" : "Review added!");
          queryClient.invalidateQueries(["reviews"]);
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
          <h2 style={{ marginBottom: 0 }}>Reviews</h2>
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
            Add review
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

export default ReviewPage;

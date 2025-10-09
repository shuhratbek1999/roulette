import React, { useState } from "react";
import { Button, Row, Col, Card, message } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { usePost } from "../../../hooks";
import TableList from "./components/TableList";
import ModalForm from "./components/ModalForm";

const ReviewPage = () => {
  const [open, setOpen] = useState(false);
  const { mutate, isPending } = usePost();

  // Modal ichidan yuboriladigan funksiya
  const handleSubmit = (link) => {
    if (!link?.trim()) {
      message.warning("Please enter a YouTube link");
      return;
    }

    mutate(
      { url: "/reviews", method: "POST", data: { youtube_link: link } },
      {
        onSuccess: () => {
          message.success("Review added successfully");
          setOpen(false);
        },
        onError: (err) => {
          message.error(err?.response?.data?.message || "Failed to add review");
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
            onClick={() => setOpen(true)}
          >
            Add review
          </Button>
        </Col>
      </Row>

      <TableList />

      {/* Modal form */}
      <ModalForm
        open={open}
        onCancel={() => setOpen(false)}
        onSubmit={handleSubmit}
        loading={isPending}
      />
    </Card>
  );
};

export default ReviewPage;

import React from "react";
import { Popconfirm, Button, message } from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import { api } from "../services/api";

const DeleteArr = ({ id, ids = [], url, refetch, title = "Delete" }) => {
  const handleDelete = async () => {
    try {
      const payload = ids.length ? ids : [id];
      await api.delete(`${url}/${JSON.stringify(payload)}`, {
        // params: { ids: payload.join(",") }, 
      });
      message.success("O‘chirildi!");
      refetch?.();
    } catch (err) {
      console.error("Delete error:", err);
      message.error("O‘chirishda xatolik!");
    }
  };

  return (
    <Popconfirm
      title={`${title} confirmation`}
      description="Rostdan o‘chirmoqchimisiz?"
      onConfirm={handleDelete}
      okText="Yes"
      cancelText="No"
    >
      <Button type="link" danger icon={<DeleteOutlined />} />
    </Popconfirm>
  );
};

export default DeleteArr;

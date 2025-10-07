import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Space, Tag } from "antd";
import { usePost } from "../hooks";
import { api } from "../services";

export default function Delete({
  id,
  title,
  url,
  refetch = undefined,
}) {
  return (
    <Popconfirm
      title={title || "Do you really want to delete this user?"}
      okText="Yes"
      cancelText="No"
      onConfirm={async () => {
        const res = await api.delete(`${url}/${id}`);
        refetch?.();
        return res.data;
      }}
    >
      <Button danger type="link" icon={<DeleteOutlined />} />
    </Popconfirm>
  );
}

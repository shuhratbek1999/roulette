import React, { useState } from "react";
import { Table, Button, Input, Space, message, Popconfirm, Typography } from "antd";
import { YoutubeOutlined, EditOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";

const { Text } = Typography;

const ReviewPage = () => {
  const [link, setLink] = useState("");
  const [data, setData] = useState([]);
  const [editingKey, setEditingKey] = useState(null);

  // YouTube linkni iframe formatiga o‘tkazuvchi funksiya
  const normalizeYouTubeLink = (url) => {
    // Agar iframe html berilgan bo‘lsa, src ichidan olib tashlaymiz
    const iframeMatch = url.match(/src="([^"]+)"/);
    if (iframeMatch) return iframeMatch[1];

    // Agar oddiy youtube link bo‘lsa
    const watchMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})(?:\?|&|$)/);
    if (watchMatch) {
      return `https://www.youtube.com/embed/${watchMatch[1]}`;
    }

    return null;
  };

  const handleAdd = () => {
    if (!link.trim()) {
      message.error("Enter a YouTube link!");
      return;
    }

    const embedLink = normalizeYouTubeLink(link);
    if (!embedLink) {
      message.error("Invalid YouTube link!");
      return;
    }

    if (editingKey) {
      setData((prev) =>
        prev.map((item) => (item.key === editingKey ? { ...item, youtube: embedLink, raw: link } : item))
      );
      setEditingKey(null);
      message.success("Link updated!");
    } else {
      setData((prev) => [...prev, { key: Date.now(), youtube: embedLink, raw: link }]);
      message.success("Link added!");
    }
    setLink("");
  };

  const handleEdit = (record) => {
    setLink(record.raw || record.youtube);
    setEditingKey(record.key);
  };

  const handleDelete = (key) => {
    setData((prev) => prev.filter((item) => item.key !== key));
    message.success("Link removed!");
  };

  return (
    <div style={{ padding: 24 }}>
      <Space style={{ justifyContent: "space-between", width: "100%" }}>
        <h2 style={{ marginBottom: 16 }}>Review Management</h2>

        <Space style={{ marginBottom: 20 }}>
          <Input
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="Paste YouTube link or iframe..."
            prefix={<YoutubeOutlined style={{ color: "#ff4d4f" }} />}
            style={{ width: 400 }}
          />
          <Button
            type="primary"
            icon={editingKey ? <EditOutlined /> : <PlusOutlined />}
            onClick={handleAdd}
          >
            {editingKey ? "Save" : "Add"}
          </Button>
        </Space>
      </Space>

      <Table
        dataSource={data}
        bordered
        pagination={{ pageSize: 10 }}
        style={{
          borderRadius: 12,
          overflow: "hidden",
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
        }}
      >
        <Table.Column
          title="№"
          key="index"
          render={(_, __, index) => index + 1}
        />
        <Table.Column
          title="YouTube Link"
          dataIndex="raw"
          key="youtube"
          ellipsis
          render={(text) => (
            <a
              href={text}
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#ff4d4f" }}
            >
              <YoutubeOutlined style={{ marginRight: 6 }} />
              <Text ellipsis style={{ maxWidth: 200 }}>
                {text}
              </Text>
            </a>
          )}
        />
        <Table.Column
          title="Actions"
          key="actions"
          render={(_, record) => (
            <Space>
              <Button type="link" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
                Edit
              </Button>
              <Popconfirm
                title="Should this link be deleted?"
                okText="Yes"
                cancelText="No"
                onConfirm={() => handleDelete(record.key)}
              >
                <Button danger type="link" icon={<DeleteOutlined />}>
                  Delete
                </Button>
              </Popconfirm>
            </Space>
          )}
        />
      </Table>
    </div>
  );
};

export default ReviewPage;

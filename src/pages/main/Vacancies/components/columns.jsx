import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Space, Button, Image, Tag } from "antd";

const getTableColumns = ({ onEdit, onDelete }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
  },
  {
    title: "Image",
    dataIndex: "image",
    key: "image",
    render: (url) =>
      url ? <Image src={url} alt="vacancy" width={60} /> : "-",
  },
  {
    title: "Title (UZ)",
    dataIndex: ["title", "uz"],
    key: "title_uz",
  },
  {
    title: "Title (RU)",
    dataIndex: ["title", "ru"],
    key: "title_ru",
  },
  {
    title: "Title (EN)",
    dataIndex: ["title", "en"],
    key: "title_en",
  },
  {
    title: "Work Time",
    dataIndex: "workTime",
    key: "workTime",
  },
  {
    title: "Price",
    dataIndex: "price",
    key: "price",
    render: (val) => (val ? val.toLocaleString() + " UZS" : "-"),
  },
  {
    title: "Description (UZ)",
    dataIndex: ["description", "uz"],
    key: "description_uz",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Description (RU)",
    dataIndex: ["description", "ru"],
    key: "description_ru",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Description (EN)",
    dataIndex: ["description", "en"],
    key: "description_en",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        dangerouslySetInnerHTML={{ __html: text }}
      />
    ),
  },
  {
    title: "Created",
    dataIndex: "date",
    key: "date",
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        <Button type="link" onClick={() => onEdit(record)}>
          <EditOutlined />
        </Button>
        <Button danger type="link" onClick={() => onDelete(record.id)}>
          <DeleteOutlined />
        </Button>
      </Space>
    ),
  },
];

export default getTableColumns;

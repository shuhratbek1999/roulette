import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { Space, Button, Image } from "antd";
import Delete from "../../../../components/Delete";

const BASE_URL = "https://edu-master-api.w2w.uz";

const getTableColumns = ({ onEdit, onDelete, refetch }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1,
  },
  {
    title: "Image",
    dataIndex: "preview",
    key: "preview",
    render: (preview) =>
      preview ? (
        <Image
          src={
            typeof preview === "string"
              ? `${import.meta.env.VITE_API_URL}${preview}`
              : preview.url || ""
          }
          alt="vacancy"
          width={60}
          height={60}
          style={{ objectFit: "cover", borderRadius: 6 }}
        />
      ) : (
        "-"
      ),
  },
  {
    title: "Name (UZ)",
    dataIndex: "name_uz",
    key: "name_uz",
  },
  // {
  //   title: "Name (RU)",
  //   dataIndex: "name_ru",
  //   key: "name_ru",
  // },
  // {
  //   title: "Name (EN)",
  //   dataIndex: "name_en",
  //   key: "name_en",
  // },
  {
    title: "Work Days (UZ)",
    dataIndex: "work_days_uz",
    key: "work_days_uz",
    width: 150,
  },
  // {
  //   title: "Work Days (RU)",
  //   dataIndex: "work_days_ru",
  //   key: "work_days_ru",
  //   width: 150,
  // },
  // {
  //   title: "Work Days (EN)",
  //   dataIndex: "work_days_en",
  //   key: "work_days_en",
  //   width: 150,
  // },
  {
    title: "Work Time",
    dataIndex: "work_times",
    key: "work_times",
  },
  {
    title: "Salary",
    dataIndex: "price",
    key: "price",
  },
  {
    title: "Description (UZ)",
    dataIndex: "description_uz",
    key: "description_uz",
    render: (text) => (
      <div
        style={{
          maxWidth: 250,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
        title={text?.replace(/<[^>]+>/g, "")}
      >
        {text?.replace(/<[^>]+>/g, "")}
      </div>
    ),
  },
  // {
  //   title: "Description (RU)",
  //   dataIndex: "description_ru",
  //   key: "description_ru",
  //   render: (text) => (
  //     <div
  //       style={{
  //         maxWidth: 250,
  //         whiteSpace: "nowrap",
  //         overflow: "hidden",
  //         textOverflow: "ellipsis",
  //       }}
  //       title={text?.replace(/<[^>]+>/g, "")}
  //     >
  //       {text?.replace(/<[^>]+>/g, "")}
  //     </div>
  //   ),
  // },
  // {
  //   title: "Description (EN)",
  //   dataIndex: "description_en",
  //   key: "description_en",
  //   render: (text) => (
  //     <div
  //       style={{
  //         maxWidth: 250,
  //         whiteSpace: "nowrap",
  //         overflow: "hidden",
  //         textOverflow: "ellipsis",
  //       }}
  //       title={text?.replace(/<[^>]+>/g, "")}
  //     >
  //       {text?.replace(/<[^>]+>/g, "")}
  //     </div>
  //   ),
  // },
  {
    title: "Created At",
    dataIndex: "createdAt",
    key: "createdAt",
    render: (date) => new Date(date).toLocaleString(),
  },
  {
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />
        <Delete id={record.id} url="/vacancies" refetch={refetch} />
      </Space>
    ),
  },
];

export default getTableColumns;

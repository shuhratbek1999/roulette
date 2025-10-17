import { EditOutlined } from "@ant-design/icons";
import { Space, Button, Image, Tag } from "antd";
import Delete from "../../../../components/Delete";

const getTableColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    width: 80,
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  },
  {
    title: "Image",
    dataIndex: "preview",
    key: "preview",
    render: (preview) =>
      preview ? (
        <Image
          src={`${import.meta.env.VITE_API_URL}${preview}`}
          alt="service preview"
          width={100}
          height={60}
          style={{ objectFit: "cover", borderRadius: 8 }}
        />
      ) : (
        <Tag color="red">No Image</Tag>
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
    title: "Price",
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
     render: (date) => {
      if (!date) return "-";
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const day = String(d.getDate()).padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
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

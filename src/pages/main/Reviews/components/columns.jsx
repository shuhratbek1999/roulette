import React from "react";
import { Button, Space } from "antd";
import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const reviewsColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  },
  {
    title: "YouTube Link",
    dataIndex: "youtube_link",
    key: "youtube_link",
    render: (link) =>
      link ? (
        <div
          dangerouslySetInnerHTML={{ __html: link }}
          style={{ maxWidth: 300 }}
        />
      ) : (
        <YoutubeOutlined style={{ color: "red" }} />
      ),
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          icon={<EditOutlined />}
          onClick={() => onEdit(record)}
        />
        <Delete id={record.id} url="/reviews" refetch={refetch} />
      </Space>
    ),
  },
];

export default reviewsColumns;









// import React from "react";
// import { Button, Space, Typography } from "antd";
// import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
// import Delete from "../../../../components/Delete";

// const { Text } = Typography;

// const userColumns = ({ onEdit, onDelete, refetch }) => [
//   {
//     title: "№",
//     key: "index",
//     render: (_, __, index) => index + 1,
//   },
//   {
//     title: "YouTube Link",
//     dataIndex: "youtube_link",
//     key: "youtube_link",
//     render: (text) => (
//       <a href={text} target="_blank" rel="noreferrer">
//         <YoutubeOutlined style={{ color: "red", marginRight: 5 }} />
//         <Text ellipsis style={{ maxWidth: 200 }}>
//           {text}
//         </Text>
//       </a>
//     ),
//   },
//   {
//     title: "Actions",
//     key: "actions",
//     render: (_, record) => (
//       <Space>
//         <Button
//           type="link"
//           icon={<EditOutlined />}
//           onClick={() => onEdit(record)}
//         />
//         <Delete id={record.id} url="/reviews/delete" refetch={refetch} />
//       </Space>
//     ),
//   },
// ];

// export default userColumns;

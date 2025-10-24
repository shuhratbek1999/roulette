import React from "react";
import {Button, Image, Space, Tag} from "antd";
import { EditOutlined, YoutubeOutlined } from "@ant-design/icons";
import Delete from "../../../../components/Delete";

const useColumns = ({ onEdit, refetch, currentPage, pageSize }) => [
  {
    title: "№",
    key: "index",
    dataIndex: "index",
    // render: (_, __, index) => index + 1,
    render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
    width: 60,
  },
  {
    title: "Preview",
    dataIndex: "preview",
    key: "preview",
    width: 140,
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
    title: "Name",
    dataIndex: "name",
    key: "name",
    render: (text) => text || "-",
    width: 220,
  },
  {
    title: "People",
    key: "capacity",
    width: 150,
    render: (_, record) =>
      `${record.capacity_min ?? 0} - ${record.capacity_max ?? 0} kishi`,
  },
  {
    title: "Prices",
    key: "prices",
    width: 220,
    render: (_, record) => (
      <>
        <div>
          Soatlik: {record.hourly_price ? `${record.hourly_price} so'm` : "-"}
        </div>
        <div>
          Kunlik: {record.daily_price ? `${record.daily_price} so'm` : "-"}
        </div>
      </>
    ),
  },
  {
    title: "Square (m²)",
    dataIndex: "square",
    key: "square",
    width: 120,
    render: (val) => (val ? `${val} m²` : "-"),
  },
  // {
  //   title: "Room Type",
  //   dataIndex: "room_type",
  //   key: "room_type",
  //   width: 150,
  //   render: (type) => type?.name || "-",
  // },
  // {
  //   title: "Building",
  //   dataIndex: "Building",
  //   key: "Building",
  //   width: 150,
  //   render: (Building) => Building?.name || "-",
  // },
  {
    title: "ServicesOnRoomTypes",
    dataIndex: "ServicesOnRoomTypes",
    key: "ServicesOnRoomTypes",
    width: 190,
    render: (ServicesOnRoomTypes) => (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", height: "50px", overflow: "hidden", textOverflow: "ellipsis" }}>
        {ServicesOnRoomTypes && ServicesOnRoomTypes.length
          ? ServicesOnRoomTypes.map((s) => (
              <Tag key={s.service.id} color="blue">
                {s.service.name_uz || s.service.name}
              </Tag>
            ))
          : "-"}
      </div>
    ),
  },
  {
    title: "Virtualization",
    dataIndex: "virtualization_link",
    key: "virtualization_link",
    width: 150,
    render: (link) =>
      link ? (
        <a href={link} target="_blank" rel="noopener noreferrer">
          See Link
        </a>
      ) : (
        "-"
      ),
  },
  {
    title: "Actions",
    key: "actions",
    fixed: "right",
    width: 100,
    render: (_, record) => (
      <Space>
        <Button
          type="link"
          onClick={() => onEdit(record)}
          icon={<EditOutlined />}
        />
        <Delete
          id={record.id}
          url="/room-types"
          refetch={refetch}
          title="Delete"
        />
      </Space>
    ),
  },
  // {
  //   title: "№",
  //   key: "index",
  //   render: (_, __, index) => index + 1 + (currentPage - 1) * pageSize,
  // },
  // {
  //   title: "Title",
  //   dataIndex: "name",
  //   key: "name",
  // },
  // {
  //   title: "Actions",
  //   key: "actions",
  //   fixed: "right",
  //   render: (_, record) => (
  //     <Space>
  //       <Button
  //         type="link"
  //         icon={<EditOutlined />}
  //         onClick={() => onEdit(record)}
  //       />
  //       <Delete id={record.id} url="/room-types" refetch={refetch} />
  //     </Space>
  //   ),
  // },
];

export default useColumns;

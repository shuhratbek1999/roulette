import React from "react";
import { Table, Tag, Space, Button, Popconfirm, Typography } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import { fmtMoney, paymentStatusOf, bookingStatusTag } from "./helpers";

const BookingsTable = ({ rows, selectedRowKeys, setSelectedRowKeys, onEdit, onDelete }) => {
  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  const columns = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      render: (text, record) => (
        <div>
          <div>{dayjs(record.date).format("DD.MM.YYYY")}</div>
          <div className="text-gray-400 text-xs">{record.weekday}</div>
        </div>
      ),
    },
    {
      title: "Компания",
      dataIndex: "company",
      key: "company",
      ellipsis: true,
    },
    {
      title: "Клиент",
      dataIndex: "client",
      key: "client",
      ellipsis: true,
    },
    {
      title: "Телефон",
      dataIndex: "phone",
      key: "phone",
    },
    {
      title: "Зал",
      dataIndex: "room",
      key: "room",
      ellipsis: true,
    },
    {
      title: "Время",
      key: "time",
      render: (_, record) => (
        <span>
          {dayjs(record.start).format("HH:mm")} – {dayjs(record.end).format("HH:mm")}
        </span>
      ),
    },
    {
      title: "Длительность (ч)",
      dataIndex: "duration",
      key: "duration",
      align: "center",
    },
    {
      title: "Участники",
      dataIndex: "participants",
      key: "participants",
      align: "center",
    },
    {
      title: "Сумма",
      dataIndex: "total",
      key: "total",
      render: (v) => fmtMoney(v),
    },
    {
      title: "Предоплата",
      dataIndex: "prepay",
      key: "prepay",
      render: (v) => fmtMoney(v),
    },
    {
      title: "Остаток",
      dataIndex: "balance",
      key: "balance",
      render: (v) => fmtMoney(v),
    },
    {
      title: "Оплата",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
      render: (_, record) => {
        const { key, color } = paymentStatusOf(record.total, record.prepay);
        return <Tag color={color}>{key}</Tag>;
      },
    },
    {
      title: "Статус",
      dataIndex: "status",
      key: "status",
      render: (v) => {
        const { color, text } = bookingStatusTag(v);
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: "Действия",
      key: "actions",
      fixed: "right",
      render: (_, record) => (
        <Space>
          <Button
            type="link"
            icon={<EditOutlined />}
            onClick={() => onEdit(record)}
          >
            Редактировать
          </Button>
          <Popconfirm
            title="Удалить бронирование?"
            okText="Да"
            cancelText="Нет"
            onConfirm={() => onDelete(record.id)}
          >
            <Button type="link" danger icon={<DeleteOutlined />}>
              Удалить
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <Table
      rowKey="id"
      bordered
      size="middle"
      className="rounded-2xl shadow-sm"
      rowSelection={rowSelection}
      columns={columns}
      dataSource={rows}
      expandable={{
        expandedRowRender: (record) => (
          <Typography.Paragraph style={{ margin: 0 }}>
            {record.comment || "Комментарий отсутствует"}
          </Typography.Paragraph>
        ),
      }}
      scroll={{ x: true }}
      pagination={{
        pageSize: 10,
        showSizeChanger: true,
        showQuickJumper: true,
      }}
    />
  );
};

export default BookingsTable;

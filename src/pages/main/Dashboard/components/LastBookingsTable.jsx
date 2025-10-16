import React, { useEffect, useState } from "react";
import { Table, Tag, Spin, message } from "antd";
import dayjs from "dayjs";
import { api } from "../../../../services/api";

const LastBookingsTable = ({ data }) => {
  const bookings = data?.last_bookings || [];
  const [clients, setClients] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchClients = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await api.get("/clients/get", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setClients(res.data.result || []);
    } catch (err) {
      console.error("Clients fetch error:", err);
      message.error("Mijoz ma'lumotlarini yuklashda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);
  const fetchRooms = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      const res = await api.get("/rooms", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRooms(res.data.result || []);
    } catch (err) {
      console.error("Rooms fetch error:", err);
      message.error("Room ma'lumotlarini yuklashda xatolik!");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  const getClientInfo = (id) => {
    const client = clients.find((c) => c.id === id);
    if (!client) return "-";
    return (
      <>
        <div style={{ fontWeight: 600 }}>{client.name}</div>
        <div style={{ color: "#555" }}>{client.company_name}</div>
        <div style={{ color: "#888" }}>{client.phone}</div>
      </>
    );
  };
  const getRoomsInfo = (id) => {
    const room = rooms.find((c) => c.id === id);
    if (!room) return "-";
    return (
      <>
        <div style={{ fontWeight: 600 }}>{room.name}</div>
      </>
    );
  };

  const columns = [
    {
      title: "№",
      dataIndex: "index",
      key: "index",
      width: 60,
      render: (_, __, i) => i + 1,
    },
    {
      title: "Client",
      dataIndex: "client_id",
      render: (id) => getClientInfo(id),
    },
    {
      title: "Room ",
      dataIndex: "room_id",
      render: (id) => getRoomsInfo(id),
    },
    {
      title: "Start time",
      dataIndex: "start_datetime",
      render: (v) => dayjs(v).format("YYYY-MM-DD HH:mm"),
    },
    {
      title: "End time",
      dataIndex: "end_datetime",
      render: (v) => dayjs(v).format("YYYY-MM-DD HH:mm"),
    },
    {
      title: "Participants",
      dataIndex: "participants_count",
      align: "center",
    },
    {
      title: "Price",
      dataIndex: "price",
      render: (v) => `${v.toLocaleString()} so‘m`,
    },
    {
      title: "Pre payment",
      dataIndex: "pre_payment",
      render: (v) => `${v.toLocaleString()} so‘m`,
    },
    {
      title: "Remainder",
      dataIndex: "remainder",
      render: (v) => `${v.toLocaleString()} so‘m`,
    },
    {
      title: "Status",
      dataIndex: "status",
      align: "center",
      render: (status) => {
        const color =
          status === "new"
            ? "blue"
            : status === "paid"
            ? "green"
            : status === "cancelled"
            ? "red"
            : "orange";
        return (
          <Tag
            color={color}
            style={{
              fontWeight: 600,
              textTransform: "capitalize",
              padding: "4px 10px",
              borderRadius: "10px",
            }}
          >
            {status}
          </Tag>
        );
      },
    },
  ];

  return (
    <div className="dashboard__table-wrapper">
      <h2 className="dashboard__table-title">So‘nggi bronlar</h2>

      {loading ? (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 200,
          }}
        >
          <Spin size="large" />
        </div>
      ) : (
        <Table
          columns={columns}
          dataSource={bookings}
          rowKey="id"
          pagination={{ pageSize: 5 }}
          scroll={{ x: 1000 }}
          className="dashboard__table"
        />
      )}
    </div>
  );
};

export default LastBookingsTable;
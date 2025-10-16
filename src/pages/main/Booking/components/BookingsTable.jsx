import React, { useEffect, useState } from "react";
import { Table, message } from "antd";
import { getBookingColumns } from "./columns";
import { api } from "../../../../services/api";
import PaymentHistory from "./PayHistory";

const BookingsTable = ({
  selectedRowKeys,
  setSelectedRowKeys,
  onEdit,
  onDelete,
  onPayment,
  filters,
  refetchKey,
  refetch,
}) => {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState({});
  const [clients, setClients] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/reservations/get");
        if (!data?.result) {
          setReservations([]);
          return;
        }

        const reservationsData = data.result;
        const uniqueRoomIds = [
          ...new Set(reservationsData.map((r) => r.room_id)),
        ];

        // Rooms
        const roomResults = await Promise.allSettled(
          uniqueRoomIds.map((id) => api.get(`/rooms/${id}`))
        );
        const roomsMap = {};
        roomResults.forEach((res) => {
          if (res.status === "fulfilled" && res.value?.data?.result) {
            const room = res.value.data.result;
            roomsMap[room.id] = room.name;
          }
        });

        // Clients
        let clientsMap = {};
        try {
          const clientsRes = await api.get("/clients/get");
          clientsRes.data.result.forEach((c) => {
            clientsMap[c.id] = {
              name: c.name,
              company: c.company_name,
            };
          });
        } catch (e) {
          console.warn("Clientlarni olishda xatolik:", e);
        }

        setRooms(roomsMap);
        setClients(clientsMap);

        const enriched = reservationsData.map((item) => ({
          ...item,
          room_name: roomsMap[item.room_id] || "— (o‘chirilgan xona)",
          client_name: clientsMap[item.client_id]?.name || "—",
          company_name: clientsMap[item.client_id]?.company || "—",
          paymentHistory: item.paymentHistory || [],
        }));

        setReservations(enriched);
      } catch (err) {
        console.error("Fetch error:", err);
        message.error("Ma'lumotlarni yuklashda xatolik!");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [filters, refetchKey]);

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  const expandedRowRender = (record) => (
    <PaymentHistory data={record.paymentHistory || []} />
  );

  return (
    <Table
      rowKey="id"
      rowSelection={rowSelection}
      dataSource={reservations}
      columns={getBookingColumns(onEdit, onDelete, onPayment)}
      bordered
      loading={loading}
      expandable={{
        expandedRowRender,
        rowExpandable: () => true,
      }}
      scroll={{ x: 1200 }}
    />
  );
};

export default BookingsTable;
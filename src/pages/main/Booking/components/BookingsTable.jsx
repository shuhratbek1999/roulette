import React, { useEffect, useState } from "react";
import { Table, message } from "antd";
import { getBookingColumns } from "./columns";
import { api } from "../../../../services/api";
import PaymentHistory from "./PayHistory";
import PaymentModal from "./PaymentModal";
import dayjs from "dayjs";
import { Form } from "antd";

const BookingsTable = ({
  selectedRowKeys,
  setSelectedRowKeys,
  onEdit,
  onDelete,
  onPayment,
  filters,
  refetchKey,
  paymentModal,
  setPaymentModal,
  currentBooking,
}) => {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState({});
  const [clients, setClients] = useState({});
  const [loading, setLoading] = useState(true);
  const [expandedRowKeys, setExpandedRowKeys] = useState([]);
  const [form] = Form.useForm();
  const fetchData = async () => {
    setLoading(true);
    try {
      let filterParams = [];
      let filterParamsString = "";
      if (filters.date_range && filters.date_range.length === 2) {
        filterParams.push(
          `start_datetime=${filters.date_range[0]}&end_datetime=${filters.date_range[1]}`
        );
      }
      if (filters.room) {
        filterParams.push(`room_id=${filters.room}`);
      }
      if (filters.status) {
        filterParams.push(`status=${filters.status}`);
      }
      if (filters.payment) {
        filterParams.push(`payment=${filters.payment}`);
      }
      if (filters.search && filters.search.trim()) {
        filterParams.push(`s=${filters.search}`);
      }

      if (filterParams.length) {
        filterParamsString = `?${filterParams.join("&")}`;
      }
      const { data } = await api.get(`/reservations/get${filterParamsString}`);
      if (!data?.result) return setReservations([]);

      const reservationsData = data.result;
      reservationsData.sort((a, b) => new Date(a.start_datetime) - new Date(b.start_datetime));
      const uniqueRoomIds = [
        ...new Set(reservationsData.map((r) => r.room_id)),
      ];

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

      const enriched = reservationsData.map((item) => ({
        ...item,
        room_name: roomsMap[item.room_id] || "—",
        client_name: clientsMap[item.client_id]?.name || "—",
        company_name: clientsMap[item.client_id]?.company || "—",
      }));

      setRooms(roomsMap);
      setClients(clientsMap);
      setReservations(enriched);
    } catch (err) {
      console.error("Fetch error:", err);
      message.error("Ma'lumotlarni yuklashda xatolik!");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchData();
  }, [filters, refetchKey]);

  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  const handleExpand = (expanded, record) => {
    setExpandedRowKeys(expanded ? [record.id] : []); // 🔥 faqat bitta ochilsin
  };

  const expandedRowRender = (record) => (
    <PaymentHistory bookingId={record.id} book={record} refetch={fetchData} />
  );

  return (
    <>
      <Table
        rowKey="id"
        rowSelection={rowSelection}
        dataSource={reservations}
        columns={getBookingColumns(onEdit, onDelete, onPayment)}
        bordered
        loading={loading}
        expandable={{
          expandedRowRender,
          expandedRowKeys,
          onExpand: handleExpand,
        }}
        scroll={{ x: 2500 }}
      />
      <PaymentModal
        refetch={() => onDelete()}
        open={paymentModal}
        onCancel={() => setPaymentModal(false)}
        booking={currentBooking}
        form={form}
      />
    </>
  );
};

export default BookingsTable;

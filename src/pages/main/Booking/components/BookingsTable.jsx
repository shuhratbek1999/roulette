import React, { useEffect, useState } from "react";
import { Table, Button, message, Tag, Typography } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { getBookingColumns } from "./columns";
import { api } from "../../../../services/api";
import PaymentHistory from "./PayHistory";

const { Text, Title } = Typography;

const BookingsTable = ({
  selectedRowKeys,
  setSelectedRowKeys,
  onEdit,
  onDelete,
  onPayment,
  filters,
  refetchKey,
}) => {
  const [reservations, setReservations] = useState([]);
  const [rooms, setRooms] = useState({});
  const [clients, setClients] = useState({});
  const [loading, setLoading] = useState(true);

  // 🔹 Ma'lumotlarni olish
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await api.get("/reservations/get");
        if (!data?.result) return;

        const uniqueRoomIds = [...new Set(data.result.map((r) => r.room_id))];
        const [roomsRes, clientsRes] = await Promise.all([
          Promise.all(uniqueRoomIds.map((id) => api.get(`/rooms/${id}`))),
          api.get("/clients/get"),
        ]);

        const roomsMap = {};
        roomsRes.forEach((r) => {
          const room = r.data.result;
          if (room) roomsMap[room.id] = room.name;
        });

        const clientsMap = {};
        clientsRes.data.result.forEach((c) => {
          clientsMap[c.id] = {
            name: c.name,
            company: c.company_name,
          };
        });

        setRooms(roomsMap);
        setClients(clientsMap);

        const enriched = data.result.map((item) => ({
          ...item,
          room_name: roomsMap[item.room_id] || "—",
          client_name: clientsMap[item.client_id]?.name || "—",
          company_name: clientsMap[item.client_id]?.company || "—",
          paymentHistory: item.paymentHistory || [],
        }));

        setReservations(enriched);
      } catch (err) {
        console.error(err);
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
        rowExpandable: (record) => true,
      }}
      scroll={{ x: "1200px" }}
    />
  );
};

export default BookingsTable;

// import React, { useEffect, useState } from "react";
// import { Table, message } from "antd";
// import { getBookingColumns } from "./columns";
// import { api } from "../../../../services/api";

// const BookingsTable = ({
//   selectedRowKeys,
//   setSelectedRowKeys,
//   onEdit,
//   onDelete,
//   onPayment,
//   filters,
//   refetchKey,
// }) => {
//   const [reservations, setReservations] = useState([]);
//   const [rooms, setRooms] = useState({});
//   const [clients, setClients] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [statusFilter, setStatusFilter] = useState(null);

//   const handleStatusChange = (id, newStatus, refetch) => {
//     sendRequest(
//       {
//         url: `/reservations/update/${id}`,
//         method: "patch",
//         data: { status: newStatus },
//       },
//       {
//         onSuccess: () => {
//           message.success("Status muvaffaqiyatli yangilandi!");
//           refetch();
//         },
//         onError: () => {
//           message.error("Statusni yangilashda xatolik!");
//         },
//       }
//     );
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       setLoading(true);
//       try {
//         const params = {};
//         if (filters?.room) params.room_id = filters.room;
//         if (filters?.status) params.status = filters.status;
//         if (filters?.search) params.search = filters.search;
//         if (filters?.dateRange?.length === 2) {
//           params.start_date = filters.dateRange[0].format("YYYY-MM-DD");
//           params.end_date = filters.dateRange[1].format("YYYY-MM-DD");
//         }

//         const { data } = await api.get("/reservations/get", { params });
//         if (!data?.result) {
//           setReservations([]);
//           return;
//         }

//         const reservationsData = data.result;

//         const uniqueRoomIds = [
//           ...new Set(reservationsData.map((r) => r.room_id)),
//         ];
//         const uniqueClientIds = [
//           ...new Set(reservationsData.map((r) => r.client_id)),
//         ];

//         const [roomsRes, clientsRes] = await Promise.all([
//           Promise.all(uniqueRoomIds.map((id) => api.get(`/rooms/${id}`))),
//           api.get("/clients/get"),
//         ]);

//         // Room map
//         const roomsMap = {};
//         roomsRes.forEach((r) => {
//           const room = r.data.result;
//           if (room) roomsMap[room.id] = room.name;
//         });

//         // Client map
//         const clientsMap = {};
//         clientsRes.data.result.forEach((c) => {
//           clientsMap[c.id] = {
//             name: c.name,
//             company: c.company_name,
//           };
//         });

//         setRooms(roomsMap);
//         setClients(clientsMap);

//         const enriched = reservationsData.map((item) => ({
//           ...item,
//           room_name: roomsMap[item.room_id] || "—",
//           client_name: clientsMap[item.client_id]?.name || "—",
//           company_name: clientsMap[item.client_id]?.company || "—",
//         }));

//         setReservations(enriched);
//       } catch (err) {
//         console.error("fetch error:", err);
//         message.error("Ma'lumotlarni yuklashda xatolik!");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, [filters, refetchKey]);

//   const rowSelection = {
//     selectedRowKeys,
//     onChange: setSelectedRowKeys,
//   };

//   return (
//     <Table
//       rowKey="id"
//       rowSelection={rowSelection}
//       dataSource={reservations}
//       columns={getBookingColumns(onEdit, onDelete, onPayment)}
//       bordered
//       loading={loading}
//       scroll={{ x: "1200px" }}
//     />
//   );
// };

// export default BookingsTable;

// import React, { useEffect, useMemo, useState } from "react";
// import { Table, message } from "antd";
// import { getBookingColumns } from "./columns";
// import { api } from "../../../../services/api";

// const BookingsTable = ({
//   selectedRowKeys,
//   setSelectedRowKeys,
//   onEdit,
//   onDelete,
//   onPayment,
//   filters,
//   refetchKey,
// }) => {
//   const [reservations, setReservations] = useState([]);
//   const [rooms, setRooms] = useState({});
//   const [clients, setClients] = useState({});
//   const [loading, setLoading] = useState(true);
//   const [statusFilter, setStatusFilter] = useState(null);

//   // const handleStatusChange = (id, newStatus, refetch) => {
//   //   sendRequest(
//   //     {
//   //       url: `/reservations/update/${id}`,
//   //       method: "patch",
//   //       data: { status: newStatus },
//   //     },
//   //     {
//   //       onSuccess: () => {
//   //         message.success("Status muvaffaqiyatli yangilandi!");
//   //         refetch();
//   //       },
//   //       onError: () => {
//   //         message.error("Statusni yangilashda xatolik!");
//   //       },
//   //     }
//   //   );
//   // };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const { data } = await api.get("/reservations/get");
//         if (!data?.result) return;

//         const uniqueRoomIds = [...new Set(data.result.map((r) => r.room_id))];
//         const uniqueClientIds = [
//           ...new Set(data.result.map((r) => r.client_id)),
//         ];

//         const [roomsRes, clientsRes] = await Promise.all([
//           Promise.all(uniqueRoomIds.map((id) => api.get(`/rooms/${id}`))),
//           api.get("/clients/get"),
//         ]);

//         const roomsMap = {};
//         roomsRes.forEach((r) => {
//           const room = r.data.result;
//           if (room) roomsMap[room.id] = room.name;
//         });

//         const clientsMap = {};
//         clientsRes.data.result.forEach((c) => {
//           clientsMap[c.id] = {
//             name: c.name,
//             company: c.company_name,
//           };
//         });

//         setRooms(roomsMap);
//         setClients(clientsMap);

//         const enriched = data.result.map((item) => ({
//           ...item,
//           room_name: roomsMap[item.room_id] || "—",
//           client_name: clientsMap[item.client_id]?.name || "—",
//           company_name: clientsMap[item.client_id]?.company || "—",
//         }));

//         setReservations(enriched);
//       } catch (err) {
//         console.error(err);
//         message.error("Ma'lumotlarni yuklashda xatolik!");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   const rowSelection = {
//     selectedRowKeys,
//     onChange: setSelectedRowKeys,
//   };

//   return (
//     <Table
//       rowKey="id"
//       rowSelection={rowSelection}
//       dataSource={reservations}
//       columns={getBookingColumns(onEdit, onDelete, onPayment)}
//       bordered
//       loading={loading}
//       scroll={{ x: "1200px" }}
//     />
//   );
// };

// export default BookingsTable;

import React, { useState, useMemo } from "react";
import { Table } from "antd";
import TableToolbar from "./TableToolbar";
import getTableColumns from "./columns";
import { usePost } from "../../../../hooks";
import Get from "../../../../hooks/modules/getModule";
import { useNavigate } from "react-router-dom";

const CardList = ({ onEdit, onDelete, refetch }) => {
  const navigate = useNavigate();
  const { mutate: sendRequest, isPending } = usePost();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchText, setSearchText] = useState("");

  const columns = getTableColumns(
    (record) =>
      navigate(`/main/rooms/edit/${record.id}`, { state: { room: record } }),
    refetch,
    currentPage,
    pageSize
  );

  const [visibleColumns, setVisibleColumns] = useState(
    columns.map((c) => c.key)
  );

  const filteredColumns = columns.filter((col) =>
    visibleColumns.includes(col.key)
  );

  const handleSend = async (formData) => {
    sendRequest(
      {
        url: "/rooms",
        method: "POST",
        data: formData,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      },
      {
        onSuccess: () => {
          refetch?.();
          navigate("/main/rooms");
        },
        onError: (err) => {
          console.error("Error:", err);
        },
      }
    );
  };

  return (
    <>
      <TableToolbar
        searchText={searchText}
        setSearchText={setSearchText}
        columns={columns}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
      />

      <Get name="rooms" url="/rooms" dataKey="result">
        {({ items = [], isDataLoading, isDataEmpty, refetch }) => {
          const filteredData = useMemo(() => {
            if (!searchText) return items;
            return items.filter(
              (item) =>
                item.description_uz
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase()) ||
                item.description_ru
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase()) ||
                item.description_en
                  ?.toLowerCase()
                  .includes(searchText.toLowerCase())
            );
          }, [searchText, items]);

          if (isDataLoading) return <p>Loading...</p>;
          if (isDataEmpty) return <p>No rooms found.</p>;

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={filteredColumns}
              bordered
              scroll={{ x: "1400px" }}
              loading={isDataLoading || isPending}
              pagination={{
                current: currentPage,
                pageSize,
                total: filteredData.length,
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
            />
          );
        }}
      </Get>
    </>
  );
};

export default CardList;

// import React, { useState, useMemo } from "react";
// import { Table } from "antd";
// import TableToolbar from "./TableToolbar";
// import getTableColumns from "./columns";
// import { usePost } from "../../../../hooks";
// import Get from "../../../../hooks/modules/getModule";
// import { useNavigate } from "react-router-dom";

// const CardList = ({ onEdit, onDelete, refetch }) => {
//   const navigate = useNavigate();
//   const { mutate: sendRequest, isPending } = usePost();
//   const [currentPage, setCurrentPage] = useState(1);
//   const [pageSize, setPageSize] = useState(10);
//   const [searchText, setSearchText] = useState("");

//   // const allColumns = getTableColumns(
//   //   onEdit,
//   //   onDelete,
//   //   refetch,
//   //   currentPage,
//   //   pageSize,
//   // );
//   const columns = getTableColumns({
//     onEdit: (record) => navigate(`/main/rooms/edit/${record.id}`),
//     refetch,
//     currentPage,
//     pageSize,
//   });

//   const [visibleColumns, setVisibleColumns] = useState(
//     columns.map((c) => c.key)
//   );

//   const filteredColumns = columns.filter((col) =>
//     visibleColumns.includes(col.key)
//   );

//   return (
//     <>
//       <TableToolbar
//         searchText={searchText}
//         setSearchText={setSearchText}
//         columns={columns}
//         visibleColumns={visibleColumns}
//         setVisibleColumns={setVisibleColumns}
//       />

//       <Get name="rooms" url="/rooms" dataKey="result">
//         {({ items = [], isDataLoading, isDataEmpty, refetch }) => {
//           const filteredData = useMemo(() => {
//             if (!searchText) return items;
//             return items.filter(
//               (item) =>
//                 item.description_uz
//                   ?.toLowerCase()
//                   .includes(searchText.toLowerCase()) ||
//                 item.description_ru
//                   ?.toLowerCase()
//                   .includes(searchText.toLowerCase()) ||
//                 item.description_en
//                   ?.toLowerCase()
//                   .includes(searchText.toLowerCase())
//             );
//           }, [searchText, items]);

//           if (isDataLoading) return <p>Loading...</p>;
//           if (isDataEmpty) return <p>No blogs found.</p>;

//           return (
//             <Table
//               rowKey="id"
//               dataSource={filteredData}
//               columns={columns}
//               bordered
//               scroll={{ x: "1400px" }}
//               loading={isDataLoading || isPending}
//               // pagination={{ pageSize: 5 }}
//               pagination={{
//                 current: currentPage,
//                 pageSize,
//                 total: filteredData.length,
//                 onChange: (page, size) => {
//                   setCurrentPage(page);
//                   setPageSize(size);
//                 },
//               }}
//             />
//           );
//         }}
//       </Get>
//     </>
//   );
// };

// export default CardList;

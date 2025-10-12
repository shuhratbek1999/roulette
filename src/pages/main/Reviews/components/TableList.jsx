import React, { useState } from "react";
import { Table, Input } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import reviewsColumns from "./columns";
import Get from "../../../../hooks/modules/getModule";

const TableList = ({ onEdit }) => {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  return (
    <>
      <Input
        placeholder="Search YouTube link..."
        prefix={<SearchOutlined />}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginBottom: 16 }}
      />

      <Get name="reviews" url="/reviews" dataKey="result">
        {({ items, isDataLoading, refetch }) => {
          const filteredData = !search
            ? items
            : items.filter((u) =>
                u.youtube_link
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              );

          const columns = reviewsColumns({
            onEdit,
            refetch,
            currentPage,
            pageSize,
          });

          return (
            <Table
              rowKey="id"
              dataSource={filteredData}
              columns={columns}
              pagination={{
                current: currentPage,
                pageSize,
                total: filteredData.length,
                onChange: (page, size) => {
                  setCurrentPage(page);
                  setPageSize(size);
                },
              }}
              bordered
              loading={isDataLoading}
            />
          );
        }}
      </Get>
    </>
  );
};

export default TableList;








// import React, { useState } from "react";
// import { Table, Input, message } from "antd";
// import { SearchOutlined } from "@ant-design/icons";
// import reviewsColumns from "./columns";
// import { usePost } from "../../../../hooks";
// import Get from "../../../../hooks/modules/getModule";
// import ModalForm from "./ModalForm";

// const TableList = () => {
//   const [search, setSearch] = useState("");
//   const [open, setOpen] = useState(false);
//   const [editingItem, setEditingItem] = useState(null);

//   const { mutate: sendRequest, isPending } = usePost();

//   const handleDelete = (id, refetch) => {
//     sendRequest(
//       { url: `/reviews/${id}`, method: "delete" },
//       {
//         onSuccess: () => {
//           message.success("Review deleted successfully");
//           refetch();
//         },
//         onError: (err) => {
//           message.error(err?.response?.data?.message || "Delete failed");
//         },
//       }
//     );
//   };

//   const handleEdit = (record) => {
//     setEditingItem(record);
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setEditingItem(null);
//     setOpen(false);
//   };

//   return (
//     <Get name="reviews" url="/reviews" dataKey="result">
//       {({ items, isDataLoading, refetch }) => {
//         const filteredData = !search
//           ? items
//           : items.filter((u) =>
//               u.youtube_link?.toLowerCase().includes(search.toLowerCase())
//             );

//         const columns = reviewsColumns({
//           onEdit: handleEdit,
//           onDelete: (id) => handleDelete(id, refetch),
//         });

//         return (
//           <>
//             <Table
//               rowKey="id"
//               dataSource={filteredData}
//               columns={columns}
//               pagination={{ pageSize: 5 }}
//               bordered
//               loading={isDataLoading || isPending}
//               onRow={(record) => ({
//                 onClick: () => handleEdit(record),
//               })}
//             />

//             {open && (
//               <ModalForm
//                 open={open}
//                 onCancel={handleClose}
//                 onSubmit={(link) => console.log("Submitted:", link)}
//                 loading={isPending}
//                 editData={editingItem}
//               />
//             )}
//           </>
//         );
//       }}
//     </Get>
//   );
// };

// export default TableList;
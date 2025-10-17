import React, { useState, useEffect } from "react";
import {
  Card,
  Typography,
  Spin,
  Row,
  Col,
  Tag,
  Pagination,
  Empty,
  Input,
  Select,
} from "antd";
import {
  ClockCircleOutlined,
  UserOutlined,
  FileTextOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import Get from "../../../hooks/modules/getModule";

const { Title, Text } = Typography;
const { Search } = Input;

const formatJSON = (obj) => {
  try {
    if (typeof obj === "string") {
      return (
        <pre
          style={{
            background: "#f5f7fa",
            padding: "12px",
            borderRadius: "8px",
            maxHeight: "250px",
            overflow: "auto",
            fontSize: "12px",
            margin: 0,
            border: "1px solid #e8eaed",
          }}
        >
          {JSON.stringify(JSON.parse(obj), null, 2)}
        </pre>
      );
    } else if (typeof obj === "object") {
      return (
        <pre
          style={{
            background: "#f5f7fa",
            padding: "12px",
            borderRadius: "8px",
            maxHeight: "250px",
            overflow: "auto",
            fontSize: "12px",
            margin: 0,
            border: "1px solid #e8eaed",
          }}
        >
          {JSON.stringify(obj, null, 2)}
        </pre>
      );
    } else {
      return <Text type="secondary">{String(obj)}</Text>;
    }
  } catch {
    return <Text type="secondary">{String(obj)}</Text>;
  }
};

const getActionColor = (action) => {
  const colors = {
    create: "success",
    update: "processing",
    delete: "error",
    view: "default",
    login: "cyan",
  };
  return colors[action?.toLowerCase()] || "blue";
};

const LogsPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(9);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterAction, setFilterAction] = useState("all");

  return (
    <div style={{ padding: "32px", minHeight: "100vh" }}>
      <div>
        <div
          style={{
            background: "#fff",
            padding: "24px 32px",
            borderRadius: "16px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
            marginBottom: "24px",
          }}
        >
          <Title
            level={2}
            style={{
              display: "flex",
              alignItems: "end",
              gap: 10,
              margin: 0,
              color: "#1a1a1a",
            }}
          >
            Logs History
          </Title>
        </div>

        <Get
          name="logs"
          url="/logs"
          dataKey="result"
          params={{
            page,
            limit,
            search: searchTerm || undefined,
            action: filterAction !== "all" ? filterAction : undefined,
          }}
        >
          {({ items, isDataLoading, isDataEmpty, pagination, raw }) => {
            if (isDataLoading)
              return (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "400px",
                  }}
                >
                  <Spin size="large" tip="Loading logs..." />
                </div>
              );

            if (isDataEmpty)
              return (
                <div
                  style={{
                    background: "#fff",
                    padding: "60px",
                    borderRadius: "16px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                  }}
                >
                  <Empty
                    description="No logs found"
                    image={Empty.PRESENTED_IMAGE_SIMPLE}
                  />
                </div>
              );

            // Get unique actions for filter
            const uniqueActions = [...new Set(raw.result.logs.map((log) => log.action))];

            return (
              <>
                {/* Logs Grid */}
                <Row gutter={[20, 20]}>
                  {raw.result.logs.map((log, index) => (
                    <Col xs={24} md={12} xl={8} key={index}>
                      <Card
                        bordered={false}
                        style={{
                          borderRadius: "16px",
                          boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                          height: "100%",
                          overflow: "hidden",
                        }}
                        hoverable
                        bodyStyle={{ padding: "20px" }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "flex-start",
                            marginBottom: "16px",
                            paddingBottom: "16px",
                            borderBottom: "1px solid #f0f0f0",
                          }}
                        >
                          <div>
                            <Text
                              type="secondary"
                              style={{
                                fontSize: "12px",
                                display: "block",
                                marginBottom: "4px",
                              }}
                            >
                              ACTION
                            </Text>
                            <Tag
                              color={getActionColor(log.action)}
                              style={{
                                fontSize: "13px",
                                padding: "4px 12px",
                                borderRadius: "6px",
                                fontWeight: 500,
                              }}
                            >
                              {log.action?.toUpperCase()}
                            </Tag>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <Text
                              type="secondary"
                              style={{
                                fontSize: "11px",
                                display: "flex",
                                alignItems: "center",
                                gap: "4px",
                              }}
                            >
                              <ClockCircleOutlined />
                              {new Date(log.createdAt).toLocaleString("uz-UZ", {
                                day: "2-digit",
                                month: "short",
                                year: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })}
                            </Text>
                          </div>
                        </div>

                        <div style={{ marginBottom: "12px" }}>
                          <Text
                            type="secondary"
                            style={{
                              fontSize: "12px",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              marginBottom: "6px",
                            }}
                          >
                            <UserOutlined /> USER
                          </Text>
                          <Tag
                            color="green"
                            style={{
                              fontSize: "13px",
                              padding: "4px 12px",
                              borderRadius: "6px",
                            }}
                          >
                            {log.Admin?.name || "N/A"}
                          </Tag>
                          <Text
                            type="secondary"
                            style={{ fontSize: "12px", marginLeft: "8px" }}
                          >
                            ID: {log.user_id}
                          </Text>
                        </div>

                        <div style={{ marginTop: "16px" }}>
                          <Text
                            type="secondary"
                            style={{
                              fontSize: "12px",
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                              marginBottom: "8px",
                            }}
                          >
                            <FileTextOutlined /> ITEM OBJECT
                          </Text>
                          {formatJSON(log.item)}
                        </div>
                      </Card>
                    </Col>
                  ))}
                </Row>

                {/* Pagination */}
                <div
                  style={{
                    background: "#fff",
                    padding: "20px",
                    borderRadius: "16px",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                    marginTop: "24px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                  }}
                >
                  <Text type="secondary" style={{ fontSize: "14px" }}>
                    Showing {(pagination?.page - 1) * pagination?.limit + 1} to{" "}
                    {Math.min(pagination?.page * pagination?.limit, pagination?.total)} of{" "}
                    {pagination?.total} logs
                  </Text>
                  <Pagination
                    current={page}
                    pageSize={limit}
                    total={pagination?.total || raw.result.total || 0}
                    onChange={(p, size) => {
                      setPage(p);
                      setLimit(size);
                    }}
                    showSizeChanger
                    showQuickJumper
                    pageSizeOptions={["6", "9", "12", "24", "48"]}
                  />
                </div>
              </>
            );
          }}
        </Get>
      </div>
    </div>
  );
};

export default LogsPage;











// import React, { useState } from "react";
// import {
//   Card,
//   Typography,
//   Spin,
//   Row,
//   Col,
//   Tag,
//   Pagination,
//   Empty,
//   Input,
//   Select,
// } from "antd";
// import {
//   ClockCircleOutlined,
//   UserOutlined,
//   FileTextOutlined,
//   SearchOutlined,
// } from "@ant-design/icons";
// import Get from "../../../hooks/modules/getModule";

// const { Title, Text } = Typography;
// const { Search } = Input;

// const formatJSON = (obj) => {
//   try {
//     if (typeof obj === "string") {
//       return (
//         <pre
//           style={{
//             background: "#f5f7fa",
//             padding: "12px",
//             borderRadius: "8px",
//             maxHeight: "250px",
//             overflow: "auto",
//             fontSize: "12px",
//             margin: 0,
//             border: "1px solid #e8eaed",
//           }}
//         >
//           {JSON.stringify(JSON.parse(obj), null, 2)}
//         </pre>
//       );
//     } else if (typeof obj === "object") {
//       return (
//         <pre
//           style={{
//             background: "#f5f7fa",
//             padding: "12px",
//             borderRadius: "8px",
//             maxHeight: "250px",
//             overflow: "auto",
//             fontSize: "12px",
//             margin: 0,
//             border: "1px solid #e8eaed",
//           }}
//         >
//           {JSON.stringify(obj, null, 2)}
//         </pre>
//       );
//     } else {
//       return <Text type="secondary">{String(obj)}</Text>;
//     }
//   } catch {
//     return <Text type="secondary">{String(obj)}</Text>;
//   }
// };

// const getActionColor = (action) => {
//   const colors = {
//     create: "success",
//     update: "processing",
//     delete: "error",
//     view: "default",
//     login: "cyan",
//   };
//   return colors[action?.toLowerCase()] || "blue";
// };

// const LogsPage = () => {
//   const [page, setpage] = useState(1);
//   const [pageSize, setPageSize] = useState(9);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterAction, setFilterAction] = useState("all");

//   return (
//     <div
//       style={{
//         padding: "32px",
//         minHeight: "100vh",
//       }}
//     >
//       <div>
//         <div
//           style={{
//             background: "#fff",
//             padding: "24px 32px",
//             borderRadius: "16px",
//             boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
//             marginBottom: "24px",
//           }}
//         >
//           <Title
//             level={2}
//             style={{
//               display: "flex",
//               alignItems: "end",
//               gap: 10,
//               margin: 0,
//               color: "#1a1a1a",
//             }}
//           >
//             <svg
//               width="30px"
//               height="30px"
//               viewBox="0 0 24 24"
//               fill="none"
//               xmlns="http://www.w3.org/2000/svg"
//             >
//               <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
//               <g
//                 id="SVGRepo_tracerCarrier"
//                 stroke-linecap="round"
//                 stroke-linejoin="round"
//               ></g>
//               <g id="SVGRepo_iconCarrier">
//                 {" "}
//                 <path
//                   d="M12 8V12L14.5 14.5"
//                   stroke="#1C274C"
//                   stroke-width="1.5"
//                   stroke-linecap="round"
//                   stroke-linejoin="round"
//                 ></path>{" "}
//                 <path
//                   d="M5.60423 5.60423L5.0739 5.0739V5.0739L5.60423 5.60423ZM4.33785 6.87061L3.58786 6.87438C3.58992 7.28564 3.92281 7.61853 4.33408 7.6206L4.33785 6.87061ZM6.87963 7.63339C7.29384 7.63547 7.63131 7.30138 7.63339 6.88717C7.63547 6.47296 7.30138 6.13549 6.88717 6.13341L6.87963 7.63339ZM5.07505 4.32129C5.07296 3.90708 4.7355 3.57298 4.32129 3.57506C3.90708 3.57715 3.57298 3.91462 3.57507 4.32882L5.07505 4.32129ZM3.75 12C3.75 11.5858 3.41421 11.25 3 11.25C2.58579 11.25 2.25 11.5858 2.25 12H3.75ZM16.8755 20.4452C17.2341 20.2378 17.3566 19.779 17.1492 19.4204C16.9418 19.0619 16.483 18.9393 16.1245 19.1468L16.8755 20.4452ZM19.1468 16.1245C18.9393 16.483 19.0619 16.9418 19.4204 17.1492C19.779 17.3566 20.2378 17.2341 20.4452 16.8755L19.1468 16.1245ZM5.14033 5.07126C4.84598 5.36269 4.84361 5.83756 5.13505 6.13191C5.42648 6.42626 5.90134 6.42862 6.19569 6.13719L5.14033 5.07126ZM18.8623 5.13786C15.0421 1.31766 8.86882 1.27898 5.0739 5.0739L6.13456 6.13456C9.33366 2.93545 14.5572 2.95404 17.8017 6.19852L18.8623 5.13786ZM5.0739 5.0739L3.80752 6.34028L4.86818 7.40094L6.13456 6.13456L5.0739 5.0739ZM4.33408 7.6206L6.87963 7.63339L6.88717 6.13341L4.34162 6.12062L4.33408 7.6206ZM5.08784 6.86684L5.07505 4.32129L3.57507 4.32882L3.58786 6.87438L5.08784 6.86684ZM12 3.75C16.5563 3.75 20.25 7.44365 20.25 12H21.75C21.75 6.61522 17.3848 2.25 12 2.25V3.75ZM12 20.25C7.44365 20.25 3.75 16.5563 3.75 12H2.25C2.25 17.3848 6.61522 21.75 12 21.75V20.25ZM16.1245 19.1468C14.9118 19.8483 13.5039 20.25 12 20.25V21.75C13.7747 21.75 15.4407 21.2752 16.8755 20.4452L16.1245 19.1468ZM20.25 12C20.25 13.5039 19.8483 14.9118 19.1468 16.1245L20.4452 16.8755C21.2752 15.4407 21.75 13.7747 21.75 12H20.25ZM6.19569 6.13719C7.68707 4.66059 9.73646 3.75 12 3.75V2.25C9.32542 2.25 6.90113 3.32791 5.14033 5.07126L6.19569 6.13719Z"
//                   fill="#1C274C"
//                 ></path>{" "}
//               </g>
//             </svg>
//             Logs History
//           </Title>
//         </div>

//         <Get name="logs" url="/logs" dataKey="result">
//           {({ items, isDataLoading, isDataEmpty }) => {
//             if (isDataLoading)
//               return (
//                 <div
//                   style={{
//                     display: "flex",
//                     justifyContent: "center",
//                     alignItems: "center",
//                     minHeight: "400px",
//                   }}
//                 >
//                   <Spin size="large" tip="Loading logs..." />
//                 </div>
//               );

//             if (isDataEmpty)
//               return (
//                 <div
//                   style={{
//                     background: "#fff",
//                     padding: "60px",
//                     borderRadius: "16px",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
//                   }}
//                 >
//                   <Empty
//                     description="No logs found"
//                     image={Empty.PRESENTED_IMAGE_SIMPLE}
//                   />
//                 </div>
//               );

//             const sortedLogs = [...items].sort(
//               (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
//             );

//             // Filter logs
//             const filteredLogs = sortedLogs.filter((log) => {
//               const matchesSearch =
//                 log.action?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//                 log.Admin?.name
//                   ?.toLowerCase()
//                   .includes(searchTerm.toLowerCase()) ||
//                 log.user_id?.toString().includes(searchTerm);

//               const matchesAction =
//                 filterAction === "all" ||
//                 log.action?.toLowerCase() === filterAction.toLowerCase();

//               return matchesSearch && matchesAction;
//             });

//             // Pagination logic
//             const startIndex = (currentPage - 1) * pageSize;
//             const endIndex = startIndex + pageSize;
//             const paginatedLogs = filteredLogs.slice(startIndex, endIndex);

//             // Get unique actions for filter
//             const uniqueActions = [
//               ...new Set(sortedLogs.map((log) => log.action)),
//             ];

//             return (
//               <>
//                 <div
//                   style={{
//                     background: "#fff",
//                     padding: "20px 24px",
//                     borderRadius: "16px",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
//                     marginBottom: "20px",
//                   }}
//                 >
//                   <Row gutter={16} align="middle">
//                     <Col xs={24} sm={16} md={18}>
//                       <Search
//                         placeholder="Search by action, user name, or ID..."
//                         allowClear
//                         enterButton={<SearchOutlined />}
//                         size="large"
//                         onChange={(e) => {
//                           setSearchTerm(e.target.value);
//                           setCurrentPage(1);
//                         }}
//                         style={{ width: "100%" }}
//                       />
//                     </Col>
//                     <Col xs={24} sm={8} md={6}>
//                       <Select
//                         size="large"
//                         style={{ width: "100%" }}
//                         value={filterAction}
//                         onChange={(value) => {
//                           setFilterAction(value);
//                           setCurrentPage(1);
//                         }}
//                       >
//                         <Select.Option value="all">All Actions</Select.Option>
//                         {uniqueActions.map((action) => (
//                           <Select.Option key={action} value={action}>
//                             {action}
//                           </Select.Option>
//                         ))}
//                       </Select>
//                     </Col>
//                   </Row>
//                 </div>

//                 <Row gutter={[20, 20]}>
//                   {paginatedLogs.map((log, index) => (
//                     <Col xs={24} md={12} xl={8} key={index}>
//                       <Card
//                         bordered={false}
//                         style={{
//                           borderRadius: "16px",
//                           boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
//                           transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
//                           height: "100%",
//                           overflow: "hidden",
//                         }}
//                         hoverable
//                         bodyStyle={{ padding: "20px" }}
//                       >
//                         <div
//                           style={{
//                             display: "flex",
//                             justifyContent: "space-between",
//                             alignItems: "flex-start",
//                             marginBottom: "16px",
//                             paddingBottom: "16px",
//                             borderBottom: "1px solid #f0f0f0",
//                           }}
//                         >
//                           <div>
//                             <Text
//                               type="secondary"
//                               style={{
//                                 fontSize: "12px",
//                                 display: "block",
//                                 marginBottom: "4px",
//                               }}
//                             >
//                               ACTION
//                             </Text>
//                             <Tag
//                               color={getActionColor(log.action)}
//                               style={{
//                                 fontSize: "13px",
//                                 padding: "4px 12px",
//                                 borderRadius: "6px",
//                                 fontWeight: 500,
//                               }}
//                             >
//                               {log.action?.toUpperCase()}
//                             </Tag>
//                           </div>
//                           <div style={{ textAlign: "right" }}>
//                             <Text
//                               type="secondary"
//                               style={{
//                                 fontSize: "11px",
//                                 display: "flex",
//                                 alignItems: "center",
//                                 gap: "4px",
//                               }}
//                             >
//                               <ClockCircleOutlined />
//                               {new Date(log.createdAt).toLocaleString("uz-UZ", {
//                                 day: "2-digit",
//                                 month: "short",
//                                 year: "numeric",
//                                 hour: "2-digit",
//                                 minute: "2-digit",
//                               })}
//                             </Text>
//                           </div>
//                         </div>

//                         <div style={{ marginBottom: "12px" }}>
//                           <Text
//                             type="secondary"
//                             style={{
//                               fontSize: "12px",
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "6px",
//                               marginBottom: "6px",
//                             }}
//                           >
//                             <UserOutlined /> USER
//                           </Text>
//                           <Tag
//                             color="green"
//                             style={{
//                               fontSize: "13px",
//                               padding: "4px 12px",
//                               borderRadius: "6px",
//                             }}
//                           >
//                             {log.Admin?.name || "N/A"}
//                           </Tag>
//                           <Text
//                             type="secondary"
//                             style={{ fontSize: "12px", marginLeft: "8px" }}
//                           >
//                             ID: {log.user_id}
//                           </Text>
//                         </div>

//                         <div style={{ marginTop: "16px" }}>
//                           <Text
//                             type="secondary"
//                             style={{
//                               fontSize: "12px",
//                               display: "flex",
//                               alignItems: "center",
//                               gap: "6px",
//                               marginBottom: "8px",
//                             }}
//                           >
//                             <FileTextOutlined /> ITEM OBJECT
//                           </Text>
//                           {formatJSON(log.item)}
//                         </div>
//                       </Card>
//                     </Col>
//                   ))}
//                 </Row>

//                 <div
//                   style={{
//                     background: "#fff",
//                     padding: "20px",
//                     borderRadius: "16px",
//                     boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
//                     marginTop: "24px",
//                     display: "flex",
//                     justifyContent: "space-between",
//                     alignItems: "center",
//                     flexWrap: "wrap",
//                     gap: "16px",
//                   }}
//                 >
//                   <Text type="secondary" style={{ fontSize: "14px" }}>
//                     Showing {startIndex + 1} to{" "}
//                     {Math.min(endIndex, filteredLogs.length)} of{" "}
//                     {filteredLogs.length} logs
//                   </Text>
//                   <Pagination
//                     // current={currentPage}
//                     // pageSize={pageSize}
//                     current={page}
//                     pageSize={limit}
//                     total={filteredLogs.length}
//                     onChange={(page, size) => {
//                       setCurrentPage(page);
//                       setPageSize(size);
//                     }}
//                     showSizeChanger
//                     showQuickJumper
//                     pageSizeOptions={["6", "9", "12", "24", "48"]}
//                     style={{
//                       display: "flex",
//                       justifyContent: "center",
//                     }}
//                   />
//                 </div>
//               </>
//             );
//           }}
//         </Get>
//       </div>
//     </div>
//   );
// };

// export default LogsPage;
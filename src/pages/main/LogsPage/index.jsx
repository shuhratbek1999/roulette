import React, { useState } from "react";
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
} from "antd";
import {
  ClockCircleOutlined,
  UserOutlined,
  FileTextOutlined,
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
            search: searchTerm || undefined,
            action: filterAction !== "all" ? filterAction : undefined,
          }}
          page={page}
          limit={limit}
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

            // Safe access to logs array
            const logsArray = (raw && raw.result && Array.isArray(raw.result.logs))
              ? raw.result.logs
              : [];

            // unique actions for filter (guarded)
            const uniqueActions = [...new Set(logsArray.map((log) => log.action).filter(Boolean))];

            // prefer backend pagination values, fallback to local state
            const currentPage = (pagination && typeof pagination.page === "number") ? pagination.page : page;
            const currentLimit = (pagination && typeof pagination.limit === "number") ? pagination.limit : limit;
            const total = (pagination && typeof pagination.total === "number")
              ? pagination.total
              : (raw && raw.result && typeof raw.result.total === "number") ? raw.result.total : 0;

            const from = total === 0 ? 0 : (currentPage - 1) * currentLimit + 1;
            const to = Math.min(currentPage * currentLimit, total);

            return (
              <>
                {/* Logs Grid */ }
                <Row gutter={[20, 20]}>
                  {logsArray.map((log) => (
                    <Col xs={24} md={12} xl={8} key={log.id ?? `${log.action}-${log.createdAt}`}>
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
                              {log.createdAt
                                ? new Date(log.createdAt).toLocaleString("uz-UZ", {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })
                                : "—"}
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
                            ID: {log.user_id ?? "—"}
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

                {/* Pagination */ }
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
                    Showing {from} to {to} of {total} logs
                  </Text>
                  <Pagination
                    current={page}
                    pageSize={limit}
                    total={pagination?.total || raw.result.total || 0}
                    onChange={(p, size) => {
                      // If pageSize changed, reset page to 1 for safety
                      if (size && size !== limit) {
                        setLimit(size);
                        setPage(1);
                      } else {
                        setPage(p);
                      }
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










// import React, { useState, useEffect } from "react";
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
//   const [page, setPage] = useState(1);
//   const [limit, setLimit] = useState(9);
//   const [searchTerm, setSearchTerm] = useState("");
//   const [filterAction, setFilterAction] = useState("all");

//   return (
//     <div style={{ padding: "32px", minHeight: "100vh" }}>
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
//             Logs History
//           </Title>
//         </div>

//         <Get
//           name="logs"
//           url="/logs"
//           dataKey="result"
//           params={{
//             page,
//             limit,
//             search: searchTerm || undefined,
//             action: filterAction !== "all" ? filterAction : undefined,
//           }}
//         >
//           {({ items, isDataLoading, isDataEmpty, pagination, raw }) => {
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

//             // Get unique actions for filter
//             const uniqueActions = [...new Set(raw.result.logs.map((log) => log.action))];

//             return (
//               <>
//                 {/* Logs Grid */}
//                 <Row gutter={[20, 20]}>
//                   {raw.result.logs.map((log, index) => (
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

//                 {/* Pagination */}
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
//                     Showing {(pagination?.page - 1) * pagination?.limit + 1} to{" "}
//                     {Math.min(pagination?.page * pagination?.limit, pagination?.total)} of{" "}
//                     {pagination?.total} logs
//                   </Text>
//                   <Pagination
//                     current={page}
//                     pageSize={limit}
//                     total={pagination?.total || raw.result.total || 0}
//                     onChange={(p, size) => {
//                       setPage(p);
//                       setLimit(size);
//                     }}
//                     showSizeChanger
//                     showQuickJumper
//                     pageSizeOptions={["6", "9", "12", "24", "48"]}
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

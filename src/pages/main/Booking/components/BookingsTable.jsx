import React from "react";
import { Table, Button } from "antd";
import { PlusCircleOutlined } from "@ant-design/icons";
import { getBookingColumns, paymentColumns } from "./columns";

const BookingsTable = ({
  rows,
  selectedRowKeys,
  setSelectedRowKeys,
  onEdit,
  onDelete,
  onPayment,
}) => {
  const rowSelection = {
    selectedRowKeys,
    onChange: setSelectedRowKeys,
  };

  return (
    <Table
      rowKey="id"
      rowSelection={rowSelection}
      columns={getBookingColumns(onEdit, onDelete, onPayment)}
      dataSource={rows}
      pagination={{ pageSize: 5 }}
      bordered={true}
      scroll={{ x: "1250px" }} 
      expandable={{
        expandedRowRender: (record) => (
          <div>
            <div style={{ marginBottom: 8, fontWeight: "bold" }}>
              Payment history of {record.company}
            </div>

            <Table
              rowKey="id"
              size="small"
              columns={paymentColumns}
              dataSource={record.paymentHistory || []}
              pagination={false}
            />

            <Button
              type="dashed"
              icon={<PlusCircleOutlined />}
              style={{ marginTop: 8 }}
              onClick={() => onPayment(record)}
            >
              Add Payment
            </Button>
          </div>
        ),
        rowExpandable: (record) => record.paymentHistory?.length > 0,
      }}
    />
  );
};

export default BookingsTable;

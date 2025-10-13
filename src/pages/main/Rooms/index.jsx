import React, { useState, useEffect } from "react";
import { Card, Button, message } from "antd";
import CardList from "./components/CardsList";
import { useNavigate, useLocation } from "react-router-dom";
import Get from "../../../hooks/modules/getModule";

const Rooms = () => {
  const navigate = useNavigate();

  return (
    <div>
      <Card
        style={{
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          padding: "10px 0",
        }}
        title="List of Halls"
        extra={
          <Button type="primary" onClick={() => navigate("/main/rooms/form")}>
            Add New Hall
          </Button>
        }
      >
        <Get name="rooms" url="/rooms" dataKey="result">
          {({ items = [], isDataLoading, refetch }) => (
            <CardList
              rooms={items}
              onEdit={(room) =>
                navigate(`/main/rooms/edit/${room.id}`, {
                  state: { room },
                })
              }
              refetch={refetch}
            />
          )}
        </Get>
      </Card>
    </div>
  );
};

export default Rooms;

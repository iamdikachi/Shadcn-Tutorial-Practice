import React from "react";
import { DataTable } from "./data-table";
import { columns } from "./columns";

type Payment = {
  id: string;
  amount: number;
  status: "pending" | "processing" | "success" | "failed";
  email: string;
  username: string;
};
const getData = async (): Promise<Payment[]> => {
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
      username: "Chidel",
    },
    {
      id: "489e1d42",
      amount: 125,
      status: "processing",
      email: "example@gmail.com",
      username: "E-tech",
    },
    {
      id: "a3f9c8e1",
      amount: 250,
      status: "success",
      email: "john.doe@email.com",
      username: "JohnD",
    },
    {
      id: "b7d2e4f6",
      amount: 75,
      status: "failed",
      email: "sarah.smith@mail.com",
      username: "SarahS",
    },
    {
      id: "c9e1f3a8",
      amount: 180,
      status: "pending",
      email: "mike.wilson@example.com",
      username: "MikeW",
    },
    {
      id: "d4f6a2b9",
      amount: 320,
      status: "success",
      email: "emma.brown@email.com",
      username: "EmmaB",
    },
    {
      id: "e8a3c5d1",
      amount: 95,
      status: "processing",
      email: "alex.jones@mail.com",
      username: "AlexJ",
    },
    {
      id: "f2b7d9e4",
      amount: 440,
      status: "success",
      email: "lisa.davis@example.com",
      username: "LisaD",
    },
    {
      id: "g6c1e8f3",
      amount: 160,
      status: "pending",
      email: "tom.miller@email.com",
      username: "TomM",
    },
    {
      id: "h9d4f2a7",
      amount: 210,
      status: "failed",
      email: "kate.white@mail.com",
      username: "KateW",
    },
    {
      id: "i3e7a9b2",
      amount: 135,
      status: "processing",
      email: "ryan.taylor@example.com",
      username: "RyanT",
    },
    {
      id: "j7f1c4d8",
      amount: 290,
      status: "success",
      email: "olivia.martin@email.com",
      username: "OliviaM",
    },
    {
      id: "k2a8e6f9",
      amount: 175,
      status: "pending",
      email: "david.lee@mail.com",
      username: "DavidL",
    },
    {
      id: "l5b3d1e7",
      amount: 380,
      status: "success",
      email: "sophia.garcia@example.com",
      username: "SophiaG",
    },
    {
      id: "m9c6f4a2",
      amount: 220,
      status: "processing",
      email: "james.rodriguez@email.com",
      username: "JamesR",
    },
    {
      id: "n4d9e2b8",
      amount: 150,
      status: "failed",
      email: "ava.martinez@mail.com",
      username: "AvaM",
    },
    {
      id: "o8f3a7c1",
      amount: 195,
      status: "pending",
      email: "william.anderson@example.com",
      username: "WillA",
    },
    {
      id: "p1e5b9d6",
      amount: 310,
      status: "success",
      email: "mia.thomas@email.com",
      username: "MiaT",
    },
    {
      id: "q7a2c8f4",
      amount: 265,
      status: "processing",
      email: "benjamin.jackson@mail.com",
      username: "BenJ",
    },
    {
      id: "r3d6e1a9",
      amount: 425,
      status: "success",
      email: "isabella.hernandez@example.com",
      username: "IsabellaH",
    },
  ];
};



const PaymentsPage = async () => {
  const data = await getData();
  return (
    <div>
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">All Payments</h1>
      </div>
      <DataTable columns={columns} data={data || []} />
    </div>
  );
};

export default  PaymentsPage


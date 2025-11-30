import React, { useEffect, useState } from 'react';
import { Table, Button } from 'antd';
import api from './api';

export default function TeachersPage() {
  const [data, setData] = useState([]);

  const load = async () => {
    const res = await api.get('/teachers');
    setData(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const columns = [
    { title: "Tên", dataIndex: ["userId", "name"] },
    { title: "Code", dataIndex: "code" },
    { title: "Active", dataIndex: "isActive", render: v => v ? 'Active' : 'Inactive' },
  ];

  return (
    <div style={{ padding: 20 }}>
      <h2>Danh sách giáo viên</h2>
      <Button type='primary'>Thêm giáo viên</Button>
      <Table rowKey="_id" dataSource={data} columns={columns} style={{ marginTop: 20 }} />
    </div>
  );
}
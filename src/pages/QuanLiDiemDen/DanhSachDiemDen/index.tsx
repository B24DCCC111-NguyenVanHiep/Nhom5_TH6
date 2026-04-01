import { Button, Card, Popconfirm, Space, Table, Tag, message } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { useMemo, useState } from 'react';
import { useHistory } from 'umi';
import { deleteDestination, getDestinations } from '@/services/destinationService';
import { Destination } from '@/models/destination';

const DanhSachDiemDen = () => {
  const history = useHistory();
  const [version, setVersion] = useState(0);

  const destinations = useMemo(() => getDestinations(), [version]);

  const columns: ColumnsType<Destination> = [
    { title: 'Tên', dataIndex: 'name', key: 'name' },
    { title: 'Loại', dataIndex: 'type', key: 'type', render: (type) => <Tag>{type}</Tag> },
    { title: 'Địa điểm', dataIndex: 'location', key: 'location' },
    { title: 'Giá', dataIndex: 'price', key: 'price', render: (price) => `${price.toLocaleString()} VNĐ` },
    { title: 'Rating', dataIndex: 'rating', key: 'rating' },
    {
      title: 'Hành động', key: 'actions', render: (_, record) => (
        <Space>
          <Button onClick={() => history.push(`/quan-li-diem-den/ChinhSuaDiemDen/${record.id}`)}>Sửa</Button>
          <Popconfirm
            title='Xóa điểm đến?'
            onConfirm={() => {
              deleteDestination(record.id);
              setVersion((v) => v + 1);
              message.success('Đã xóa');
            }}
            okText='Có'
            cancelText='Không'
          >
            <Button danger> Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 20 }}>
      <Card title='Danh sách điểm đến' extra={<Button type='primary' onClick={() => history.push('/quan-li-diem-den/ThemDiemDen')}>Thêm mới</Button>}>
        <Table rowKey='id' dataSource={destinations} columns={columns} />
      </Card>
    </div>
  );
};

export default DanhSachDiemDen;

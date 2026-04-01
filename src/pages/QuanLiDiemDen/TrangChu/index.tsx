import { Button, Card, Col, Row, Statistic } from 'antd';
import { history } from 'umi';
import { getDestinations, getItinerary } from '@/services/destinationService';

const DashboardAdmin = () => {
  const destinations = getDestinations();
  const itinerary = getItinerary();

  return (
    <div style={{ padding: 20 }}>
      <h2>Dashboard Admin</h2>
      <Row gutter={16}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title='Điểm đến' value={destinations.length} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title='Mục trong lịch trình' value={itinerary.length} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title='Núi / Biển / Thành phố' value={`${destinations.filter((d) => d.type === 'Núi').length} / ${destinations.filter((d) => d.type === 'Biển').length} / ${destinations.filter((d) => d.type === 'Thành phố').length}`} />
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic title='Thống kê' value='Xem chi tiết' />
          </Card>
        </Col>
      </Row>
      <div style={{ marginTop: 16 }}>
        <Button type='primary' style={{ marginRight: 8 }} onClick={() => history.push('/quan-li-diem-den/DanhSachDiemDen')}>Quản lý danh sách</Button>
        <Button type='default' style={{ marginRight: 8 }} onClick={() => history.push('/quan-li-diem-den/ThemDiemDen')}>Thêm điểm đến</Button>
        <Button type='dashed' onClick={() => history.push('/quan-li-diem-den/ThongKe')}>Thống kê</Button>
      </div>
    </div>
  );
};

export default DashboardAdmin;

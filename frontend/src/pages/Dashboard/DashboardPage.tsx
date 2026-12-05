import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, Typography } from 'antd';
import {
    ShoppingCartOutlined,
    WarningOutlined,
    WalletOutlined
} from '@ant-design/icons';
import axios from 'axios';

const { Title, Text } = Typography;

interface DashboardData {
    totalRevenueToday?: number;
    totalSalesCount?: number;
    lowStockProductsCount?: number;
    cashRegisterStatus?: string;
    currentCashBalance?: number;
}

const DashboardPage: React.FC = () => {
    const [data, setData] = useState<DashboardData>({});

    useEffect(() => {
        // endpoint petition
        axios.get('http://localhost:8080/api/dashboard/kpis')
            .then(res => {
                setData(res.data);
            })
            .catch(err => {
                console.error('Error al cargar KPIs del dashboard', err);
            });
    }, []);

    return (
        <div style={{ maxWidth: '1400px', margin: '0 auto', width: '100%' }}>
            <Title level={2} style={{ marginBottom: 24 }}>Panel de Control / Dashboard</Title>

            {/* Tarjetas de KPI */}
            <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <Statistic
                            title="Ventas Totales Hoy"
                            value={data.totalRevenueToday ?? 0}
                            precision={2}
                            prefix="$"
                            valueStyle={{ color: '#3f8600' }}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <Statistic
                            title="Transacciones"
                            value={data.totalSalesCount ?? 0}
                            prefix={<ShoppingCartOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <Statistic
                            title="Productos con Stock Bajo"
                            value={data.lowStockProductsCount ?? 0}
                            valueStyle={{ color: (data.lowStockProductsCount ?? 0) > 0 ? '#cf1322' : '#3f8600' }}
                            prefix={<WarningOutlined />}
                        />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <Statistic
                            title="Estado de Caja"
                            value={data.cashRegisterStatus ?? 'CERRADA'}
                            prefix={<WalletOutlined />}
                            valueStyle={{ fontSize: '20px', color: data.cashRegisterStatus === 'ABIERTA' ? '#3f8600' : '#faad14' }}
                        />
                    </Card>
                </Col>
            </Row>

            {/* Graphs and alerts */}
            <Row gutter={[16, 16]}>
                <Col xs={24} lg={16}>
                    <Card title="Rendimiento de Ventas" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <div style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fafafa', borderRadius: 8 }}>
                            <Text type="secondary">Gráfico de evolución de ventas</Text>
                        </div>
                    </Card>
                </Col>
                <Col xs={24} lg={8}>
                    <Card title="Resumen de Caja y Stock" bordered={false} style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <Text strong>Balance actual en caja:</Text>
                                <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#1890ff' }}>
                                    ${(data.currentCashBalance ?? 0).toFixed(2)}
                                </div>
                            </div>
                            <hr style={{ border: 'none', borderTop: '1px solid #f0f0f0' }} />
                            <div>
                                <Text type="warning">
                                    ⚠️ Atención: Hay {data.lowStockProductsCount ?? 0} ítems con existencias críticas en el inventario.
                                </Text>
                            </div>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};

export default DashboardPage;
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Layout, Button, Space, Typography, Tag, theme } from 'antd';
import { LogoutOutlined, HomeOutlined, UserOutlined } from '@ant-design/icons';
import { useQueryClient } from '@tanstack/react-query';
import { useMe } from '../hooks/useMe';

const { Header } = Layout;
const { Text } = Typography;

export const Navbar: React.FC = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryClient = useQueryClient();
    const { token } = theme.useToken();
    const { data: me } = useMe();

    const roleName = me?.roleName?.toUpperCase();
    const isAdmin =
        roleName === 'ADMIN' ||
        roleName === 'ROLE_ADMIN' ||
        me?.role === 1;
    const roleLabel = isAdmin ? 'Administrador' : 'Empleado';

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        queryClient.clear();
        navigate('/login');
    };

    return (
        <Header style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#ffffff',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
            padding: '0 24px',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            width: '100%'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Text strong style={{ fontSize: '18px', color: '#262626', cursor: 'pointer' }} onClick={() => navigate('/')}>
                    Librar App
                </Text>
                {location.pathname !== '/' && (
                    <Button
                        icon={<HomeOutlined />}
                        onClick={() => navigate('/')}
                        type="text"
                    >
                        Inicio
                    </Button>
                )}
            </div>

            <Space size="middle" align="center" style={{ marginRight: '32px' }}>
                {me && (
                    <>
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                padding: '4px 12px',
                                border: `1px solid ${token.colorBorder}`,
                                borderRadius: token.borderRadiusLG,
                                background: token.colorBgContainer,
                            }}
                        >
                            <UserOutlined style={{ color: token.colorPrimary }} />
                            <Text strong>{me.username}</Text>
                        </div>

                        <Tag
                            color={isAdmin ? 'gold' : 'blue'}
                            style={{ marginInlineEnd: 0 }}
                        >
                            {roleLabel}
                        </Tag>
                    </>
                )}

                <Button
                    danger
                    type="primary"
                    icon={<LogoutOutlined />}
                    onClick={handleLogout}
                >
                    Cerrar Sesión
                </Button>
            </Space>
        </Header>
    );
};
import React, { useState, useEffect } from 'react';
import { Form, Input, Button, Card, message, Typography, Select, Space } from 'antd';
import { UserOutlined, LockOutlined, IdcardOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { axiosClient } from '../../services/axiosClient';

const { Title, Text } = Typography;

// basic types of data from backend
interface RoleOption {
    id: number;
    name: string;
}

interface SucursalOption {
    id: number;
    name: string;
}

export const RegisterPage = () => {
    const [loading, setLoading] = useState(false);
    const [roles, setRoles] = useState<RoleOption[]>([]);
    const [sucursales, setSucursales] = useState<SucursalOption[]>([]);
    const navigate = useNavigate();

    // if there is NO token, then this is the first admin
    const token = localStorage.getItem('token');
    const isFirstTime = !token || token === "null";

    // Load roles and sucursales only if this is NOT the first time (logged admin creating employees)
    useEffect(() => {
        if (!isFirstTime) {
            const fetchData = async () => {
                try {
                    const [rolesRes, sucursalesRes] = await Promise.all([
                        axiosClient.get('/api/roles/list'),
                        axiosClient.get('/api/sucursal/list')
                    ]);
                    setRoles(rolesRes.data);
                    setSucursales(sucursalesRes.data);
                } catch (error) {
                    console.error("Error cargando roles o sucursales", error);
                    message.error('No se pudieron cargar los roles o sucursales.');
                }
            };
            fetchData();
        }
    }, [isFirstTime]);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            if (isFirstTime) {
                await axiosClient.post('/auth/register', {
                    username: values.username,
                    password: values.password,
                    completeName: values.completeName
                });
                message.success('¡Administrador principal creado! Por favor, inicia sesión.');
                navigate('/login');
            } else {
                await axiosClient.post('/api/users', {
                    username: values.username,
                    password: values.password,
                    completeName: values.completeName,
                    role: values.roleId,
                    sucursal: values.sucursalId
                }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                message.success('¡Empleado registrado con éxito en el sistema!');
                navigate('/');
            }
        } catch (error) {
            console.error(error);
            message.error('Error al procesar el registro. Verifica los datos.');
        } finally {
            setLoading(false);
        }
    };

    const roleLabels: Record<string, string> = {
        ROLE_ADMIN: 'Administrador',
        ROLE_USER: 'Empleado',
    };
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#f0f2f5', padding: '20px' }}>
            <Card style={{ width: 450, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={3}>{isFirstTime ? 'Registrar Primer Administrador' : 'Registrar Nuevo Empleado'}</Title>
                    <Text type="secondary">{isFirstTime ? 'Configuración inicial del sistema' : 'Crea cuentas para tu equipo'}</Text>
                </div>

                <Form name="register_form" onFinish={onFinish} layout="vertical">
                    <Form.Item
                        name="completeName"
                        label="Nombre Completo"
                        rules={[{ required: true, message: 'Por favor ingresa el nombre real' }]}
                    >
                        <Input prefix={<IdcardOutlined />} placeholder="Ej. Matikanefukukitaru" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="username"
                        label="Nombre de Usuario (Login)"
                        rules={[{ required: true, message: 'Por favor ingresa un usuario' }]}
                    >
                        <Input prefix={<UserOutlined />} placeholder="Ej. Fukukitaru" size="large" />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        label="Contraseña"
                        rules={[{ required: true, message: 'Por favor ingresa una contraseña' }]}
                    >
                        <Input.Password prefix={<LockOutlined />} placeholder="Contraseña segura" size="large" />
                    </Form.Item>

                    {/* Solo mostramos Rol y Sucursal si NO es el primer administrador */}
                    {!isFirstTime && (
                        <Space style={{ display: 'flex', marginBottom: 8 }} align="baseline">
                            <Form.Item
                                name="roleId"
                                label="Rol"
                                rules={[{ required: true, message: 'Requerido' }]}
                                style={{ width: '100%' }}
                            >
                                <Select
                                    size="large"
                                    placeholder="Seleccione un rol"
                                    options={roles.map(r => ({
                                        value: r.id,
                                        label: roleLabels[r.name] ?? r.name,
                                    }))}
                                />
                            </Form.Item>

                            <Form.Item
                                name="sucursalId"
                                label="Sucursal"
                                rules={[{ required: true, message: 'Requerido' }]}
                                style={{ width: '100%' }}
                            >
                                <Select
                                    size="large"
                                    placeholder="Seleccione sucursal"
                                    options={sucursales.map(s => ({ value: s.id, label: s.name /* o s.nombre */ }))}
                                />
                            </Form.Item>
                        </Space>
                    )}

                    <Form.Item>
                        <Button type="primary" htmlType="submit" size="large" block loading={loading}>
                            {isFirstTime ? 'Crear Administrador' : 'Registrar Empleado'}
                        </Button>
                    </Form.Item>

                    <div style={{ textAlign: 'center' }}>
                        <Text>¿Ya tienes cuenta? </Text>
                        <Link to="/login">Volver al Login</Link>
                    </div>
                </Form>
            </Card>
        </div>
    );
};
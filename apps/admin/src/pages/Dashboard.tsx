import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, List, Button, Typography, Spin, Alert, Empty } from 'antd';
import { 
  ProjectOutlined, 
  BugOutlined, 
  CheckCircleOutlined, 
  ClockCircleOutlined,
  ReloadOutlined,
  SyncOutlined,
  UserOutlined,
  SettingOutlined
} from '@ant-design/icons';
import type { Dashboard } from '../types';
import { adminApi } from '../services/api';

const { Title, Paragraph } = Typography;

const DashboardPage: React.FC = () => {
  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [syncing, setSyncing] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true);
        const response = await adminApi.getDashboard();
        setDashboard(response.data);
      } catch (err) {
        setError('获取仪表板数据失败');
        console.error('获取仪表板数据失败:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleSync = async (type: string) => {
    try {
      setSyncing(type);
      if (type === 'projects') {
        await adminApi.syncProjects();
      } else if (type === 'users') {
        await adminApi.syncUsers();
      } else if (type === 'issues') {
        await adminApi.syncIssues();
      }
      // 重新获取仪表板数据
      const response = await adminApi.getDashboard();
      setDashboard(response.data);
    } catch (err) {
      console.error(`同步${type}失败:`, err);
    } finally {
      setSyncing(null);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
        <Spin size="large" tip="加载仪表板数据中..." />
      </div>
    );
  }

  if (error || !dashboard) {
    return (
      <Alert
        message="数据加载失败"
        description={error || '未知错误'}
        type="error"
        showIcon
        action={
          <Button size="small" onClick={() => window.location.reload()}>
            重试
          </Button>
        }
      />
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <Title level={2}>管理平台仪表板</Title>
        <Paragraph type="secondary">系统概览和最新活动</Paragraph>
      </div>
      
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="项目总数"
              value={dashboard.totalProjects}
              prefix={<ProjectOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="问题总数"
              value={dashboard.totalIssues}
              prefix={<BugOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="本周已解决问题"
              value={dashboard.resolvedIssuesThisWeek}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="待处理问题"
              value={dashboard.pendingIssues}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
      </Row>
      
      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <Card 
            title="最近活动"
            extra={
              <Button 
                icon={<ReloadOutlined />} 
                onClick={() => window.location.reload()}
              >
                刷新
              </Button>
            }
          >
            {dashboard.recentActivities.length === 0 ? (
              <Empty description="暂无活动记录" />
            ) : (
              <List
                dataSource={dashboard.recentActivities}
                renderItem={activity => (
                  <List.Item>
                    <List.Item.Meta
                      title={activity.type}
                      description={activity.description}
                    />
                    <div>{new Date(activity.createdAt).toLocaleString()}</div>
                  </List.Item>
                )}
              />
            )}
          </Card>
        </Col>
        
        <Col xs={24} lg={8}>
          <Card title="快速操作">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <Button 
                type="primary" 
                icon={<SyncOutlined spin={syncing === 'projects'} />}
                onClick={() => handleSync('projects')}
                loading={syncing === 'projects'}
              >
                同步项目
              </Button>
              <Button 
                icon={<UserOutlined spin={syncing === 'users'} />}
                onClick={() => handleSync('users')}
                loading={syncing === 'users'}
              >
                同步用户
              </Button>
              <Button 
                icon={<BugOutlined spin={syncing === 'issues'} />}
                onClick={() => handleSync('issues')}
                loading={syncing === 'issues'}
              >
                同步问题
              </Button>
              <Button 
                icon={<SettingOutlined />}
                onClick={() => console.log('Navigate to settings')}
              >
                系统设置
              </Button>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashboardPage;
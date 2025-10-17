import React, { useState, useEffect } from 'react';
import { 
  IonHeader, 
  IonPage, 
  IonTitle, 
  IonToolbar, 
  IonContent, 
  IonList,
  IonItem,
  IonLabel,
  IonBadge,
  IonInfiniteScroll,
  IonInfiniteScrollContent,
  IonRefresher,
  IonRefresherContent,
  IonSpinner,
  IonText
} from '@ionic/react';
import { RefresherEventDetail } from '@ionic/react';
import { arrowDown } from 'ionicons/icons';

interface Task {
  id: number;
  title: string;
  status: string;
  priority: string;
  project: string;
  assignee: string;
  updatedDate: string;
}

const Tab2: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 模拟获取任务数据
    const fetchTasks = async () => {
      setLoading(true);
      
      // 模拟API请求延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 模拟数据
      const mockTasks: Task[] = [
        {
          id: 1,
          title: '修复登录页面响应式布局问题',
          status: '进行中',
          priority: '高',
          project: '前端优化',
          assignee: '张三',
          updatedDate: '2023-12-15'
        },
        {
          id: 2,
          title: '实现用户权限管理功能',
          status: '待处理',
          priority: '中',
          project: '系统重构',
          assignee: '李四',
          updatedDate: '2023-12-14'
        },
        {
          id: 3,
          title: '优化数据库查询性能',
          status: '已完成',
          priority: '高',
          project: '后端优化',
          assignee: '王五',
          updatedDate: '2023-12-13'
        },
        {
          id: 4,
          title: '添加单元测试覆盖',
          status: '进行中',
          priority: '低',
          project: '质量保证',
          assignee: '赵六',
          updatedDate: '2023-12-12'
        }
      ];
      
      setTasks(mockTasks);
      setLoading(false);
    };
    
    fetchTasks();
  }, []);

  const handleRefresh = async (event: CustomEvent<RefresherEventDetail>) => {
    // 模拟刷新数据
    await new Promise(resolve => setTimeout(resolve, 1000));
    event.detail.complete();
  };

  const handleInfiniteScroll = async (event: CustomEvent<void>) => {
    // 模拟加载更多数据
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // 模拟新数据
    const newTasks: Task[] = [
      {
        id: tasks.length + 1,
        title: `新任务 ${tasks.length + 1}`,
        status: '待处理',
        priority: '中',
        project: '新项目',
        assignee: '新用户',
        updatedDate: '2023-12-11'
      }
    ];
    
    setTasks([...tasks, ...newTasks]);
    (event.target as HTMLIonInfiniteScrollElement).complete();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case '已完成': return 'success';
      case '进行中': return 'warning';
      case '待处理': return 'danger';
      default: return 'medium';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case '高': return 'danger';
      case '中': return 'warning';
      case '低': return 'success';
      default: return 'medium';
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>任务列表</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonHeader collapse="condense">
          <IonToolbar>
            <IonTitle size="large">任务列表</IonTitle>
          </IonToolbar>
        </IonHeader>
        
        <IonRefresher slot="fixed" onIonRefresh={handleRefresh}>
          <IonRefresherContent
            pullingIcon={arrowDown}
            pullingText="下拉刷新"
            refreshingSpinner="circles"
            refreshingText="刷新中..."
          ></IonRefresherContent>
        </IonRefresher>
        
        {loading ? (
          <div className="ion-padding ion-text-center">
            <IonSpinner name="crescent" />
            <IonText>
              <p>加载中...</p>
            </IonText>
          </div>
        ) : (
          <IonList>
            {tasks.map(task => (
              <IonItem key={task.id} button detail>
                <IonLabel>
                  <h2>{task.title}</h2>
                  <p>项目: {task.project} | 负责人: {task.assignee}</p>
                  <p>更新时间: {task.updatedDate}</p>
                </IonLabel>
                <IonBadge slot="end" color={getStatusColor(task.status)}>
                  {task.status}
                </IonBadge>
                <IonBadge slot="start" color={getPriorityColor(task.priority)}>
                  {task.priority}
                </IonBadge>
              </IonItem>
            ))}
          </IonList>
        )}
        
        <IonInfiniteScroll onIonInfinite={handleInfiniteScroll}>
          <IonInfiniteScrollContent
            loadingSpinner="bubbles"
            loadingText="加载更多..."
          ></IonInfiniteScrollContent>
        </IonInfiniteScroll>
      </IonContent>
    </IonPage>
  );
};

export default Tab2;
// 根据状态获取颜色
export function getStatusColor(status: string): string {
  const statusColors: Record<string, string> = {
    '新建': '#3880ff',
    '进行中': '#2dd36f',
    '已解决': '#ffc409',
    '反馈': '#92949c',
    '已关闭': '#f04141',
    '已拒绝': '#f04141',
    'New': '#3880ff',
    'In Progress': '#2dd36f',
    'Resolved': '#ffc409',
    'Feedback': '#92949c',
    'Closed': '#f04141',
    'Rejected': '#f04141'
  };
  
  return statusColors[status] || '#3880ff';
}

// 根据优先级获取颜色
export function getPriorityColor(priority: string): string {
  const priorityColors: Record<string, string> = {
    '低': '#2dd36f',
    '正常': '#3880ff',
    '高': '#ffc409',
    '紧急': '#f04141',
    '立即': '#f04141',
    'Low': '#2dd36f',
    'Normal': '#3880ff',
    'High': '#ffc409',
    'Urgent': '#f04141',
    'Immediate': '#f04141'
  };
  
  return priorityColors[priority] || '#3880ff';
}

// 根据完成百分比获取颜色
export function getProgressColor(doneRatio: number): string {
  if (doneRatio < 25) {
    return '#f04141'; // 红色
  } else if (doneRatio < 50) {
    return '#ffc409'; // 黄色
  } else if (doneRatio < 75) {
    return '#3880ff'; // 蓝色
  } else {
    return '#2dd36f'; // 绿色
  }
}

// 根据是否过期获取颜色
export function getDueDateColor(dueDate: string | null): string {
  if (!dueDate) {
    return '#92949c'; // 灰色
  }
  
  const today = new Date();
  const due = new Date(dueDate);
  
  if (due < today) {
    return '#f04141'; // 红色，已过期
  } else if (due.getTime() - today.getTime() < 3 * 24 * 60 * 60 * 1000) {
    return '#ffc409'; // 黄色，3天内到期
  } else {
    return '#2dd36f'; // 绿色，正常
  }
}

// 根据跟踪器获取颜色
export function getTrackerColor(tracker: string): string {
  const trackerColors: Record<string, string> = {
    'Bug': '#f04141',
    '功能': '#3880ff',
    'Feature': '#3880ff',
    '支持': '#ffc409',
    'Support': '#ffc409',
    '任务': '#2dd36f',
    'Task': '#2dd36f'
  };
  
  return trackerColors[tracker] || '#92949c';
}

// 根据项目状态获取颜色
export function getProjectStatusColor(status: number): string {
  const statusColors: Record<number, string> = {
    1: '#2dd36f', // 开启
    5: '#92949c', // 关闭
    9: '#f04141'  // 归档
  };
  
  return statusColors[status] || '#2dd36f';
}

// 获取随机颜色
export function getRandomColor(): string {
  const colors = [
    '#3880ff', '#2dd36f', '#ffc409', '#f04141', '#92949c',
    '#69717d', '#3dc2ff', '#5260ff', '#b94e48', '#6a64ff'
  ];
  
  return colors[Math.floor(Math.random() * colors.length)];
}

// 根据字符串生成颜色
export function stringToColor(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  const hue = hash % 360;
  return `hsl(${hue}, 70%, 50%)`;
}
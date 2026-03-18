import { ref, markRaw } from 'vue'
import { Monitor, Bell, Warning, VideoPlay, List, DataLine } from '@element-plus/icons-vue'

// 将状态移出函数体，实现全局单例，确保各页面看到的是同一份预警数据
const riskLevel = ref('yellow')

const riskDetails = {
  yellow: {
    label: '基础关注 (Yellow)',
    desc: '系统检测到您最近在《中值定理》模块进度滞后，建议碎片时间复习。',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.08)'
  },
  orange: {
    label: '学业波动 (Orange)',
    desc: '核心必修课出席率低于 80%，且最近两次测试不及格。',
    color: '#f97316',
    bg: 'rgba(249, 115, 22, 0.08)'
  },
  red: {
    label: '红色警示 (Red)',
    desc: '累积欠学分已接近红线，请务必联系导师进行学业谈话。',
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.08)'
  },
  green: {
    label: '学情平稳 (Green)',
    desc: '您的各项学情指数均处于优秀区间，继续保持！',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.08)'
  }
}

const snifferData = ref({
  academic: [
    { name: '作业提交率', value: 85, status: 'warning' },
    { name: '代码实操完成度', value: 65, status: 'exception' },
    { name: '课堂考勤频率', value: 92, status: 'success' }
  ],
  behavior: [
    { name: '图书馆停留指数', value: 45 },
    { name: '作息规律指数', value: 78 },
    { name: '一卡通三餐规律度', value: 60 }
  ]
})

const radarData = ref({
  indicators: [
    { name: '作业提交', max: 100 },
    { name: '实操完成', max: 100 },
    { name: '课堂考勤', max: 100 },
    { name: '图书馆停留', max: 100 },
    { name: '作息规律', max: 100 },
    { name: '三餐规律', max: 100 }
  ],
  current: [85, 65, 92, 45, 78, 60],
  standard: [90, 85, 95, 70, 85, 80]
})

const interventionTasks = ref([
  {
    id: 1,
    title: '《线性代数》降级复习计划',
    type: 'AI 自动生成',
    priority: 'high',
    status: 'pending',
    icon: markRaw(List)
  },
  {
    id: 2,
    title: '学长一对一经验分享视频',
    type: '柔性推送',
    priority: 'medium',
    status: 'new',
    icon: markRaw(VideoPlay)
  },
  {
    id: 3,
    title: '心理咨询师专家王建明坐诊',
    type: '人工干预',
    priority: 'urgent',
    status: 'upcoming',
    icon: markRaw(Bell)
  }
])

export const useMockData = () => {
  return {
    riskLevel,
    riskDetails,
    snifferData,
    radarData,
    interventionTasks
  }
}

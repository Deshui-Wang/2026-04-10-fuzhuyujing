<script setup>
import { ref } from 'vue'
import { 
  Check, 
  Close, 
  ChatLineRound, 
  VideoCamera, 
  DocumentChecked, 
  Location,
  Timer,
  CircleCheck
} from '@element-plus/icons-vue'
import { useMockData } from '../utils/mockData'

const { interventionTasks } = useMockData()

const activeTab = ref('active')

const workflowStages = [
  { name: '风险嗅探', status: 'finish' },
  { name: 'AI 策略匹配', status: 'process' },
  { name: '柔性推送', status: 'wait' },
  { name: '闭环解除', status: 'wait' }
]

const historicalLogs = [
  { date: '2026-03-10', action: '黄色预警触发', detail: '因为作业延迟率高于 20%' },
  { date: '2026-03-11', action: '策略执行', detail: '推送【代数基础】视频解析包' },
  { date: '2026-03-12', action: '预警解除', detail: '随堂测试成绩回升至 B+' }
]

const handleAction = () => {
  window.open('https://qingtian.cailian.net/#/Home', '_blank')
}
</script>

<template>
  <div class="workflow-view">
    <div class="view-header">
      <h1 class="view-title">抚慰干预与工单流转 (Soothing Workflow)</h1>
      <p class="view-desc">不仅是预警，更是助推。为您匹配最符合当前生理与心理状态的学习资源。</p>
    </div>

    <!-- 流程追踪进度条 -->
    <div class="workflow-steps-box glass-card">
      <el-steps :active="1" align-center finish-status="success">
        <el-step v-for="s in workflowStages" :key="s.name" :title="s.name" />
      </el-steps>
    </div>

    <div class="workflow-main">
      <!-- 左栏：待办干预工单 -->
      <div class="active-tasks">
        <div class="section-header">
          <span>待办干预事件 (Active Interventions)</span>
          <el-radio-group v-model="activeTab" size="small">
            <el-radio-button label="active">待处理</el-radio-button>
            <el-radio-button label="history">已闭环</el-radio-button>
          </el-radio-group>
        </div>

        <div class="task-cards-container">
          <div v-for="task in interventionTasks" :key="task.id" class="intervention-card glass-card">
            <div class="ic-type" :class="task.priority">{{ task.type }}</div>
            <div class="ic-body">
              <el-icon class="ic-icon"><ChatLineRound /></el-icon>
              <div class="ic-text">
                <div class="ic-title">{{ task.title }}</div>
                <div class="ic-desc">AI 根据您的学情异动，特约学长录制的针对性解析。</div>
              </div>
              <div class="ic-actions">
                <el-button 
                  type="primary" 
                  size="default" 
                  round 
                  :icon="Location" 
                  @click="task.type === '人工干预' ? handleAction() : null"
                >
                  {{ task.type === '人工干预' ? '立即预约' : '立即采纳' }}
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右栏：预警解除日志 & 联动感知 -->
      <div class="workflow-sidebar">
        <div class="defense-status-card glass-card">
          <div class="card-header">
            <el-icon><CircleCheck /></el-icon>
            <span>协同联动状态</span>
          </div>
          <div class="defense-items">
            <div class="def-row">
              <span class="def-label">心理健康联动</span>
              <el-tag size="small" type="success" effect="plain">暂无波动</el-tag>
            </div>
            <div class="def-row">
              <span class="def-label">科研产出对冲</span>
              <el-tag size="small" type="info" effect="plain">监测中</el-tag>
            </div>
            <div class="def-row">
              <span class="def-label">降级规划建议</span>
              <el-tag size="small" type="warning" effect="plain">需人工确认</el-tag>
            </div>
          </div>
        </div>

        <div class="history-timeline glass-card">
          <div class="card-header">
            <el-icon><Timer /></el-icon>
            <span>异动解除轨迹</span>
          </div>
          <el-timeline>
            <el-timeline-item
              v-for="(log, index) in historicalLogs"
              :key="index"
              :timestamp="log.date"
              :type="index === 2 ? 'success' : 'primary'"
            >
              <div class="log-content">
                <div class="log-action">{{ log.action }}</div>
                <div class="log-detail">{{ log.detail }}</div>
              </div>
            </el-timeline-item>
          </el-timeline>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.workflow-view {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.view-header .view-title {
  font-size: 28px;
  margin-bottom: 8px;
  background: var(--gradient-main);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

.view-header .view-desc {
  color: var(--text-secondary);
  font-size: 15px;
}

.workflow-steps-box {
  padding: 32px;
  background: white !important;
}

.workflow-main {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-weight: 700;
  font-size: 16px;
}

.task-cards-container {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.intervention-card {
  padding: 0;
  overflow: hidden;
  background: white !important;
  border-radius: 20px;
}

.ic-type {
  font-size: 11px;
  font-weight: 700;
  padding: 6px 16px;
  background: #f1f5f9;
  color: var(--text-secondary);
}

.ic-type.urgent { background: #fee2e2; color: #ef4444; }
.ic-type.high { background: #ffedd5; color: #f97316; }

.ic-body {
  padding: 24px;
  display: flex;
  gap: 16px;
}

.ic-icon {
  width: 54px;
  height: 54px;
  border-radius: 16px;
  background: rgba(14, 165, 233, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: var(--primary-color);
}

.ic-text {
  flex: 1;
}

.ic-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 6px;
}

.ic-desc {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.ic-actions {
  display: flex;
  gap: 12px;
  align-items: center;
}

/* 侧边栏卡片 */
.workflow-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.defense-status-card, .history-timeline {
  padding: 24px;
  background: white !important;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  margin-bottom: 20px;
}

.defense-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.def-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
}

.def-label {
  color: var(--text-secondary);
}

.log-content {
  background: #f8fafc;
  padding: 12px;
  border-radius: 8px;
}

.log-action {
  font-weight: 700;
  font-size: 13px;
  margin-bottom: 4px;
}

.log-detail {
  font-size: 12px;
  color: var(--text-secondary);
}
</style>

<script setup>
import { ref, computed, inject } from 'vue'
import { 
  Warning, 
  Search, 
  DataLine, 
  Opportunity, 
  VideoPlay, 
  Bell,
  ArrowRight,
  Monitor,
  Calendar
} from '@element-plus/icons-vue'
import { useMockData } from '../utils/mockData'
import DiagnosticRadar from '../components/DiagnosticRadar.vue'

const { riskLevel, riskDetails, snifferData, radarData, interventionTasks } = useMockData()

const currentRisk = computed(() => riskDetails[riskLevel.value])

const triggerGlobalChat = inject('triggerGlobalChat')

const handleTaskAction = (task) => {
  if (triggerGlobalChat) {
    triggerGlobalChat(`我想了解关于“${task.title}”的详细内容`)
  }
}

// 模拟状态切换供演示 (点击状态球可切换)
const cycleRisk = () => {
  const levels = ['green', 'yellow', 'orange', 'red']
  const idx = levels.indexOf(riskLevel.value)
  riskLevel.value = levels[(idx + 1) % levels.length]
}

const radarExplanations = [
  { label: '学业投入', desc: '包含作业提交率与课堂考勤情况', status: 'normal' },
  { label: '核心产出', desc: '代码实操完成度与项目进度', status: 'low' },
  { label: '资源利用', desc: '图书馆停留指数与数据库查阅频率', status: 'low' },
  { label: '生活节律', desc: '作息规律度与三餐时间偏移量', status: 'warning' }
]

const recommendations = [
  { type: 'course', label: '课程资源', items: ['《深度学习基石》', '《算法复杂度分析》'] },
  { type: 'book', label: '书籍推荐', items: ['《Python 编程：从入门到实践》', '《深入理解计算机系统》'] },
  { type: 'lecture', label: '讲座推荐', items: ['AI 发展前沿论坛', '大语言模型专题讲座'] },
  { type: 'plan', label: '学习方案', items: ['考前冲刺 7 天计划', '每日 1 小时代码精进方案'] }
]
</script>

<template>
  <div class="risk-dashboard">
    <!-- 1. 风险评级感知区 -->
    <div class="risk-status-section" :style="{ '--risk-color': currentRisk.color }">
      <div class="status-main glass-card" @click="cycleRisk">
        <div class="status-orb">
          <div class="orb-inner"></div>
          <div class="orb-wave"></div>
        </div>
        <div class="status-info">
          <div class="status-badge" :style="{ backgroundColor: currentRisk.bg, color: currentRisk.color }">
            {{ currentRisk.label }}
          </div>
          <h2 class="status-title">{{ currentRisk.desc }}</h2>
          <p class="status-subtitle">基于 128 项多模态因子交叉判定 · 风险置信度 89%</p>
        </div>
        <el-button type="primary" class="detail-btn" circle :icon="ArrowRight" />
      </div>
    </div>

    <div class="main-grid">
      <!-- 左侧：多维度嗅探矩阵 -->
      <div class="left-col">
        <div class="sniffer-summary glass-card">
          <div class="card-header">
            <el-icon><Monitor /></el-icon>
            <span>学情嗅探矩阵 (Data Sniffer Matrix)</span>
          </div>
          
          
          <div class="matrix-container">
            <div class="matrix-left">
              <DiagnosticRadar :data="radarData" height="400px" />
            </div>
            <div class="matrix-right">
              <div class="explanation-title">维度实时解析</div>
              <div class="explanation-list">
                <div v-for="exp in radarExplanations" :key="exp.label" class="exp-item">
                  <div class="exp-dot" :class="exp.status"></div>
                  <div class="exp-content">
                    <div class="exp-label">{{ exp.label }}</div>
                    <div class="exp-desc">{{ exp.desc }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div class="attribution-analysis">
            <p class="analysis-text">
            <el-icon><Opportunity /></el-icon>
              <b>异常归因：</b>近期深夜学习频率提高 30%，伴随食堂三餐不规律，暗示存在“考前焦虑”倾向。
            </p>
          </div>

          <div class="improvement-suggestions">
            <div class="suggestion-title">
              <el-icon><VideoPlay /></el-icon>
              <span>AI 提升建议 (Personalized Suggestions)</span>
            </div>
            <div class="suggestion-grid">
              <div v-for="rec in recommendations" :key="rec.type" class="suggestion-card">
                <div class="s-label">{{ rec.label }}</div>
                <div class="s-items">
                  <div v-for="item in rec.items" :key="item" class="s-item">{{ item }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="baseline-card glass-card">
          <div class="card-header">
            <el-icon><DataLine /></el-icon>
            <span>同辈基线对比 (Common Baseline)</span>
          </div>
          <div class="baseline-content">
            <div class="chart-placeholder">
              <!-- 这里可以用图表库，暂时用 CSS 模拟 -->
              <div class="bar-group">
                <div class="bar-label">学术投入</div>
                <div class="bar-wrapper">
                  <div class="bar-actual" style="width: 65%"></div>
                  <div class="bar-baseline" style="left: 75%"></div>
                </div>
              </div>
              <div class="bar-group">
                <div class="bar-label">资源利用率</div>
                <div class="bar-wrapper">
                  <div class="bar-actual" style="width: 88%"></div>
                  <div class="bar-baseline" style="left: 60%"></div>
                </div>
              </div>
              <div class="legend">
                <span class="dot actual"></span> 个人数据
                <span class="dot baseline"></span> 班级基线
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧：柔性干预工作流 -->
      <div class="right-col">
        <div class="workflow-card glass-card">
          <div class="card-header">
            <el-icon><Calendar /></el-icon>
            <span>柔性干预闭环 (Intervention Workflow)</span>
          </div>
          
          <div class="task-list">
            <div 
              v-for="task in interventionTasks" 
              :key="task.id" 
              class="task-item"
              :class="task.priority"
            >
              <el-icon class="task-icon"><component :is="task.icon" /></el-icon>
              <div class="task-info">
                <div class="t-top">
                  <span class="t-title">{{ task.title }}</span>
                  <span class="t-type">{{ task.type }}</span>
                </div>
                <div class="t-footer">
                  <span class="t-status">{{ task.status === 'pending' ? '进行中' : task.status === 'new' ? '新任务' : '待办' }}</span>
                  <el-button link type="primary" size="small" @click="handleTaskAction(task)">立即查看</el-button>
                </div>
              </div>
            </div>
          </div>

          <div class="ai-footer">
            <div class="ai-box">
              <span class="sparkle">✨</span>
              AI 已为您自动熔断 2 条低优先级通知，防止信息轰炸。
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.risk-dashboard {
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
}

/* 风险状态墙 */
.risk-status-section {
  --risk-color: #eab308;
}

.status-main {
  padding: 24px 32px;
  display: flex;
  align-items: center;
  gap: 24px;
  cursor: pointer;
  background: white !important;
  border-left: 6px solid var(--risk-color) !important;
}

.status-orb {
  position: relative;
  width: 64px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.orb-inner {
  width: 24px;
  height: 24px;
  background: var(--risk-color);
  border-radius: 50%;
  z-index: 2;
  box-shadow: 0 0 20px var(--risk-color);
}

.orb-wave {
  position: absolute;
  width: 100%;
  height: 100%;
  border: 2px solid var(--risk-color);
  border-radius: 50%;
  opacity: 0.3;
  animation: ripple 2s infinite;
}

@keyframes ripple {
  0% { transform: scale(0.5); opacity: 0.8; }
  100% { transform: scale(1.5); opacity: 0; }
}

.status-info {
  flex: 1;
}

.status-badge {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 8px;
}

.status-title {
  font-size: 20px;
  font-weight: 700;
  margin-bottom: 4px;
  color: var(--text-primary);
}

.status-subtitle {
  font-size: 13px;
  color: var(--text-secondary);
  opacity: 0.8;
}

.detail-btn {
  background: var(--risk-color) !important;
  border-color: var(--risk-color) !important;
}

/* 主网格 */
.main-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 24px;
  flex: 1;
}

.left-col, .right-col {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 20px;
}

/* 嗅探矩阵 */
.sniffer-summary {
  padding: 24px;
  background: white !important;
}

.matrix-container {
  display: flex;
  align-items: center;
  gap: 20px;
}

.matrix-left {
  flex: 1.4;
  display: flex;
  justify-content: center;
}

.matrix-right {
  flex: 1;
  padding: 20px;
  background: rgba(249, 115, 22, 0.03);
  border-radius: 16px;
}

.explanation-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
  padding-bottom: 10px;
  border-bottom: 1px solid rgba(249, 115, 22, 0.1);
}

.explanation-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.exp-item {
  display: flex;
  gap: 12px;
}

.exp-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-top: 5px;
  flex-shrink: 0;
}

.exp-dot.normal { background: #10b981; }
.exp-dot.warning { background: #f59e0b; }
.exp-dot.low { background: #f43f5e; }

.exp-label {
  font-size: 13px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 2px;
}

.exp-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.4;
}

.matrix-grid {
  width: 100%;
}


.attribution-analysis {
  margin-top: 24px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 12px;
}

.analysis-text {
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 8px;
}

.analysis-text i {
  color: var(--primary-color);
  font-size: 16px;
}

/* 基线对比 */
.baseline-card {
  padding: 24px;
  background: white !important;
}

.chart-placeholder {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 10px;
}

.bar-group {
  display: flex;
  align-items: center;
  gap: 16px;
}

.bar-label {
  width: 80px;
  font-size: 13px;
  color: var(--text-secondary);
}

.bar-wrapper {
  flex: 1;
  height: 12px;
  background: #f1f5f9;
  border-radius: 6px;
  position: relative;
}

.bar-actual {
  height: 100%;
  background: var(--gradient-main);
  border-radius: 6px;
}

.bar-baseline {
  position: absolute;
  top: -4px;
  bottom: -4px;
  width: 2px;
  background: #94a3b8;
  z-index: 2;
}

.legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: var(--text-secondary);
  justify-content: flex-end;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  display: inline-block;
}

.dot.actual { background: var(--primary-color); }
.dot.baseline { background: #94a3b8; }

/* 干预工作流 */
.workflow-card {
  padding: 24px;
  background: white !important;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  flex: 1;
}

.task-item {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #f8fafc;
  border-radius: 16px;
  border: 1px solid transparent;
  transition: all 0.2s ease;
}

.task-item:hover {
  border-color: var(--primary-color);
  transform: translateX(4px);
}

.task-icon {
  width: 40px;
  height: 40px;
  background: white;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: var(--primary-color);
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.task-info {
  flex: 1;
}

.t-top {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.t-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}

.t-type {
  font-size: 11px;
  color: var(--text-secondary);
  background: #f1f5f9;
  padding: 2px 8px;
  border-radius: 4px;
}

.t-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.t-status {
  font-size: 12px;
  color: var(--text-secondary);
}

.urgent { background-color: #fef2f2; }
.high { background-color: #fff7ed; }
.medium { background-color: #fefce8; }

.ai-footer {
  margin-top: 24px;
}

.ai-box {
  padding: 12px 16px;
  background: rgba(14, 165, 233, 0.05);
  border: 1px dashed var(--primary-color);
  border-radius: 12px;
  font-size: 12px;
  color: var(--primary-color);
}

/* 提升建议样式 */
.improvement-suggestions {
  margin-top: 24px;
  padding: 20px;
  background: white;
  border-radius: 16px;
  border: 1px solid rgba(249, 115, 22, 0.1);
}

.suggestion-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 700;
  color: var(--primary-color);
  margin-bottom: 16px;
}

.suggestion-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.suggestion-card {
  padding: 12px;
  background: #fdfaf9;
  border-radius: 10px;
  transition: all 0.2s ease;
}

.suggestion-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.05);
}

.s-label {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.s-items {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.s-item {
  font-size: 12px;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

.s-item:hover {
  color: var(--primary-color);
  text-decoration: underline;
}
</style>

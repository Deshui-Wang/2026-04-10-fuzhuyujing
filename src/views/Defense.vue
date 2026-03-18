<script setup>
import { ref } from 'vue'
import { 
  CircleCheck, 
  Bell, 
  Promotion, 
  Link,
  House,
  User,
  Reading,
  Monitor,
  Cpu,
  Suitcase,
  DocumentChecked,
  ChatDotRound,
  TrendCharts,
  PieChart,
  Compass,
  Connection,
  Mic,
  Flag,
  List
} from '@element-plus/icons-vue'

const categories = [
  {
    title: '学业与成长挂载',
    systems: [
      { name: '智慧学习系统', status: 'connected', desc: '实时同步课堂参与、作业表现。', icon: Reading },
      { name: '个性化路径规划', status: 'connected', desc: '基于薄弱点动态生成复习计划。', icon: Compass },
      { name: '智能体创作平台', status: 'connected', desc: '科研成果与创作 Agent 的学分转化。', icon: Cpu }
    ]
  },
  {
    title: '就业与生涯护航',
    systems: [
      { name: '岗位精准撮合平台', status: 'connected', desc: '基于学情画像的“人岗匹配”推荐。', icon: Connection },
      { name: 'AI 模拟面试中心', status: 'connected', desc: '全真面试模拟与表达能力量化评估。', icon: Mic },
      { name: '简历实时诊断', status: 'connected', desc: '技能树与岗位需求缺口的穿透分析。', icon: List },
      { name: '职业生涯规划', status: 'connected', desc: '预测未来定向，锚定职业发展路径。', icon: Flag }
    ]
  },
  {
    title: '身心健康与后勤',
    systems: [
      { name: '心理健康顾问', status: 'connected', desc: '社交频率与负面情绪倾向监测。', icon: User },
      { name: '智慧后勤 / IoT', status: 'connected', desc: '宿舍门禁与作息节律数据同步。', icon: House },
      { name: '智能助研系统', status: 'connected', desc: '科研数据对冲，实现学业风险评估。', icon: Promotion }
    ]
  }
]
</script>

<template>
  <div class="defense-view">
    <div class="view-header">
      <h1 class="view-title">跨系统联动防御网 (Ecosystem Defense)</h1>
      <p class="view-desc">打破数据孤岛。通过跨系统协同，实现对学生个体的全面理解与精准保护。</p>
    </div>

    <div class="ecosystem-container">
      <div v-for="cat in categories" :key="cat.title" class="cat-group">
        <h2 class="cat-title">{{ cat.title }}</h2>
        <div class="systems-grid">
          <div v-for="sys in cat.systems" :key="sys.name" class="system-card glass-card">
            <div class="sys-header">
              <div class="sys-icon">
                <el-icon><component :is="sys.icon" /></el-icon>
              </div>
              <div class="sys-status">
                <span class="status-dot"></span>
                已双向联通
              </div>
            </div>
            <div class="sys-body">
              <h3 class="sys-name">{{ sys.name }}</h3>
              <p class="sys-desc">{{ sys.desc }}</p>
            </div>
            <div class="sys-footer">
              <el-button link type="primary" :icon="Link">穿透查看数据流</el-button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="defense-strategy glass-card">
      <div class="card-header">
        <el-icon><CircleCheck /></el-icon>
        <span>当前生效中的“无感柔性干预”策略</span>
      </div>
      <div class="strategy-content">
        <p>1. <b>熔断机制</b>：针对同一学生同一课程，两周内限制触发一次人工访谈工单，避免干预疲劳。</p>
        <p>2. <b>脱敏展示</b>：辅导员端仅展示归一化后的“作息指数”，隐私原始数据（如几点回宿）严格锁定。</p>
        <p>3. <b>科研抵顶</b>：若学生论文/竞赛获奖，系统自动下调 15% 的学业风险权重。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.defense-view {
  display: flex;
  flex-direction: column;
  gap: 32px;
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

.ecosystem-container {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.cat-group {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.cat-title {
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 12px;
}

.cat-title::before {
  content: '';
  width: 4px;
  height: 18px;
  background: var(--primary-color);
  border-radius: 2px;
}

.systems-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.system-card {
  padding: 24px;
  background: white !important;
  display: flex;
  flex-direction: column;
  gap: 16px;
  border: 1px solid rgba(0, 0, 0, 0.02);
  transition: all 0.3s ease;
}

.system-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.05);
  border-color: var(--primary-color);
}

.sys-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.sys-icon {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(249, 115, 22, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  color: var(--primary-color);
}

.sys-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: #10b981;
  font-weight: 700;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: #10b981;
  border-radius: 50%;
  box-shadow: 0 0 6px #10b981;
}

.sys-name {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 6px;
  color: var(--text-primary);
}

.sys-desc {
  font-size: 12px;
  color: var(--text-secondary);
  line-height: 1.5;
}

.sys-footer {
  margin-top: auto;
  border-top: 1px dashed #f1f5f9;
  padding-top: 12px;
}

.defense-strategy {
  padding: 32px;
  background: white !important;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 24px;
}

.strategy-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.strategy-content p {
  font-size: 14px;
  line-height: 1.6;
  margin: 0;
  color: var(--text-primary);
}
</style>

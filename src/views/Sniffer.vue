<script setup>
import { ref } from 'vue'
import { 
  CircleCheck, 
  Timer, 
  Histogram, 
  Place, 
  Coffee, 
  Reading,
  Monitor,
  Calendar,
  Notebook,
  Document,
  TrendCharts,
  Ticket,
  Collection,
  Star,
  Wallet,
  ChatDotRound,
  Connection,
  Microphone,
  Flag
} from '@element-plus/icons-vue'

const activeTab = ref('课程')
const activeHomework = ref([]) // 用于控制作业页签的展开/折叠
const activeExams = ref([]) // 用于控制考试页签的展开/折叠
const activeExtra = ref(['1']) // 用于控制课外页签的展开/折叠，默认展开第一项

const tabConfig = {
  '课程': {
    icon: Monitor,
    courses: [
      { name: '离散数学', teacher: '张教授', type: '必修', credits: 4.0, progress: 85, attendance: 95, homework: 90, exam: 88, score: 90 },
      { name: '计算机组成原理', teacher: '李博士', type: '必修', credits: 3.5, progress: 65, attendance: 88, homework: 70, exam: 75, score: 76 },
      { name: '数据结构与算法', teacher: '王研究员', type: '必修', credits: 4.0, progress: 92, attendance: 100, homework: 95, exam: 92, score: 94 },
      { name: '概率论与数理统计', teacher: '刘副教授', type: '必修', credits: 3.0, progress: 45, attendance: 40, homework: 30, exam: 65, score: 52 },
      { name: '人工智能导论', teacher: '张名师', type: '选修', credits: 2.0, progress: 78, attendance: 90, homework: 85, exam: 82, score: 84 },
      { name: '控制工程基础', teacher: '赵讲师', type: '必修', credits: 3.0, progress: 100, attendance: 92, homework: 85, exam: 80, score: 86 }
    ],
    insight: '【AI 洞察】《概率论》考勤与作业指标触发红色预警，建议立即参与周三的补习课程。'
  },
  '作业': {
    icon: Notebook,
    courseHomework: [
      {
        courseName: '离散数学',
        assignments: [
          { title: '集合论基础练习', chapter: '第一章', points: ['并集', '交集', '补集'], correct: 18, wrong: 2, mastery: 90 },
          { title: '二元关系综合题', chapter: '第二章', points: ['自反性', '传递性', '等价关系'], correct: 15, wrong: 5, mastery: 75 }
        ]
      },
      {
        courseName: '概率论与数理统计',
        assignments: [
          { title: '随机事件概率计算', chapter: '第一章', points: ['全概率公式', '贝叶斯公式'], correct: 8, wrong: 12, mastery: 40 },
          { title: '离散型随机变量', chapter: '第二章', points: ['分布列', '期望', '方差'], correct: 10, wrong: 10, mastery: 50 }
        ]
      },
      {
        courseName: '数据结构与算法',
        assignments: [
          { title: '线性表实操', chapter: '第二章', points: ['链表反转', '双向循环链表'], correct: 20, wrong: 0, mastery: 100 },
          { title: '栈与队列应用', chapter: '第三章', points: ['括号匹配', '迷宫求解'], correct: 17, wrong: 3, mastery: 85 }
        ]
      },
      {
        courseName: '计算机组成原理',
        assignments: [
          { title: '运算器设计专项', chapter: '第一章', points: ['补码计算', '浮点数表示'], correct: 16, wrong: 4, mastery: 80 },
          { title: '指令系统综合练习', chapter: '第二章', points: ['寻址方式', 'MIPS指令'], correct: 14, wrong: 6, mastery: 70 }
        ]
      },
      {
        courseName: '人工智能导论',
        assignments: [
          { title: '经典搜索算法实验', chapter: '第一章', points: ['A*搜索', '启发式函数'], correct: 19, wrong: 1, mastery: 95 },
          { title: '回归分析建模', chapter: '第二章', points: ['代价函数', '梯度下降'], correct: 15, wrong: 5, mastery: 75 }
        ]
      },
      {
        courseName: '控制工程基础',
        assignments: [
          { title: '传递函数建模', chapter: '第一章', points: ['拉氏变换', '方框图简化'], correct: 18, wrong: 2, mastery: 90 },
          { title: '系统稳定性分析', chapter: '第三章', points: ['劳斯判据', '稳态误差'], correct: 17, wrong: 3, mastery: 85 }
        ]
      }
    ],
    insight: '【AI 洞察】《概率论》作业中“全概率公式”章节错误率极高（60%），系统已将其标记为红色弱项。'
  },
  '考试': {
    icon: TrendCharts,
    courseExams: [
      {
        courseName: '离散数学',
        exams: [
          { title: '2025-2026 第一学期期中考试', type: '校考', score: 88, total: 100, grade: 'A', ratio: '前 12%', points: ['命题逻辑', '图论基础'] },
          { title: '第二章：集合论阶段测试', type: '专业内阶段性测试', score: 95, total: 100, grade: 'A+', ratio: '前 3%', points: ['等价关系', '全序集'] }
        ]
      },
      {
        courseName: '大学物理',
        exams: [
          { title: '全国大学物理统考', type: '国家统考', score: 62, total: 100, grade: 'C', ratio: '前 65%', points: ['经典力学', '热力学'] },
          { title: '期末模拟考', type: '校考', score: 78, total: 100, grade: 'B', ratio: '前 35%', points: ['光学', '电磁学'] }
        ]
      },
      {
        courseName: '计算机组成原理',
        exams: [
          { title: '期末闭卷考试', type: '校考', score: 82, total: 100, grade: 'B+', ratio: '前 25%', points: ['CPU架构', '流水线技术'] }
        ]
      },
      {
        courseName: '人工智能导论',
        exams: [
          { title: '大模型应用大作业/答辩', type: '专业内阶段性测试', score: 96, total: 100, grade: 'A+', ratio: '前 2%', points: ['Prompt工程', 'RLHF'] }
        ]
      },
      {
        courseName: '控制工程基础',
        exams: [
          { title: '期中统一测试', type: '校考', score: 85, total: 100, grade: 'A', ratio: '前 15%', points: ['频域分析', '根轨迹'] }
        ]
      }
    ],
    insight: '【AI 洞察】《大学物理》国家统考分数偏低（C级），低于全校平均水平，建议前置复习热力学模块。'
  },
  '考勤': {
    icon: CircleCheck,
    courseAttendance: [
      {
        courseName: '离散数学',
        totalClasses: 16,
        records: ['normal', 'normal', 'normal', 'leave', 'normal', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future', 'future', 'future', 'future', 'future']
      },
      {
        courseName: '大学物理',
        totalClasses: 16,
        records: ['normal', 'absence', 'normal', 'normal', 'absence', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future', 'future', 'future', 'future', 'future']
      },
      {
        courseName: '计算机组成原理',
        totalClasses: 12,
        records: ['normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future', 'future', 'future']
      },
      {
        courseName: '人工智能导论',
        totalClasses: 10,
        records: ['normal', 'normal', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future', 'future']
      },
      {
        courseName: '数据结构与算法',
        totalClasses: 20,
        records: ['normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future', 'future', 'future', 'future', 'future', 'future', 'future']
      },
      {
        courseName: '控制工程基础',
        totalClasses: 12,
        records: ['normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'normal', 'future', 'future', 'future', 'future']
      }
    ],
    insight: '【AI 洞察】《大学物理》近期出现 2 次缺勤，已触发二级预警，建议辅导员进行谈话。'
  },
  '项目': {
    icon: Document,
    projects: [
      {
        name: '分布式系统基础实验',
        type: '常规课业项目',
        topic: '基于 Raft 协议的小型分布式键值存储实现',
        leader: '张志明',
        myRole: '核心开发',
        content: '负责 Raft 共识协议中日志复制模块的编写，以及 Leader 选举心跳机制的性能优化。',
        attachments: ['实验报告_v2.pdf', 'SourceCode_Core.zip'],
        contribution: 82,
        drag: 15,
        status: 'warning',
        performanceText: '进度稍显滞后',
        performanceDesc: '目前代码提交频率在近 3 天出现明显下滑，导致模块联调进度受到约 15% 的影响。'
      },
      {
        name: 'AI 大模型应用先锋小组',
        type: '特别项目组',
        topic: '多模态 Agent 在医疗预诊场景的微调与部署研究',
        leader: '本人',
        myRole: '项目组长',
        content: '统筹 Agent 全局逻辑架构，主导 RAG 检索增强技术的集成，并解决模型在低算力环境下的量化压缩问题。',
        attachments: ['技术白皮书.docx', '原型演示.mp4', '专利申报初稿.pdf'],
        contribution: 98,
        drag: 0,
        status: 'excellent',
        performanceText: '卓越领军',
        performanceDesc: '作为组长承担了近 98% 的技术攻坚工作，不仅提前完成开发，还为团队整理了 10 份高质量技术文档。'
      }
    ],
    insight: '【AI 洞察】你在“特别项目组”中表现出极强的领军能力，但在“常规实验”中的活跃度明显被稀释，需警惕顾此失彼。'
  },
  '课外': {
    icon: Star,
    library: [
      { name: '《深度学习》', category: '人工智能', times: 4, time: '2026-03-10' },
      { name: '《三体》', category: '科幻文学', times: 1, time: '2026-02-15' },
      { name: '《控制理论基础》', category: '专业课外', times: 2, time: '2026-03-05' }
    ],
    knowledgeBase: [
      { topic: '分布式共识算法优化', aiChats: 128 },
      { topic: 'RAG 技术架构演进', aiChats: 64 },
      { topic: '考研英语词汇速记', aiChats: 32 }
    ],
    activities: [
      { name: '多模态大模型技术闭门研讨会', type: '研讨小组', date: '2026-03-14' },
      { name: '分布式一致性协议算法探究', type: '研讨小组', date: '2026-03-11' },
      { name: '华为昇腾技术校园行', type: '课外讲座', date: '2026-03-12' },
      { name: '网络安全前沿技术讲座', type: '课外讲座', date: '2026-03-15' },
      { name: '摄影协会春季采风', type: '校内社团', date: '2026-03-08' },
      { name: '春季田径运动会项目筹备', type: '校内社团', date: '2026-03-20', status: 'upcoming' }
    ],
    insight: '【AI 洞察】课外表现呈现鲜明的“技术驱动”特征，大模型对话频率极高且深度集中在专业前沿，建议尝试投稿相关学术期刊。'
  },
  '一卡通': {
    icon: Wallet,
    cardInfo: {
      balance: 456.80,
      cardNumber: '6228 **** **** 8810',
      status: '正常'
    },
    transactions: [
      { id: 1, type: 'consume', category: '餐饮', title: '一号食堂-午餐', amount: -15.50, time: '2026-03-16 12:15' },
      { id: 2, type: 'recharge', category: '充值', title: '支付宝自动充值', amount: 200.00, time: '2026-03-16 09:30' },
      { id: 3, type: 'consume', category: '商超', title: '教育超市-零食', amount: -28.00, time: '2026-03-15 18:45' },
      { id: 4, type: 'consume', category: '交通', title: '校园巴士', amount: -1.00, time: '2026-03-15 08:30' },
      { id: 5, type: 'consume', category: '借阅', title: '强制超期罚款', amount: -2.00, time: '2026-03-14 10:00' }
    ],
    spendingStats: [
      { name: '餐饮美食', value: 45, color: '#f97316' },
      { name: '休闲商超', value: 25, color: '#3b82f6' },
      { name: '出行交通', value: 15, color: '#8b5cf6' },
      { name: '其他支出', value: 15, color: '#94a3b8' }
    ],
    insight: '【AI 洞察】本周平均日活跃消费 3.5 次，充值频率稳定，未出现“异常大额消费”或“长期零消费”预警。'
  }
}

const detailedMetrics = [
  { label: '综合学情指数', value: 78, trend: '+3%', icon: Histogram },
  { label: '预警关联度', value: 15, trend: '-2%', icon: Timer, reverse: true },
  { label: '社交活跃度', value: 42, trend: '+5%', icon: Place },
  { label: '生理节律指数', value: 88, trend: '稳定', icon: Coffee }
]

const recentIncidents = [
  { time: '今天 12:15', event: '《项目》：分布式实验代码提交(v3.1)', type: 'info' },
  { time: '昨天 23:30', event: '深夜高频访问《代数》知识点', type: 'info' },
  { time: '昨天 10:00', event: '《离散数学》作业得分 A（95分）', type: 'success' },
  { time: '2天前', event: '常规实验活跃度连续 3 日低于均值', type: 'warning' },
  { time: '2天前 14:00', event: '成功领取《AI 先锋小组》项目组长勋章', type: 'success' },
  { time: '3天前', event: '连续 48 小时未在图书馆刷卡', type: 'warning' },
  { time: '4天前', event: '《物理统考》成绩发布，等级为 C', type: 'danger' },
  { time: '5天前', event: '一卡通三餐记录规律度大幅下降', type: 'warning' },
  { time: '6天前', event: '知识库新增对话 45 轮，聚焦 RLHF', type: 'info' },
  { time: '1周前', event: '成功预约下周三实验室 302 工位', type: 'success' },
  { time: '1周前', event: '摄影协会采风活动报名成功', type: 'info' }
]
</script>

<template>
  <div class="sniffer-view">
    <div class="view-header">
      <h1 class="view-title">多模态数据嗅探器 (Data Sniffer)</h1>
      <p class="view-desc">全息学情画像：通过 360 度维度捕捉您的学业表现与行为轨迹。</p>
    </div>

    <!-- 顶部总览 -->
    <div class="metrics-grid">
      <div v-for="m in detailedMetrics" :key="m.label" class="metric-card glass-card">
        <div class="m-icon-box">
          <el-icon><component :is="m.icon" /></el-icon>
        </div>
        <div class="m-content">
          <div class="m-label">{{ m.label }}</div>
          <div class="m-val-row">
            <span class="m-value">{{ m.value }}%</span>
            <span class="m-trend" :class="{ up: m.trend.includes('+'), down: m.trend.includes('-'), reverse: m.reverse }">
              {{ m.trend }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="main-content-row">
      <!-- 左侧：多维页签详情 -->
      <div class="sniffer-tabs-card glass-card">
        <el-tabs v-model="activeTab" class="custom-tabs">
          <el-tab-pane v-for="(cfg, label) in tabConfig" :key="label" :name="label">
            <template #label>
              <span class="tab-label-custom">
                <el-icon><component :is="cfg.icon" /></el-icon>
                {{ label }}
              </span>
            </template>
            
            <div class="tab-content-inner">
              <!-- 课程页签专用布局 -->
              <div v-if="label === '课程'" class="course-list-area">
                <div class="course-header-row">
                  <div class="ch-info">课程详情</div>
                  <div class="ch-metrics">进度 / 考勤 / 作业 / 考试 / 综合</div>
                </div>
                <div v-for="course in cfg.courses" :key="course.name" class="course-bar-card" :class="{ 'warning-row': course.score < 60 }">
                  <div class="c-main-info">
                    <div class="c-name-row">
                      <div class="c-name">{{ course.name }}</div>
                      <el-tag :type="course.type === '必修' ? 'danger' : 'success'" size="small" effect="plain" class="c-type-tag">
                        {{ course.type }}
                      </el-tag>
                    </div>
                    <div class="c-sub-info">
                      <span class="c-teacher">教师：{{ course.teacher }}</span>
                      <span class="c-divider">|</span>
                      <span class="c-credits">学分：{{ course.credits }}</span>
                    </div>
                  </div>
                  <div class="c-metrics-row">
                    <div class="c-m-item">
                      <div class="c-m-label">进度</div>
                      <div class="c-m-val">{{ course.progress }}%</div>
                    </div>
                    <div class="c-m-item">
                      <div class="c-m-label">考勤</div>
                      <div class="c-m-val" :class="{ 'danger-text': course.attendance < 60 }">{{ course.attendance }}%</div>
                    </div>
                    <div class="c-m-item">
                      <div class="c-m-label">作业</div>
                      <div class="c-m-val">{{ course.homework }}%</div>
                    </div>
                    <div class="c-m-item">
                      <div class="c-m-label">考试</div>
                      <div class="c-m-val">{{ course.exam }}</div>
                    </div>
                    <div class="c-m-item highlight">
                      <div class="c-m-label">综合</div>
                      <div class="c-m-val">{{ course.score }}</div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- 作业页签专用布局 -->
              <div v-else-if="label === '作业'" class="homework-list-area">
                <el-collapse v-model="activeHomework" class="custom-hw-collapse">
                  <el-collapse-item 
                    v-for="course in cfg.courseHomework" 
                    :key="course.courseName" 
                    :name="course.courseName"
                  >
                    <template #title>
                      <div class="hw-group-header">
                        <el-icon><Notebook /></el-icon>
                        <span class="hw-course-name">{{ course.courseName }}</span>
                        <el-tag size="small" round effect="dark" type="info">{{ course.assignments.length }} 次作业</el-tag>
                        <div v-if="course.assignments.some(a => a.mastery < 60)" class="hw-alert-dot"></div>
                      </div>
                    </template>
                    
                    <div class="hw-cards-grid">
                      <div v-for="hw in course.assignments" :key="hw.title" class="hw-card" :class="{ 'hw-low': hw.mastery < 60 }">
                        <div class="hw-top">
                          <div class="hw-title-box">
                            <span class="hw-chapter">{{ hw.chapter }}</span>
                            <div class="hw-title">{{ hw.title }}</div>
                          </div>
                          <div class="hw-mastery-tag">{{ hw.mastery }}% 掌握</div>
                        </div>
                        <div class="hw-points">
                          <span v-for="p in hw.points" :key="p" class="p-tag"># {{ p }}</span>
                        </div>
                        <div class="hw-bottom">
                          <div class="hw-stat">
                            <span class="s-correct">对 {{ hw.correct }}</span>
                            <span class="s-divider">/</span>
                            <span class="s-wrong">错 {{ hw.wrong }}</span>
                          </div>
                          <el-progress 
                            :percentage="hw.mastery" 
                            :show-text="false" 
                            :stroke-width="6"
                            :status="hw.mastery < 60 ? 'exception' : 'success'"
                          />
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </div>
              <!-- 考试页签专用布局 -->
              <div v-else-if="label === '考试'" class="exam-list-area">
                <el-collapse v-model="activeExams" class="custom-hw-collapse">
                  <el-collapse-item 
                    v-for="course in cfg.courseExams" 
                    :key="course.courseName" 
                    :name="course.courseName"
                  >
                    <template #title>
                      <div class="hw-group-header">
                        <el-icon><TrendCharts /></el-icon>
                        <span class="hw-course-name">{{ course.courseName }}</span>
                        <el-tag size="small" round effect="dark" type="info">{{ course.exams.length }} 场考试</el-tag>
                        <div v-if="course.exams.some(ex => ex.grade.toLowerCase().includes('c') || ex.grade.toLowerCase().includes('d'))" class="hw-alert-dot"></div>
                      </div>
                    </template>
                    
                    <div class="exam-cards-box">
                      <div v-for="ex in course.exams" :key="ex.title" class="exam-card" :class="ex.grade.toLowerCase().includes('c') ? 'exam-low' : ''">
                        <div class="ex-left">
                          <div class="ex-type-badge">{{ ex.type }}</div>
                          <div class="ex-title">{{ ex.title }}</div>
                          <div class="ex-points">
                            重点监测：<span v-for="p in ex.points" :key="p" class="ex-p">{{ p }}</span>
                          </div>
                        </div>
                        <div class="ex-right">
                          <div class="ex-grade-box">
                            <div class="ex-grade" :class="ex.grade.charAt(0)">{{ ex.grade }}</div>
                            <div class="ex-ratio">{{ ex.ratio }}</div>
                          </div>
                          <div class="ex-score-box">
                            <span class="ex-val">{{ ex.score }}</span>
                            <span class="ex-total">/ {{ ex.total }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </div>

              <!-- 考勤页签专用布局 -->
              <div v-else-if="label === '考勤'" class="attendance-list-area">
                <el-collapse v-model="activeExams" class="custom-hw-collapse">
                  <el-collapse-item 
                    v-for="course in cfg.courseAttendance" 
                    :key="course.courseName" 
                    :name="course.courseName"
                  >
                    <template #title>
                      <div class="hw-group-header">
                        <el-icon><Calendar /></el-icon>
                        <span class="hw-course-name">{{ course.courseName }}</span>
                        <el-tag size="small" round effect="dark" type="info">已排 {{ course.totalClasses }} 课时</el-tag>
                        <div v-if="course.records.includes('absence')" class="hw-alert-dot"></div>
                      </div>
                    </template>
                    
                    <div class="att-detail-box">
                      <div class="att-legend">
                        <div class="l-item"><span class="l-dot normal"></span> 正常出勤</div>
                        <div class="l-item"><span class="l-dot absence"></span> 缺勤</div>
                        <div class="l-item"><span class="l-dot leave"></span> 请假</div>
                        <div class="l-item"><span class="l-dot future"></span> 未开始</div>
                      </div>
                      <div class="att-dots-grid">
                        <div 
                          v-for="(status, index) in course.records" 
                          :key="index" 
                          class="att-dot-wrapper"
                        >
                          <el-tooltip :content="`第 ${index+1} 课时：${status === 'normal' ? '出勤' : (status === 'absence' ? '缺勤' : (status === 'leave' ? '请假' : '未开始'))}`" placement="top">
                            <div class="att-dot" :class="status"></div>
                          </el-tooltip>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </div>

              <!-- 项目页签专用布局 -->
              <div v-else-if="label === '项目'" class="experiment-list-area">
                <div v-for="proj in cfg.projects" :key="proj.name" class="proj-card glass-card" :class="proj.status">
                  <div class="proj-header">
                    <div class="p-title-box">
                      <div class="p-name-row">
                        <h3 class="p-name">{{ proj.name }}</h3>
                        <div class="proj-badge">{{ proj.type }}</div>
                      </div>
                      <p class="p-topic">课题：{{ proj.topic }}</p>
                    </div>
                    <div class="p-status-tag">
                      <el-tag :type="proj.status === 'excellent' ? 'success' : 'warning'" effect="dark">
                        {{ proj.performanceText }}
                      </el-tag>
                    </div>
                  </div>

                  <div class="proj-body">
                    <div class="p-info-grid">
                      <div class="p-info-item">
                        <span class="p-label">项目组长</span>
                        <span class="p-val">{{ proj.leader }}</span>
                      </div>
                      <div class="p-info-item">
                        <span class="p-label">本人承担责任</span>
                        <span class="p-val highlight">{{ proj.myRole }}</span>
                      </div>
                    </div>

                    <div class="p-section">
                      <div class="p-label">研究内容 / 职责描述</div>
                      <div class="p-text">{{ proj.content }}</div>
                    </div>

                    <div class="p-section">
                      <div class="p-label">关联附件</div>
                      <div class="p-attachments">
                        <div v-for="file in proj.attachments" :key="file" class="att-file">
                          <el-icon><Document /></el-icon>
                          <span>{{ file }}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="proj-footer">
                    <div class="p-eval-box">
                      <div class="eval-item">
                        <div class="e-label">个人贡献度</div>
                        <el-progress :percentage="proj.contribution" color="#10b981" :stroke-width="8" />
                      </div>
                      <div class="eval-item">
                        <div class="e-label">项目拖累度 / 风险点</div>
                        <el-progress :percentage="proj.drag" color="#f43f5e" :stroke-width="8" />
                      </div>
                    </div>
                    <div class="performance-desc">
                      <b>表现点评：</b>{{ proj.performanceDesc }}
                    </div>
                  </div>
                </div>
              </div>

              <!-- 课外页签专用布局 -->
              <div v-else-if="label === '课外'" class="extra-list-area">
                <el-collapse v-model="activeExtra" accordion class="custom-extra-collapse">
                  <!-- 1. 知识库与 AI 对话 -->
                  <el-collapse-item name="1">
                    <template #title>
                      <div class="extra-group-header">
                        <el-icon><ChatDotRound /></el-icon>
                        <span>知识库与 AI 对话</span>
                      </div>
                    </template>
                    <div class="extra-item-content">
                       <div v-for="kb in cfg.knowledgeBase" :key="kb.topic" class="kb-row">
                        <div class="kb-topic">{{ kb.topic }}</div>
                        <div class="kb-chat-tag">
                          <el-icon><ChatDotRound /></el-icon>
                          {{ kb.aiChats }} 次对话
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>

                  <!-- 2. 研讨小组 -->
                  <el-collapse-item name="2">
                    <template #title>
                      <div class="extra-group-header">
                        <el-icon><Connection /></el-icon>
                        <span>研讨小组</span>
                      </div>
                    </template>
                    <div class="extra-item-content">
                      <div class="s-activities-grid">
                        <div v-for="act in cfg.activities.filter(a => a.type === '研讨小组')" :key="act.name" class="act-item">
                          <div class="act-type">{{ act.type }}</div>
                          <div class="act-name">{{ act.name }}</div>
                          <div class="act-date">{{ act.date }}</div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>

                  <!-- 3. 图书馆借阅 -->
                  <el-collapse-item name="3">
                    <template #title>
                      <div class="extra-group-header">
                        <el-icon><Reading /></el-icon>
                        <span>图书馆借阅</span>
                      </div>
                    </template>
                    <div class="extra-item-content">
                      <div v-for="book in cfg.library" :key="book.name" class="book-row">
                        <div class="b-info">
                          <div class="b-name">{{ book.name }}</div>
                          <div class="b-cat">{{ book.category }}</div>
                        </div>
                        <div class="b-stats">
                          <div class="b-times">{{ book.times }} 次</div>
                          <div class="b-date">{{ book.time }}</div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>

                  <!-- 4. 课外讲座 -->
                  <el-collapse-item name="4">
                    <template #title>
                      <div class="extra-group-header">
                        <el-icon><Microphone /></el-icon>
                        <span>课外讲座</span>
                      </div>
                    </template>
                    <div class="extra-item-content">
                      <div class="s-activities-grid">
                        <div v-for="act in cfg.activities.filter(a => a.type === '课外讲座')" :key="act.name" class="act-item">
                          <div class="act-type">{{ act.type }}</div>
                          <div class="act-name">{{ act.name }}</div>
                          <div class="act-date">{{ act.date }}</div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>

                  <!-- 5. 校内社团 -->
                  <el-collapse-item name="5">
                    <template #title>
                      <div class="extra-group-header">
                        <el-icon><Flag /></el-icon>
                        <span>校内社团</span>
                      </div>
                    </template>
                    <div class="extra-item-content">
                      <div class="s-activities-grid">
                        <div v-for="act in cfg.activities.filter(a => a.type === '校内社团')" :key="act.name" class="act-item" :class="{ 'upcoming': act.status === 'upcoming' }">
                          <div class="act-type">{{ act.type }}</div>
                          <div class="act-name">{{ act.name }}</div>
                          <div class="act-date">{{ act.date }}</div>
                        </div>
                      </div>
                    </div>
                  </el-collapse-item>
                </el-collapse>
              </div>

              <!-- 一卡通页签专用布局 -->
              <div v-else-if="label === '一卡通'" class="wallet-list-area">
                <div class="wallet-container">
                  <!-- 顶部卡片与图表区 -->
                  <div class="wallet-top-section">
                    <!-- 仿真卡片 -->
                    <div class="campus-card-viz">
                      <div class="card-chip"></div>
                      <div class="card-brand">CAMPUS SMART CARD</div>
                      <div class="card-balance">
                        <div class="b-label">当前余额 (CNY)</div>
                        <div class="b-val">¥ {{ cfg.cardInfo.balance.toFixed(2) }}</div>
                      </div>
                      <div class="card-footer">
                        <div class="c-num">{{ cfg.cardInfo.cardNumber }}</div>
                        <div class="c-status">
                          <span class="status-dot"></span> {{ cfg.cardInfo.status }}
                        </div>
                      </div>
                    </div>

                    <!-- 支出分析图表 -->
                    <div class="spending-chart-box glass-card">
                      <div class="s-card-header">月度支出分类</div>
                      <div class="s-chart-content">
                        <div class="donut-container">
                          <svg viewBox="0 0 36 36" class="donut-svg">
                            <circle class="donut-ring" cx="18" cy="18" r="15.915" fill="transparent" stroke="#f1f5f9" stroke-width="3"></circle>
                            <circle v-for="(stat, idx) in cfg.spendingStats" 
                                    :key="idx"
                                    class="donut-segment" 
                                    cx="18" cy="18" r="15.915" 
                                    fill="transparent" 
                                    :stroke="stat.color" 
                                    stroke-width="4" 
                                    :stroke-dasharray="`${stat.value} ${100 - stat.value}`" 
                                    :stroke-dashoffset="100 - cfg.spendingStats.slice(0, idx).reduce((acc, s) => acc + s.value, 0) + 25">
                            </circle>
                          </svg>
                          <div class="donut-inner">
                            <span class="inner-label">总支出</span>
                            <span class="inner-val">¥864</span>
                          </div>
                        </div>
                        <div class="chart-legend">
                          <div v-for="stat in cfg.spendingStats" :key="stat.name" class="legend-item">
                            <span class="l-dot" :style="{ backgroundColor: stat.color }"></span>
                            <span class="l-name">{{ stat.name }}</span>
                            <span class="l-val">{{ stat.value }}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- 流水看板 -->
                  <div class="transaction-panel">
                    <div class="panel-header">最近收支账单</div>
                    <div class="trans-list">
                      <div v-for="tr in cfg.transactions" :key="tr.id" class="tr-row">
                        <div class="tr-left">
                          <div class="tr-icon-box" :class="tr.category">
                            <el-icon v-if="tr.category === '餐饮'"><Coffee /></el-icon>
                            <el-icon v-else-if="tr.category === '充值'"><Wallet /></el-icon>
                            <el-icon v-else-if="tr.category === '商超'"><Ticket /></el-icon>
                            <el-icon v-else><Collection /></el-icon>
                          </div>
                          <div class="tr-info">
                            <div class="tr-title">{{ tr.title }}</div>
                            <div class="tr-time">{{ tr.time }}</div>
                          </div>
                        </div>
                        <div class="tr-right" :class="tr.type">
                          {{ tr.amount > 0 ? '+' : '' }}{{ tr.amount.toFixed(2) }}
                        </div>
                      </div>
                    </div>
                    <div class="panel-footer">查看全部流水明细 ></div>
                  </div>
                </div>
              </div>

              <!-- 其他普通页签布局 -->
              <div v-else class="metrics-viz-area">
                <div v-for="item in cfg.metrics" :key="item.name" class="viz-row">
                  <div class="viz-info">
                    <span>{{ item.name }}</span>
                    <span class="viz-val">{{ item.value }}%</span>
                  </div>
                  <el-progress 
                    :percentage="item.value" 
                    :status="item.status === 'exception' ? 'exception' : (item.status === 'warning' ? 'warning' : 'success')" 
                    :stroke-width="12" 
                  />
                </div>
              </div>

              <div class="tab-ai-insight">
                <el-icon><CircleCheck /></el-icon>
                <span>{{ cfg.insight }}</span>
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </div>

      <!-- 右侧：固定日志 -->
      <div class="side-logs-panel">
        <div class="incident-card glass-card">
          <div class="card-header">
            <el-icon><Timer /></el-icon>
            <span>学情异动日志</span>
          </div>
          <div class="incident-list">
            <div v-for="inc in recentIncidents" :key="inc.event" class="i-row" :class="inc.type">
              <div class="i-time">{{ inc.time }}</div>
              <div class="i-event">{{ inc.event }}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.sniffer-view {
  padding: 0 4px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  height: 100%;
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

.metrics-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.metric-card {
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  background: white !important;
}

.m-icon-box {
  width: 48px;
  height: 48px;
  border-radius: 14px;
  background: rgba(249, 115, 22, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary-color);
  font-size: 24px;
}

.m-label {
  font-size: 13px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.m-val-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.m-value {
  font-size: 22px;
  font-weight: 800;
  color: var(--text-primary);
}

.m-trend {
  font-size: 12px;
  font-weight: 600;
}

.m-trend.up { color: #10b981; }
.m-trend.down { color: #ef4444; }
.m-trend.reverse.up { color: #ef4444; }
.m-trend.reverse.down { color: #10b981; }

/* 布局调整 */
.main-content-row {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 24px;
  flex: 1;
}

.sniffer-tabs-card {
  padding: 24px;
  background: white !important;
  display: flex;
  flex-direction: column;
}

.custom-tabs :deep(.el-tabs__header) {
  margin-bottom: 30px;
}

.tab-label-custom {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
}

.tab-content-inner {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.metrics-viz-area {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.viz-row {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.viz-info {
  display: flex;
  justify-content: space-between;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}

.viz-val {
  color: var(--primary-color);
}

.tab-ai-insight {
  padding: 20px;
  background: rgba(16, 185, 129, 0.05);
  border-radius: 16px;
  border-left: 4px solid #10b981;
  display: flex;
  gap: 12px;
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-primary);
}

.tab-ai-insight i {
  color: #10b981;
  font-size: 20px;
  margin-top: 2px;
}

/* 右侧日志卡片 */
.side-logs-panel {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.incident-card {
  padding: 24px;
  background: white !important;
}

.card-header {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 20px;
  color: var(--text-primary);
}

.incident-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.i-row {
  padding: 12px;
  background: #f8fafc;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.i-row.warning {
  background: #fff7ed;
  border-left: 3px solid #f97316;
}

.i-time {
  font-size: 11px;
  color: var(--text-secondary);
  font-weight: 600;
}

.i-event {
  font-size: 13px;
  color: var(--text-primary);
  line-height: 1.4;
}

/* 课程列表专用样式 */
.course-list-area {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.course-header-row {
  display: flex;
  justify-content: space-between;
  padding: 0 16px;
  font-size: 12px;
  color: var(--text-secondary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.course-bar-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: #f8fafc;
  border-radius: 16px;
  transition: all 0.3s ease;
  border: 1px solid transparent;
}

.course-bar-card:hover {
  background: white;
  border-color: var(--primary-color);
  transform: translateX(4px);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.08);
}

.course-bar-card.warning-row {
  background: #fff1f2;
}

.course-bar-card.warning-row:hover {
  border-color: #f43f5e;
}

.c-main-info {
  flex: 1;
}

.c-name-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.c-name {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.c-sub-info {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 12px;
  color: var(--text-secondary);
}

.c-divider {
  color: #e2e8f0;
}

.c-type-tag {
  font-weight: 700;
  border-radius: 4px;
}

.c-metrics-row {
  display: flex;
  gap: 32px;
  align-items: center;
}

.c-m-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  min-width: 60px;
}

.c-m-label {
  font-size: 11px;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.c-m-val {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
}

.c-m-item.highlight .c-m-val {
  color: var(--primary-color);
  font-size: 18px;
}

/* 作业列表专用样式 */
.homework-list-area {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.hw-course-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hw-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  width: 100%;
  position: relative;
}

.hw-course-name {
  flex: none;
}

.hw-alert-dot {
  width: 8px;
  height: 8px;
  background: #f43f5e;
  border-radius: 50%;
  box-shadow: 0 0 8px #f43f5e;
  margin-left: 4px;
}

/* 折叠面板样式优化 */
.custom-hw-collapse {
  border: none !important;
}

.custom-hw-collapse :deep(.el-collapse-item__header) {
  height: auto;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
  background: transparent;
}

.custom-hw-collapse :deep(.el-collapse-item__wrap) {
  border: none;
  background: transparent;
  padding-top: 16px;
}

.custom-hw-collapse :deep(.el-collapse-item__content) {
  padding-bottom: 24px;
}

.hw-cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 16px;
}

.hw-card {
  background: #f8fafc;
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.hw-card:hover {
  background: white;
  border-color: var(--primary-color);
  box-shadow: 0 4px 12px rgba(249, 115, 22, 0.08);
}

.hw-card.hw-low {
  background: #fff1f2;
}

.hw-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.hw-chapter {
  font-size: 11px;
  font-weight: 700;
  color: var(--primary-color);
  text-transform: uppercase;
}

.hw-title {
  font-size: 14px;
  font-weight: 700;
  margin-top: 2px;
  color: var(--text-primary);
}

.hw-mastery-tag {
  font-size: 12px;
  font-weight: 800;
  color: var(--primary-color);
}

.hw-points {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.p-tag {
  font-size: 11px;
  color: var(--text-secondary);
  background: white;
  padding: 2px 8px;
  border-radius: 4px;
  border: 1px solid #e2e8f0;
}

.hw-bottom {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: auto;
}

.hw-stat {
  font-size: 12px;
  display: flex;
  gap: 8px;
  align-items: center;
}

.s-correct { color: #10b981; font-weight: 700; }
.s-wrong { color: #f43f5e; font-weight: 700; }
.s-divider { color: #cbd5e1; }

/* 考试列表专用样式 */
.exam-list-area {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.exam-course-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.exam-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  padding-bottom: 8px;
}

.exam-cards-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.exam-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  background: #f8fafc;
  border-radius: 20px;
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.exam-card:hover {
  background: white;
  border-color: var(--primary-color);
  box-shadow: 0 10px 30px rgba(249, 115, 22, 0.1);
  transform: scale(1.01);
}

.exam-card.exam-low {
  background: #fff1f2;
}

.ex-left {
  flex: 1;
}

.ex-type-badge {
  display: inline-block;
  padding: 2px 10px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.ex-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.ex-points {
  font-size: 12px;
  color: var(--text-secondary);
}

.ex-p {
  margin-right: 12px;
  color: var(--primary-color);
  font-weight: 600;
}

.ex-right {
  display: flex;
  align-items: center;
  gap: 40px;
}

.ex-grade-box {
  text-align: center;
  min-width: 60px;
}

.ex-grade {
  font-size: 28px;
  font-weight: 900;
}

.ex-grade.A { color: #10b981; }
.ex-grade.B { color: #f59e0b; }
.ex-grade.C { color: #f43f5e; }

.ex-ratio {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.ex-score-box {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.ex-val {
  font-size: 32px;
  font-weight: 800;
  color: var(--text-primary);
}

.ex-total {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 考试列表专用样式 */
.exam-list-area {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.exam-course-group {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.exam-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 18px;
  font-weight: 700;
  color: var(--text-primary);
  padding-bottom: 8px;
}

.exam-cards-box {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.exam-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px;
  background: #f8fafc;
  border-radius: 20px;
  border: 1px solid transparent;
  transition: all 0.3s ease;
}

.exam-card:hover {
  background: white;
  border-color: var(--primary-color);
  box-shadow: 0 10px 30px rgba(249, 115, 22, 0.1);
  transform: scale(1.01);
}

.exam-card.exam-low {
  background: #fff1f2;
}

.ex-left {
  flex: 1;
}

.ex-type-badge {
  display: inline-block;
  padding: 2px 10px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.ex-title {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.ex-points {
  font-size: 12px;
  color: var(--text-secondary);
}

.ex-p {
  margin-right: 12px;
  color: var(--primary-color);
  font-weight: 600;
}

.ex-right {
  display: flex;
  align-items: center;
  gap: 40px;
}

.ex-grade-box {
  text-align: center;
  min-width: 60px;
}

.ex-grade {
  font-size: 28px;
  font-weight: 900;
}

.ex-grade.A { color: #10b981; }
.ex-grade.B { color: #f59e0b; }
.ex-grade.C { color: #f43f5e; }

.ex-ratio {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 4px;
}

.ex-score-box {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.ex-val {
  font-size: 32px;
  font-weight: 800;
  color: var(--text-primary);
}

.ex-total {
  font-size: 14px;
  color: var(--text-secondary);
}

/* 考勤列表专用样式 */
.attendance-list-area {
  display: flex;
  flex-direction: column;
}

.att-detail-box {
  padding: 10px 0;
}

.att-legend {
  display: flex;
  gap: 20px;
  margin-bottom: 24px;
  font-size: 12px;
  color: var(--text-secondary);
  background: #f8fafc;
  padding: 12px 20px;
  border-radius: 10px;
  width: fit-content;
}

.l-item {
  display: flex;
  align-items: center;
  gap: 6px;
}

.l-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.l-dot.normal { background: #10b981; }
.l-dot.absence { background: #f43f5e; box-shadow: 0 0 6px #f43f5e; }
.l-dot.leave { background: #94a3b8; }
.l-dot.future { background: #e2e8f0; }

.att-dots-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.att-dot {
  width: 24px;
  height: 24px;
  border-radius: 6px;
  transition: all 0.2s ease;
  cursor: help;
}

.att-dot.normal { background: #10b981; }
.att-dot.absence { background: #f43f5e; animation: pulse-red 2s infinite; }
.att-dot.leave { background: #94a3b8; }
.att-dot.future { background: #ffffff; border: 2px solid #e2e8f0; }

.att-dot:hover {
  transform: scale(1.2);
}

@keyframes pulse-red {
  0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.7); }
  70% { transform: scale(1.05); box-shadow: 0 0 0 10px rgba(244, 63, 94, 0); }
  100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
}

/* 项目列表专用样式 */
.experiment-list-area {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.proj-card {
  padding: 24px;
  background: white !important;
  border-radius: 24px;
  border: 1px solid rgba(249, 115, 22, 0.05);
  position: relative;
  overflow: hidden;
}

.proj-badge {
  padding: 2px 10px;
  background: #f1f5f9;
  font-size: 10px;
  font-weight: 700;
  color: var(--text-secondary);
  border-radius: 4px;
  white-space: nowrap;
}

.p-name-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.proj-card.excellent {
  background: linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%) !important;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.proj-card.warning {
  background: linear-gradient(135deg, #ffffff 0%, #fff1f2 100%) !important;
  border: 1px solid rgba(244, 63, 94, 0.2);
}

.proj-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
}

.p-name {
  font-size: 20px;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 4px 0;
}

.p-topic {
  font-size: 14px;
  color: var(--text-secondary);
}

.p-info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.p-info-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.p-label {
  font-size: 12px;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.p-val {
  font-size: 15px;
  font-weight: 600;
  color: var(--text-primary);
}

.p-val.highlight {
  color: var(--primary-color);
}

.p-section {
  margin-bottom: 20px;
}

.p-text {
  font-size: 14px;
  line-height: 1.6;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.5);
  padding: 12px;
  border-radius: 12px;
  margin-top: 8px;
}

.p-attachments {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 10px;
}

.att-file {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 12px;
  color: var(--text-primary);
  cursor: pointer;
}

.att-file:hover {
  border-color: var(--primary-color);
  color: var(--primary-color);
}

.proj-footer {
  margin-top: 24px;
  padding-top: 24px;
  border-top: 1px dashed #e2e8f0;
}

.p-eval-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  margin-bottom: 16px;
}

.e-label {
  font-size: 12px;
  font-weight: 700;
  margin-bottom: 8px;
}

.performance-desc {
  font-size: 13px;
  line-height: 1.6;
  color: var(--text-primary);
  padding: 12px;
  border-radius: 8px;
  background: rgba(0, 0, 0, 0.02);
}

.proj-card.excellent .proj-badge {
  background: #10b981;
  color: white;
}

/* 课外列表专用样式 */
.extra-list-area {
  padding: 8px 0;
}

.custom-extra-collapse {
  border: none !important;
}

:deep(.custom-extra-collapse .el-collapse-item__header) {
  height: 64px;
  background: #f8fafc;
  border-radius: 16px;
  padding: 0 20px;
  border: none !important;
  margin-bottom: 12px;
  transition: all 0.3s ease;
}

:deep(.custom-extra-collapse .el-collapse-item__header.is-active) {
  background: white;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
  margin-bottom: 0;
}

:deep(.custom-extra-collapse .el-collapse-item__wrap) {
  border: none !important;
  background: white;
  border-bottom-left-radius: 16px;
  border-bottom-right-radius: 16px;
  margin-bottom: 12px;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.05);
}

:deep(.custom-extra-collapse .el-collapse-item__content) {
  padding: 24px;
  padding-top: 0;
}

.extra-group-header {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
}

.extra-group-header .el-icon {
  font-size: 20px;
  color: var(--primary-color);
}

.book-row {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px dashed #e2e8f0;
}

.book-row:last-child { border-bottom: none; }

.b-name {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.b-cat {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.b-stats {
  text-align: right;
}

.b-times {
  font-size: 13px;
  font-weight: 700;
  color: var(--primary-color);
}

.b-date {
  font-size: 11px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.kb-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: white;
  padding: 12px 16px;
  border-radius: 12px;
  margin-bottom: 12px;
}

.kb-topic {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.kb-chat-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #10b981;
  font-weight: 700;
}

.s-activities-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.act-item {
  background: white;
  padding: 16px;
  border-radius: 16px;
  border-left: 4px solid var(--primary-color);
}

.act-item.upcoming {
  border-left-color: #94a3b8;
  opacity: 0.8;
}

.act-type {
  font-size: 11px;
  font-weight: 700;
  color: var(--text-secondary);
  margin-bottom: 4px;
}

.act-name {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.act-date {
  font-size: 11px;
  color: var(--text-secondary);
}

/* 一卡通列表专用样式 */
.wallet-list-area {
  padding: 10px 0;
}

.wallet-container {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.wallet-top-section {
  display: flex;
  gap: 24px;
  align-items: stretch;
}

.campus-card-viz {
  flex: 1;
  height: 240px;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  border-radius: 24px;
  padding: 28px;
  color: white;
  position: relative;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.spending-chart-box {
  flex: 1;
  padding: 24px;
  background: white !important;
  border-radius: 24px;
  display: flex;
  flex-direction: column;
}

.s-card-header {
  font-size: 15px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.s-chart-content {
  display: flex;
  align-items: center;
  gap: 32px;
  height: 100%;
}

.donut-container {
  position: relative;
  width: 120px;
  height: 120px;
}

.donut-svg {
  transform: rotate(-90deg);
}

.donut-inner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
}

.inner-label {
  font-size: 11px;
  color: var(--text-secondary);
}

.inner-val {
  font-size: 16px;
  font-weight: 800;
  color: var(--text-primary);
}

.chart-legend {
  flex: 1;
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 10px;
}

.l-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.l-name {
  font-size: 13px;
  color: var(--text-secondary);
  flex: 1;
}

.l-val {
  font-size: 13px;
  font-weight: 700;
  color: var(--text-primary);
}

.campus-card-viz::after {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
}

.card-chip {
  width: 48px;
  height: 36px;
  background: linear-gradient(135deg, #fbbf24 0%, #d97706 100%);
  border-radius: 6px;
}

.card-brand {
  position: absolute;
  top: 32px;
  right: 32px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  opacity: 0.6;
}

.card-balance .b-label {
  font-size: 14px;
  opacity: 0.7;
  margin-bottom: 8px;
}

.card-balance .b-val {
  font-size: 40px;
  font-weight: 800;
  letter-spacing: -1px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.c-num {
  font-family: 'Courier New', Courier, monospace;
  font-size: 18px;
  letter-spacing: 2px;
  opacity: 0.9;
}

.c-status {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  background: rgba(16, 185, 129, 0.2);
  padding: 4px 12px;
  border-radius: 20px;
  color: #10b981;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: #10b981;
  border-radius: 50%;
  box-shadow: 0 0 6px #10b981;
}

.transaction-panel {
  background: white;
  border-radius: 24px;
  padding: 24px;
  border: 1px solid #f1f5f9;
}

.panel-header {
  font-size: 16px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20px;
}

.tr-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
  border-bottom: 1px solid #f8fafc;
}

.tr-row:last-child { border-bottom: none; }

.tr-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.tr-icon-box {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.tr-icon-box.餐饮 { background: #fff7ed; color: #f97316; }
.tr-icon-box.充值 { background: #f0fdf4; color: #10b981; }
.tr-icon-box.商超 { background: #eff6ff; color: #3b82f6; }
.tr-icon-box.借阅 { background: #fef2f2; color: #ef4444; }

.tr-title {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
}

.tr-time {
  font-size: 12px;
  color: var(--text-secondary);
  margin-top: 2px;
}

.tr-right {
  font-size: 16px;
  font-weight: 700;
}

.tr-right.consume { color: var(--text-primary); }
.tr-right.recharge { color: #10b981; }

.panel-footer {
  text-align: center;
  font-size: 13px;
  color: var(--text-secondary);
  margin-top: 20px;
  cursor: pointer;
}

.panel-footer:hover { color: var(--primary-color); }

.danger-text {
  color: #f43f5e !important;
}

.i-row.warning .i-event {
  color: #c2410c;
  font-weight: 600;
}
</style>

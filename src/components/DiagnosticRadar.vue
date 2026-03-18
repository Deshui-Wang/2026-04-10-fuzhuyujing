<script setup>
import { onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref(null)
let chart = null

const props = defineProps({
  height: {
    type: String,
    default: '400px'
  },
  data: {
    type: Object,
    required: true
  }
})

const initChart = () => {
  if (!chartRef.value) return
  if (chart) {
    chart.dispose()
  }
  
  chart = echarts.init(chartRef.value)
  const option = {
    backgroundColor: 'transparent',
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      borderWidth: 0,
      textStyle: { color: '#1e293b' },
      padding: [12, 16],
      extraCssText: 'box-shadow: 0 10px 20px rgba(0,0,0,0.1); border-radius: 12px;'
    },
    legend: {
      data: props.data.legendNames || ['个人数据', '基线指标'],
      bottom: 0,
      itemGap: 30,
      textStyle: { color: '#64748b', fontSize: 13, fontWeight: 500 },
      icon: 'circle'
    },
    radar: {
      indicator: props.data.indicators,
      radius: '65%', // 增大雷达图半径
      center: ['50%', '45%'], // 中心点向上微调，给底部图例留空间
      axisName: {
        color: '#431407',
        fontSize: 13,
        fontWeight: 600,
        backgroundColor: 'rgba(249, 115, 22, 0.05)',
        borderRadius: 4,
        padding: [4, 10]
      },
      splitLine: {
        lineStyle: {
          color: [
            'rgba(249, 115, 22, 0.05)',
            'rgba(249, 115, 22, 0.1)',
            'rgba(249, 115, 22, 0.15)',
            'rgba(249, 115, 22, 0.2)'
          ].reverse()
        }
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(255,255,255,0.01)', 'rgba(249, 115, 22, 0.02)']
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(249, 115, 22, 0.2)'
        }
      }
    },
    series: [
      {
        type: 'radar',
        symbol: 'none',
        data: [
          {
            value: props.data.current,
            name: (props.data.legendNames && props.data.legendNames[0]) || '个人数据',
            itemStyle: { color: '#f97316' }, // 强调橘色
            symbol: 'circle',
            symbolSize: 4,
            lineStyle: { width: 2, shadowBlur: 8, shadowColor: 'rgba(249, 115, 22, 0.3)' },
            areaStyle: { 
              color: new echarts.graphic.RadialGradient(0.5, 0.5, 0.5, [
                { offset: 0, color: 'rgba(249, 115, 22, 0.5)' },
                { offset: 1, color: 'rgba(249, 115, 22, 0.15)' }
              ])
            }
          },
          {
            value: props.data.standard,
            name: (props.data.legendNames && props.data.legendNames[1]) || '基线指标',
            itemStyle: { color: '#94a3b8' },
            symbol: 'none',
            lineStyle: { type: 'dashed', width: 2, opacity: 0.6 },
            areaStyle: { 
              color: 'rgba(148, 163, 184, 0.05)' // 增加淡淡的底色，强化对比
            }
          }
        ]
      }
    ]
  }
  chart.setOption(option)
}

onMounted(() => {
  initChart()
  window.addEventListener('resize', () => chart && chart.resize())
})

// 监听数据变化，重新渲染图表
watch(() => props.data, () => {
  initChart()
}, { deep: true })

</script>

<template>
  <div class="radar-box">
    <div ref="chartRef" :style="{ height: height, width: '100%' }"></div>
  </div>
</template>

<style scoped>
.radar-box {
  width: 100%;
  position: relative;
}
</style>

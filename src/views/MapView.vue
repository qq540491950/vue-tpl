<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { ElCard, ElButton, ElButtonGroup, ElMessage, ElTag, ElDivider } from 'element-plus'
import { Viewer, Cartesian3, ImageryLayer, OpenStreetMapImageryProvider } from 'cesium'
import 'cesium/Build/Cesium/Widgets/widgets.css'

const mapContainer = ref<HTMLDivElement | null>(null)
let viewer: Viewer | null = null

onMounted(async () => {
  if (!mapContainer.value) return

  viewer = new Viewer(mapContainer.value, {
    baseLayer: new ImageryLayer(new OpenStreetMapImageryProvider({
      url: 'https://tile.openstreetmap.org/',
    })),
    timeline: false,
    animation: false,
    baseLayerPicker: false,
    geocoder: false,
    homeButton: true,
    sceneModePicker: true,
    navigationHelpButton: false,
    fullscreenButton: false,
  })
})

onUnmounted(() => {
  viewer?.destroy()
  viewer = null
})

function flyToBeijing() {
  viewer?.camera.flyTo({
    destination: Cartesian3.fromDegrees(116.4, 39.9, 1000000),
    duration: 2,
  })
  ElMessage.success('飞往北京')
}

function flyToShanghai() {
  viewer?.camera.flyTo({
    destination: Cartesian3.fromDegrees(121.47, 31.23, 1000000),
    duration: 2,
  })
  ElMessage.success('飞往上海')
}

function flyToWorld() {
  viewer?.camera.flyTo({
    destination: Cartesian3.fromDegrees(105, 35, 15000000),
    duration: 2,
  })
  ElMessage.info('返回全球视角')
}

function addPoint() {
  if (!viewer) return
  viewer.entities.add({
    name: '标注点',
    position: Cartesian3.fromDegrees(116.4, 39.9, 0),
    billboard: undefined,
    point: {
      pixelSize: 12,
      color: { red: 1, green: 0.2, blue: 0.2, alpha: 1 } as any,
      outlineColor: { red: 1, green: 1, blue: 1, alpha: 1 } as any,
      outlineWidth: 2,
    },
    label: {
      text: '北京',
      font: '14px sans-serif',
      fillColor: { red: 1, green: 1, blue: 1, alpha: 1 } as any,
      outlineColor: { red: 0, green: 0, blue: 0, alpha: 1 } as any,
      outlineWidth: 2,
      style: 2 as any,
      pixelOffset: { x: 0, y: -24 } as any,
    },
  })
  ElMessage.success('已添加北京标注')
}

function clearEntities() {
  viewer?.entities.removeAll()
  ElMessage.info('已清除所有标注')
}
</script>

<template>
  <div class="flex flex-col h-full overflow-hidden">
    <div class="p-4 flex flex-wrap items-center gap-3 shrink-0">
      <h2 class="text-xl font-bold text-gray-800 m-0">Cesium 地图示例</h2>
      <el-tag type="success">3D 地球</el-tag>
      <el-divider direction="vertical" />
      <span class="text-sm text-gray-500">视角跳转：</span>
      <el-button-group>
        <el-button type="primary" size="small" @click="flyToBeijing">北京</el-button>
        <el-button type="primary" size="small" @click="flyToShanghai">上海</el-button>
        <el-button size="small" @click="flyToWorld">全球</el-button>
      </el-button-group>
      <el-divider direction="vertical" />
      <span class="text-sm text-gray-500">实体：</span>
      <el-button type="success" size="small" @click="addPoint">添加标注</el-button>
      <el-button type="danger" size="small" @click="clearEntities">清除标注</el-button>
    </div>
    <div ref="mapContainer" class="flex-1 min-h-0" />
  </div>
</template>

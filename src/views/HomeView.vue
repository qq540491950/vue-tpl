<script setup lang="ts">
import { ref, reactive } from 'vue'
import {
  ElCard, ElButton, ElButtonGroup, ElTag, ElBadge,
  ElForm, ElFormItem, ElInput, ElInputNumber,
  ElSelect, ElOption, ElSwitch, ElSlider, ElRate,
  ElTable, ElTableColumn,
  ElDialog, ElDrawer,
  ElIcon, ElMessage, ElMessageBox, ElNotification,
  ElTabs, ElTabPane,
  ElCollapse, ElCollapseItem,
  ElProgress, ElAlert, ElTimeline, ElTimelineItem,
  ElAvatar, ElEmpty, ElSkeleton,
  ElDatePicker, ElColorPicker,
  ElRadioGroup, ElRadio, ElCheckboxGroup, ElCheckbox,
  ElPagination, ElDivider, ElTooltip,
} from 'element-plus'
import {
  Edit, Delete, Search, Plus, Star, Bell, Setting,
  User, ChatDotRound, Upload,
} from '@element-plus/icons-vue'
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()

// 表单
const form = reactive({
  name: '',
  region: '',
  date: '',
  agree: false,
  rate: 3,
  slider: 30,
  color: '#409EFF',
  radio: '1',
  checkList: [] as string[],
  inputNumber: 1,
})

// 表格
const tableData = ref([
  { name: '张三', age: 28, address: '北京市朝阳区', status: 'success' },
  { name: '李四', age: 32, address: '上海市浦东新区', status: 'warning' },
  { name: '王五', age: 25, address: '广州市天河区', status: 'danger' },
  { name: '赵六', age: 30, address: '深圳市南山区', status: 'info' },
])

const currentPage = ref(1)
const pageSize = ref(10)

// Dialog / Drawer
const dialogVisible = ref(false)
const drawerVisible = ref(false)

// Loading
const loading = ref(false)
async function mockRequest() {
  loading.value = true
  try {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    ElMessage.success('请求成功！')
  } finally {
    loading.value = false
  }
}

function showNotification() {
  ElNotification({ title: '通知', message: '这是一条通知消息', type: 'success' })
}

function showMessageBox() {
  ElMessageBox.confirm('确定要执行此操作吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    ElMessage.success('已确认')
  }).catch(() => {
    ElMessage.info('已取消')
  })
}

// 进度条
const progress = ref(60)

// 折叠
const activeCollapse = ref(['1'])
</script>

<template>
  <div class="p-6 space-y-6">
    <h2 class="text-2xl font-bold text-gray-800">Element Plus 组件示例</h2>

    <el-tabs type="border-card">
      <!-- 基础组件 -->
      <el-tab-pane label="按钮 & 标签">
        <div class="space-y-4">
          <el-card header="按钮类型">
            <div class="flex flex-wrap gap-2">
              <el-button>默认</el-button>
              <el-button type="primary">主要</el-button>
              <el-button type="success">成功</el-button>
              <el-button type="warning">警告</el-button>
              <el-button type="danger">危险</el-button>
              <el-button type="info">信息</el-button>
            </div>
          </el-card>
          <el-card header="按钮状态">
            <div class="flex flex-wrap gap-2">
              <el-button type="primary" plain>朴素</el-button>
              <el-button type="primary" round>圆角</el-button>
              <el-button type="primary" circle><el-icon><Plus /></el-icon></el-button>
              <el-button type="primary" :loading="loading" @click="mockRequest">加载</el-button>
              <el-button type="primary" disabled>禁用</el-button>
              <el-button-group>
                <el-button type="primary"><el-icon><Edit /></el-icon>编辑</el-button>
                <el-button type="primary"><el-icon><Delete /></el-icon>删除</el-button>
              </el-button-group>
            </div>
          </el-card>
          <el-card header="标签 & 徽章">
            <div class="flex flex-wrap gap-3 items-center">
              <el-tag>默认</el-tag>
              <el-tag type="success">成功</el-tag>
              <el-tag type="warning">警告</el-tag>
              <el-tag type="danger">危险</el-tag>
              <el-tag type="info">信息</el-tag>
              <el-tag effect="dark">深色</el-tag>
              <el-tag effect="plain">朴素</el-tag>
              <el-divider direction="vertical" />
              <el-badge :value="12" class="ml-2"><el-button>消息</el-button></el-badge>
              <el-badge :value="3" type="warning"><el-button><el-icon><Bell /></el-icon></el-button></el-badge>
              <el-badge is-dot><el-button><el-icon><Setting /></el-icon></el-button></el-badge>
            </div>
          </el-card>
          <el-card header="提示 & 通知">
            <div class="flex flex-wrap gap-2">
              <el-button @click="ElMessage.info('这是一条信息')">Message Info</el-button>
              <el-button type="success" @click="ElMessage.success('操作成功')">Message Success</el-button>
              <el-button type="warning" @click="ElMessage.warning('请注意')">Message Warning</el-button>
              <el-button type="danger" @click="ElMessage.error('操作失败')">Message Error</el-button>
              <el-button type="primary" @click="showNotification">Notification</el-button>
              <el-button @click="showMessageBox">MessageBox</el-button>
            </div>
          </el-card>
        </div>
      </el-tab-pane>

      <!-- 表单 -->
      <el-tab-pane label="表单">
        <el-card header="表单示例">
          <el-form :model="form" label-width="100px" class="max-w-140">
            <el-form-item label="姓名">
              <el-input v-model="form.name" placeholder="请输入姓名" clearable>
                <template #prefix><el-icon><User /></el-icon></template>
              </el-input>
            </el-form-item>
            <el-form-item label="数量">
              <el-input-number v-model="form.inputNumber" :min="1" :max="100" />
            </el-form-item>
            <el-form-item label="地区">
              <el-select v-model="form.region" placeholder="请选择地区" clearable>
                <el-option label="北京" value="beijing" />
                <el-option label="上海" value="shanghai" />
                <el-option label="广州" value="guangzhou" />
                <el-option label="深圳" value="shenzhen" />
              </el-select>
            </el-form-item>
            <el-form-item label="日期">
              <el-date-picker v-model="form.date" type="date" placeholder="选择日期" />
            </el-form-item>
            <el-form-item label="单选">
              <el-radio-group v-model="form.radio">
                <el-radio value="1">选项A</el-radio>
                <el-radio value="2">选项B</el-radio>
                <el-radio value="3">选项C</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="多选">
              <el-checkbox-group v-model="form.checkList">
                <el-checkbox value="vue">Vue</el-checkbox>
                <el-checkbox value="react">React</el-checkbox>
                <el-checkbox value="angular">Angular</el-checkbox>
              </el-checkbox-group>
            </el-form-item>
            <el-form-item label="开关">
              <el-switch v-model="form.agree" />
            </el-form-item>
            <el-form-item label="滑块">
              <el-slider v-model="form.slider" />
            </el-form-item>
            <el-form-item label="评分">
              <el-rate v-model="form.rate" />
            </el-form-item>
            <el-form-item label="颜色">
              <el-color-picker v-model="form.color" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="dialogVisible = true">提交</el-button>
              <el-button>重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>
      </el-tab-pane>

      <!-- 数据展示 -->
      <el-tab-pane label="数据展示">
        <div class="space-y-4">
          <el-card header="表格">
            <el-table :data="tableData" border stripe class="w-full">
              <el-table-column type="index" label="#" width="50" />
              <el-table-column prop="name" label="姓名" width="100" />
              <el-table-column prop="age" label="年龄" width="80" sortable />
              <el-table-column prop="address" label="地址" />
              <el-table-column prop="status" label="状态" width="100">
                <template #default="{ row }">
                  <el-tag :type="row.status">{{ row.status }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column label="操作" width="120">
                <template #default>
                  <el-tooltip content="编辑" placement="top">
                    <el-button size="small" type="primary" text><el-icon><Edit /></el-icon></el-button>
                  </el-tooltip>
                  <el-tooltip content="删除" placement="top">
                    <el-button size="small" type="danger" text><el-icon><Delete /></el-icon></el-button>
                  </el-tooltip>
                </template>
              </el-table-column>
            </el-table>
            <div class="mt-4 flex justify-end">
              <el-pagination
                v-model:current-page="currentPage"
                v-model:page-size="pageSize"
                :total="100"
                layout="total, sizes, prev, pager, next"
              />
            </div>
          </el-card>

          <el-card header="进度 & 骨架屏">
            <div class="space-y-4">
              <el-progress :percentage="progress" />
              <el-progress :percentage="80" type="circle" />
              <el-slider v-model="progress" class="mt-2" />
              <el-divider />
              <el-skeleton :rows="3" animated />
            </div>
          </el-card>

          <el-card header="头像 & 空状态">
            <div class="flex gap-4 items-center">
              <el-avatar :size="64" :icon="User" />
              <el-avatar size="large" src="https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png" />
              <el-avatar shape="square" :size="64">VUE</el-avatar>
            </div>
            <el-divider />
            <el-empty description="暂无数据" />
          </el-card>
        </div>
      </el-tab-pane>

      <!-- 反馈 -->
      <el-tab-pane label="反馈 & 其他">
        <div class="space-y-4">
          <el-card header="Alert">
            <div class="space-y-2">
              <el-alert title="成功提示" type="success" show-icon />
              <el-alert title="警告提示" type="warning" show-icon />
              <el-alert title="错误提示" type="error" show-icon />
              <el-alert title="消息提示" type="info" description="这是一条详细描述信息" show-icon />
            </div>
          </el-card>

          <el-card header="Timeline">
            <el-timeline>
              <el-timeline-item timestamp="2024-01-01" placement="top" type="primary">项目启动</el-timeline-item>
              <el-timeline-item timestamp="2024-03-01" placement="top" type="success">开发完成</el-timeline-item>
              <el-timeline-item timestamp="2024-06-01" placement="top" type="warning">测试阶段</el-timeline-item>
              <el-timeline-item timestamp="2024-09-01" placement="top">正式上线</el-timeline-item>
            </el-timeline>
          </el-card>

          <el-card header="折叠面板">
            <el-collapse v-model="activeCollapse">
              <el-collapse-item title="Vue 3" name="1">基于 Composition API 的现代前端框架。</el-collapse-item>
              <el-collapse-item title="Element Plus" name="2">基于 Vue 3 的桌面端组件库。</el-collapse-item>
              <el-collapse-item title="UnoCSS" name="3">原子化 CSS 引擎，极速、灵活。</el-collapse-item>
            </el-collapse>
          </el-card>

          <el-card header="Dialog & Drawer">
            <div class="flex gap-2">
              <el-button type="primary" @click="dialogVisible = true">打开 Dialog</el-button>
              <el-button @click="drawerVisible = true">打开 Drawer</el-button>
            </div>
          </el-card>

          <!-- Pinia 计数器 -->
          <el-card header="Pinia 状态管理">
            <div class="flex items-center gap-4">
              <el-button @click="counter.count--">-</el-button>
              <span class="text-xl font-bold">{{ counter.count }}</span>
              <el-button @click="counter.increment">+</el-button>
              <el-tag type="info">双倍值: {{ counter.doubleCount }}</el-tag>
            </div>
          </el-card>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- Dialog -->
    <el-dialog v-model="dialogVisible" title="对话框示例" width="400">
      <p>姓名：{{ form.name || '（未填写）' }}</p>
      <p>地区：{{ form.region || '（未选择）' }}</p>
      <p>评分：{{ form.rate }}</p>
      <template #footer>
        <el-button @click="dialogVisible = false">关闭</el-button>
        <el-button type="primary" @click="dialogVisible = false">确认</el-button>
      </template>
    </el-dialog>

    <!-- Drawer -->
    <el-drawer v-model="drawerVisible" title="抽屉示例" direction="rtl" size="300px">
      <div class="space-y-4 p-4">
        <el-button type="primary" block @click="mockRequest" :loading="loading">发送请求</el-button>
        <el-alert title="Drawer 内容区域" type="info" show-icon />
      </div>
    </el-drawer>
  </div>
</template>

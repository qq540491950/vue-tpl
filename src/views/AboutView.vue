<script setup lang="ts">
import { ElResult, ElDescriptions, ElDescriptionsItem } from 'element-plus'
</script>

<template>
  <div class="p-6">
    <el-result
      icon="info"
      title="关于页面"
      sub-title="这是一个基于 Vue 3 + Element Plus + UnoCSS 的项目模板"
    >
      <template #extra>
        <el-descriptions border :column="2">
          <el-descriptions-item label="框架">Vue 3</el-descriptions-item>
          <el-descriptions-item label="UI 组件库">Element Plus</el-descriptions-item>
          <el-descriptions-item label="状态管理">Pinia</el-descriptions-item>
          <el-descriptions-item label="路由">Vue Router</el-descriptions-item>
          <el-descriptions-item label="CSS 引擎">UnoCSS</el-descriptions-item>
          <el-descriptions-item label="HTTP 请求">Axios</el-descriptions-item>
        </el-descriptions>
      </template>
    </el-result>
  </div>
</template>

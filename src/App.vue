<script setup lang="ts">
import { RouterView } from 'vue-router'
import { ElContainer, ElHeader, ElMain, ElMenu, ElMenuItem } from 'element-plus'
</script>

<template>
  <el-container class="h-screen flex flex-col overflow-hidden">
    <el-header class="flex items-center border-b border-gray-200 px-6">
      <span class="text-lg font-bold text-blue-600 mr-8">Vue Template</span>
      <el-menu mode="horizontal" router :ellipsis="false" class="flex-1 border-none">
        <el-menu-item index="/">组件示例</el-menu-item>
        <el-menu-item index="/map">Cesium 地图</el-menu-item>
      </el-menu>
    </el-header>
    <el-main class="flex-1 overflow-hidden p-0! min-h-0">
      <RouterView />
    </el-main>
  </el-container>
</template>

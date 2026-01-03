<script setup>
const props = defineProps({
  error: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div class="container">
    <ErrorSection
      v-if="props.error.statusCode === 404"
      errorTitle="찾을 수 없는 페이지입니다."
      errorMessage="입력하신 주소가 변경되었거나 존재하지 않는 페이지입니다. 다시 확인해 주세요."
    />
    <ErrorSection v-else />
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  justify-content: start;
  align-items: center;
  width: 100%;
}
</style>

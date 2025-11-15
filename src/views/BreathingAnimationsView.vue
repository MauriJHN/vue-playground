<template>
  <h2 class="mb-4 text-center">Breathing Animations</h2>
  <div class="animations-container d-flex justify-content-center align-items-center mb-4">
    <div
      class="animation-container border border-2 border-secondary rounded-3 d-flex justify-content-center align-items-center">
      <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
        <circle cx="200" cy="200" r="50" fill="#3498db">
          <animate attributeName="r" values="50;150;50" dur="8s" repeatCount="indefinite" />
          <animate attributeName="fill-opacity" values="1;0.3;1" dur="8s" repeatCount="indefinite" />
        </circle>
      </svg>
    </div>
  </div>
</template>

<style scoped>
.animation-container {
  width: 200px;
  height: 200px;
}
</style>

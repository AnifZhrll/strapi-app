<template>
  <div class="app-wrapper">
    <NuxtRouteAnnouncer />
    <TopBar />
    <HeroSection />
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  overflow-x: hidden;
}

.app-wrapper {
  margin: 0;
  padding: 0;
  width: 100%;
  overflow-x: hidden;
  padding-top: 70px; /* Space for fixed topbar */
}
</style>

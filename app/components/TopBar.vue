<template>
  <nav class="topbar">
    <div class="topbar-container">
      <div class="logo">
        <NuxtLink to="/">Intellibron</NuxtLink>
      </div>

      <div v-if="topBar" class="menu">
        <NuxtLink
          v-for="item in topBar.menuItems"
          :key="item.id"
          :to="item.url"
          class="menu-item"
        >
          {{ item.label }}
        </NuxtLink>
      </div>

      <div class="menu-toggle" @click="toggleMenu">
        <span>Product</span>
        <span></span>
        <span></span>
      </div>
    </div>

    <div v-if="topBar" class="mobile-menu" :class="{ active: mobileMenuOpen }">
      <NuxtLink
        v-for="item in topBar.menuItems"
        :key="item.id"
        :to="item.url"
        class="mobile-menu-item"
        @click="closeMobileMenu"
      >
        {{ item.label }}
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
import type { TopBar } from "../../types/strapi";

const { findOne } = useStrapi();
const mobileMenuOpen = ref(false);

// Fetch top bar data
const { data: topBarData } = await useAsyncData("topBar", () =>
  findOne("top-bar", {
    populate: "*",
  })
);

const topBar = computed<TopBar | null>(() => {
  const data = topBarData.value?.data as TopBar | undefined;
  return data || null;
});

const toggleMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const closeMobileMenu = () => {
  mobileMenuOpen.value = false;
};
</script>

<style scoped>
.topbar {
  position: sticky;
  top: 0;
  left: 0;
  right: 0;
  background: #1C1A1A;
  z-index: 1000;
  font-family: "Mulish", sans-serif;
  color: white; 
}

.topbar-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo a {
  font-size: 1.5rem;
  font-weight: 800;
  color: white;
  text-decoration: none;
  transition: opacity 0.3s;
}

.logo a:hover {
  opacity: 0.8;
}

.menu {
  display: flex;
  gap: 2rem;
  align-items: center;
}

.menu-item {
  font-size: 1rem;
  font-weight: 600;
  color: white;
  text-decoration: none;
  transition: color 0.3s;
  position: relative;
}

.menu-item::after {
  content: "";
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 2px;
  background: white;
  transition: width 0.3s;
}

.menu-item:hover {
  color: white;
}

.menu-item:hover::after {
  width: 100%;
}

.menu-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
}

.menu-toggle span {
  width: 25px;
  height: 3px;
  background: #2c3e50;
  transition: all 0.3s;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  padding: 1rem 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.mobile-menu-item {
  padding: 1rem 0;
  font-size: 1rem;
  font-weight: 600;
  color: #2c3e50;
  text-decoration: none;
  transition: color 0.3s;
}

.mobile-menu-item:last-child {
  border-bottom: none;
}

.mobile-menu-item:hover {
  color: #cc1700;
}

@media (max-width: 768px) {
  .menu {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .mobile-menu {
    display: flex;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
  }

  .mobile-menu.active {
    max-height: 500px;
  }
}
</style>

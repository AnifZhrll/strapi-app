<template>
  <section class="hero">
    <div v-if="pending" class="loading">Loading...</div>

    <div v-else-if="error" class="error">Error: {{ error.message }}</div>

    <div v-else-if="article?.HeroSection" class="hero-wrapper">
      <div
        class="hero-background"
        :style="{
          backgroundImage: `url(${strapiUrl}${article.HeroSection.BackgroundCover.url})`,
        }"
      >
        <div class="hero-content">
          <div class="hero-image">
            <img
              :src="`${strapiUrl}${article.HeroSection.Image.url}`"
              :alt="
                article.HeroSection.Image.alternativeText ||
                article.HeroSection.Title
              "
            />
          </div>
          <div class="hero-text">
            <h1>{{ article.HeroSection.Title }}</h1>
            <p class="subtitle">{{ article.HeroSection.Subtitle }}</p>
            <p class="description">{{ article.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import type { StrapiArticle } from "../../types/strapi";

const { find } = useStrapi();
const strapiUrl = "http://localhost:1337";

// Fetch articles dengan populate HeroSection
const {
  data: articlesData,
  pending,
  error,
} = await useAsyncData("articles", () =>
  find("articles", {
    populate: ["HeroSection.Image", "HeroSection.BackgroundCover"],
  })
);

// Get first article with proper type
const article = computed<StrapiArticle | null>(() => {
  const data = articlesData.value?.data?.[0] as StrapiArticle | undefined;
  return data || null;
});
</script>

<style scoped>
.hero {
  width: 100vw;
  min-height: 100vh;
  font-family: "Mulish", sans-serif;
  margin: 0;
  padding: 0;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
}

.loading,
.error {
  text-align: center;
  padding: 2rem;
  font-size: 1.2rem;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: "Mulish", sans-serif;
}

.error {
  color: #e74c3c;
}

.hero-wrapper {
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
}

.hero-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  margin: 0;
}

.hero-background::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 1200px;
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-image {
  display: flex;
  justify-content: center;
  align-items: center;
  order: 1;
}

.hero-text {
  color: white;
  order: 2;
}

.hero-image img {
  max-width: 100%;
  height: auto;
  border-radius: 12px;
  transition: transform 0.3s ease;
}

.hero-image img:hover {
  transform: scale(1.05);
}

.hero-text h1 {
  font-family: "Mulish", sans-serif;
  color: #CC1700;
  font-size: 3.5rem;
  font-weight: 800;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.hero-text .subtitle {
  font-family: "Mulish", sans-serif;
  font-size: 1.5rem;
  margin-bottom: 1rem;
  font-weight: 600;
}

.hero-text .description {
  font-family: "Mulish", sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  font-weight: 400;
  opacity: 0.95;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .hero-image {
    order: 1;
  }

  .hero-text {
    order: 2;
  }

  .hero-text h1 {
    font-size: 2.5rem;
  }

  .hero-text .subtitle {
    font-size: 1.2rem;
  }

  .hero-background {
    padding: 2rem 1rem;
  }
}
</style>

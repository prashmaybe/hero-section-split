<script setup lang="ts">
import { ref } from 'vue';
import '../html/hero-section-split.css';

const emit = defineEmits<{
  (e: 'cta-click', action: 'nav-contact' | 'contact' | 'learn-more'): void;
}>();

const navOpen = ref(false);
</script>

<template>
  <header class="border-bottom px-2 py-1">
    <nav class="navbar navbar-expand-lg p-0" aria-label="Primary navigation">
      <div class="d-flex align-items-center justify-content-between w-100">
        <a href="#top" class="navbar-brand m-0 d-inline-flex align-items-center gap-0.5 text-decoration-none text-body" aria-label="Home">
          <span class="boodoo-hero-split__brand-mark bg-dark text-white rounded-pill d-inline-flex align-items-center justify-content-center fw-bold fs-xs">G</span>
        </a>

        <button
          type="button"
          class="navbar-toggler btn btn-outline-secondary btn-sm d-lg-none"
          aria-controls="splitHeroNavbar"
          :aria-expanded="navOpen"
          aria-label="Toggle navigation"
          @click="navOpen = !navOpen"
        >
          <i class="hi-menu fs-lg" aria-hidden="true"></i>
        </button>
      </div>

      <div id="splitHeroNavbar" class="collapse navbar-collapse justify-content-lg-between gap-1 mt-1 mt-lg-0" :class="{ show: navOpen }">
        <ul class="navbar-nav d-flex flex-column flex-lg-row align-items-lg-center gap-1 mb-0 list-unstyled">
          <li class="nav-item">
            <a href="#home" class="nav-link p-0 text-decoration-none text-body fw-semibold fs-sm">Home</a>
          </li>
          <li class="nav-item">
            <a href="#popular" class="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Popular</a>
          </li>
          <li class="nav-item">
            <a href="#featured" class="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Featured</a>
          </li>
          <li class="nav-item">
            <a href="#downloads" class="nav-link p-0 text-decoration-none text-muted fw-medium fs-sm">Downloads</a>
          </li>
        </ul>

        <a href="#contact" class="btn btn-dark btn-sm rounded-pill px-2 fw-semibold text-nowrap mt-1 mt-lg-0" @click="emit('cta-click', 'nav-contact')">
          <span>Get in Touch</span>
        </a>
      </div>
    </nav>
  </header>

  <div class="row g-0">
    <div class="col-12 col-lg-6 d-flex flex-column justify-content-between">
      <div class="p-2 p-md-3 d-flex flex-column align-items-start gap-1">
        <h1 class="fs-4xl fw-bold mb-0">
          <span>Crafting Digital Experiences that Inspire</span>
        </h1>

        <p class="text-muted fs-md mb-0">
          <span>Creating dynamic digital solutions that elevate your brand and deliver measurable success</span>
        </p>

        <div class="d-flex flex-wrap gap-1 pt-0.5">
          <a href="#contact" class="btn btn-dark rounded-pill px-2 fw-semibold" @click="emit('cta-click', 'contact')">
            <span>Get in Touch</span>
          </a>
          <a href="#learn-more" class="btn btn-outline-dark rounded-pill px-2 fw-semibold" @click="emit('cta-click', 'learn-more')">
            <span>Learn More</span>
          </a>
        </div>
      </div>

      <div class="border-top">
        <div class="row g-0 text-center">
          <div class="col-4 p-1 border-end">
            <i class="hi-code fs-xl text-body" aria-hidden="true"></i>
            <p class="fs-xs text-muted mb-0 mt-0.5"><span>Development</span></p>
          </div>
          <div class="col-4 p-1 border-end">
            <i class="hi-star fs-xl text-body" aria-hidden="true"></i>
            <p class="fs-xs text-muted mb-0 mt-0.5"><span>Design</span></p>
          </div>
          <div class="col-4 p-1">
            <i class="hi-users fs-xl text-body" aria-hidden="true"></i>
            <p class="fs-xs text-muted mb-0 mt-0.5"><span>Marketing</span></p>
          </div>
        </div>
      </div>
    </div>

    <div class="col-12 col-lg-6 border-top border-lg-top-0 border-lg-start bg-secondary-subtle">
      <img
        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
        alt="Creative team collaborating on a bright idea"
        class="boodoo-hero-split__media w-100 h-100 d-block"
      />
    </div>
  </div>
</template>

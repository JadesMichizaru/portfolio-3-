<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { featuredProjects, clientDeployments, type ProjectCaseStudy } from '~~/data/portfolioData'
import { useAos } from '~/composables/useAos'

useAos()

// 1. Pinned Scroll Reactive State
const pinnedWrapperRef = ref<HTMLElement | null>(null)
const scrollProgress = ref(0)

const activeStep = computed(() => {
  const total = featuredProjects.length
  return Math.min(total, Math.floor(scrollProgress.value * total) + 1)
})

function getCardStyle(index: number) {
  const total = featuredProjects.length
  if (index === 0) {
    return {
      transform: 'translateY(0px) rotate(0deg)',
      zIndex: 1
    }
  }

  const stepSize = 1 / (total - 1)
  const start = (index - 1) * stepSize
  const end = index * stepSize

  let cardProgress = (scrollProgress.value - start) / (end - start)
  cardProgress = Math.max(0, Math.min(1, cardProgress))

  const translateY = (1 - cardProgress) * 120
  const tilt = cardProgress * (index % 2 === 0 ? -1.2 : 1.2)

  return {
    transform: `translateY(${translateY}%) rotate(${tilt}deg)`,
    zIndex: index + 1
  }
}

function handlePinnedScroll() {
  if (!pinnedWrapperRef.value) return
  const rect = pinnedWrapperRef.value.getBoundingClientRect()
  const scrollableDistance = pinnedWrapperRef.value.offsetHeight - window.innerHeight
  if (scrollableDistance <= 0) return

  const rawProgress = -rect.top / scrollableDistance
  scrollProgress.value = Math.max(0, Math.min(1, rawProgress))
}

// 2. Case Study Modal State
const selectedProject = ref<ProjectCaseStudy | null>(null)

function openCaseModal(project: ProjectCaseStudy) {
  selectedProject.value = project
  document.body.style.overflow = 'hidden'
}

function closeCaseModal() {
  selectedProject.value = null
  document.body.style.overflow = ''
}

function handleKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape' && selectedProject.value) {
    closeCaseModal()
  }
}

// 3. Custom Brutalist Cursor State
const cursorX = ref(0)
const cursorY = ref(0)
const cursorActive = ref(false)
const cursorLabel = ref('')

function handleMouseMove(e: MouseEvent) {
  cursorActive.value = true
  cursorX.value = e.clientX
  cursorY.value = e.clientY
}

function handleMouseLeave() {
  cursorActive.value = false
}

function setCursor(label: string) {
  cursorLabel.value = label
}

function clearCursor() {
  cursorLabel.value = ''
}

onMounted(() => {
  window.addEventListener('scroll', handlePinnedScroll, { passive: true })
  window.addEventListener('resize', handlePinnedScroll)
  window.addEventListener('keydown', handleKeydown)
  handlePinnedScroll()

  if (window.matchMedia('(pointer: fine)').matches) {
    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', handlePinnedScroll)
  window.removeEventListener('resize', handlePinnedScroll)
  window.removeEventListener('keydown', handleKeydown)
  document.removeEventListener('mousemove', handleMouseMove)
  document.removeEventListener('mouseleave', handleMouseLeave)
})
</script>

<template>
  <div>
    <!-- Custom Brutalist Cursor -->
    <div
      class="custom-cursor"
      :class="{ active: cursorActive, 'cursor-expanded': Boolean(cursorLabel) }"
      :style="{ left: `${cursorX}px`, top: `${cursorY}px` }"
    >
      <span>{{ cursorLabel }}</span>
    </div>

    <!-- Top Navigation -->
    <header class="navbar">
      <div class="brand">ALIF.AKBAR // 2026</div>
      <nav class="nav-links">
        <a href="#work" @mouseenter="setCursor('GO')" @mouseleave="clearCursor">PROJECTS</a>
        <a href="#clients" @mouseenter="setCursor('GO')" @mouseleave="clearCursor">CLIENTS</a>
        <a href="#stack" @mouseenter="setCursor('GO')" @mouseleave="clearCursor">STACK</a>
        <a href="#about" @mouseenter="setCursor('GO')" @mouseleave="clearCursor">ABOUT</a>
        <a href="#process" @mouseenter="setCursor('GO')" @mouseleave="clearCursor">PROCESS</a>
        <a
          href="#contact"
          class="btn-brutal btn-yellow"
          @mouseenter="setCursor('LET\'S TALK')"
          @mouseleave="clearCursor"
        >
          HIRE ME
        </a>
      </nav>
    </header>

    <!-- SECTION 1: HERO -->
    <section id="hero" class="hero-section">
      <div class="container hero-grid">
        <div class="hero-content" data-aos="fade-right" data-aos-duration="950">
          <div class="hero-tag">LEAD DEV @ MICHIZARU STUDIO</div>
          <h1 class="hero-title">
            BUILDING <span class="highlight-lime">RAW</span> & SCALABLE WEB, SAAS, AND IOT SYSTEMS.
          </h1>
          <p class="hero-sub">
            Muhammad Alif Akbar Fachrul Azizi. Full-Stack Software Engineer berbasis di Jakarta. Merancang arsitektur backend solid, aplikasi web berkecepatan tinggi, dan integrasi mikrokontroler fisik.
          </p>
          <div class="hero-cta">
            <a
              href="#work"
              class="btn-brutal btn-black"
              @mouseenter="setCursor('SCROLL ↓')"
              @mouseleave="clearCursor"
            >
              EKSPLOR KARYA ↓
            </a>
            <a
              href="https://michizaru-studio.my.id"
              target="_blank"
              class="btn-brutal btn-white"
              @mouseenter="setCursor('VISIT ↗')"
              @mouseleave="clearCursor"
            >
              MICHIZARU STUDIO ↗
            </a>
          </div>
        </div>

        <!-- Hero Photo Card (Ganti src ke /images/alif.jpg saat file foto sudah ditaruh di public/images/) -->
        <div class="hero-photo-box" data-aos="zoom-in" data-aos-duration="1050" data-aos-delay="200">
          <div class="photo-tape">OPEN FOR FREELANCE & SAAS</div>
          <img
            src="https://placehold.co/500x600/111111/b8ff01?text=FOTO+ALIF+DI+SINI"
            alt="Muhammad Alif Akbar"
            class="brutal-photo"
          />
          <div class="photo-caption">
            <span>LOC: JAKARTA, ID</span>
            <span>STACK: FULL-STACK / IOT</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Marquee Divider -->
    <div class="marquee-wrap">
      <div class="marquee-track">
        <span>LARAVEL • VUE 3 • NUXT.JS • NEXT.JS • DJANGO • POSTGRESQL • ESP32 & ARDUINO • SUPABASE • </span>
        <span>LARAVEL • VUE 3 • NUXT.JS • NEXT.JS • DJANGO • POSTGRESQL • ESP32 & ARDUINO • SUPABASE • </span>
      </div>
    </div>

    <!-- SECTION 2: PINNED SCROLL PROJECTS -->
    <section id="work" ref="pinnedWrapperRef" class="pinned-wrapper section-yellow">
      <div class="pinned-sticky">
        <div class="pinned-header" data-aos="fade-up" data-aos-duration="850">
          <div>
            <span class="badge">01 // SELECTED WORKS — CLICK CARD FOR CASE STUDY</span>
            <h2>FEATURED PROJECTS</h2>
          </div>
          <div class="progress-indicator">
            <span>{{ String(activeStep).padStart(2, '0') }}</span> / 04
          </div>
        </div>

        <div class="cards-viewport" data-aos="zoom-in" data-aos-duration="950" data-aos-delay="150">
          <article
            v-for="(project, index) in featuredProjects"
            :key="project.id"
            class="project-card"
            :class="project.cardBgClass"
            :style="getCardStyle(index)"
            @click="openCaseModal(project)"
            @mouseenter="setCursor('CASE STUDY ↗')"
            @mouseleave="clearCursor"
          >
            <div class="card-top">
              <span class="card-num">{{ project.num }}</span>
              <span class="card-cat">{{ project.category }}</span>
            </div>
            <div class="card-body">
              <h3>{{ project.cardTitle }}</h3>
              <p>{{ project.shortDesc }}</p>
              <div class="tech-pills">
                <span v-for="t in project.tech.slice(0, 4)" :key="t">{{ t }}</span>
              </div>
            </div>
            <div class="card-footer">
              <button type="button" class="btn-brutal btn-black">BUKA STUDI KASUS ↗</button>
              <span class="click-hint">[KLIK KARTU UNTUK DETAIL]</span>
            </div>
          </article>
        </div>

        <div class="scroll-progress-bar" data-aos="fade-up" data-aos-duration="850" data-aos-delay="250">
          <div class="scroll-progress-fill" :style="{ width: `${scrollProgress * 100}%` }"></div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: PRODUCTION DEPLOYMENTS & COLLABORATIONS -->
    <section id="clients" class="section-dark border-bottom">
      <div class="container">
        <div class="section-header-row" data-aos="fade-up" data-aos-duration="900">
          <div>
            <span class="badge badge-lime">02 // VERIFIED TRACK RECORD</span>
            <h2 class="section-heading text-white">PRODUCTION DEPLOYMENTS</h2>
          </div>
          <div class="crucial-callout">
            <strong>VERIFIED IN PRODUCTION:</strong> Bukan sekadar purwarupa lokal—seluruh platform di bawah ini telah diluncurkan secara penuh dan beroperasi aktif melayani bisnis melalui Michizaru Studio & kolaborasi strategis.
          </div>
        </div>

        <div class="client-ticker-grid">
          <a
            v-for="client in clientDeployments"
            :key="client.name"
            :href="client.url"
            target="_blank"
            class="client-card"
            :class="{ 'client-featured': client.featured }"
            data-aos="fade-up"
            data-aos-duration="1200"
            :data-aos-delay="client.delay"
            @mouseenter="setCursor(client.cursorLabel)"
            @mouseleave="clearCursor"
          >
            <span class="client-type" :class="{ 'bg-cyan': client.featured }">{{ client.type }}</span>
            <h3>{{ client.name }}</h3>
            <p class="client-note">{{ client.note }}</p>
          </a>
        </div>
      </div>
    </section>

    <!-- SECTION 4: TECH STACK & CAPABILITIES -->
    <section id="stack" class="section-cyan border-bottom">
      <div class="container">
        <div data-aos="fade-up" data-aos-duration="850">
          <span class="badge">03 // CORE CAPABILITIES</span>
          <h2 class="section-heading">TECHNICAL ARSENAL</h2>
        </div>

        <div class="brutal-grid">
          <div class="grid-box featured-box" data-aos="flip-up" data-aos-duration="950" data-aos-delay="100">
            <div class="corner-ribbon">CORE ENGINE</div>
            <h3>01 // BACKEND & DB</h3>
            <p>Laravel, Livewire, Django REST Framework, FastAPI, PostgreSQL, Supabase (RLS), RESTful API & Sanctum Auth.</p>
          </div>

          <div class="grid-box" data-aos="flip-up" data-aos-duration="950" data-aos-delay="220">
            <h3>02 // FRONTEND & UI</h3>
            <p>Vue 3, Nuxt.js, Next.js, TypeScript, Alpine.js, Tailwind CSS, Pages CMS, Responsive & High-Contrast UI.</p>
          </div>

          <div class="grid-box featured-box-pink" data-aos="flip-up" data-aos-duration="950" data-aos-delay="340">
            <div class="corner-ribbon bg-yellow">EDGE VALUE</div>
            <h3>03 // IOT & SECURITY</h3>
            <p>ESP32, Arduino, RFID & Sensor Integration, Automated Web Scraping, CTF & Web Security Auditing.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: ABOUT & METRICS -->
    <section id="about" class="section-offwhite border-bottom">
      <div class="container about-layout">
        <div class="about-text" data-aos="fade-right" data-aos-duration="950">
          <span class="badge">04 // ENGINEER PROFILE</span>
          <h2 class="section-heading">CODE WITH PURPOSE, <span class="highlight-yellow">SHIP WITHOUT BLOAT.</span></h2>
          <p>
            Saya adalah pendiri dan Lead Developer di <strong>Michizaru Studio</strong>, studio rekayasa digital beranggotakan tiga spesialis yang berfokus pada pengembangan Web App, sistem SaaS, UI/UX presisi, dan prototipe IoT berbasis mikrokontroler.
          </p>
          <p>
            Di luar memimpin pengembangan produk di Michizaru Studio, saya juga aktif berkolaborasi secara teknis bersama <strong>Birohmatika.com</strong> dalam merancang dan merilis berbagai platform digital skala bisnis dan korporasi ke lingkungan produksi.
          </p>
          <div class="highlight-banner">
            ⚡ <strong>DUAL-TRACK EXECUTION:</strong> Menggabungkan kelincahan eksekusi studio mandiri dengan standar keandalan proyek bisnis—mulai dari arsitektur database, REST API, hingga integrasi hardware fisik.
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-box bg-yellow" data-aos="zoom-in" data-aos-duration="850" data-aos-delay="100">
            <span class="stat-num">10+</span>
            <span class="stat-label">PRODUCTION SITES</span>
          </div>
          <div class="stat-box bg-cyan" data-aos="zoom-in" data-aos-duration="850" data-aos-delay="200">
            <span class="stat-num">3-MAN</span>
            <span class="stat-label">STUDIO TEAM</span>
          </div>
          <div class="stat-box bg-lime" data-aos="zoom-in" data-aos-duration="850" data-aos-delay="300">
            <span class="stat-num">FULL</span>
            <span class="stat-label">STACK + IOT</span>
          </div>
          <div class="stat-box bg-pink" data-aos="zoom-in" data-aos-duration="850" data-aos-delay="400">
            <span class="stat-num">100%</span>
            <span class="stat-label">CUSTOM CODE</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: WORK PROCESS -->
    <section id="process" class="section-lime">
      <div class="container">
        <div data-aos="fade-up" data-aos-duration="850">
          <span class="badge">05 // EXECUTION WORKFLOW</span>
          <h2 class="section-heading">HOW WE SHIP FAST</h2>
        </div>

        <div class="process-grid">
          <div class="process-step" data-aos="fade-up" data-aos-duration="950" data-aos-delay="100">
            <div class="step-num">STEP 01</div>
            <h3>ARCHITECTURE & SPEC</h3>
            <p>Pemetaan kebutuhan bisnis, struktur database (ERD), alur pengguna, dan pemilihan stack teknologi paling efisien.</p>
          </div>

          <div class="process-step step-highlight" data-aos="fade-up" data-aos-duration="950" data-aos-delay="240">
            <div class="step-num bg-yellow">STEP 02 — TRANSPARENT</div>
            <h3>RAPID SPRINT BUILD</h3>
            <p>Pengembangan paralel backend API, frontend interaktif, dan integrasi hardware dengan tautan preview staging berkala.</p>
          </div>

          <div class="process-step" data-aos="fade-up" data-aos-duration="950" data-aos-delay="380">
            <div class="step-num">STEP 03</div>
            <h3>AUDIT & DEPLOY</h3>
            <p>Pengujian keamanan, optimasi performa, konfigurasi server/cloud, dan serah terima dokumentasi serta source code.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 7: FOOTER / CONTACT -->
    <footer id="contact" class="footer">
      <div class="container" data-aos="fade-up" data-aos-duration="1000">
        <span class="badge badge-yellow">06 // INITIATE CONTACT</span>
        <h2>LET'S BUILD SOMETHING SOLID.</h2>
        <p>Siap mengeksekusi proyek Web App, SaaS, Company Profile, atau Prototipe IoT bersama Michizaru Studio.</p>
        <div class="footer-links">
          <a
            href="https://github.com/JadesMichizaru"
            target="_blank"
            class="btn-brutal btn-yellow"
            @mouseenter="setCursor('CODE ↗')"
            @mouseleave="clearCursor"
          >
            GITHUB ↗
          </a>
          <a
            href="https://michizaru-studio.my.id"
            target="_blank"
            class="btn-brutal btn-white"
            @mouseenter="setCursor('STUDIO ↗')"
            @mouseleave="clearCursor"
          >
            MICHIZARU STUDIO ↗
          </a>
          <a
            href="mailto:hello@michizaru-studio.my.id"
            class="btn-brutal btn-cyan"
            @mouseenter="setCursor('SEND ↗')"
            @mouseleave="clearCursor"
          >
            EMAIL ME ↗
          </a>
        </div>
        <div class="copyright">© 2026 MUHAMMAD ALIF AKBAR FACHRUL AZIZI. ALL RIGHTS RESERVED.</div>
      </div>
    </footer>

    <!-- CASE STUDY MODAL POP-UP -->
    <div
      class="modal-backdrop"
      :class="{ open: Boolean(selectedProject) }"
      :aria-hidden="!selectedProject"
      @click.self="closeCaseModal"
    >
      <div v-if="selectedProject" class="modal-box" role="dialog" aria-modal="true">
        <div class="modal-header" :style="{ background: selectedProject.headerColor }">
          <span class="modal-tag">{{ selectedProject.category }}</span>
          <button
            type="button"
            class="btn-brutal btn-white btn-sm"
            @click="closeCaseModal"
            @mouseenter="setCursor('CLOSE')"
            @mouseleave="clearCursor"
          >
            CLOSE [X]
          </button>
        </div>

        <div class="modal-content">
          <h2>{{ selectedProject.modalTitle }}</h2>
          <div class="tech-pills">
            <span v-for="t in selectedProject.tech" :key="t">{{ t }}</span>
          </div>

          <div class="modal-grid">
            <div class="modal-block">
              <h4>01 // THE CHALLENGE</h4>
              <p>{{ selectedProject.problem }}</p>
            </div>
            <div class="modal-block">
              <h4>02 // ARCHITECTURE & SOLUTION</h4>
              <p>{{ selectedProject.solution }}</p>
            </div>
          </div>

          <div class="modal-highlight-box">
            <h4>03 // KEY DELIVERABLES & IMPACT</h4>
            <ul>
              <li v-for="item in selectedProject.highlights" :key="item">{{ item }}</li>
            </ul>
          </div>

          <div class="modal-actions">
            <a
              :href="selectedProject.liveUrl"
              target="_blank"
              class="btn-brutal btn-black"
              @mouseenter="setCursor('LAUNCH ↗')"
              @mouseleave="clearCursor"
            >
              KUNJUNGI PROYEK ↗
            </a>
            <a
              href="#contact"
              class="btn-brutal btn-yellow"
              @click="closeCaseModal"
              @mouseenter="setCursor('HIRE')"
              @mouseleave="clearCursor"
            >
              BUAT SISTEM SERUPA →
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

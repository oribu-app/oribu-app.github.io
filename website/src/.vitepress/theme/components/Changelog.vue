<script setup lang="ts">
import type { AppRelease } from '../data/release.data'
import MarkdownIt from 'markdown-it'
import { computed, toRefs } from 'vue'
import { data as release } from '../data/release.data'
import { formatChangelog } from '../utils/formatChangelog'
import Contributors from './Contributors.vue'

const props = defineProps<{ type: keyof AppRelease }>()
const { type } = toRefs(props)

const md = new MarkdownIt({ html: true })

const current = computed(() => release[type.value])
const changelog = computed(() => formatChangelog(md, current.value?.body))
</script>

<template>
  <div v-if="current" class="changelog">
    <header>
      <h2>Changelog</h2>
    </header>
    <div v-html="changelog" />
    <Contributors
      :body="current.body!"
      :author="current.author.login"
    />
  </div>
  <p v-else>
    There is no stable release yet.
  </p>
  <div v-if="current" class="fullChangelog">
    <p>
      View the release page
      <a :href="`/changelogs/${current.tag_name}`">
        here
      </a>
    </p>
  </div>
</template>

<style lang="stylus">
.changelog {
  display: block
  border: 1px solid var(--vp-c-bg-soft)
  border-radius: 12px
  background-color: var(--vp-c-bg-soft)
  transition: border-color 0.25s, background-color 0.25s
  padding: 24px
  height: 100%
  margin: 1.5em auto 0.5em

  header {
    display: flex
    justify-content: center
    align-items: baseline
    margin: 0 0 1rem
  }

  h2 {
    font-size: 1.5rem
    margin: 0
    padding: 0
    color: var(--vp-c-text-1)
    border: none
  }

  div > p {
    margin: 0 0 1rem
    color: var(--vp-c-text-2)
    font-size: 0.9rem
  }

  table {
    border-radius: 8px
    border-collapse: collapse
    border: 1px solid var(--vp-c-divider)

    tr,
    th,
    td {
      border: none
      width: 100%
    }

    tbody tr {
      border-top: 1px solid var(--vp-c-divider)
    }

    tr > td {
      &:first-child {
        color: var(--vp-c-text-2)
      }

      &:last-child {
        font-family: var(--vp-font-family-mono)
        font-size: var(--vp-code-font-size)
      }
    }
  }
}

.fullChangelog {
  margin: 0 0 1rem
  color: var(--vp-c-text-2)
  font-size: 0.9rem
}
</style>

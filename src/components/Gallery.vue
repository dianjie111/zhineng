<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const selectedPhoto = ref(null)
const star = ref(null)
const isClicked = ref(false)
const isRotating = ref(false)
const shuffledPhotos = ref([])

onMounted(() => {
    const starData = localStorage.getItem('selectedStar')
    if (!starData) {
        router.push('/')
        return
    }
    star.value = JSON.parse(starData)
    shuffledPhotos.value = [...star.value.photos]
})

const selectPhoto = (index) => {
    selectedPhoto.value = index
    localStorage.setItem('selectedPhoto', JSON.stringify({
        index: index,
        url: shuffledPhotos.value[index]
    }))
}

const handleClick = () => {
    isClicked.value = true
    isRotating.value = true

    setTimeout(() => {
        isClicked.value = false
    }, 300)

    setTimeout(() => {
        shuffledPhotos.value = [...star.value.photos].sort(() => Math.random() - 0.5)
        isRotating.value = false
        selectedPhoto.value = null
        localStorage.removeItem('selectedPhoto')
    }, 800)
}
</script>

<template>
    <div class="container">
        <header>
            <h1>素材展示</h1>
            <p>选择一张照片作为封面</p>
        </header>

        <div class="card" v-if="star">
            <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 16px;">
                <div>
                    <h2>{{ star.name }}</h2>
                    <p>球衣号码：{{ star.number }}</p>
                </div>
                <div style="text-align: center;">
                    <div class="signature">{{ star.signature }}</div>
                </div>
            </div>
        </div>

        <div class="card">
            <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; flex-wrap: wrap; gap: 12px;">
                <h2>球星照片</h2>
                <button
                    class="btn btn-secondary"
                    :class="{ 'btn-sm': true }"
                    @click="handleClick"
                    :style="{
                        transform: isClicked ? 'scale(0.95)' : '',
                        transition: 'transform 0.2s ease'
                    }"
                >
                    换一批
                </button>
            </div>
            <div
                class="gallery"
                :style="{
                    opacity: isRotating ? 0.7 : 1,
                    transition: 'opacity 0.3s ease'
                }"
            >
                <div
                    v-for="(photo, index) in shuffledPhotos"
                    :key="index"
                    class="gallery-item"
                    :class="{ selected: selectedPhoto === index }"
                    @click="selectPhoto(index)"
                >
                    <img :src="photo" :alt="`照片 ${index + 1}`">
                </div>
            </div>
        </div>

        <div class="card" style="text-align: center;">
            <h2>选择建议</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="padding: 20px; background-color: #fef3c7; border-radius: 8px;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🔍</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">清晰度优先</h4>
                    <p style="font-size: 0.875rem;">选择清晰度高的照片</p>
                </div>
                <div style="padding: 20px; background-color: #dbeafe; border-radius: 8px;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">👤</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">面部清晰</h4>
                    <p style="font-size: 0.875rem;">人物面部清晰可见更佳</p>
                </div>
                <div style="padding: 20px; background-color: #f3e8ff; border-radius: 8px;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🎨</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">简洁背景</h4>
                    <p style="font-size: 0.875rem;">避免选择背景过于复杂的照片</p>
                </div>
            </div>

            <div style="margin-top: 24px;">
                <button
                    class="btn"
                    @click="selectedPhoto !== null ? router.push('/cover-selection') : alert('请先选择一张照片')"
                    :disabled="selectedPhoto === null"
                >
                    下一步：确认封面
                </button>
            </div>
        </div>

        <div style="text-align: center; margin-top: 24px; display: flex; gap: 12px; justify-content: center;">
            <button class="btn btn-secondary" @click="router.push('/voice-recognition')">
                重新选择球星
            </button>
            <button class="btn btn-secondary" @click="router.push('/')">
                返回首页
            </button>
        </div>
    </div>
</template>

<style scoped>
.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
    margin-top: 16px;
}

.gallery-item {
    background-color: #f8fafc;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.2s ease;
    border: 3px solid transparent;
}

.gallery-item:hover {
    border-color: #3b82f6;
}

.gallery-item.selected {
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
}

.gallery-item img {
    width: 100%;
    height: 250px;
    object-fit: contain;
    display: block;
    background-color: #f1f5f9;
}
</style>

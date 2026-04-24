<script setup>
import { ref, onMounted, computed } from 'vue'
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
    console.log(star.value);
    
})

const selectPhoto = (index) => {
    selectedPhoto.value = index
    localStorage.setItem('selectedPhoto', JSON.stringify({
        index: index,
        url: shuffledPhotos.value[index]
    }))
}

const shuffleArray = (array) => {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[array[i], array[j]] = [array[j], array[i]]
    }
    return array
}

const handleClick = () => {
    isClicked.value = true
    isRotating.value = true
    
    setTimeout(() => {
        isClicked.value = false
    }, 300)
    
    setTimeout(() => {
        shuffledPhotos.value = shuffleArray([...star.value.photos])
        isRotating.value = false
        selectedPhoto.value = null
        localStorage.removeItem('selectedPhoto')
    }, 800)
}
</script>

<template>
    <div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        
        <div class="container">
            <header>
                <h1>🖼️ 素材展示</h1>
                <p>球星照片和签名展示</p>
            </header>
            
            <div class="card" v-if="star">
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px;">
                    <div>
                        <h2>{{ star.name }}</h2>
                        <p>球衣号码: {{ star.number }}</p>
                    </div>
                    <div style="text-align: center;">
                        <div class="signature">{{ star.signature }}</div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2>📸 球星单人写真 (4张)</h2>
                <div class="gallery" id="portraitGallery" :class="{ rotating: isRotating }">
                    <div 
                        v-for="(photo, index) in shuffledPhotos" 
                        :key="index"
                        class="gallery-item"
                        :class="{ selected: selectedPhoto === index }"
                        @click="selectPhoto(index)"
                    >
                        <img :src="photo" :alt="'球星写真 ' + (index + 1)">
                    </div>
                </div>
                
                <div style="margin-top: 20px; text-align: center;">
                    <button 
                        :class="{ clicked: isClicked }"
                        @click="handleClick"
                        style="padding: 12px 24px; font-size: 1rem; background: linear-gradient(45deg, #4ecdc4, #44a08d); border: none; border-radius: 25px; color: white; font-weight: bold; cursor: pointer; transition: all 0.3s ease;"
                    >
                        换一批
                    </button>
                </div>
            </div>
            
            <div class="card" style="text-align: center;">
                <h2>🎯 选择封面图片</h2>
                <p>请从上方照片中选择一张作为U盘盒盖的激光雕刻封面</p>
                
                <div style="margin: 30px 0;">
                    <h4 style="font-size: 1.5rem; margin-bottom: 20px; color: #ffd700;">💡 选择建议</h4>
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px;">
                        <div style="background: linear-gradient(135deg, rgba(255, 215, 0, 0.15), rgba(255, 215, 0, 0.05)); padding: 25px; border-radius: 20px; border: 1px solid rgba(255, 215, 0, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                            <div style="font-size: 2.5rem; margin-bottom: 15px;">🔍</div>
                            <h5 style="font-size: 1.2rem; margin-bottom: 10px; color: #ffd700;">清晰度优先</h5>
                            <p style="font-size: 0.95rem; line-height: 1.6;">选择清晰度高、对比度好的照片，确保细节清晰可见</p>
                        </div>
                        <div style="background: linear-gradient(135deg, rgba(78, 205, 196, 0.15), rgba(78, 205, 196, 0.05)); padding: 25px; border-radius: 20px; border: 1px solid rgba(78, 205, 196, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                            <div style="font-size: 2.5rem; margin-bottom: 15px;">👤</div>
                            <h5 style="font-size: 1.2rem; margin-bottom: 10px; color: #4ecdc4;">面部清晰</h5>
                            <p style="font-size: 0.95rem; line-height: 1.6;">人物面部清晰可见的照片效果更佳，展现球星风采</p>
                        </div>
                        <div style="background: linear-gradient(135deg, rgba(240, 147, 251, 0.15), rgba(240, 147, 251, 0.05)); padding: 25px; border-radius: 20px; border: 1px solid rgba(240, 147, 251, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                            <div style="font-size: 2.5rem; margin-bottom: 15px;">🎨</div>
                            <h5 style="font-size: 1.2rem; margin-bottom: 10px; color: #f093fb;">简洁背景</h5>
                            <p style="font-size: 0.95rem; line-height: 1.6;">避免选择背景过于复杂的照片，突出主体</p>
                        </div>
                        <div style="background: linear-gradient(135deg, rgba(102, 126, 234, 0.15), rgba(102, 126, 234, 0.05)); padding: 25px; border-radius: 20px; border: 1px solid rgba(102, 126, 234, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                            <div style="font-size: 2.5rem; margin-bottom: 15px;">❤️</div>
                            <h5 style="font-size: 1.2rem; margin-bottom: 10px; color: #667eea;">情感瞬间</h5>
                            <p style="font-size: 0.95rem; line-height: 1.6;">选择您最喜欢的球星瞬间，让回忆永恒</p>
                        </div>
                    </div>
                </div>
                
                <button 
                    class="btn" 
                    @click="selectedPhoto !== null ? router.push('/cover-selection') : alert('请先选择一张照片作为封面')"
                    :disabled="selectedPhoto === null"
                >
                    下一步：确认封面
                </button>
            </div>
            
            
            
            <div style="text-align: center; margin-top: 30px;">
                <button class="btn btn-secondary" @click="router.push('/')">重新选择球星</button>
                <button class="btn btn-secondary" @click="router.push('/')" style="margin-left: 20px;">返回首页</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.gallery-item {
    cursor: pointer;
    border-radius: 15px;
    overflow: hidden;
    border: 3px solid transparent;
    transition: all 0.3s ease;
}

.gallery-item:hover {
    border-color: #4ecdc4;
    transform: translateY(-5px);
    box-shadow: 0 10px 25px rgba(78, 205, 196, 0.3);
}

.gallery-item.selected {
    border-color: #ffd700;
    box-shadow: 0 0 20px rgba(255, 215, 0, 0.5);
}

.gallery-item img {
    width: 100%;
    height: 250px;
    object-fit: cover;
    object-position: top;
}

.clicked {
    animation: clickEffect 0.3s ease;
}

@keyframes clickEffect {
    0% {
        transform: scale(1);
        box-shadow: 0 4px 15px rgba(78, 205, 196, 0.4);
    }
    50% {
        transform: scale(0.95);
        box-shadow: 0 2px 8px rgba(78, 205, 196, 0.3);
    }
    100% {
        transform: scale(1);
        box-shadow: 0 4px 15px rgba(78, 205, 196, 0.4);
    }
}

@keyframes rotateEffect {
    0% {
        transform: rotateY(0deg);
    }
    100% {
        transform: rotateY(360deg);
    }
}

.gallery.rotating {
    animation: rotateEffect 0.8s ease-in-out;
}

.gallery.rotating .gallery-item {
    opacity: 0.7;
}

.gallery.rotating .gallery-item img {
    filter: blur(2px);
}

.btn:disabled {
    background: linear-gradient(45deg, #cccccc, #999999) !important;
    cursor: not-allowed !important;
    opacity: 0.6 !important;
    box-shadow: none !important;
}

.btn:disabled:hover {
    transform: none !important;
    box-shadow: none !important;
}
</style>
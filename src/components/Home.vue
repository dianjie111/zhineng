<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const showIntro = ref(true)
const introPhase = ref(0)
const introCanvas = ref(null)
let animationTimer = null
let canvasAnimId = null

const skipIntro = () => {
    showIntro.value = false
    if (animationTimer) clearTimeout(animationTimer)
    if (canvasAnimId) cancelAnimationFrame(canvasAnimId)
}

const startIntro = () => {
    setTimeout(() => { introPhase.value = 1 }, 300)
    setTimeout(() => { introPhase.value = 2 }, 1500)
    setTimeout(() => { introPhase.value = 3 }, 3000)
    animationTimer = setTimeout(() => { introPhase.value = 4 }, 4500)
    setTimeout(() => { showIntro.value = false }, 5500)
}

onMounted(() => {
    // 从应用内返回首页时（存在上一个路由）不再播放入场动画；
    // 仅首次直接打开首页（无历史记录）时播放
    const hasPreviousRoute = !!(window.history.state && window.history.state.back)
    if (hasPreviousRoute) {
        showIntro.value = false
    } else {
        startIntro()
    }
    requestAnimationFrame(() => {
        if (introCanvas.value) initCanvasAnimation()
    })
})

onUnmounted(() => {
    if (animationTimer) clearTimeout(animationTimer)
    if (canvasAnimId) cancelAnimationFrame(canvasAnimId)
})

const initCanvasAnimation = () => {
    const canvas = introCanvas.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 80

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 1.5,
            speedY: (Math.random() - 0.5) * 1.5,
            opacity: Math.random() * 0.5 + 0.2,
            color: ['#3b82f6', '#60a5fa', '#93c5fd', '#f59e0b', '#fbbf24'][Math.floor(Math.random() * 5)]
        })
    }

    const lines = []
    for (let i = 0; i < 6; i++) {
        lines.push({
            startX: Math.random() * canvas.width,
            startY: Math.random() * canvas.height,
            endX: Math.random() * canvas.width,
            endY: Math.random() * canvas.height,
            progress: 0,
            speed: Math.random() * 0.01 + 0.005,
            color: ['#3b82f6', '#60a5fa', '#f59e0b'][Math.floor(Math.random() * 3)]
        })
    }

    const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        particles.forEach(p => {
            p.x += p.speedX
            p.y += p.speedY
            if (p.x < 0 || p.x > canvas.width) p.speedX *= -1
            if (p.y < 0 || p.y > canvas.height) p.speedY *= -1
            ctx.beginPath()
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
            ctx.fillStyle = p.color
            ctx.globalAlpha = p.opacity
            ctx.fill()
        })

        lines.forEach(l => {
            if (l.progress < 1) l.progress += l.speed
            const currentX = l.startX + (l.endX - l.startX) * Math.min(l.progress, 1)
            const currentY = l.startY + (l.endY - l.startY) * Math.min(l.progress, 1)
            ctx.beginPath()
            ctx.moveTo(l.startX, l.startY)
            ctx.lineTo(currentX, currentY)
            ctx.strokeStyle = l.color
            ctx.globalAlpha = 0.3
            ctx.lineWidth = 1
            ctx.stroke()
            if (l.progress >= 1) {
                l.progress = 0
                l.startX = l.endX
                l.startY = l.endY
                l.endX = Math.random() * canvas.width
                l.endY = Math.random() * canvas.height
            }
        })

        ctx.globalAlpha = 1

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x
                const dy = particles[i].y - particles[j].y
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < 120) {
                    ctx.beginPath()
                    ctx.moveTo(particles[i].x, particles[i].y)
                    ctx.lineTo(particles[j].x, particles[j].y)
                    ctx.strokeStyle = '#3b82f6'
                    ctx.globalAlpha = 0.08 * (1 - dist / 120)
                    ctx.lineWidth = 0.5
                    ctx.stroke()
                }
            }
        }

        ctx.globalAlpha = 1
        canvasAnimId = requestAnimationFrame(animate)
    }
    animate()
}

const starDatabase = {
    '马丁内斯': {
        name: '埃米利亚诺·马丁内斯',
        number: '23',
        signature: 'Emiliano Martinez',
        photos: [
            '/img3/阿根廷/马丁内斯/MDNS1.jpg',
            '/img3/阿根廷/马丁内斯/MDNS2.jpg',
            '/img3/阿根廷/马丁内斯/MDNS3.jpg',
            '/img3/阿根廷/马丁内斯/MDNS4.jpg'
        ],
        lineArts: [
            '/img3/阿根廷/马丁内斯/MDNS1.png',
            '/img3/阿根廷/马丁内斯/MDNS2.png',
            '/img3/阿根廷/马丁内斯/MDNS3.png',
            '/img3/阿根廷/马丁内斯/MDNS4.png'
        ],
        signatureImage: '/img3/阿根廷/马丁内斯/MDNS签名.jpg',
        numberImage: '/img3/阿根廷/马丁内斯/MDNS号码.png',
        country: '阿根廷',
        position: '门将',
        description: '阿根廷国家队门将，2022年世界杯冠军成员。'
    },
    '梅西': {
        name: '利昂内尔·梅西',
        number: '10',
        signature: 'Lionel Messi',
        photos: [
            '/img3/阿根廷/梅西/MX1.jpg',
            '/img3/阿根廷/梅西/MX2.jpg',
            '/img3/阿根廷/梅西/MX3.jpg',
            '/img3/阿根廷/梅西/MX4.jpg'
        ],
        lineArts: [
            '/img3/阿根廷/梅西/MX1.png',
            '/img3/阿根廷/梅西/MX2.png',
            '/img3/阿根廷/梅西/MX3.png',
            '/img3/阿根廷/梅西/MX4.png'
        ],
        signatureImage: '/img3/阿根廷/梅西/MX签名.jpg',
        numberImage: '/img3/阿根廷/梅西/MX号码.png',
        country: '阿根廷',
        position: '前锋',
        description: '阿根廷国家队队长，2022年世界杯冠军成员。'
    },
    '姆巴佩': {
        name: '基利安·姆巴佩',
        number: '10',
        signature: 'Kylian Mbappe',
        photos: [
            '/img3/法国/姆巴佩/MBP1.jpg',
            '/img3/法国/姆巴佩/MBP2.jpg',
            '/img3/法国/姆巴佩/MBP3.jpg',
            '/img3/法国/姆巴佩/MBP4.jpg'
        ],
        lineArts: [
            '/img3/法国/姆巴佩/MBP1.png',
            '/img3/法国/姆巴佩/MBP2.png',
            '/img3/法国/姆巴佩/MBP3.png',
            '/img3/法国/姆巴佩/MBP4.png'
        ],
        signatureImage: '/img3/法国/姆巴佩/MBP签名.png',
        numberImage: '/img3/法国/姆巴佩/MBP号码.png',
        country: '法国',
        position: '前锋',
        description: '法国国家队前锋，2018年世界杯冠军成员。'
    },
    '内马尔': {
        name: '内马尔·达席尔瓦',
        number: '10',
        signature: 'Neymar da Silva',
        photos: [
            '/img3/巴西/内马尔/NME1.jpg',
            '/img3/巴西/内马尔/NME2.jpg',
            '/img3/巴西/内马尔/NME3.jpg',
            '/img3/巴西/内马尔/NME4.jpg'
        ],
        lineArts: [
            '/img3/巴西/内马尔/NME1.png',
            '/img3/巴西/内马尔/NME2.png',
            '/img3/巴西/内马尔/NME3.png',
            '/img3/巴西/内马尔/NME4.png'
        ],
        signatureImage: '/img3/巴西/内马尔/NME签名.png',
        numberImage: '/img3/巴西/内马尔/NME号码.png',
        country: '巴西',
        position: '前锋',
        description: '巴西国家队前锋，技术华丽，盘带出色。'
    },
    'C罗': {
        name: '克里斯蒂亚诺·罗纳尔多',
        number: '7',
        signature: 'Cristiano Ronaldo',
        photos: [
            '/img3/葡萄牙/C罗/CL1.jpg',
            '/img3/葡萄牙/C罗/CL2.jpg',
            '/img3/葡萄牙/C罗/CL3.jpg',
            '/img3/葡萄牙/C罗/CL4.jpg'
        ],
        lineArts: [
            '/img3/葡萄牙/C罗/CL1.png',
            '/img3/葡萄牙/C罗/CL2.png',
            '/img3/葡萄牙/C罗/CL3.png',
            '/img3/葡萄牙/C罗/CL4.png'
        ],
        signatureImage: '/img3/葡萄牙/C罗/CL签名.jpg',
        numberImage: '/img3/葡萄牙/C罗/CL号码.png',
        country: '葡萄牙',
        position: '前锋',
        description: '葡萄牙国家队队长，五届金球奖得主。'
    },
    '凯恩': {
        name: '哈里·凯恩',
        number: '9',
        signature: 'Harry Kane',
        photos: [
            '/img3/英格兰/凯恩/KE1.jpg',
            '/img3/英格兰/凯恩/KE2.jpg',
            '/img3/英格兰/凯恩/KE3.jpg',
            '/img3/英格兰/凯恩/KE4.jpg'
        ],
        lineArts: [
            '/img3/英格兰/凯恩/KE1.png',
            '/img3/英格兰/凯恩/KE2.png',
            '/img3/英格兰/凯恩/KE3.png',
            '/img3/英格兰/凯恩/KE4.png'
        ],
        signatureImage: '/img3/英格兰/凯恩/KE签名.png',
        numberImage: '/img3/英格兰/凯恩/KE号码.png',
        country: '英格兰',
        position: '前锋',
        description: '英格兰国家队队长，顶级射手。'
    }
}

const selectStar = (starName) => {
    const matchedStar = starDatabase[starName]
    if (matchedStar) {
        localStorage.setItem('selectedStar', JSON.stringify(matchedStar))
        router.push('/gallery')
    }
}
</script>

<template>
    <div>
        <div v-if="showIntro" class="intro-overlay" :class="{ 'intro-fade-out': introPhase === 4 }">
        <canvas ref="introCanvas" class="intro-canvas"></canvas>
        <div class="intro-content">
            <div class="intro-logo" :class="{ 'intro-logo-visible': introPhase >= 1 }">
                <div class="intro-icon">⚽</div>
            </div>
            <div class="intro-title" :class="{ 'intro-title-visible': introPhase >= 2 }">
                <h1>世界杯球星定制U盘</h1>
                <div class="intro-title-line"></div>
            </div>
            <div class="intro-subtitle" :class="{ 'intro-subtitle-visible': introPhase >= 3 }">
                <p>打造属于你的专属球星U盘</p>
            </div>
        </div>
        <button class="intro-skip" @click="skipIntro">
            跳过动画 →
        </button>
        <div class="intro-progress">
            <div class="intro-progress-bar" :style="{ width: (introPhase / 4 * 100) + '%' }"></div>
        </div>
    </div>

    <div class="container" :class="{ 'content-visible': !showIntro }">
        <header>
            <h1>世界杯球星定制U盘</h1>
            <p>打造属于你的专属球星U盘</p>
        </header>

        <div class="card">
            <h2>项目特色</h2>
            <p>以世界杯足球主题为核心，为您定制专属球星U盘。</p>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🎤</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">智能语音识别</h4>
                    <p style="font-size: 0.875rem;">说出球星姓名，系统自动识别匹配</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🎨</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">AI激光线稿</h4>
                    <p style="font-size: 0.875rem;">一键转换照片为精美激光线稿</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">⚽</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">球星定制</h4>
                    <p style="font-size: 0.875rem;">个性签名和号码雕刻</p>
                </div>
            </div>
        </div>

        <div class="card">
            <h2>功能流程</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="width: 48px; height: 48px; background-color: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 1.25rem; font-weight: 700;">1</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">语音输入</h4>
                    <p style="font-size: 0.875rem;">说出喜爱的球星姓名</p>
                </div>
                <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="width: 48px; height: 48px; background-color: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 1.25rem; font-weight: 700;">2</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">素材展示</h4>
                    <p style="font-size: 0.875rem;">浏览球星照片和素材</p>
                </div>
                <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="width: 48px; height: 48px; background-color: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 1.25rem; font-weight: 700;">3</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">封面选择</h4>
                    <p style="font-size: 0.875rem;">选择喜欢的照片作为封面</p>
                </div>
                <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="width: 48px; height: 48px; background-color: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 1.25rem; font-weight: 700;">4</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">线稿转换</h4>
                    <p style="font-size: 0.875rem;">AI一键生成激光线稿</p>
                </div>
                <div style="text-align: center; padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="width: 48px; height: 48px; background-color: #3b82f6; color: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 12px; font-size: 1.25rem; font-weight: 700;">5</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">提交制作</h4>
                    <p style="font-size: 0.875rem;">确认定制方案并提交</p>
                </div>
            </div>
        </div>

        <div class="card" style="text-align: center;">
            <h2>开始定制</h2>
            <p>点击下方按钮，开始您的球星定制之旅！</p>
            <button class="btn" @click="router.push('/voice-recognition')" style="margin-top: 16px;">
                开始语音识别
            </button>
        </div>

        <div class="card">
            <h2>球星推荐</h2>
            <div class="star-showcase">
                <div 
                    v-for="(star) in Object.entries(starDatabase).slice(0, 6)" 
                    :key="star[0]"
                    class="star-card"
                    @click="selectStar(star[0])"
                >
                    <img :src="star[1].photos[0]" :alt="star[1].name">
                    <div class="star-info">
                        <h3>{{ star[1].name }}</h3>
                        <div style="display: flex; gap: 8px; margin-top: 8px;">
                            <span style="font-size: 0.75rem; padding: 2px 8px; background-color: #f0fdf4; color: #166534; border-radius: 12px;">{{ star[1].country }}</span>
                            <span style="font-size: 0.75rem; padding: 2px 8px; background-color: #f0f9ff; color: #1e40af; border-radius: 12px;">{{ star[1].position }}</span>
                            <span style="font-size: 0.75rem; padding: 2px 8px; background-color: #fef3c7; color: #92400e; border-radius: 12px;">{{ star[1].number }}号</span>
                        </div>
                        <p style="margin-top: 8px; font-size: 0.8125rem;">{{ star[1].description }}</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="card" style="text-align: center;">
            <h2>订单管理</h2>
            <p>查看和管理所有定制订单</p>
            <button class="btn btn-secondary" @click="router.push('/order-management')" style="margin-top: 16px;">
                进入订单管理
            </button>
        </div>
    </div>
    </div>
    
</template>

<style scoped>
.intro-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%);
    z-index: 9999;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: opacity 1s ease;
}

.intro-fade-out {
    opacity: 0;
    pointer-events: none;
}

.intro-canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.intro-content {
    position: relative;
    z-index: 10;
    text-align: center;
    color: white;
}

.intro-logo {
    opacity: 0;
    transform: scale(0.3);
    transition: all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.intro-logo-visible {
    opacity: 1;
    transform: scale(1);
}

.intro-icon {
    font-size: 6rem;
    filter: drop-shadow(0 0 30px rgba(59, 130, 246, 0.5));
    animation: iconPulse 2s ease-in-out infinite;
}

@keyframes iconPulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}

.intro-title {
    margin-top: 32px;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease;
}

.intro-title-visible {
    opacity: 1;
    transform: translateY(0);
}

.intro-title h1 {
    font-size: 2.5rem;
    font-weight: 700;
    letter-spacing: 4px;
    background: linear-gradient(90deg, #60a5fa, #f59e0b, #60a5fa);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: gradientShift 3s linear infinite;
}

@keyframes gradientShift {
    0% { background-position: 0% center; }
    100% { background-position: 200% center; }
}

.intro-title-line {
    width: 0;
    height: 3px;
    margin: 16px auto 0;
    background: linear-gradient(90deg, transparent, #3b82f6, #f59e0b, #3b82f6, transparent);
    border-radius: 2px;
    animation: lineExpand 1.5s ease forwards;
    animation-delay: 0.3s;
}

@keyframes lineExpand {
    0% { width: 0; }
    100% { width: 200px; }
}

.intro-subtitle {
    margin-top: 24px;
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.8s ease;
}

.intro-subtitle-visible {
    opacity: 1;
    transform: translateY(0);
}

.intro-subtitle p {
    font-size: 1.25rem;
    color: #94a3b8;
    letter-spacing: 8px;
}

.intro-skip {
    position: absolute;
    bottom: 80px;
    right: 40px;
    z-index: 10;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #94a3b8;
    padding: 8px 24px;
    border-radius: 20px;
    font-size: 0.875rem;
    cursor: pointer;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.intro-skip:hover {
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border-color: rgba(255, 255, 255, 0.4);
}

.intro-progress {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 3px;
    background: rgba(255, 255, 255, 0.1);
}

.intro-progress-bar {
    height: 100%;
    background: linear-gradient(90deg, #3b82f6, #f59e0b);
    transition: width 0.5s ease;
    border-radius: 0 2px 2px 0;
}

.container {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.8s ease;
}

.content-visible {
    opacity: 1;
    transform: translateY(0);
}

@media (max-width: 768px) {
    .intro-icon {
        font-size: 4rem;
    }

    .intro-title h1 {
        font-size: 1.5rem;
        letter-spacing: 2px;
    }

    .intro-subtitle p {
        font-size: 1rem;
        letter-spacing: 4px;
    }

    .intro-skip {
        bottom: 60px;
        right: 20px;
        padding: 6px 16px;
        font-size: 0.75rem;
    }
}
</style>

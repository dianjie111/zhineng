<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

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
        numberImage: '/img3/阿根廷/马丁内斯/MDNS号码.png'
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
        numberImage: '/img3/阿根廷/梅西/MX号码.png'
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
        numberImage: '/img3/法国/姆巴佩/MBP号码.png'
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
        numberImage: '/img3/巴西/内马尔/NME号码.png'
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
        numberImage: '/img3/葡萄牙/C罗/CL号码.png'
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
        numberImage: '/img3/英格兰/凯恩/KE号码.png'
    }
}

const router = useRouter()
const star = ref(null)
const photo = ref(null)
const lineArtGenerated = ref(false)
const progress = ref(0)
const showProgress = ref(false)
const lineArtError = ref('')
const currentLineArtUrl = ref('')

onMounted(() => {
    const starData = localStorage.getItem('selectedStar')
    const photoData = localStorage.getItem('selectedPhoto')

    if (!starData || !photoData) {
        router.push('/')
        return
    }

    try {
        let parsedStar = JSON.parse(starData)
        photo.value = JSON.parse(photoData)

        // 确保有完整数据
        for (const [key, starInfo] of Object.entries(starDatabase)) {
            if (starInfo.name === parsedStar.name) {
                parsedStar = starInfo
                localStorage.setItem('selectedStar', JSON.stringify(parsedStar))
                break
            }
        }

        star.value = parsedStar
    } catch (error) {
        console.error('JSON parse error:', error)
    }
})

const generateLineArt = () => {
    lineArtError.value = ''
    
    if (!star.value?.lineArts || !star.value?.photos || !photo.value || !photo.value.url) {
        lineArtError.value = '无法生成线稿：数据不完整'
        return
    }

    const photoIndex = star.value.photos.indexOf(photo.value.url)
    
    if (photoIndex === -1) {
        lineArtError.value = '无法生成线稿：未找到对应的照片'
        return
    }

    const lineArtUrl = star.value.lineArts[photoIndex]
    
    if (!lineArtUrl) {
        lineArtError.value = '无法生成线稿：未找到对应的线稿文件'
        return
    }

    currentLineArtUrl.value = lineArtUrl
    
    showProgress.value = true
    progress.value = 0

    const interval = setInterval(() => {
        progress.value += 5
        if (progress.value >= 100) {
            clearInterval(interval)
            lineArtGenerated.value = true
            localStorage.setItem('lineArt', JSON.stringify({
                url: lineArtUrl,
                generated: true
            }))
        }
    }, 100)
}
</script>

<template>
    <div class="container">
        <header>
            <h1>封面确认</h1>
            <p>确认您选择的封面</p>
        </header>

        <div class="card" v-if="star">
            <h2>{{ star.name }}</h2>
            <p>球衣号码：{{ star.number }}</p>
            <div class="signature">{{ star.signature }}</div>
        </div>

        <div class="card" style="text-align: center;">
            <h2>选中的封面</h2>
            <div style="margin: 24px 0;">
                <img
                    :src="photo?.url"
                    alt="选中的封面"
                    style="max-width: 100%; max-height: 400px; object-fit: contain; border-radius: 8px; border: 3px solid #e2e8f0;"
                />
            </div>

            <div v-if="lineArtError" style="margin-top: 24px; padding: 16px; background-color: #fef2f2; border-radius: 8px; border: 1px solid #fecaca; color: #dc2626;">
                {{ lineArtError }}
            </div>

            <div v-if="lineArtGenerated" style="margin-top: 24px;">
                <h3 style="font-size: 1.125rem; font-weight: 600; margin-bottom: 16px;">激光线稿效果</h3>
                <img
                    :src="currentLineArtUrl"
                    alt="激光线稿"
                    style="max-width: 100%; max-height: 400px; object-fit: contain; border-radius: 8px; border: 3px solid #3b82f6;"
                    :onerror="`this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27 viewBox=%270 0 200 200%27%3E%3Ctext x=%2750%25%27 y=%2750%25%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27 font-size=%2714%27 fill=%27%2394a3b8%27%3E图片加载失败%3C/text%3E%3C/svg%3E'; this.alt='图片加载失败';`"
                />
            </div>

            <div style="margin-top: 24px;">
                <button
                    class="btn"
                    @click="generateLineArt"
                    :disabled="lineArtGenerated"
                >
                    {{ lineArtGenerated ? '线稿已生成' : '生成线稿' }}
                </button>
            </div>

            <div v-if="showProgress" class="progress-container" style="margin-top: 24px;">
                <div
                    class="progress-bar" :style="{ width: progress + '%' }"></div>
            </div>
        </div>

        <div class="card">
            <h2>定制方案</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">✍️</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">签名雕刻</h4>
                    <p style="font-size: 0.875rem;">U盘正面雕刻球星签名</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🔢</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">号码雕刻</h4>
                    <p style="font-size: 0.875rem;">U盘反面雕刻球星号码</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; text-align: center;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🖼️</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">封面线稿</h4>
                    <p style="font-size: 0.875rem;">U盘盒盖雕刻照片线稿</p>
                </div>
            </div>

            <div style="margin-top: 24px; padding: 20px; background-color: #f0fdf4; border-radius: 8px; border: 1px solid #86efac;">
                <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 8px;">技术特点</h4>
                <ul style="margin-left: 20px; line-height: 1.8; font-size: 0.9375rem;">
                    <li>高精度激光雕刻，细节清晰</li>
                    <li>防水防刮，持久耐用</li>
                    <li>个性化定制，独一无二</li>
                </ul>
            </div>
        </div>

        <div style="text-align: center; margin-top: 24px; display: flex; gap: 12px; justify-content: center;">
            <button class="btn btn-secondary" @click="router.push('/gallery')">
                重新选择照片
            </button>
            <button
                class="btn"
                @click="router.push('/submit')"
                :disabled="!lineArtGenerated"
            >
                提交制作
            </button>
            <button class="btn btn-secondary" @click="router.push('/')">
                返回首页
            </button>
        </div>
    </div>
</template>

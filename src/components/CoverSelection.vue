<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

// 导入球星数据库
const starDatabase = {
    '马丁内斯': {
            name: '埃米利亚诺·马丁内斯',
            number: '23',
            signature: 'Emiliano Martinez',
            photos: [
                '/img3/阿根廷/马丁内斯/MDNS1.jpg',
                '/img3/阿根廷/马丁内斯/MDNS2.jpg',
                '/img3/阿根廷/马丁内斯/MDNS3.jpg',
                '/img3/阿根廷/马丁内斯/MDNS4.webp'
            ],
            lineArts: [
                '/img3/阿根廷/马丁内斯/MDNS1.png',
                '/img3/阿根廷/马丁内斯/MDNS2.png',
                '/img3/阿根廷/马丁内斯/MDNS3.png',
                '/img3/阿根廷/马丁内斯/MDNS4.png'
            ],
            signatureImage: '/img3/阿根廷/马丁内斯/MDNS签名.jpg'
        },
    '梅西': {
            name: '利昂内尔·梅西',
            number: '10',
            signature: 'Lionel Messi',
            photos: [
                '/img3/阿根廷/梅西/MX1.jpg',
                '/img3/阿根廷/梅西/MX2.jpg',
                '/img3/阿根廷/梅西/MX3.jpg',
                '/img3/阿根廷/梅西/MX4.webp'
            ],
            lineArts: [
                '/img3/阿根廷/梅西/MX1.png',
                '/img3/阿根廷/梅西/MX2.png',
                '/img3/阿根廷/梅西/MX3.png',
                '/img3/阿根廷/梅西/MX4.png'
            ],
            signatureImage: '/img3/阿根廷/梅西/MX签名.jpg'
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
            signatureImage: '/img3/法国/姆巴佩/MBP签名.png'
        },
    '内马尔': {
            name: '内马尔·达席尔瓦',
            number: '10',
            signature: 'Neymar da Silva',
            photos: [
                '/img3/巴西/内马尔/NME1.jpg',
                '/img3/巴西/内马尔/NME2.webp',
                '/img3/巴西/内马尔/NME3.jpg',
                '/img3/巴西/内马尔/NME4.jpg'
            ],
            lineArts: [
                '/img3/巴西/内马尔/NME1.png',
                '/img3/巴西/内马尔/NME2.png',
                '/img3/巴西/内马尔/NME3.png',
                '/img3/巴西/内马尔/NME4.png'
            ],
            signatureImage: '/img3/巴西/内马尔/NME签名.png'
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
            signatureImage: '/img3/葡萄牙/C罗/CL签名.jpg'
        }
}

const router = useRouter()
const star = ref(null)
const photo = ref(null)
const lineArtGenerated = ref(false)
const progress = ref(0)
const showProgress = ref(false)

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
        
        // 检查数据是否完整，如果没有lineArts字段，重新从数据库获取
        if (!parsedStar.lineArts) {
            // 根据球星名称从数据库获取完整数据
            for (const [key, starInfo] of Object.entries(starDatabase)) {
                if (starInfo.name === parsedStar.name) {
                    parsedStar = starInfo
                    localStorage.setItem('selectedStar', JSON.stringify(parsedStar))
                    break
                }
            }
        }
        
        star.value = parsedStar
    } catch (error) {
        console.error('JSON parse error:', error)
    }
})

const generateLineArt = () => {
    showProgress.value = true
    progress.value = 0
    
    const interval = setInterval(() => {
        progress.value += 5
        if (progress.value >= 100) {
            clearInterval(interval)
            lineArtGenerated.value = true
            localStorage.setItem('lineArt', JSON.stringify({
                url: star.value.lineArts?.[photo.value?.index],
                generated: true
            }))
        }
    }, 100)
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
                <h1>📸 封面确认</h1>
                <p>确认您选择的封面照片</p>
            </header>
            
            <div class="card" v-if="star">
                <h2>{{ star.name }}</h2>
                <p>球衣号码: {{ star.number }}</p>
                <div class="signature">{{ star.signature }}</div>
            </div>
            
            <div class="card" style="text-align: center;">
                <h2>您选择的封面图片</h2>
                <div style="margin: 30px 0;">
                    <img 
                        :src="photo?.url" 
                        alt="选中的封面图片" 
                        style="max-width: 100%; max-height: 400px; object-fit: contain; border-radius: 10px; border: 5px solid #ffd700;"
                    >
                </div>
                
                <div v-if="lineArtGenerated" id="lineArtContainer">
                    <h3>🎨 激光线稿效果</h3>
                    <img 
                        :src="star?.lineArts?.[photo?.index]" 
                        alt="激光线稿" 
                        style="max-width: 100%; max-height: 400px; object-fit: contain; border-radius: 10px; border: 5px solid #4ecdc4; margin-top: 20px;"
                    >
                </div>
                
                <button 
                    class="btn" 
                    @click="generateLineArt"
                    :disabled="lineArtGenerated"
                    style="margin: 20px;"
                >
                    {{ lineArtGenerated ? '重新生成线稿' : 'AI一键转换激光线稿' }}
                </button>
                
                <div v-if="showProgress" class="progress-container">
                    <div class="progress-bar" :style="{ width: progress + '%' }"></div>
                </div>
            </div>
            
            <div class="card">
                <h2>📋 U盘定制方案</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin-top: 20px;">
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 15px; text-align: center;">
                        <div style="font-size: 2rem; margin-bottom: 15px;">✍️</div>
                        <h4>U盘正面</h4>
                        <p style="font-size: 0.9rem;">雕刻球星个性签名</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 15px; text-align: center;">
                        <div style="font-size: 2rem; margin-bottom: 15px;">🔢</div>
                        <h4>U盘反面</h4>
                        <p style="font-size: 0.9rem;">雕刻球星专属号码</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.05); padding: 20px; border-radius: 15px; text-align: center;">
                        <div style="font-size: 2rem; margin-bottom: 15px;">🖼️</div>
                        <h4>U盘盒盖</h4>
                        <p style="font-size: 0.9rem;">雕刻球星照片激光线稿</p>
                    </div>
                </div>
                
                <div style="background: rgba(78, 205, 196, 0.1); padding: 20px; border-radius: 15px; margin-top: 20px;">
                    <h4>✨ 定制特色</h4>
                    <ul style="margin-left: 20px; line-height: 1.8;">
                        <li>采用高精度激光雕刻技术，细节清晰</li>
                        <li>防水防刮，持久耐用</li>
                        <li>个性化定制，独一无二</li>
                        <li>专业包装，适合收藏和送礼</li>
                    </ul>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <button class="btn btn-secondary" @click="router.push('/gallery')">重新选择图片</button>
                <button 
                    class="btn" 
                    @click="router.push('/submit')"
                    :disabled="!lineArtGenerated"
                    style="margin-left: 20px;"
                >
                    提交制作
                </button>
            </div>
            
            
            <div style="text-align: center;">
                <button class="btn btn-secondary" @click="router.push('/')" style="margin-top: 20px;">返回首页</button>
            </div>
        </div>
    </div>
</template>
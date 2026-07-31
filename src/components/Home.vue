<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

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
  <div class="home-root">
    <div class="container">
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
                    v-for="(star, key, index) in Object.entries(starDatabase).slice(0, 6)" 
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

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
const lineArt = ref(null)
const orderSubmitted = ref(false)
const orderId = ref('')
const isSubmitting = ref(false)
const progress = ref(0)
const showProgress = ref(false)
const deliveryAddress = ref('')
const productionQuantity = ref(0)
const authorizationCode = ref('')
const orderTime = ref('')
const authorizationCodeMaps = {
    1: ['7S2K9F3P5X7R2T9G4J6', 'B6V8D2N5H7M3Q9S2L5', 'Z4C7B2V9N5M8K3J7G2', 'P5F3T7R2X9G4J6D2S7'],
    2: ['L9K3M7N2B5V8C4G7J2', 'H5S2D7F3G9J4K6M2B7', 'Q3W9E2R5T7Y4U6I2O7'],
    3: ['A2S7D5F9G3H6J2K7M4', 'Z9X3C7V2B5N8M4J7G2', 'P2T7R5F3G9J4K6M2B7']
}

const validateAuthorizationCode = () => {
    for (const [quantity, codes] of Object.entries(authorizationCodeMaps)) {
        if (codes.includes(authorizationCode.value)) {
            productionQuantity.value = parseInt(quantity)
            return true
        }
    }
    productionQuantity.value = 0
    return false
}

const isAuthorizationCodeValid = () => {
    for (const [quantity, codes] of Object.entries(authorizationCodeMaps)) {
        if (codes.includes(authorizationCode.value)) {
            return true
        }
    }
    return false
}

onMounted(() => {
    const starData = localStorage.getItem('selectedStar')
    const photoData = localStorage.getItem('selectedPhoto')
    const lineArtData = localStorage.getItem('lineArt')
    const savedAddress = localStorage.getItem('savedDeliveryAddress')

    if (!starData || !photoData || !lineArtData) {
        router.push('/')
        return
    }

    try {
        let parsedStar = JSON.parse(starData)
        photo.value = JSON.parse(photoData)
        lineArt.value = JSON.parse(lineArtData)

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

    if (savedAddress) {
        deliveryAddress.value = savedAddress
    }
})

const submitOrder = () => {
    isSubmitting.value = true
    showProgress.value = true
    progress.value = 0

    const interval = setInterval(() => {
        progress.value += 5
        if (progress.value >= 100) {
            clearInterval(interval)
            orderId.value = 'WC' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0')
            orderSubmitted.value = true
            
            orderTime.value = new Date().toLocaleString()

            const order = {
                id: orderId.value,
                customer_name: star.value.name,
                product_name: `球星U盘 - ${star.value.name}`,
                status: '生产中',
                order_time: orderTime.value,
                delivery_address: deliveryAddress.value,
                production_quantity: productionQuantity.value,
                product: JSON.stringify({
                    star: star.value,
                    photo: photo.value,
                    lineArt: lineArt.value
                })
            }

            fetch('http://127.0.0.1:5002/api/orders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(order)
            })

            if (deliveryAddress.value) {
                localStorage.setItem('savedDeliveryAddress', deliveryAddress.value)
            }

            localStorage.removeItem('selectedStar')
            localStorage.removeItem('selectedPhoto')
            localStorage.removeItem('lineArt')
        }
    }, 100)
}
</script>

<template>
    <div class="container">
        <header>
            <h1>提交制作</h1>
            <p>确认定制方案并提交</p>
        </header>

        <div class="card" v-if="star">
            <h2>{{ star.name }}</h2>
            <p>球衣号码：{{ star.number }}</p>
            <div class="signature">{{ star.signature }}</div>
        </div>

        <div class="card" v-if="!orderSubmitted">
            <h2>定制方案确认</h2>
            <div style="margin: 24px 0;">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 12px;">选中的封面</h3>
                <img
                    :src="photo?.url"
                    alt="选中的封面"
                    style="max-width: 100%; max-height: 300px; object-fit: contain; border-radius: 8px; border: 3px solid #e2e8f0; margin-bottom: 16px;"
                />

                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 12px; margin-top: 24px;">激光线稿</h3>
                <div style="display: flex; gap: 24px; flex-wrap: wrap;">
                    <img
                        :src="lineArt?.url"
                        alt="激光线稿"
                        style="max-width: 40%; max-height: 350px; object-fit: contain; border-radius: 8px; border: 3px solid #3b82f6;"
                        :onerror="`this.src='data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27200%27 height=%27200%27 viewBox=%270 0 200 200%27%3E%3Ctext x=%2750%25%27 y=%2750%25%27 text-anchor=%27middle%27 dominant-baseline=%27middle%27 font-size=%2714%27 fill=%27%2394a3b8%27%3E图片加载失败%3C/text%3E%3C/svg%3E'; this.alt='图片加载失败';`"
                    />
                    <div style="flex: 1; min-width: 200px; background-color: #f8fafc; border-radius: 8px; padding: 20px;">
                        <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                            <div style="flex: 1; min-width: 150px;">
                                <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 8px;">签名</h4>
                                <img
                                    :src="star?.signatureImage"
                                    alt="签名"
                                    style="max-width: 100%; max-height: 150px; object-fit: contain; margin-top: 8px;"
                                />
                            </div>
                            <div style="flex: 1; min-width: 150px;">
                                <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 8px;">号码</h4>
                                <img
                                    :src="star?.numberImage"
                                    alt="号码"
                                    style="max-width: 100%; max-height: 150px; object-fit: contain; margin-top: 8px;"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card" v-if="!orderSubmitted" style="background-color: #f0fdf4;">
            <h2 style="color: #166534;">订单信息</h2>
            <div style="margin: 24px 0;">
                <div style="margin-bottom: 20px;">
                    <label style="display: block; margin-bottom: 8px; font-weight: 600;">收货地址</label>
                    <input
                        type="text"
                        v-model="deliveryAddress"
                        placeholder="请输入收货地址"
                        style="width: 100%; padding: 12px; border: 2px solid #86efac; border-radius: 8px; background-color: white; outline: none; transition: all 0.2s ease;"
                        @focus="$event.target.style.borderColor = '#10b981'"
                        @blur="validateAuthorizationCode"
                    />
                </div>

                <div style="display: flex; gap: 20px; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 200px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">授权码</label>
                        <input
                            type="text"
                            v-model="authorizationCode"
                            @blur="validateAuthorizationCode"
                            style="width: 100%; padding: 12px; border: 2px solid #86efac; border-radius: 8px; background-color: white; outline: none; transition: all 0.2s ease;"
                            placeholder="请输入授权码"
                        />
                        <p style="margin-top: 8px; font-size: 0.875rem; color: #64748b;">请输入授权码以获取制作数量</p>
                    </div>
                    <div style="flex: 0 0 auto;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 600;">制作数量</label>
                        <input
                            type="text"
                            :value="productionQuantity"
                            readonly
                            style="width: 100px; padding: 12px; border: 2px solid #86efac; border-radius: 8px; background-color: white; text-align: center;"
                        />
                    </div>
                </div>
            </div>
        </div>

        <div class="card" v-if="orderSubmitted" style="text-align: center;">
            <h2 style="color: #166534;">🎉 提交成功！</h2>
            <p style="margin-top: 16px;">您的定制订单已成功提交</p>

            <p style="font-size: 1.25rem; color: #3b82f6; margin: 24px 0; font-weight: 600;">订单编号：{{ orderId }}</p>

            <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 24px 0; text-align: left;">
                <h4 style="font-weight: 600; margin-bottom: 12px;">订单详情</h4>
                <ul style="margin-left: 20px; line-height: 1.8;">
                    <li>球星：{{ star.name }}</li>
                    <li>制作数量：{{ productionQuantity }}个</li>
                    <li v-if="deliveryAddress">收货地址：{{ deliveryAddress }}</li>
                    <li>下单时间：{{ orderTime }}</li>
                </ul>
            </div>

            <div style="background-color: #fef3c7; padding: 20px; border-radius: 8px; margin: 24px 0; text-align: left;">
                <h4 style="font-weight: 600; margin-bottom: 12px;">温馨提示</h4>
                <ul style="margin-left: 20px; line-height: 1.8;">
                    <li>请妥善保管您的订单编号</li>
                    <li>制作过程大约需要15-20分钟</li>
                    <li>如有任何问题，请联系工作人员</li>
                </ul>
            </div>

            <div style="margin-top: 24px;">
                <button class="btn" @click="router.push('/order-management')">
                    查看订单
                </button>
            </div>
        </div>

        <div class="card" v-if="!orderSubmitted">
            <h2>服务保障</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">✅</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">质量保证</h4>
                    <p style="font-size: 0.875rem;">所有产品经过严格质量检查</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🔄</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">不满意重做</h4>
                    <p style="font-size: 0.875rem;">不满意免费重新制作</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">⏰</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">快速交付</h4>
                    <p style="font-size: 0.875rem;">立等可取，无需长时间等待</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">💼</div>
                    <h4 style="font-size: 1rem; font-weight: 600;">精美包装</h4>
                    <p style="font-size: 0.875rem;">精美礼盒包装，适合收藏和送礼</p>
                </div>
            </div>
        </div>

        <div style="text-align: center; margin-top: 24px; display: flex; gap: 12px; justify-content: center;">
            <button v-if="!orderSubmitted" class="btn btn-secondary" @click="router.push('/cover-selection')">
                返回修改
            </button>
            <button
                v-if="!orderSubmitted"
                class="btn"
                @click="submitOrder"
                :disabled="isSubmitting || !isAuthorizationCodeValid()"
            >
                {{ isSubmitting ? '提交中...' : '提交制作' }}
            </button>
            <button v-if="orderSubmitted" class="btn" @click="router.push('/')">
                开始新订单
            </button>
            <button class="btn btn-secondary" @click="router.push('/')">
                返回首页
            </button>
        </div>

        <div v-if="showProgress && !orderSubmitted" class="progress-container" style="margin-top: 24px;">
            <div class="progress-bar" :style="{ width: progress + '%' }"></div>
        </div>
    </div>
</template>

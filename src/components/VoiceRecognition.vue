<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isListening = ref(false)
const recognitionResult = ref('')
const model = ref(null)
const recognizer = ref(null)
const audioContext = ref(null)
const mediaStream = ref(null)
const processor = ref(null)
const confirmMode = ref(false)
const matchedStar = ref(null)
const textInput = ref('')
const countrySearchResults = ref([])

const starDatabase = {
    '马丁内斯': {
        name: '埃米利亚诺·马丁内斯',
        country: '阿根廷',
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
        country: '阿根廷',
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
        country: '法国',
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
        country: '巴西',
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
        country: '葡萄牙',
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
        country: '英格兰',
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

const loadVoskLibrary = () => {
    if (typeof window.Vosk === 'undefined') {
        const script = document.createElement('script')
        script.src = '/vosk.js'
        script.onload = () => {
            loadVoskModel()
        }
        script.onerror = () => {
            recognitionResult.value = '语音识别库加载失败'
        }
        document.head.appendChild(script)
    } else {
        loadVoskModel()
    }
}

const loadVoskModel = async () => {
    try {
        recognitionResult.value = '正在加载语音识别模型...'
        model.value = await window.Vosk.createModel('/vosk-model-small-cn-0.22.tar.gz')
        recognitionResult.value = '模型加载完成，可以开始语音识别'
    } catch (error) {
        recognitionResult.value = '模型加载失败'
        console.error('模型加载错误:', error)
    }
}

const startListening = async () => {
    if (!model.value) {
        recognitionResult.value = '模型未加载完成'
        return
    }

    try {
        audioContext.value = new (window.AudioContext || window.webkitAudioContext)()
        mediaStream.value = await navigator.mediaDevices.getUserMedia({ audio: true })

        recognizer.value = new model.value.KaldiRecognizer(audioContext.value.sampleRate)

        recognizer.value.on('result', (message) => {
            if (message.result) {
                const transcript = message.result.text
                recognitionResult.value = transcript
                processRecognitionResult(transcript)
            }
        })

        const source = audioContext.value.createMediaStreamSource(mediaStream.value)
        processor.value = audioContext.value.createScriptProcessor(4096, 1, 1)

        processor.value.onaudioprocess = (e) => {
            if (recognizer.value) {
                recognizer.value.acceptWaveform(e.inputBuffer)
            }
        }

        source.connect(processor.value)
        processor.value.connect(audioContext.value.destination)

        isListening.value = true
        recognitionResult.value = ''
    } catch (error) {
        isListening.value = false
        recognitionResult.value = '语音识别出错'
        stopAudioProcessing()
    }
}

const stopAudioProcessing = () => {
    isListening.value = false
    if (processor.value) {
        processor.value.disconnect()
        processor.value = null
    }
    if (mediaStream.value) {
        mediaStream.value.getTracks().forEach(track => track.stop())
        mediaStream.value = null
    }
    if (audioContext.value) {
        audioContext.value.close()
        audioContext.value = null
    }
    if (recognizer.value) {
        recognizer.value = null
    }
}

const processRecognitionResult = (transcript) => {
    for (const starName in starDatabase) {
        if (transcript.includes(starName) || starName.includes(transcript)) {
            matchedStar.value = starDatabase[starName]
            confirmMode.value = true
            stopAudioProcessing()
            return
        }
    }
}

const selectStar = (starName) => {
    processRecognitionResult(starName)
}

const confirmSelection = () => {
    if (matchedStar.value) {
        localStorage.setItem('selectedStar', JSON.stringify(matchedStar.value))
        router.push('/gallery')
    }
}

const cancelSelection = () => {
    confirmMode.value = false
    matchedStar.value = null
    recognitionResult.value = ''
}

const searchByText = () => {
    if (!textInput.value.trim()) {
        recognitionResult.value = '请输入球星姓名或国家名称'
        return
    }
    const searchText = textInput.value.trim()
    
    for (const starName in starDatabase) {
        if (searchText === starName || starName.includes(searchText)) {
            matchedStar.value = starDatabase[starName]
            confirmMode.value = true
            countrySearchResults.value = []
            return
        }
    }
    
    const countryResults = Object.entries(starDatabase)
        .filter(([name, data]) => data.country.includes(searchText))
        .map(([name, data]) => ({ name, ...data }))
    
    if (countryResults.length > 0) {
        countrySearchResults.value = countryResults
        confirmMode.value = false
        recognitionResult.value = `找到 ${countryResults.length} 位来自 ${searchText} 的球星`
    } else {
        countrySearchResults.value = []
        confirmMode.value = false
        recognitionResult.value = '未找到匹配的国家或球星'
    }
}

onMounted(() => {
    loadVoskLibrary()
})
</script>

<template>
    <div class="container">
        <header>
            <h1>语音识别</h1>
            <p>说出您喜爱的球星姓名</p>
        </header>

        <div class="card" style="text-align: center;">
            <h2>选择球星</h2>
            <p>例如：梅西、C罗、姆巴佩、内马尔</p>

            <button
                style="width: 120px; height: 120px; font-size: 3rem; border-radius: 50%; border: 3px solid #e2e8f0; background-color: white; cursor: pointer; transition: all 0.2s ease; margin: 24px 0;"
                :style="isListening ? 'border-color: #ef4444; background-color: #fef2f2;' : ''"
                @click="startListening"
                :disabled="isListening"
            >
                🎤
            </button>

            <div style="margin-top: 24px;">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 12px;">或输入搜索</h3>
                <div style="display: flex; gap: 12px; justify-content: center; max-width: 500px; margin: 0 auto;">
                    <input
                        type="text"
                        v-model="textInput"
                        placeholder="请输入球星姓名或国家名称..."
                        @keyup.enter="searchByText"
                        style="flex: 1; padding: 12px 16px; font-size: 1rem; border: 2px solid #e2e8f0; border-radius: 8px; outline: none; transition: all 0.2s ease;"
                        :style="{
                            borderColor: textInput ? '#3b82f6' : ''
                        }"
                    />
                    <button class="btn" @click="searchByText">
                        搜索
                    </button>
                </div>
            </div>

            <div v-if="isListening" style="margin-top: 24px;">
                <p style="color: #ef4444; font-weight: 500;">正在聆听...</p>
            </div>

            <div v-if="recognitionResult" style="margin-top: 24px; padding: 16px; background-color: #fef3c7; border-radius: 8px;">
                <p style="font-size: 0.9375rem;">{{ recognitionResult }}</p>
            </div>

            <div v-if="countrySearchResults.length > 0" style="margin-top: 24px; padding: 16px; background-color: #f0fdf4; border-radius: 8px;">
                <h3 style="color: #166534; margin-bottom: 16px;">{{ countrySearchResults[0].country }}球星</h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px;">
                    <div 
                        v-for="star in countrySearchResults" 
                        :key="star.name"
                        style="background-color: white; border-radius: 8px; padding: 16px; cursor: pointer; border: 2px solid #e2e8f0; transition: all 0.2s ease;"
                        @click="selectStar(star.name)"
                    >
                        <div style="width: 80px; height: 80px; margin: 0 auto 12px; border-radius: 8px; overflow: hidden;">
                            <img :src="star.photos[0]" :alt="star.name" style="width: 100%; height: 100%; object-fit: contain; background-color: #f1f5f9;">
                        </div>
                        <p style="font-size: 1rem; font-weight: 600; text-align: center;">{{ star.name }}</p>
                        <p style="font-size: 0.875rem; color: #64748b; text-align: center;">{{ star.signature }}</p>
                    </div>
                </div>
            </div>

            <div v-if="confirmMode && matchedStar" style="margin-top: 24px; padding: 24px; background-color: #f0fdf4; border-radius: 8px; border: 2px solid #86efac;">
                <h3 style="color: #166534; margin-bottom: 16px;">确认球星</h3>
                <div style="display: flex; align-items: center; gap: 24px; justify-content: center; flex-wrap: wrap;">
                    <div style="width: 120px; height: 120px; border-radius: 8px; overflow: hidden;">
                        <img :src="matchedStar.photos[0]" :alt="matchedStar.name" style="width: 100%; height: 100%; object-fit: contain; background-color: #f1f5f9;">
                    </div>
                    <div style="text-align: left;">
                        <p style="font-size: 1.125rem; font-weight: 600; margin-bottom: 8px;">{{ matchedStar.name }}</p>
                        <p style="font-size: 0.875rem; color: #64748b; margin-bottom: 4px;">
                            <span style="padding: 2px 8px; background-color: #f0fdf4; color: #166534; border-radius: 12px; margin-right: 8px;">{{ matchedStar.country }}</span>
                            球衣号码：{{ matchedStar.number }}
                        </p>
                    </div>
                </div>
                <div style="margin-top: 24px; display: flex; gap: 12px; justify-content: center;">
                    <button class="btn" @click="confirmSelection">
                        确认并继续
                    </button>
                    <button class="btn btn-secondary" @click="cancelSelection">
                        取消
                    </button>
                </div>
            </div>

            <div style="margin-top: 32px;">
                <h3 style="font-size: 1rem; font-weight: 600; margin-bottom: 12px;">热门球星</h3>
                <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 8px;">
                    <button class="btn btn-sm btn-secondary" @click="selectStar('梅西')">
                        🇦🇷 梅西
                    </button>
                    <button class="btn btn-sm btn-secondary" @click="selectStar('姆巴佩')">
                        🇫🇷 姆巴佩
                    </button>
                    <button class="btn btn-sm btn-secondary" @click="selectStar('内马尔')">
                        🇧🇷 内马尔
                    </button>
                    <button class="btn btn-sm btn-secondary" @click="selectStar('C罗')">
                        🇵🇹 C罗
                    </button>
                </div>
            </div>
        </div>

        <div class="card">
            <h2>使用提示</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 24px;">
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🎧</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">环境安静</h4>
                    <p style="font-size: 0.875rem;">请在安静的环境中进行语音识别</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🗣️</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">清晰发音</h4>
                    <p style="font-size: 0.875rem;">请清晰、缓慢地说出球星姓名</p>
                </div>
                <div style="padding: 20px; background-color: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
                    <div style="font-size: 2rem; margin-bottom: 8px;">🔄</div>
                    <h4 style="font-size: 1rem; font-weight: 600; margin-bottom: 4px;">多次尝试</h4>
                    <p style="font-size: 0.875rem;">如果识别失败，请尝试多次或使用快捷按钮</p>
                </div>
            </div>
        </div>

        <div style="text-align: center; margin-top: 24px;">
            <button class="btn btn-secondary" @click="router.push('/')">
                返回首页
            </button>
        </div>
    </div>
</template>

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
const rawTranscript = ref('')
const textInput = ref('')

onMounted(() => {
    loadVoskLibrary()
})

const loadVoskLibrary = () => {
    if (typeof window.Vosk === 'undefined') {
        const script = document.createElement('script')
        script.src = '/vosk.js'
        script.onload = () => {
            loadVoskModel()
        }
        script.onerror = () => {
            recognitionResult.value = '语音识别库加载失败，请检查 vosk.js 文件'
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
        recognitionResult.value = '模型加载失败：' + error.message
        console.error('模型加载错误:', error)
    }
}

const startListening = async () => {
    if (!model.value) {
        recognitionResult.value = '模型未加载完成，请稍后再试'
        return
    }
    
    try {
        audioContext.value = new (window.AudioContext || window.webkitAudioContext)()
        mediaStream.value = await navigator.mediaDevices.getUserMedia({ audio: true })
        
        recognizer.value = new model.value.KaldiRecognizer(audioContext.value.sampleRate)
        
        recognizer.value.on("result", (message) => {
            if (message.result) {
                const transcript = message.result.text
                recognitionResult.value = transcript
                processRecognitionResult(transcript)
            }
        })
        
        recognizer.value.on("partialresult", (message) => {
            if (message.result) {
                recognitionResult.value = message.result.partial
                textInput.value = message.result.partial
            }
        })
        
        recognizer.value.on("end", () => {
            isListening.value = false
            stopAudioProcessing()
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
        recognitionResult.value = '语音识别出错：' + error.message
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
    rawTranscript.value = transcript
    textInput.value = transcript
    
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
        },
        '贝林厄姆': {
            name: '裘德·贝林厄姆',
            number: '5',
            signature: 'Jude Bellingham',
            photos: [
                '/img3/英格兰/贝林厄姆/BLEM1.jpg',
                '/img3/英格兰/贝林厄姆/BLEM2.jpg',
                '/img3/英格兰/贝林厄姆/BLEM3.jpg',
                '/img3/英格兰/贝林厄姆/BLEM4.webp'
            ],
            lineArts: [
                '/img3/英格兰/贝林厄姆/BLEM1.png',
                '/img3/英格兰/贝林厄姆/BLEM2.png',
                '/img3/英格兰/贝林厄姆/BLEM3.png',
                '/img3/英格兰/贝林厄姆/BLEM4.png'
            ],
            signatureImage: '/img3/英格兰/贝林厄姆/BLEM签名.jpg',
            numberImage: '/img3/英格兰/贝林厄姆/BLEM号码.jpg'
        },
        '福登': {
            name: '菲尔·福登',
            number: '47',
            signature: 'Phil Foden',
            photos: [
                '/img3/英格兰/福登/FD1.jpg',
                '/img3/英格兰/福登/FD2.webp',
                '/img3/英格兰/福登/FD3.webp',
                '/img3/英格兰/福登/FD4.webp'
            ],
            lineArts: [
                '/img3/英格兰/福登/FD1.png',
                '/img3/英格兰/福登/FD2.png',
                '/img3/英格兰/福登/FD3.png',
                '/img3/英格兰/福登/FD4.png'
            ],
            signatureImage: '/img3/英格兰/福登/FD签名.png',
            numberImage: '/img3/英格兰/福登/FD号码.png'
        },
        '萨卡': {
            name: '布卡约·萨卡',
            number: '7',
            signature: 'Bukayo Saka',
            photos: [
                '/img3/英格兰/萨卡/SK1.jpg',
                '/img3/英格兰/萨卡/SK2.jpg',
                '/img3/英格兰/萨卡/SK3.webp',
                '/img3/英格兰/萨卡/SK4.webp'
            ],
            lineArts: [
                '/img3/英格兰/萨卡/SK1.png',
                '/img3/英格兰/萨卡/SK2.png',
                '/img3/英格兰/萨卡/SK3.png',
                '/img3/英格兰/萨卡/SK4.png'
            ],
            signatureImage: '/img3/英格兰/萨卡/SK签名.jpg',
            numberImage: '/img3/英格兰/萨卡/SK号码.png'
        },
        '格列兹曼': {
            name: '安托万·格列兹曼',
            number: '7',
            signature: 'Antoine Griezmann',
            photos: [
                '/img3/法国/格列兹曼/GLZM1.jpg',
                '/img3/法国/格列兹曼/GLZM2.jpg',
                '/img3/法国/格列兹曼/GLZM3.jpg',
                '/img3/法国/格列兹曼/GLZM4.webp'
            ],
            lineArts: [
                '/img3/法国/格列兹曼/GLZM1.png',
                '/img3/法国/格列兹曼/GLZM2.png',
                '/img3/法国/格列兹曼/GLZM3.png',
                '/img3/法国/格列兹曼/GLZM4.png'
            ],
            signatureImage: '/img3/法国/格列兹曼/GLZM签名.png',
            numberImage: '/img3/法国/格列兹曼/GLZM号码.png'
        },
        '登贝莱': {
            name: '奥斯曼·登贝莱',
            number: '11',
            signature: 'Ousmane Dembele',
            photos: [
                '/img3/法国/登贝莱/DBL1.jpg',
                '/img3/法国/登贝莱/DBL2.jpg',
                '/img3/法国/登贝莱/DBL3.jpg',
                '/img3/法国/登贝莱/DBL4.jpg'
            ],
            lineArts: [
                '/img3/法国/登贝莱/DBL1.png',
                '/img3/法国/登贝莱/DBL2.png',
                '/img3/法国/登贝莱/DBL3.png',
                '/img3/法国/登贝莱/DBL4.png'
            ],
            signatureImage: '/img3/法国/登贝莱/DBL签名.jpg',
            numberImage: '/img3/法国/登贝莱/DBL号码.png'
        },
        '于帕梅卡诺': {
            name: '达约·于帕梅卡诺',
            number: '5',
            signature: 'Dayot Upamecano',
            photos: [
                '/img3/法国/于帕梅卡诺/YPMKN1.jpg',
                '/img3/法国/于帕梅卡诺/YPMKN2.jpg',
                '/img3/法国/于帕梅卡诺/YPMKN3.jpg',
                '/img3/法国/于帕梅卡诺/YPMKN4.jpg'
            ],
            lineArts: [
                '/img3/法国/于帕梅卡诺/YPMKN1.png',
                '/img3/法国/于帕梅卡诺/YPMKN2.png',
                '/img3/法国/于帕梅卡诺/YPMKN3.png',
                '/img3/法国/于帕梅卡诺/YPMKN4.png'
            ],
            signatureImage: '/img3/法国/于帕梅卡诺/YPMKN签名.png',
            numberImage: '/img3/法国/于帕梅卡诺/YPMKN号码.png'
        },
        '楚阿梅尼': {
            name: '奥雷利安·楚阿梅尼',
            number: '18',
            signature: 'Aurelien Tchouameni',
            photos: [
                '/img3/法国/楚阿梅尼/CAMN1.jpg',
                '/img3/法国/楚阿梅尼/CAMN2.jpg',
                '/img3/法国/楚阿梅尼/CAMN3.jpg',
                '/img3/法国/楚阿梅尼/CAMN4.jpg'
            ],
            lineArts: [
                '/img3/法国/楚阿梅尼/CAMN1.png',
                '/img3/法国/楚阿梅尼/CAMN2.png',
                '/img3/法国/楚阿梅尼/CAMN3.png',
                '/img3/法国/楚阿梅尼/CAMN4.png'
            ],
            signatureImage: '/img3/法国/楚阿梅尼/CAMN签名.png',
            numberImage: '/img3/法国/楚阿梅尼/CAMN号码.png'
        },
        '维尼修斯': {
            name: '维尼修斯·儒尼奥尔',
            number: '7',
            signature: 'Vinicius Junior',
            photos: [
                '/img3/巴西/维尼修斯/WNXS1.jpg',
                '/img3/巴西/维尼修斯/WNXS2.jpg',
                '/img3/巴西/维尼修斯/WNXS3.jpg',
                '/img3/巴西/维尼修斯/WNXS4.jpg'
            ],
            lineArts: [
                '/img3/巴西/维尼修斯/WNXS1.png',
                '/img3/巴西/维尼修斯/WNXS2.png',
                '/img3/巴西/维尼修斯/WNXS3.png',
                '/img3/巴西/维尼修斯/WNXS4.png'
            ],
            signatureImage: '/img3/巴西/维尼修斯/WNXS签名.jpg',
            numberImage: '/img3/巴西/维尼修斯/WNXS号码.png'
        },
        '罗德里戈': {
            name: '罗德里戈·席尔瓦',
            number: '21',
            signature: 'Rodrygo Silva',
            photos: [
                '/img3/巴西/罗德里戈/LDLG1.jpg',
                '/img3/巴西/罗德里戈/LDLG2.jpg',
                '/img3/巴西/罗德里戈/LDLG3.jpg',
                '/img3/巴西/罗德里戈/LDLG4.jpg'
            ],
            lineArts: [
                '/img3/巴西/罗德里戈/LDLG1.png',
                '/img3/巴西/罗德里戈/LDLG2.png',
                '/img3/巴西/罗德里戈/LDLG3.png',
                '/img3/巴西/罗德里戈/LDLG4.png'
            ],
            signatureImage: '/img3/巴西/罗德里戈/LDLG签名.jpg',
            numberImage: '/img3/巴西/罗德里戈/LDLG号码.png'
        },
        '卡塞米罗': {
            name: '卡洛斯·卡塞米罗',
            number: '18',
            signature: 'Carlos Casemiro',
            photos: [
                '/img3/巴西/卡塞米罗/KSML1.jpg',
                '/img3/巴西/卡塞米罗/KSML2.jpg',
                '/img3/巴西/卡塞米罗/KSML3.jpg',
                '/img3/巴西/卡塞米罗/KSML4.jpg'
            ],
            lineArts: [
                '/img3/巴西/卡塞米罗/KSML1.png',
                '/img3/巴西/卡塞米罗/KSML2.png',
                '/img3/巴西/卡塞米罗/KSML3.png',
                '/img3/巴西/卡塞米罗/KSML4.png'
            ],
            signatureImage: '/img3/巴西/卡塞米罗/KSML签名.jpg',
            numberImage: '/img3/巴西/卡塞米罗/KSML号码.png'
        },
        '恩德里克': {
            name: '恩德里克·费利佩',
            number: '16',
            signature: 'Endrick Felipe',
            photos: [
                '/img3/巴西/恩德里克/EDLK1.jpg',
                '/img3/巴西/恩德里克/EDLK2.jpg',
                '/img3/巴西/恩德里克/EDLK3.jpg',
                '/img3/巴西/恩德里克/EDLK4.jpg'
            ],
            lineArts: [
                '/img3/巴西/恩德里克/EDLK1.png',
                '/img3/巴西/恩德里克/EDLK2.png',
                '/img3/巴西/恩德里克/EDLK3.png',
                '/img3/巴西/恩德里克/EDLK4.png'
            ],
            signatureImage: '/img3/巴西/恩德里克/EDLK签名.jpg',
            numberImage: '/img3/巴西/恩德里克/EDLK号码.png'
        },
        '克罗斯': {
            name: '托尼·克罗斯',
            number: '8',
            signature: 'Toni Kroos',
            photos: [
                '/img3/德国/克罗斯/KLS1.jpg',
                '/img3/德国/克罗斯/KLS2.jpg',
                '/img3/德国/克罗斯/KLS3.jpg',
                '/img3/德国/克罗斯/KLS4.jpg'
            ],
            lineArts: [
                '/img3/德国/克罗斯/KLS1.png',
                '/img3/德国/克罗斯/KLS2.png',
                '/img3/德国/克罗斯/KLS3.png',
                '/img3/德国/克罗斯/KLS4.png'
            ],
            signatureImage: '/img3/德国/克罗斯/KLS签名.png',
            numberImage: '/img3/德国/克罗斯/KLS号码.png'
        },
        '穆夏拉': {
            name: '贾马尔·穆夏拉',
            number: '10',
            signature: 'Jamal Musiala',
            photos: [
                '/img3/德国/穆夏拉/MXL1.jpg',
                '/img3/德国/穆夏拉/MXL2.jpg',
                '/img3/德国/穆夏拉/MXL3.jpg',
                '/img3/德国/穆夏拉/MXL4.jpg'
            ],
            lineArts: [
                '/img3/德国/穆夏拉/MXL1.png',
                '/img3/德国/穆夏拉/MXL2.png',
                '/img3/德国/穆夏拉/MXL3.png',
                '/img3/德国/穆夏拉/MXL4.png'
            ],
            signatureImage: '/img3/德国/穆夏拉/MXL签名.jpg',
            numberImage: '/img3/德国/穆夏拉/MXL号码.png'
        },
        '德容': {
            name: '弗伦基·德容',
            number: '21',
            signature: 'Frenkie de Jong',
            photos: [
                '/img3/荷兰/德容/DR1.jpg',
                '/img3/荷兰/德容/DR2.jpg',
                '/img3/荷兰/德容/DR3.jpg',
                '/img3/荷兰/德容/DR4.jpg'
            ],
            lineArts: [
                '/img3/荷兰/德容/DR1.png',
                '/img3/荷兰/德容/DR2.png',
                '/img3/荷兰/德容/DR3.png',
                '/img3/荷兰/德容/DR4.png'
            ],
            signatureImage: '/img3/荷兰/德容/DR签名.jpg',
            numberImage: '/img3/荷兰/德容/DR号码.png'
        },
        '范戴克': {
            name: '维吉尔·范戴克',
            number: '4',
            signature: 'Virgil van Dijk',
            photos: [
                '/img3/荷兰/范戴克/FDK1.jpg',
                '/img3/荷兰/范戴克/FDK2.jpg',
                '/img3/荷兰/范戴克/FDK3.jpg',
                '/img3/荷兰/范戴克/FDK4.jpg'
            ],
            lineArts: [
                '/img3/荷兰/范戴克/FDK1.png',
                '/img3/荷兰/范戴克/FDK2.png',
                '/img3/荷兰/范戴克/FDK3.png',
                '/img3/荷兰/范戴克/FDK4.png'
            ],
            signatureImage: '/img3/荷兰/范戴克/FDK签名.jpg',
            numberImage: '/img3/荷兰/范戴克/FDK号码.png'
        },
        'B席': {
            name: '贝尔纳多·席尔瓦',
            number: '20',
            signature: 'Bernardo Silva',
            photos: [
                '/img3/葡萄牙/B席/BX1.jpg',
                '/img3/葡萄牙/B席/BX2.jpg',
                '/img3/葡萄牙/B席/BX3.jpg',
                '/img3/葡萄牙/B席/BX4.jpg'
            ],
            lineArts: [
                '/img3/葡萄牙/B席/BX1.png',
                '/img3/葡萄牙/B席/BX2.png',
                '/img3/葡萄牙/B席/BX3.png',
                '/img3/葡萄牙/B席/BX4.png'
            ],
            signatureImage: '/img3/葡萄牙/B席/BX签名.png',
            numberImage: '/img3/葡萄牙/B席/BX号码.png'
        },
        '亚马尔': {
            name: '拉明·亚马尔',
            number: '19',
            signature: 'Lamine Yamal',
            photos: [
                '/img3/西班牙/亚马尔/YME1.jpg',
                '/img3/西班牙/亚马尔/YME2.jpg',
                '/img3/西班牙/亚马尔/YME3.jpg',
                '/img3/西班牙/亚马尔/YME4.jpg'
            ],
            lineArts: [
                '/img3/西班牙/亚马尔/YME1.png',
                '/img3/西班牙/亚马尔/YME2.png',
                '/img3/西班牙/亚马尔/YME3.png',
                '/img3/西班牙/亚马尔/YME4.png'
            ],
            signatureImage: '/img3/西班牙/亚马尔/YME签名.jpg',
            numberImage: '/img3/西班牙/亚马尔/YME号码.png'
        },
        '佩德里': {
            name: '佩德里·冈萨雷斯',
            number: '8',
            signature: 'Pedri Gonzalez',
            photos: [
                '/img3/西班牙/佩德里/PDL1.jpg',
                '/img3/西班牙/佩德里/PDL2.jpg',
                '/img3/西班牙/佩德里/PDL3.jpg',
                '/img3/西班牙/佩德里/PDL4.jpg'
            ],
            lineArts: [
                '/img3/西班牙/佩德里/PDL1.png',
                '/img3/西班牙/佩德里/PDL2.png',
                '/img3/西班牙/佩德里/PDL3.png',
                '/img3/西班牙/佩德里/PDL4.png'
            ],
            signatureImage: '/img3/西班牙/佩德里/PDL签名.jpg',
            numberImage: '/img3/西班牙/佩德里/PDL号码.png'
        },
        '加维': {
            name: '加维·罗德里格斯',
            number: '6',
            signature: 'Gavi Rodriguez',
            photos: [
                '/img3/西班牙/加维/JW1.jpg',
                '/img3/西班牙/加维/JW2.jpg',
                '/img3/西班牙/加维/JW3.jpg',
                '/img3/西班牙/加维/JW4.jpg'
            ],
            lineArts: [
                '/img3/西班牙/加维/JW1.png',
                '/img3/西班牙/加维/JW2.png',
                '/img3/西班牙/加维/JW3.png',
                '/img3/西班牙/加维/JW4.png'
            ],
            signatureImage: '/img3/西班牙/加维/JW签名.jpg',
            numberImage: '/img3/西班牙/加维/JW号码.png'
        },
        '恩佐': {
            name: '恩佐·费尔南德斯',
            number: '5',
            signature: 'Enzo Fernandez',
            photos: [
                '/img3/阿根廷/恩佐/EZ1.jpg',
                '/img3/阿根廷/恩佐/EZ2.jpg',
                '/img3/阿根廷/恩佐/EZ3.jpg',
                '/img3/阿根廷/恩佐/EZ4.webp'
            ],
            lineArts: [
                '/img3/阿根廷/恩佐/EZ1.png',
                '/img3/阿根廷/恩佐/EZ2.png',
                '/img3/阿根廷/恩佐/EZ3.png',
                '/img3/阿根廷/恩佐/EZ4.png'
            ],
            signatureImage: '/img3/阿根廷/恩佐/EZ签名.png',
            numberImage: '/img3/阿根廷/恩佐/EZ号码.png'
        },

        '罗梅罗': {
            name: '克里斯蒂安·罗梅罗',
            number: '13',
            signature: 'Cristian Romero',
            photos: [
                '/img3/阿根廷/罗梅罗/LML1.jpg',
                '/img3/阿根廷/罗梅罗/LML2.jpg',
                '/img3/阿根廷/罗梅罗/LML3.jpg',
                '/img3/阿根廷/罗梅罗/LML4.jpg'
            ],
            lineArts: [
                '/img3/阿根廷/罗梅罗/LML1.png',
                '/img3/阿根廷/罗梅罗/LML2.png',
                '/img3/阿根廷/罗梅罗/LML3.png',
                '/img3/阿根廷/罗梅罗/LML4.png'
            ],
            signatureImage: '/img3/阿根廷/罗梅罗/LML签名.jpg',
            numberImage: '/img3/阿根廷/罗梅罗/LML号码.png'
        },
        '胡利安': {
            name: '胡利安·阿尔瓦雷斯',
            number: '9',
            signature: 'Julián Álvarez',
            photos: [
                '/img3/阿根廷/胡利安/HLA1.jpg',
                '/img3/阿根廷/胡利安/HLA2.jpg',
                '/img3/阿根廷/胡利安/HLA3.jpg',
                '/img3/阿根廷/胡利安/HLA4.webp'
            ],
            lineArts: [
                '/img3/阿根廷/胡利安/HLA1.png',
                '/img3/阿根廷/胡利安/HLA2.png',
                '/img3/阿根廷/胡利安/HLA3.png',
                '/img3/阿根廷/胡利安/HLA4.png'
            ],
            signatureImage: '/img3/阿根廷/胡利安/HLA签名.png',
            numberImage: '/img3/阿根廷/胡利安/HLA号码.png'
        },
        '普利西奇': {
            name: '克里斯蒂安·普利西奇',
            number: '10',
            signature: 'Christian Pulisic',
            photos: [
                '/img3/美国/普利西奇/PLXQ1.jpg',
                '/img3/美国/普利西奇/PLXQ2.jpg',
                '/img3/美国/普利西奇/PLXQ3.jpg',
                '/img3/美国/普利西奇/PLXQ4.webp'
            ],
            lineArts: [
                '/img3/美国/普利西奇/PLXQ1.png',
                '/img3/美国/普利西奇/PLXQ2.png',
                '/img3/美国/普利西奇/PLXQ3.png',
                '/img3/美国/普利西奇/PLXQ4.png'
            ],
            signatureImage: '/img3/美国/普利西奇/PLXQ签名.png',
            numberImage: '/img3/美国/普利西奇/PLXQ号码.png'
        },
        '洛萨诺': {
            name: '哈维尔·洛萨诺',
            number: '22',
            signature: 'Hirving Lozano',
            photos: [
                '/img3/墨西哥/洛萨诺/LSN1.jpg',
                '/img3/墨西哥/洛萨诺/LSN2.jpg',
                '/img3/墨西哥/洛萨诺/LSN3.jpg',
                '/img3/墨西哥/洛萨诺/LSN4.jpg'
            ],
            lineArts: [
                '/img3/墨西哥/洛萨诺/LSN1.png',
                '/img3/墨西哥/洛萨诺/LSN2.png',
                '/img3/墨西哥/洛萨诺/LSN3.png',
                '/img3/墨西哥/洛萨诺/LSN4.png'
            ],
            signatureImage: '/img3/墨西哥/洛萨诺/LSN签名.jpg',
            numberImage: '/img3/墨西哥/洛萨诺/LSN号码.png'
        }
    }
    
    // 国家到球星的映射
    const countryMap = {
        '阿根廷': ['马丁内斯', '梅西', '恩佐', '罗梅罗', '胡利安'],
        '法国': ['姆巴佩', '格列兹曼', '登贝莱', '于帕梅卡诺', '楚阿梅尼'],
        '巴西': ['内马尔', '维尼修斯', '罗德里戈', '卡塞米罗', '恩德里克'],
        '葡萄牙': ['C罗', 'B席'],
        '英格兰': ['凯恩', '贝林厄姆', '福登', '萨卡'],
        '德国': ['克罗斯', '穆夏拉'],
        '荷兰': ['德容', '范戴克'],
        '西班牙': ['亚马尔', '佩德里', '加维'],
        '美国': ['普利西奇'],
        '墨西哥': ['洛萨诺']
    }
    
    let bestMatch = null
    let highestScore = 0
    
    // 检查是否识别到国家名称
    for (const country in countryMap) {
        if (transcript.includes(country) || country.includes(transcript)) {
            // 显示该国家的所有球员
            const countryStars = countryMap[country].map(starName => starDatabase[starName])
            matchedStar.value = { 
                name: country, 
                isCountry: true, 
                stars: countryStars 
            }
            confirmMode.value = true
            stopAudioProcessing()
            return
        }
    }
    
    for (const starName in starDatabase) {
        if (transcript.includes(starName) || starName.includes(transcript)) {
            matchedStar.value = starDatabase[starName]
            confirmMode.value = true
            stopAudioProcessing()
            return
        }
        
        // 计算字符匹配得分，考虑字符顺序和位置
        let matchingScore = 0
        let matchedPositions = new Set()
        
        for (let i = 0; i< transcript.length; i++) {
            const char = transcript[i]
            const charIndex = starName.indexOf(char)
            if (charIndex !== -1 && !matchedPositions.has(charIndex)) {
                matchingScore += 1
                matchedPositions.add(charIndex)
            }
        }
        
        // 只有当匹配字符数大于等于3，或者匹配比例高于60%时才匹配
        if (matchingScore >= 3 || matchingScore / starName.length >0.6) {
            matchedStar.value = starDatabase[starName]
            confirmMode.value = true
            stopAudioProcessing()
            return
        }
        
        const commonErrors = {
            '多酷': '多库',
            '多哭': '多库',
            '多苦': '多库',
            '多酷儿': '多库',
            '多酷的': '多库',
            '酷多': '多库',
            '酷': '多库',
            '马丁': '马丁内斯',
            '马丁内': '马丁内斯',
            '马丁内斯': '马丁内斯',
            '内马': '内马尔',
            '内马尔': '内马尔',
            '马儿': '内马尔',
            '马内': '内马尔',
            '阿拉': '阿拉巴',
            '阿拉巴': '阿拉巴',
            '沙伊': '沙伊比',
            '沙比': '沙伊比',
            '沙伊比': '沙伊比',
            '哈德': '哈德森',
            '哈德森': '哈德森',
            '哈德森奥多伊': '哈德森',
            '莱尔': '莱尔马',
            '莱尔马': '莱尔马',
            '巴洛': '巴洛贡',
            '巴洛贡': '巴洛贡',
            '库杜': '库杜斯',
            '库杜斯': '库杜斯',
            '阿里': '莫埃兹·阿里',
            '莫埃兹阿里': '莫埃兹·阿里',
            '莫埃兹·阿里': '莫埃兹·阿里',
            '哈桑': '阿卜德卡里姆·哈桑',
            '阿卜德卡里姆哈桑': '阿卜德卡里姆·哈桑',
            '阿卜德卡里姆·哈桑': '阿卜德卡里姆·哈桑'
        }
        
        for (const [error, correct] of Object.entries(commonErrors)) {
            if (transcript.includes(error) && starName === correct) {
                matchedStar.value = starDatabase[starName]
                confirmMode.value = true
                stopAudioProcessing()
                return
            }
        }
        
        const transcriptPinyin = getPinyin(transcript)
        const starPinyin = getPinyin(starName)
        
        if (transcriptPinyin && starPinyin) {
            const pinyinSimilarity = getSimilarity(transcriptPinyin, starPinyin)
            const transcriptSoundex = getSoundex(transcriptPinyin)
            const starSoundex = getSoundex(starPinyin)
            const soundexSimilarity = transcriptSoundex === starSoundex ? 1 : 0
            
            const finalScore = pinyinSimilarity * 0.7 + soundexSimilarity * 0.3
            
            if (finalScore > highestScore && finalScore > 0.4) {
                highestScore = finalScore
                bestMatch = starDatabase[starName]
            }
        }
    }
    
    if (bestMatch) {
        matchedStar.value = bestMatch
        confirmMode.value = true
        recognitionResult.value = '识别成功'
        stopAudioProcessing()
    } else {
        recognitionResult.value = '识别失败'
        stopAudioProcessing()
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
    rawTranscript.value = ''
    textInput.value = ''
}

const searchByText = () => {
    if (!textInput.value.trim()) {
        recognitionResult.value = '请输入球星姓名'
        return
    }
    processRecognitionResult(textInput.value.trim())
}

const getPinyin = (chinese) => {
    const pinyinMap = {
        // 基础汉字
        '马': 'ma', '丁': 'ding', '内': 'nei', '斯': 'si', '埃': 'ai', '米': 'mi', '利': 'li', '亚': 'ya', '诺': 'nuo',
        '阿': 'a', '拉': 'la', '巴': 'ba', '大': 'da', '卫': 'wei',
        '多': 'duo', '库': 'ku', '杰': 'jie', '里': 'li', '米': 'mi',
        '沙': 'sha', '伊': 'yi', '比': 'bi', '法': 'fa', '雷': 'lei', '斯': 'si',
        '哈': 'ha', '德': 'de', '森': 'sen', '奥': 'ao', '多': 'duo', '伊': 'yi', '卡': 'ka', '勒': 'le', '姆': 'mu',
        '莱': 'lai', '尔': 'er', '马': 'ma', '杰': 'jie', '斐': 'fei', '逊': 'xun',
        '巴': 'ba', '洛': 'luo', '贡': 'gong', '法': 'fa', '拉': 'la', '林': 'lin',
        '库': 'ku', '杜': 'du', '斯': 'si', '穆': 'mu', '罕': 'han', '默': 'mo', '德': 'de',
        '阿': 'a', '里': 'li', '莫': 'mo', '埃': 'ai', '兹': 'zi',
        '哈': 'ha', '桑': 'sang', '阿': 'a', '卜': 'bu', '德': 'de', '卡': 'ka', '里': 'li', '姆': 'mu',
        // 球星名字汉字
        '梅': 'mei', '西': 'xi', '姆': 'mu', '巴': 'ba', '佩': 'pei', '内': 'nei', '马': 'ma', '尔': 'er',
        'C': 'c', '罗': 'luo', '凯': 'kai', '恩': 'en', '贝': 'bei', '林': 'lin', '厄': 'e', '姆': 'mu',
        '福': 'fu', '登': 'deng', '萨': 'sa', '卡': 'ka', '格': 'ge', '列': 'lie', '兹': 'zi', '曼': 'man',
        '于': 'yu', '帕': 'pa', '梅': 'mei', '卡': 'ka', '诺': 'nuo', '楚': 'chu', '阿': 'a', '梅': 'mei', '尼': 'ni',
        '维': 'wei', '尼': 'ni', '修': 'xiu', '斯': 'si', '罗': 'luo', '德': 'de', '里': 'li', '戈': 'ge',
        '卡': 'ka', '塞': 'sai', '米': 'mi', '罗': 'luo', '恩': 'en', '德': 'de', '里': 'li', '克': 'ke', '罗': 'luo', '斯': 'si',
        '穆': 'mu', '夏': 'xia', '拉': 'la', '德': 'de', '容': 'rong', '范': 'fan', '戴': 'dai', '克': 'ke',
        'B': 'b', '席': 'xi', '亚': 'ya', '马': 'ma', '尔': 'er', '佩': 'pei', '德': 'de', '里': 'li',
        '加': 'jia', '维': 'wei', '罗': 'luo', '梅': 'mei', '罗': 'luo', '胡': 'hu', '利': 'li', '安': 'an',
        '阿': 'a', '尔': 'er', '瓦': 'wa', '雷': 'lei', '斯': 'si', '普': 'pu', '利': 'li', '西': 'xi', '奇': 'qi',
        '洛': 'luo', '萨': 'sa', '诺': 'nuo'
    }
    
    let pinyin = ''
    for (let char of chinese) {
        if (pinyinMap[char]) {
            pinyin += pinyinMap[char] + ' '
        }
    }
    return pinyin.trim()
}

const getSoundex = (pinyin) => {
    const soundexMap = {
        'b': '1', 'p': '1', 'f': '1', 'v': '1',
        'c': '2', 's': '2', 'k': '2', 'g': '2', 'j': '2', 'q': '2', 'x': '2', 'z': '2',
        'd': '3', 't': '3',
        'l': '4',
        'm': '5', 'n': '5',
        'r': '6'
    }
    
    let soundex = ''
    const letters = pinyin.replace(/\s/g, '').toLowerCase()
    
    for (let char of letters) {
        if (soundexMap[char]) {
            if (soundex.length === 0 || soundex[soundex.length - 1] !== soundexMap[char]) {
                soundex += soundexMap[char]
            }
        }
    }
    
    return soundex
}

const levenshteinDistance = (a, b) => {
    const matrix = []
    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i]
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j
    }
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1]
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                )
            }
        }
    }
    return matrix[b.length][a.length]
}

const getSimilarity = (str1, str2) => {
    const distance = levenshteinDistance(str1, str2)
    const maxLength = Math.max(str1.length, str2.length)
    return 1 - (distance / maxLength)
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
                <h1>🎤 语音识别</h1>
                <p>说出您喜爱的球星姓名，系统将自动识别匹配</p>
            </header>
            
            <div class="card" style="text-align: center;">
                <h2>请说出球星姓名</h2>
                <p>例如：梅西、C罗、姆巴佩、内马尔</p>
                
                <button 
                    class="voice-button" 
                    :class="{ active: isListening }"
                    @click="startListening"
                    :disabled="isListening"
                    style="width: 120px; height: 120px; font-size: 4rem; border-radius: 50%; border: 3px solid #4ecdc4; background: white; color: #4ecdc4; cursor: pointer; transition: all 0.3s ease; display: inline-flex; align-items: center; justify-content: center; box-shadow: 0 4px 15px rgba(78, 205, 196, 0.3);"
                >
                    🎤
                </button>
                
                <div style="margin: 40px 0;">
                    <h3 style="margin-bottom: 20px; font-size: 1.3rem; color: #4ecdc4;">或者输入搜索</h3>
                    <div style="display: flex; gap: 15px; justify-content: center; align-items: center; max-width: 600px; margin: 0 auto;">
                        <input 
                            type="text" 
                            v-model="textInput"
                            placeholder="请输入球星姓名..."
                            @keyup.enter="searchByText"
                            style="flex: 1; padding: 18px 25px; font-size: 1.1rem; border: 2px solid #4ecdc4; border-radius: 30px; background: rgba(255, 255, 255, 0.1); color: white; outline: none; transition: all 0.3s ease;"
                            @focus="style.borderColor='#ffd700'; style.boxShadow='0 0 20px rgba(255, 215, 0, 0.3)'"
                            @blur="style.borderColor='#4ecdc4'; style.boxShadow='none'"
                            ref="style"
                        >
                        <button 
                            class="btn"
                            @click="searchByText"
                            style="padding: 18px 35px; font-size: 1.1rem; background: linear-gradient(45deg, #4ecdc4, #44a08d); border: none; border-radius: 30px; color: white; font-weight: bold; cursor: pointer; transition: all 0.3s ease;"
                            @mouseenter="style.transform='translateY(-2px)'; style.boxShadow='0 8px 25px rgba(78, 205, 196, 0.4)'"
                            @mouseleave="style.transform='translateY(0)'; style.boxShadow='none'"
                        >
                            搜索
                        </button>
                    </div>
                </div>
                
                <div v-if="isListening" style="margin: 20px 0;">
                    <p style="color: #ff6b6b; font-size: 1.2rem;">正在聆听...</p>
                </div>
                
                <div v-if="recognitionResult" style="margin: 20px 0; padding: 20px; background: rgba(255, 215, 0, 0.1); border-radius: 15px;">
                    <p style="font-size: 1.1rem;">{{ recognitionResult }}</p>
                </div>
                
                <div v-if="confirmMode && matchedStar" style="margin: 30px 0; padding: 30px; background: rgba(78, 205, 196, 0.1); border-radius: 20px; border: 2px solid #4ecdc4;">
                    <h3 style="color: #4ecdc4; margin-bottom: 20px;">{{ matchedStar.isCountry ? '确认国家信息' : '确认球星信息' }}</h3>
                    
                    <!-- 显示国家对应的球员列表 -->
                    <div v-if="matchedStar.isCountry" style="margin-bottom: 20px;">
                        <p style="font-size: 1.2rem; font-weight: bold; margin-bottom: 20px;">识别到的国家：{{ matchedStar.name }}</p>
                        <p style="margin-bottom: 20px;">该国家的球员：</p>
                        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 20px; margin-bottom: 30px;">
                            <div 
                                v-for="(star, index) in matchedStar.stars" 
                                :key="star.name"
                                style="text-align: center; padding: 15px; background: rgba(255, 255, 255, 0.1); border-radius: 10px; cursor: pointer; transition: all 0.3s ease;"
                                @click="matchedStar = star"
                                @mouseenter="$event.target.style.transform='translateY(-5px)'; $event.target.style.boxShadow='0 8px 25px rgba(78, 205, 196, 0.3)'"
                                @mouseleave="$event.target.style.transform='translateY(0)'; $event.target.style.boxShadow='none'"
                            >
                                <div style="width: 100px; height: 100px; border-radius: 10px; overflow: hidden; margin: 0 auto 10px;">
                                    <img 
                                        :src="star.photos[0]" 
                                        :alt="star.name"
                                        style="width: 100%; height: 100%; object-fit: cover; object-position: top;"
                                    >
                                </div>
                                <p style="font-weight: bold;">{{ star.name }}</p>
                                <p style="font-size: 0.9rem; color: #ddd;">号码：{{ star.number }}</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- 显示单个球星信息 -->
                    <div v-else style="display: flex; align-items: center; gap: 30px; margin-bottom: 20px; flex-wrap: wrap; justify-content: center;">
                        <div style="width: 150px; height: 150px; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);">
                            <img 
                                :src="matchedStar.photos[0]" 
                                :alt="matchedStar.name"
                                style="width: 100%; height: 100%; object-fit: cover; object-position: top;"
                            >
                        </div>
                        <div style="text-align: left;">
                            <p style="font-size: 1.2rem; font-weight: bold;">识别到的球星：{{ matchedStar.name }}</p>
                            <p style="margin: 10px 0;">球衣号码：{{ matchedStar.number }}</p>
                            <p style="margin: 10px 0;">签名：{{ matchedStar.signature }}</p>
                        </div>
                    </div>
                    
                    <div style="margin-top: 20px; display: flex; gap: 15px; justify-content: center;">
                        <button 
                            class="btn btn-primary" 
                            @click="confirmSelection"
                            :disabled="matchedStar.isCountry"
                            style="padding: 12px 30px; font-size: 1.1rem; opacity: matchedStar.isCountry ? 0.5 : 1;"
                        >
                            确认并继续
                        </button>
                        <button 
                            class="btn btn-secondary" 
                            @click="cancelSelection"
                            style="padding: 12px 30px; font-size: 1.1rem;"
                        >
                            取消重新识别
                        </button>
                    </div>
                </div>
                
                <div style="margin-top: 40px;">
                    <h3>热门球星</h3>
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 20px;">
                        <button class="btn btn-secondary" @click="selectStar('梅西')">梅西</button>
                        <button class="btn btn-secondary" @click="selectStar('姆巴佩')">姆巴佩</button>
                        <button class="btn btn-secondary" @click="selectStar('内马尔')">内马尔</button>
                        <button class="btn btn-secondary" @click="selectStar('C罗')">C罗</button>
                    </div>
                </div>
                
                <div style="margin-top: 40px;">
                    <h3>按国家选择</h3>
                    <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 20px;">
                        <button class="btn btn-secondary" @click="processRecognitionResult('阿根廷')">阿根廷</button>
                        <button class="btn btn-secondary" @click="processRecognitionResult('法国')">法国</button>
                        <button class="btn btn-secondary" @click="processRecognitionResult('巴西')">巴西</button>
                        <button class="btn btn-secondary" @click="processRecognitionResult('英格兰')">英格兰</button>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2>💡 使用提示</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-top: 30px;">
                    <div style="background: rgba(255, 215, 0, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(255, 215, 0, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">🎧</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">环境安静</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">请在安静的环境中进行语音识别，避免背景噪音影响识别效果</p>
                    </div>
                    <div style="background: rgba(78, 205, 196, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(78, 205, 196, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">🗣️</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">清晰发音</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">请清晰、缓慢地说出球星姓名，确保系统能够准确识别</p>
                    </div>
                    <div style="background: rgba(240, 147, 251, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(240, 147, 251, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">🔄</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">多次尝试</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">如果识别失败，请尝试多次或使用下方的快捷按钮选择</p>
                    </div>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <button class="btn btn-secondary" @click="router.push('/')">返回首页</button>
            </div>
        </div>
    </div>
</template>
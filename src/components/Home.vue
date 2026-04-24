<script setup>
import { useRouter } from 'vue-router'
import { ref } from 'vue'

const router = useRouter()
const style = ref(null)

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
        description: '阿根廷国家队门将，2022年世界杯冠军成员，关键时刻屡献神扑，被誉为门神。'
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
        description: '阿根廷国家队队长，球王级别的存在，2022年卡塔尔世界杯冠军成员，历史最佳球员之一。拥有无与伦比的技术和视野。'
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
        description: '法国国家队前锋，速度与技术的完美结合，2018年世界杯冠军成员，新一代球王的有力竞争者。'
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
        description: '巴西国家队前锋，技术华丽，盘带出色，是巴西足球的标志性人物之一，拥有极高的人气和商业价值。'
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
        description: '葡萄牙国家队队长，历史最佳射手，五届金球奖得主，职业生涯取得了辉煌的成就和荣誉。'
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
        description: '英格兰国家队队长，顶级射手，技术全面，头球能力出色，是现代前锋的典范。'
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
        numberImage: '/img3/英格兰/贝林厄姆/BLEM号码.jpg',
        country: '英格兰',
        position: '中场',
        description: '英格兰国家队中场新星，技术全面，攻防俱佳，被誉为新一代中场大师，未来之星。'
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
        numberImage: '/img3/英格兰/福登/FD号码.png',
        country: '英格兰',
        position: '中场',
        description: '英格兰国家队中场球员，技术细腻，传球精准，是英格兰未来的核心球员。'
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
        numberImage: '/img3/英格兰/萨卡/SK号码.png',
        country: '英格兰',
        position: '边锋',
        description: '英格兰国家队边锋，速度快，盘带出色，是英格兰进攻端的重要武器。'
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
        numberImage: '/img3/法国/格列兹曼/GLZM号码.png',
        country: '法国',
        position: '前锋',
        description: '法国国家队前锋，2018年世界杯冠军成员，技术全面，意识出色。'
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
        numberImage: '/img3/法国/登贝莱/DBL号码.png',
        country: '法国',
        position: '边锋',
        description: '法国国家队边锋，速度极快，突破能力强，是法国队进攻的重要火力点。'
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
        numberImage: '/img3/法国/于帕梅卡诺/YPMKN号码.png',
        country: '法国',
        position: '后卫',
        description: '法国国家队后卫，身体强壮，防守能力出色，是法国队后防线的重要成员。'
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
        numberImage: '/img3/法国/楚阿梅尼/CAMN号码.png',
        country: '法国',
        position: '中场',
        description: '法国国家队中场球员，拦截能力强，传球精准，是法国队中场的重要屏障。'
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
        numberImage: '/img3/巴西/维尼修斯/WNXS号码.png',
        country: '巴西',
        position: '边锋',
        description: '巴西国家队边锋，速度快，盘带技术出色，是巴西队进攻的重要武器。'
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
        numberImage: '/img3/巴西/罗德里戈/LDLG号码.png',
        country: '巴西',
        position: '前锋',
        description: '巴西国家队前锋，技术全面，门前终结能力强，是巴西队未来的希望之星。'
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
        numberImage: '/img3/巴西/卡塞米罗/KSML号码.png',
        country: '巴西',
        position: '中场',
        description: '巴西国家队中场球员，防守能力出色，是球队的中场屏障。'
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
        numberImage: '/img3/巴西/恩德里克/EDLK号码.png',
        country: '巴西',
        position: '前锋',
        description: '巴西国家队新星，年仅17岁就展现出惊人的天赋，被誉为巴西足球的未来之星。'
    },
    '克罗斯': {
        name: '托尼·克罗斯',
        number: '8',
        signature: 'Toni Kroos',
        photos: [
            '/img3/德国/克罗斯/KLD1.jpg',
            '/img3/德国/克罗斯/KLD2.jpg',
            '/img3/德国/克罗斯/KLD3.jpg',
            '/img3/德国/克罗斯/KLD4.jpg'
        ],
        lineArts: [
            '/img3/德国/克罗斯/KLD1.png',
            '/img3/德国/克罗斯/KLD2.png',
            '/img3/德国/克罗斯/KLD3.png',
            '/img3/德国/克罗斯/KLD4.png'
        ],
        signatureImage: '/img3/德国/克罗斯/KLS签名.png',
        numberImage: '/img3/德国/克罗斯/KLS号码.png',
        country: '德国',
        position: '中场',
        description: '德国国家队中场核心，传球精准，视野开阔，是德国队的战术大脑。'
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
        numberImage: '/img3/德国/穆夏拉/MXL号码.png',
        country: '德国',
        position: '中场',
        description: '德国国家队中场新星，技术细腻，盘带出色，是德国队未来的核心球员。'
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
        numberImage: '/img3/荷兰/德容/DR号码.png',
        country: '荷兰',
        position: '中场',
        description: '荷兰国家队中场球员，技术全面，传球精准，是荷兰队的中场核心。'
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
        numberImage: '/img3/荷兰/范戴克/FDK号码.png',
        country: '荷兰',
        position: '后卫',
        description: '荷兰国家队后卫，身体强壮，防守能力出色，是荷兰队后防线的领袖。'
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
        numberImage: '/img3/葡萄牙/B席/BX号码.png',
        country: '葡萄牙',
        position: '中场',
        description: '葡萄牙国家队中场球员，技术细腻，传球精准，是葡萄牙队的重要成员。'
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
        numberImage: '/img3/西班牙/亚马尔/YME号码.png',
        country: '西班牙',
        position: '边锋',
        description: '西班牙国家队新星，年仅16岁就入选国家队，展现出惊人的天赋。'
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
        numberImage: '/img3/西班牙/佩德里/PDL号码.png',
        country: '西班牙',
        position: '中场',
        description: '西班牙国家队中场核心，技术细腻，传球精准，是西班牙队的未来之星。'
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
        numberImage: '/img3/西班牙/加维/JW号码.png',
        country: '西班牙',
        position: '中场',
        description: '西班牙国家队中场球员，技术全面，跑动积极，是西班牙队的重要成员。'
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
        signatureImage: '/img3/阿根廷/恩佐/EZ签名.jpg',
        numberImage: '/img3/阿根廷/恩佐/EZ号码.png',
        country: '阿根廷',
        position: '中场',
        description: '阿根廷国家队中场球员，2022年世界杯冠军成员，技术全面，防守能力出色。'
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
        country: '美国',
        position: '边锋',
        description: '美国国家队队长，技术全面，是美国足球的标志性人物之一。'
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
        country: '墨西哥',
        position: '边锋',
        description: '墨西哥国家队边锋，速度快，突破能力强，是墨西哥队的重要球员。'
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
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        
        <div class="container">
            <header>
                <h1>🏆 世界杯球星定制U盘</h1>
                <p>打造属于你的专属球星U盘</p>
            </header>
            
            <div class="card">
                <h2>✨ 项目特色</h2>
                <p>以世界杯足球主题为核心，通过语音识别技术，为您定制专属球星U盘。我们提供高品质的激光雕刻服务，让您的U盘成为独一无二的收藏品。</p>
                <div style="margin-top: 30px; display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 25px;">
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 30px; border-radius: 20px; text-align: center; transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); border: 1px solid rgba(255, 255, 255, 0.2);">
                        <div style="font-size: 3rem; margin-bottom: 20px; background: linear-gradient(45deg, #ffd700, #ffed4e); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">🎤</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.3rem;">智能语音识别</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">说出球星姓名，系统自动识别匹配，快速找到您喜爱的球星</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 30px; border-radius: 20px; text-align: center; transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); border: 1px solid rgba(255, 255, 255, 0.2);">
                        <div style="font-size: 3rem; margin-bottom: 20px; background: linear-gradient(45deg, #4ecdc4, #45b7d1); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">🎨</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.3rem;">AI激光线稿</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">一键转换照片为精美激光线稿，细节清晰，艺术感十足</p>
                    </div>
                    <div style="background: rgba(255, 255, 255, 0.1); padding: 30px; border-radius: 20px; text-align: center; transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); border: 1px solid rgba(255, 255, 255, 0.2);">
                        <div style="font-size: 3rem; margin-bottom: 20px; background: linear-gradient(45deg, #f093fb, #f5576c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">⚽</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.3rem;">球星定制</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">个性签名和号码雕刻，打造专属您的球星U盘</p>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2>🚀 功能流程</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 30px; margin-top: 40px;">
                    <div style="text-align: center; padding: 30px; background: rgba(255, 255, 255, 0.08); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="background: linear-gradient(45deg, #ffd700, #ffed4e); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; font-weight: bold; color: #333; box-shadow: 0 8px 25px rgba(255, 215, 0, 0.4);">1</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.2rem;">语音输入</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">说出喜爱的球星姓名，系统智能识别匹配</p>
                    </div>
                    <div style="text-align: center; padding: 30px; background: rgba(255, 255, 255, 0.08); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="background: linear-gradient(45deg, #4ecdc4, #45b7d1); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; font-weight: bold; color: white; box-shadow: 0 8px 25px rgba(78, 205, 196, 0.4);">2</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.2rem;">素材展示</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">浏览球星照片、线稿和签名素材</p>
                    </div>
                    <div style="text-align: center; padding: 30px; background: rgba(255, 255, 255, 0.08); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="background: linear-gradient(45deg, #f093fb, #f5576c); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; font-weight: bold; color: white; box-shadow: 0 8px 25px rgba(240, 147, 251, 0.4);">3</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.2rem;">封面选择</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">选择喜欢的照片作为U盘封面</p>
                    </div>
                    <div style="text-align: center; padding: 30px; background: rgba(255, 255, 255, 0.08); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="background: linear-gradient(45deg, #667eea, #764ba2); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; font-weight: bold; color: white; box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);">4</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.2rem;">线稿转换</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">AI一键生成精美激光线稿</p>
                    </div>
                    <div style="text-align: center; padding: 30px; background: rgba(255, 255, 255, 0.08); border-radius: 20px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="background: linear-gradient(45deg, #fa709a, #fee140); width: 80px; height: 80px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px; font-size: 2rem; font-weight: bold; color: white; box-shadow: 0 8px 25px rgba(250, 112, 154, 0.4);">5</div>
                        <h4 style="margin-bottom: 15px; font-size: 1.2rem;">提交制作</h4>
                        <p style="font-size: 0.9rem; line-height: 1.6;">确认定制方案并提交制作</p>
                    </div>
                </div>
            </div>
            

            
            <div class="card" style="text-align: center;">
                <h2>🎯 开始定制</h2>
                <p>点击下方按钮，开始您的球星定制之旅！</p>
                <button class="btn" @click="router.push('/voice-recognition')">开始语音识别</button>
                <!-- <p style="margin-top: 20px; font-size: 0.9rem; opacity: 0.8;">已有超过500+用户选择我们的定制服务</p> -->
            </div>
            
            <div class="card">
                <h2>🏆 球星推荐</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(350px, 1fr)); gap: 30px; margin-top: 30px;">
                    <div 
                        v-for="(star, key, index) in Object.entries(starDatabase).slice(0, 6)" 
                        :key="star[0]"
                        style="background: rgba(255, 255, 255, 0.08); padding: 40px; border-radius: 30px; border: 1px solid rgba(255, 255, 255, 0.2); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1); cursor: pointer;"
                        @click="selectStar(star[0])"
                        @mouseenter="style.backgroundColor='rgba(255, 255, 255, 0.12)'; style.transform='translateY(-5px)'; style.boxShadow='0 15px 40px rgba(0, 0, 0, 0.2)'"
                        @mouseleave="style.backgroundColor='rgba(255, 255, 255, 0.08)'; style.transform='translateY(0)'; style.boxShadow='none'"
                        :ref="el => { if (el) style = el }"
                        
                    >
                        <div style="display: flex; align-items: center; justify-content: center; margin-bottom: 25px;">
                            <img 
                                :src="star[1].photos[0]" 
                                :alt="star[1].name"
                                style="width: 120px; height: 120px; border-radius: 50%; object-fit: cover; border: 4px solid #4ecdc4; box-shadow: 0 10px 30px rgba(78, 205, 196, 0.3);"
                                @click="console.log(star[1].photos[0])"
                            >
                        </div>
                        <div style="text-align: center; margin-bottom: 20px;">
                            <h4 style="font-size: 1.5rem; margin-bottom: 10px; color: #4ecdc4;">{{ star[1].name }}</h4>
                            <div style="display: flex; justify-content: center; gap: 15px; margin-bottom: 15px;">
                                <span style="background: rgba(255, 215, 0, 0.2); padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; font-weight: bold; color: #ffd700;">
                                    {{ star[1].country }}
                                </span>
                                <span style="background: rgba(78, 205, 196, 0.2); padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; font-weight: bold; color: #4ecdc4;">
                                    {{ star[1].position }}
                                </span>
                                <span style="background: rgba(240, 147, 251, 0.2); padding: 8px 16px; border-radius: 20px; font-size: 0.9rem; font-weight: bold; color: #f093fb;">
                                    {{ star[1].number }}号
                                </span>
                            </div>
                        </div>
                        <p style="font-size: 1rem; line-height: 1.6; color: #e0e0e0; text-align: center;">{{ star[1].description }}</p>
                        <div style="margin-top: 25px; text-align: center;">
                            <button 
                                class="btn btn-sm"
                                style="padding: 10px 25px; font-size: 0.9rem; background: linear-gradient(45deg, #4ecdc4, #44a08d); border: none; border-radius: 25px; color: white; font-weight: bold; cursor: pointer;"
                            >
                                选择定制
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card" style="text-align: center;">
                <h2>📋 订单管理</h2>
                <p>查看和管理所有定制订单</p>
                <button class="btn btn-secondary" @click="router.push('/order-management')">进入订单管理</button>
            </div>
        </div>
    </div>
</template>
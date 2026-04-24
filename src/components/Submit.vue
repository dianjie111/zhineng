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
        numberImage: '/img3/英格兰/贝林厄姆/BLEM号码.png'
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
        name: '帕布洛·加维',
        number: '6',
        signature: 'Pablo Gavi',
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
        signatureImage: '/img3/德国/克罗斯/KLS签名.jpg',
        numberImage: '/img3/德国/克罗斯/KLS号码.png'
    },
    '穆夏拉': {
        name: '贾马尔·穆夏拉',
        number: '10',
        signature: 'Jamal Musiala',
        photos: [
            '/img3/德国/穆夏拉/MSL1.jpg',
            '/img3/德国/穆夏拉/MSL2.jpg',
            '/img3/德国/穆夏拉/MSL3.jpg',
            '/img3/德国/穆夏拉/MSL4.jpg'
        ],
        lineArts: [
            '/img3/德国/穆夏拉/MSL1.png',
            '/img3/德国/穆夏拉/MSL2.png',
            '/img3/德国/穆夏拉/MSL3.png',
            '/img3/德国/穆夏拉/MSL4.png'
        ],
        signatureImage: '/img3/德国/穆夏拉/MSL签名.jpg',
        numberImage: '/img3/德国/穆夏拉/MSL号码.png'
    },
    '德容': {
        name: '弗伦基·德容',
        number: '6',
        signature: 'Frenkie de Jong',
        photos: [
            '/img3/荷兰/德容/DJ1.jpg',
            '/img3/荷兰/德容/DJ2.jpg',
            '/img3/荷兰/德容/DJ3.jpg',
            '/img3/荷兰/德容/DJ4.jpg'
        ],
        lineArts: [
            '/img3/荷兰/德容/DJ1.png',
            '/img3/荷兰/德容/DJ2.png',
            '/img3/荷兰/德容/DJ3.png',
            '/img3/荷兰/德容/DJ4.png'
        ],
        signatureImage: '/img3/荷兰/德容/DJ签名.jpg',
        numberImage: '/img3/荷兰/德容/DJ号码.png'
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
    },
    '普利西奇': {
        name: '克里斯蒂安·普利西奇',
        number: '10',
        signature: 'Christian Pulisic',
        photos: [
            '/img3/美国/普利西奇/PLSQ1.jpg',
            '/img3/美国/普利西奇/PLSQ2.jpg',
            '/img3/美国/普利西奇/PLSQ3.jpg',
            '/img3/美国/普利西奇/PLSQ4.jpg'
        ],
        lineArts: [
            '/img3/美国/普利西奇/PLSQ1.png',
            '/img3/美国/普利西奇/PLSQ2.png',
            '/img3/美国/普利西奇/PLSQ3.png',
            '/img3/美国/普利西奇/PLSQ4.png'
        ],
        signatureImage: '/img3/美国/普利西奇/PLSQ签名.jpg',
        numberImage: '/img3/美国/普利西奇/PLSQ号码.png'
    },
    '恩佐': {
        name: '恩佐·费尔南德斯',
        number: '24',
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
        numberImage: '/img3/阿根廷/恩佐/EZ号码.jpg'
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
        numberImage: '/img3/阿根廷/罗梅罗/LML号码.jpg'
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
const authorizationCodeMaps = {
    1: [
        '7S2K9F3P5X7R2T9G4J6',
        'B6V8D2N5H7M3Q9S2L5',
        'Z4C7B2V9N5M8K3J7G2',
        'P5F3T7R2X9G4J6D2S7'
    ],
    2: [
        'L9K3M7N2B5V8C4G7J2',
        'H5S2D7F3G9J4K6M2B7',
        'Q3W9E2R5T7Y4U6I2O7'
    ],
    3: [
        'A2S7D5F9G3H6J2K7M4',
        'Z9X3C7V2B5N8M4J7G2',
        'P2T7R5F3G9J4K6M2B7'
    ]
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
        
        // 始终从数据库获取完整数据，确保数据是最新的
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
    
    // 读取保存的地址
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
            
            const order = {
                id: orderId.value,
                customer_name: star.value.name,
                product_name: `球星U盘 - ${star.value.name}`,
                status: '生产中',
                order_time: new Date().toLocaleString(),
                delivery_address: deliveryAddress.value,
                production_quantity: productionQuantity.value,
                product: JSON.stringify({
                    star: star.value,
                    photo: photo.value,
                    lineArt: lineArt.value
                })
            }
            
            // 发送订单数据到后端API
            fetch('http://127.0.0.1:5002/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(order)
            })
            
            // 保存地址到本地存储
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
    <div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        <div class="floating-ball"></div>
        
        <div class="container">
            <header>
                <h1>📝 提交制作</h1>
                <p>确认您的定制方案并提交制作</p>
            </header>
            
            <div class="card" v-if="star">
                <h2>{{ star.name }}</h2>
                <p>球衣号码: {{ star.number }}</p>
                <div class="signature">{{ star.signature }}</div>
            </div>
            
            <div class="card">
                <h2>📋 定制方案确认</h2>
                <div style="margin: 30px 0;">
                    <h3>封面图片</h3>
                    <img 
                        :src="photo?.url" 
                        alt="选中的封面图片" 
                        style="max-width: 100%; max-height: 300px; object-fit: contain; border-radius: 10px; border: 3px solid #ffd700; margin-bottom: 20px;"
                    >
                    
                    <h3>激光线稿</h3>
                    <div style="display: flex; gap: 20px;  margin-top: 20px;">
                        <img 
                            :src="lineArt?.url" 
                            alt="激光线稿" 
                            style="max-width: 40%; max-height: 350px; object-fit: contain; border-radius: 10px; border: 3px solid #4ecdc4;"
                        >
                        <div style="width: 40%; max-height: 350px; margin-left: 150px; background: rgba(255, 255, 255, 0.05); border-radius: 10px; border: 2px solid #ffd700; padding: 20px; display: flex; gap: 20px;">
                            <div style="flex: 1;">
                                <h4 style="font-size: 1.3rem; margin-bottom: 15px;">✍️ 球星签名</h4>
                                <img 
                                    :src="star?.signatureImage" 
                                    alt="球星签名" 
                                    style="max-width: 100%; max-height: 180px; object-fit: contain; margin-top: 10px;"
                                >
                            </div>
                            <div style="flex: 1;">
                                <h4 style="font-size: 1.3rem; margin-bottom: 15px;">🔢 球星号码</h4>
                                <img 
                                    :src="star?.numberImage" 
                                    alt="球星号码" 
                                    style="max-width: 100%; max-height: 180px; object-fit: contain; margin-top: 10px;"
                                >
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card" style="background: linear-gradient(135deg, rgba(78, 205, 196, 0.1), rgba(102, 126, 234, 0.1)); border: 1px solid rgba(78, 205, 196, 0.3);">
                <h2 style="color: #4ecdc4; margin-bottom: 30px;">📦 订单信息</h2>
                <div style="margin: 30px 0;">
                    <div style="margin-bottom: 35px;">
                        <label style="display: block; margin-bottom: 15px; font-weight: bold; font-size: 1.2rem; color: #ffd700;">🏠 送货地址</label>
                        <input 
                            type="text" 
                            v-model="deliveryAddress"
                            placeholder="请输入详细送货地址..."
                            style="width: 100%; padding: 18px 25px; font-size: 1.1rem; border: 3px solid rgba(78, 205, 196, 0.6); border-radius: 20px; background: rgba(255, 255, 255, 0.15); color: white; outline: none; transition: all 0.3s ease; box-shadow: 0 4px 20px rgba(78, 205, 196, 0.2);"
                            @focus="style.borderColor='#ffd700'; style.boxShadow='0 0 30px rgba(255, 215, 0, 0.4)'; style.transform='translateY(-2px)'"
                            @blur="style.borderColor='rgba(78, 205, 196, 0.6)'; style.boxShadow='0 4px 20px rgba(78, 205, 196, 0.2)'; style.transform='translateY(0)'"
                            ref="style"
                        >
                    </div>
                    
                    <div style="display: flex; gap: 30px; align-items: flex-start;">
                        <!-- 授权码 -->
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 15px; font-weight: bold; font-size: 1.2rem; color: #ffd700;">🔑 授权码</label>
                            <input 
                                v-model="authorizationCode"
                                type="text"
                                @blur="validateAuthorizationCode"
                                style="width: 100%; padding: 15px; font-size: 1.1rem; background: rgba(255, 255, 255, 0.15); border: 3px solid rgba(78, 205, 196, 0.6); border-radius: 15px; color: white; box-shadow: 0 4px 20px rgba(78, 205, 196, 0.2);"
                                placeholder="请输入授权码"
                            >
                            <p style="margin-top: 10px; font-size: 0.9rem; color: #4ecdc4; font-style: italic;">授权码获取方式：淘宝搜索世界杯球星定制U盘下单获取</p>
                        </div>
                        
                        <!-- 制作数量 -->
                        <div style="flex: 1;">
                            <label style="display: block; margin-bottom: 15px; font-weight: bold; font-size: 1.2rem; color: #ffd700;">🔢 制作数量</label>
                            <input 
                                type="text" 
                                v-model="productionQuantity"
                                readonly
                                style="width: 100px; padding: 15px; font-size: 1.1rem; background: rgba(255, 255, 255, 0.15); border: 3px solid rgba(78, 205, 196, 0.6); border-radius: 15px; color: white; box-shadow: 0 4px 20px rgba(78, 205, 196, 0.2); text-align: center;"
                            >
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card" style="text-align: center;">
                <h2>✅ 提交制作</h2>
                <p>确认以上定制方案无误后，点击下方按钮提交制作</p>
                <button 
                    class="btn" 
                    @click="submitOrder"
                    :disabled="orderSubmitted || isSubmitting || !isAuthorizationCodeValid()"
                    :style="{
                        backgroundColor: isAuthorizationCodeValid() ? '#ff6b6b' : '#6c757d',
                        cursor: isAuthorizationCodeValid() ? 'pointer' : 'not-allowed',
                        opacity: isAuthorizationCodeValid() ? 1 : 0.6
                    }"
                >
                    {{ orderSubmitted ? '提交成功' : isSubmitting ? '正在提交...' : '确认提交制作' }}
                </button>
                
                <div v-if="showProgress" class="progress-container" style="margin: 20px 0;">
                    <div class="progress-bar" :style="{ width: progress + '%' }"></div>
                </div>
                
                <div v-if="orderSubmitted" id="successMessage" style="margin-top: 30px;">
                    <h3>🎉 提交成功！</h3>
                    <p>您的世界杯球星定制U盘制作订单已成功提交！</p>
                    <p style="font-size: 1.2rem; color: #4ecdc4; margin: 20px 0;">订单编号：<span>{{ orderId }}</span></p>
                    
                    <div style="background: rgba(78, 205, 196, 0.1); padding: 20px; border-radius: 15px; margin: 20px 0;">
                        <h4>📋 订单详情</h4>
                        <ul style="text-align: left; margin-left: 20px; line-height: 1.8;">
                            <li>球星：{{ star.name }}</li>
                            <li>制作数量：{{ productionQuantity }}个</li>
                            <li v-if="deliveryAddress">送货地址：{{ deliveryAddress }}</li>
                            <li>订单时间：{{ new Date().toLocaleString() }}</li>
                        </ul>
                    </div>
                    
                    <div style="background: rgba(78, 205, 196, 0.1); padding: 20px; border-radius: 15px; margin: 20px 0;">
                        <h4>📋 后续流程</h4>
                        <ul style="text-align: left; margin-left: 20px; line-height: 1.8;">
                            <li>我们将立即开始制作您的定制U盘</li>
                            <li>制作完成后将进行质量检查</li>
                            <li>现场展示制作结果供您确认</li>
                            <li>确认无误后进行包装交付</li>
                        </ul>
                    </div>
                    
                    <div style="background: rgba(255, 215, 0, 0.1); padding: 20px; border-radius: 15px; margin: 20px 0;">
                        <h4>💝 温馨提示</h4>
                        <ul style="text-align: left; margin-left: 20px; line-height: 1.8;">
                            <li>请妥善保管您的订单编号</li>
                            <li>制作过程大约需要15-20分钟</li>
                            <li>如有任何问题，请联系工作人员</li>
                            <li>您可以随时查看制作进度</li>
                        </ul>
                    </div>
                    
                    <p>感谢您的定制！⚽</p>
                    
                    <div style="margin-top: 30px;">
                        <button 
                            class="btn btn-primary" 
                            @click="router.push('/order-management')"
                            style="padding: 12px 30px; font-size: 1.1rem;"
                        >
                            📋 查看订单
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <h2>🛡️ 服务保障</h2>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 30px; margin-top: 30px;">
                    <div style="background: rgba(78, 205, 196, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(78, 205, 196, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">✅</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">质量保证</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">所有产品经过严格质量检查，确保品质完美</p>
                    </div>
                    <div style="background: rgba(255, 215, 0, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(255, 215, 0, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">🔄</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">不满意重做</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">不满意免费重新制作，直到您满意为止</p>
                    </div>
                    <div style="background: rgba(240, 147, 251, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(240, 147, 251, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">⏰</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">快速交付</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">立等可取，无需长时间等待，即时完成</p>
                    </div>
                    <div style="background: rgba(102, 126, 234, 0.15); padding: 35px; border-radius: 20px; border: 1px solid rgba(102, 126, 234, 0.3); transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);">
                        <div style="font-size: 3.5rem; margin-bottom: 25px;">💼</div>
                        <h4 style="font-size: 1.3rem; margin-bottom: 20px;">专业包装</h4>
                        <p style="font-size: 1rem; line-height: 1.6;">精美礼盒包装，适合收藏和送礼</p>
                    </div>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 30px;">
                <button class="btn btn-secondary" @click="router.push('/cover-selection')">返回修改</button>
                <button 
                    class="btn" 
                    @click="router.push('/')"
                    v-if="orderSubmitted"
                    style="margin-left: 20px;"
                >
                    开始新订单
                </button>
            </div>
        </div>
    </div>
</template>

<style scoped>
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
// 球星数据（共享数据源）
// 图片来源：public/img3/<国家>/<球员>/
// aliases 用于语音识别匹配，显示名称仍为标准名称
export const starDatabase = {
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
        numberImage: '/img3/阿根廷/马丁内斯/MDNS号码.png',
        aliases: ['埃米利亚诺·马丁内斯', '大马丁']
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
        numberImage: '/img3/阿根廷/梅西/MX号码.png',
        aliases: ['利昂内尔·梅西', '莱昂内尔·梅西']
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
        numberImage: '/img3/法国/姆巴佩/MBP号码.png',
        aliases: ['基利安·姆巴佩']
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
        numberImage: '/img3/巴西/内马尔/NME号码.png',
        aliases: ['内马尔·达席尔瓦', '尼马']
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
        numberImage: '/img3/葡萄牙/C罗/CL号码.png',
        aliases: ['克里斯蒂亚诺·罗纳尔多', '罗纳尔多', '西罗']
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
        numberImage: '/img3/英格兰/凯恩/KE号码.png',
        aliases: ['哈里·凯恩']
    },
    '洛萨诺': {
        name: '伊尔文·洛萨诺',
        country: '墨西哥',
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
        numberImage: '/img3/墨西哥/洛萨诺/LSN号码.jpg',
        aliases: ['伊尔文·洛萨诺']
    },
    '卡塞米罗': {
        name: '卡洛斯·卡塞米罗',
        country: '巴西',
        number: '5',
        signature: 'Casemiro',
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
        aliases: ['卡洛斯·卡塞米罗']
    },
    '恩德里克': {
        name: '恩德里克·费利佩',
        country: '巴西',
        number: '19',
        signature: 'Endrick',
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
        aliases: ['恩德里克·费利佩']
    },
    '维尼修斯': {
        name: '维尼修斯·儒尼奥尔',
        country: '巴西',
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
        aliases: ['维尼修斯·儒尼奥尔', '维尼']
    },
    '罗德里戈': {
        name: '罗德里戈·戈埃斯',
        country: '巴西',
        number: '11',
        signature: 'Rodrygo',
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
        aliases: ['罗德里戈·戈埃斯']
    },
    '克罗斯': {
        name: '托尼·克罗斯',
        country: '德国',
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
        aliases: ['托尼·克罗斯']
    },
    '穆夏拉': {
        name: '贾马尔·穆夏拉',
        country: '德国',
        number: '42',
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
        aliases: ['贾马尔·穆夏拉', '穆西亚拉']
    },
    '于帕梅卡诺': {
        name: '达约·于帕梅卡诺',
        country: '法国',
        number: '4',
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
        aliases: ['达约·于帕梅卡诺', '于帕', '乌帕梅卡诺']
    },
    '格列兹曼': {
        name: '安托万·格列兹曼',
        country: '法国',
        number: '7',
        signature: 'Antoine Griezmann',
        photos: [
            '/img3/法国/格列兹曼/GLZM1.jpg',
            '/img3/法国/格列兹曼/GLZM2.jpg',
            '/img3/法国/格列兹曼/GLZM3.jpg',
            '/img3/法国/格列兹曼/GLZM4.png'
        ],
        lineArts: [
            '/img3/法国/格列兹曼/GLZM1.png',
            '/img3/法国/格列兹曼/GLZM2.png',
            '/img3/法国/格列兹曼/GLZM3.png',
            '/img3/法国/格列兹曼/GLZM4.webp'
        ],
        signatureImage: '/img3/法国/格列兹曼/GLZM签名.png',
        numberImage: '/img3/法国/格列兹曼/GLZM号码.png',
        aliases: ['安托万·格列兹曼', '格里兹曼']
    },
    '楚阿梅尼': {
        name: '奥雷利安·楚阿梅尼',
        country: '法国',
        number: '8',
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
        aliases: ['奥雷利安·楚阿梅尼', '琼阿梅尼']
    },
    '登贝莱': {
        name: '奥斯曼·登贝莱',
        country: '法国',
        number: '7',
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
        aliases: ['奥斯曼·登贝莱']
    },
    '普利西奇': {
        name: '克里斯蒂安·普利西奇',
        country: '美国',
        number: '10',
        signature: 'Christian Pulisic',
        photos: [
            '/img3/美国/普利西奇/PLXQ1.jpg',
            '/img3/美国/普利西奇/PLXQ2.jpg',
            '/img3/美国/普利西奇/PLXQ3.jpg',
            '/img3/美国/普利西奇/PLXQ4.png'
        ],
        lineArts: [
            '/img3/美国/普利西奇/PLXQ1.png',
            '/img3/美国/普利西奇/PLXQ2.png',
            '/img3/美国/普利西奇/PLXQ3.png',
            '/img3/美国/普利西奇/PLXQ4.webp'
        ],
        signatureImage: '/img3/美国/普利西奇/PLXQ签名.png',
        numberImage: '/img3/美国/普利西奇/PLXQ号码.png',
        aliases: ['克里斯蒂安·普利西奇', '普利希奇']
    },
    '福登': {
        name: '菲尔·福登',
        country: '英格兰',
        number: '20',
        signature: 'Phil Foden',
        photos: [
            '/img3/英格兰/福登/FD1.jpg',
            '/img3/英格兰/福登/FD2.png',
            '/img3/英格兰/福登/FD3.png',
            '/img3/英格兰/福登/FD4.png'
        ],
        lineArts: [
            '/img3/英格兰/福登/FD1.png',
            '/img3/英格兰/福登/FD2.webp',
            '/img3/英格兰/福登/FD3.webp',
            '/img3/英格兰/福登/FD4.webp'
        ],
        signatureImage: '/img3/英格兰/福登/FD签名.png',
        numberImage: '/img3/英格兰/福登/FD号码.png',
        aliases: ['菲尔·福登']
    },
    '萨卡': {
        name: '布卡约·萨卡',
        country: '英格兰',
        number: '7',
        signature: 'Bukayo Saka',
        photos: [
            '/img3/英格兰/萨卡/SK1.jpg',
            '/img3/英格兰/萨卡/SK2.jpg',
            '/img3/英格兰/萨卡/SK3.jpg',
            '/img3/英格兰/萨卡/SK4.png'
        ],
        lineArts: [
            '/img3/英格兰/萨卡/SK1.png',
            '/img3/英格兰/萨卡/SK2.png',
            '/img3/英格兰/萨卡/SK3.png',
            '/img3/英格兰/萨卡/SK4.webp'
        ],
        signatureImage: '/img3/英格兰/萨卡/SK签名.jpg',
        numberImage: '/img3/英格兰/萨卡/SK号码.png',
        aliases: ['布卡约·萨卡']
    },
    '贝林厄姆': {
        name: '祖德·贝林厄姆',
        country: '英格兰',
        number: '22',
        signature: 'Jude Bellingham',
        photos: [
            '/img3/英格兰/贝林厄姆/BLEM1.jpg',
            '/img3/英格兰/贝林厄姆/BLEM2.jpg',
            '/img3/英格兰/贝林厄姆/BLEM3.jpg',
            '/img3/英格兰/贝林厄姆/BLEM4.png'
        ],
        lineArts: [
            '/img3/英格兰/贝林厄姆/BLEM1.png',
            '/img3/英格兰/贝林厄姆/BLEM2.png',
            '/img3/英格兰/贝林厄姆/BLEM3.png',
            '/img3/英格兰/贝林厄姆/BLEM4.webp'
        ],
        signatureImage: '/img3/英格兰/贝林厄姆/BLEM签名.jpg',
        numberImage: '/img3/英格兰/贝林厄姆/BLEM号码.jpg',
        aliases: ['祖德·贝林厄姆', '贝灵厄姆']
    },
    '德容': {
        name: '弗伦基·德容',
        country: '荷兰',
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
        aliases: ['弗伦基·德容']
    },
    '范戴克': {
        name: '维吉尔·范戴克',
        country: '荷兰',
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
        aliases: ['维吉尔·范戴克', '范迪克']
    },
    'B席': {
        name: '贝尔纳多·席尔瓦',
        country: '葡萄牙',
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
        aliases: ['贝尔纳多·席尔瓦', 'B席尔瓦']
    },
    '亚马尔': {
        name: '拉明·亚马尔',
        country: '西班牙',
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
        numberImage: '/img3/西班牙/亚马尔/YME号码.jpg',
        aliases: ['拉明·亚马尔']
    },
    '佩德里': {
        name: '佩德里·冈萨雷斯',
        country: '西班牙',
        number: '8',
        signature: 'Pedri',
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
        aliases: ['佩德里·冈萨雷斯']
    },
    '加维': {
        name: '巴勃罗·加维',
        country: '西班牙',
        number: '9',
        signature: 'Gavi',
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
        aliases: ['巴勃罗·加维', '加比']
    },
    '恩佐': {
        name: '恩佐·费尔南德斯',
        country: '阿根廷',
        number: '24',
        signature: 'Enzo Fernandez',
        photos: [
            '/img3/阿根廷/恩佐/EZ1.jpg',
            '/img3/阿根廷/恩佐/EZ2.jpg',
            '/img3/阿根廷/恩佐/EZ3.jpg',
            '/img3/阿根廷/恩佐/EZ4.jpg'
        ],
        lineArts: [
            '/img3/阿根廷/恩佐/EZ1.png',
            '/img3/阿根廷/恩佐/EZ2.png',
            '/img3/阿根廷/恩佐/EZ3.png',
            '/img3/阿根廷/恩佐/EZ4.png'
        ],
        signatureImage: '/img3/阿根廷/恩佐/EZ签名.png',
        numberImage: '/img3/阿根廷/恩佐/EZ号码.jpg',
        aliases: ['恩佐·费尔南德斯']
    },
    '罗梅罗': {
        name: '克里斯蒂安·罗梅罗',
        country: '阿根廷',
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
        numberImage: '/img3/阿根廷/罗梅罗/LML号码.jpg',
        aliases: ['克里斯蒂安·罗梅罗']
    },
    '胡利安': {
        name: '胡利安·阿尔瓦雷斯',
        country: '阿根廷',
        number: '9',
        signature: 'Julian Alvarez',
        photos: [
            '/img3/阿根廷/胡利安/HLA1.jpg',
            '/img3/阿根廷/胡利安/HLA2.jpg',
            '/img3/阿根廷/胡利安/HLA3.jpg',
            '/img3/阿根廷/胡利安/HLA4.png'
        ],
        lineArts: [
            '/img3/阿根廷/胡利安/HLA1.png',
            '/img3/阿根廷/胡利安/HLA2.png',
            '/img3/阿根廷/胡利安/HLA3.png',
            '/img3/阿根廷/胡利安/HLA4.webp'
        ],
        signatureImage: '/img3/阿根廷/胡利安/HLA签名.png',
        numberImage: '/img3/阿根廷/胡利安/HLA号码.png',
        aliases: ['胡利安·阿尔瓦雷斯', '阿尔瓦雷斯']
    }
}

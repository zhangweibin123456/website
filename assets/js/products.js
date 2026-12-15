/**
 * 产品数据（详情页 product.html?id=xxx 的数据源，也是站点唯一的作品清单）。
 * 以后新增产品：在数组里追加一项即可生成对应详情页；
 * 同时记得在 index.html 的「产品矩阵」与页脚补充对应卡片与链接。
 *
 * 字段说明：
 *   id            详情页地址参数，例如 product.html?id=jiaohao
 *   no / code     首页序号与英文代号（展示用）
 *   accent        强调色（HEX），会写入 --accent 变量
 *   accentRgb     强调色的 RGB 三通道（不带 rgb()），用于透明度叠加
 *   status        online | beta | planned | delivered
 *   screenshots   kind 默认手机截图（phone），概念图用 concept
 *   galleryTitle / galleryCta / galleryNote  可选的画廊标题、按钮与说明
 *   note          页面底部的说明 / 免责声明
 */
window.SITE_PRODUCTS = [
  {
    id: 'jiaohao',
    no: '01',
    code: 'JIAOHAO',
    name: '叫号通',
    en: 'QUEUE & ORDER',
    tagline: '免费的本地点单叫号工具',
    status: 'online',
    statusText: '已上线',
    accent: '#F58A4B',
    accentRgb: '245, 138, 75',
    icon: 'assets/img/jiaohao-icon.png',
    summary: '扫码点单、口味备注、小票打印、语音叫号、经营统计，数据只存本机。适合小吃店、面馆、奶茶店、理发店、维修店等需要排队叫号的小店。',
    platforms: ['HarmonyOS 应用', 'Android 应用', '原生应用'],
    download: {
      url: 'download/jiaohaotong-1.0.0.apk',
      label: '下载安卓版 APK',
      note: 'Android 5.0 及以上 · v1.0.0 · 约 10.5 MB'
    },
    meta: [
      { k: '产品形态', v: '原生应用 · HarmonyOS / Android' },
      { k: '适用范围', v: '多行业通用叫号 · 点单收银' },
      { k: '数据策略', v: '只存本机，不上传不同步' },
      { k: '价格与广告', v: '免费 · 无广告 · 不限单量' }
    ],
    highlights: [
      {
        title: '点单收银',
        desc: '项目按分类浏览，点一下即可加购；支持口味（不辣 / 微辣 / 中辣 / 特辣）与备注（不要香菜、少盐、打包分开等），购物车实时合计，堂食 / 打包可选，结账后自动生成叫号单。'
      },
      {
        title: '叫号播报',
        desc: '大字显示当前叫号，一键「叫下一号」自动把上一位标记完成；支持重呼、手动完成，语音播报「请 0023 号顾客取餐」，待叫队列按顺序展示。'
      },
      {
        title: '小票打印',
        desc: '蓝牙 BLE 小票机与 WiFi 云打印（飞鹅云印等）二选一：云打印可分别填「前台」「后厨」两台打印机，前台单含单价与合计，后厨单只打项目、数量与口味备注。'
      },
      {
        title: '经营统计',
        desc: '日 / 月 / 年 / 全部四个维度，营业额、订单数、客单价一眼看清；销量 Top 项目排行带占比条，单品销量与金额自动汇总。'
      },
      {
        title: '局域网 Web 管理',
        desc: '手机开热点或同一 WiFi 下，用电脑浏览器打开管理页即可维护项目、远程叫号；服务由你手动开启，关闭后立即停止监听。'
      },
      {
        title: '数据安全',
        desc: '不注册账号、不采集个人信息、无广告；所有经营数据只保存在本机，支持导出备份文件与从文件恢复，换机或重装也能找回数据。'
      }
    ],
    scenes: ['小吃店', '面馆', '奶茶店', '咖啡店', '理发店', '维修店', '更多排队场景'],
    screenshots: [
      { src: 'assets/img/jiaohao/01.jpg', title: '点单收银', desc: '分类浏览、加购与合计' },
      { src: 'assets/img/jiaohao/02.jpg', title: '口味与备注', desc: '不辣 / 微辣与备注一键选择' },
      { src: 'assets/img/jiaohao/03.jpg', title: '叫号播报', desc: '大字叫号与待叫队列' },
      { src: 'assets/img/jiaohao/04.jpg', title: '经营统计', desc: '营业额、订单数与销量排行' },
      { src: 'assets/img/jiaohao/05.jpg', title: '项目管理', desc: '分类与项目维护' },
      { src: 'assets/img/jiaohao/06.jpg', title: '设置', desc: '打印方式与备份恢复' }
    ],
    noteTitle: '使用说明',
    note: '叫号通不绑定行业：把「菜品」换成「服务项目」、把「取餐」换成「取号」，一样能用。小票打印方式（蓝牙 / 云打印）互斥，在设置里选择一种即可。'
  },
  {
    id: 'dizhen',
    no: '02',
    code: 'DIZHEN',
    name: '地震速报助手',
    en: 'EARTHQUAKE MONITOR',
    tagline: '中国地震台网速报实时浏览',
    status: 'online',
    statusText: '已上线',
    accent: '#2EE6C5',
    accentRgb: '46, 230, 197',
    icon: 'assets/img/dizhen-icon.png',
    summary: '把中国地震台网的公开速报做成一块随时能看的监测屏：最近发生的地震、震级多大、震中在哪，打开就是一屏清清楚楚的数据。',
    platforms: ['HarmonyOS 应用', '微信小程序 · 地震安心助手'],
    miniProgram: {
      url: 'assets/img/dizhen-mp-qr.jpg',
      title: '扫码打开「地震安心助手」小程序',
      desc: '微信扫一扫直接进入小程序：中国地震台网公开速报实时浏览，震级、震中位置、震中地图与地震科普一屏看清。',
      caption: '微信扫一扫打开「地震安心助手」· 点击空白处或 Esc 关闭'
    },
    meta: [
      { k: '产品形态', v: '原生应用 · 微信小程序' },
      { k: '数据来源', v: '中国地震台网公开速报' },
      { k: '使用方式', v: '无账号 · 不索取定位权限' },
      { k: '价格与广告', v: '免费 · 无广告' }
    ],
    highlights: [
      {
        title: '实时同步',
        desc: '每 60 秒静默同步一次，下拉即可手动刷新；断网或弱网时自动展示上次的缓存数据，不会白屏。'
      },
      {
        title: '一眼看懂震情',
        desc: '首页汇总今日地震数、近 24 小时次数与最大震级；列表按时间倒序，震级用色阶区分强弱。'
      },
      {
        title: '快捷筛选',
        desc: '全部 / 近 24 小时 / M3.0+ / M4.0+ 四个快捷筛选，找大震不用翻。'
      },
      {
        title: '震情详情',
        desc: '震级、震源深度、经纬度、发震时刻、震中位置一次看全，附四条最该记住的避险要点与震级解读。'
      },
      {
        title: '内置震中地图',
        desc: '自绘瓦片底图，支持路网 / 卫星切换与 4~13 级缩放，震中呼吸标记一眼定位；需要导航时一键跳转到高德地图或系统地图。'
      },
      {
        title: '地震科普',
        desc: '震源、震级、烈度、P 波与 S 波、预警与预报的区别，加上震级对照表、六类场景避险要点与五个常见误区，按官方公开科普口径整理。'
      }
    ],
    scenes: ['日常震情查看', '震后信息核对', '地震知识科普', '家庭防震学习'],
    screenshots: [
      { src: 'assets/img/dizhen/01.jpg', title: '实时监测', desc: '今日地震、近 24 小时与震级列表' },
      { src: 'assets/img/dizhen/02.jpg', title: '震情详情', desc: '震级、深度、经纬度与安全提示' },
      { src: 'assets/img/dizhen/03.jpg', title: '震中地图 · 路网', desc: '自绘瓦片底图与震中标记' },
      { src: 'assets/img/dizhen/04.jpg', title: '震中地图 · 卫星', desc: '卫星底图切换' },
      { src: 'assets/img/dizhen/05.jpg', title: '地震科普', desc: '震级对照表与避险要点' },
      { src: 'assets/img/dizhen/06.jpg', title: '隐私政策', desc: '首启确认与应用内入口' }
    ],
    noteTitle: '重要说明',
    note: '本应用是地震信息查询工具，不提供地震预警服务。数据来自中国地震台网公开速报，正式预警请以中国地震局及各地应急管理部门发布为准。'
  },
  {
    id: 'miaocha',
    no: '03',
    code: 'MIAOCHA IP',
    name: '秒查IP地址助手',
    en: 'IP INTELLIGENCE',
    tagline: '一秒看清 IP 归属地',
    status: 'online',
    statusText: '已上线',
    accent: '#5B9DFF',
    accentRgb: '91, 157, 255',
    icon: 'assets/img/ip-icon.svg',
    summary: '输入 IP 或一键查询本机出口，秒级查看归属地、区县与经纬度。深色网络情报终端风格，支持 IPv4 / IPv6 与本地历史记录。',
    platforms: ['微信小程序'],
    miniProgram: {
      url: 'assets/img/ip-mp-qr.jpg',
      title: '扫码打开「秒查IP地址助手」小程序',
      desc: '微信扫一扫直接进入小程序：查本机公网出口 IP，支持 IPv4 / IPv6，归属地、省市区与经纬度一屏看清。',
      caption: '微信扫一扫打开「秒查IP地址助手」· 点击空白处或 Esc 关闭'
    },
    meta: [
      { k: '产品形态', v: '微信小程序' },
      { k: '支持协议', v: 'IPv4 · IPv6' },
      { k: '数据来源', v: '腾讯位置服务（主）· ip9.com.cn（兜底）' },
      { k: '数据策略', v: '记录与收藏只存本机' }
    ],
    highlights: [
      {
        title: '秒级查询',
        desc: '输入任意公网 IP 或一键查询本机出口，归属地、省市区与经纬度一屏呈现。'
      },
      {
        title: '双数据源',
        desc: '主数据源为腾讯位置服务，key 池轮换取用；全部用尽或遇到内网 / IPv6 时自动切换 ip9.com.cn 兜底。'
      },
      {
        title: 'IPv4 / IPv6',
        desc: '自动识别地址类型并校验输入，支持快捷示例与剪贴板粘贴识别。'
      },
      {
        title: '历史与收藏',
        desc: '最近查询与收藏保存在本机，最多保留 50 条，支持一键清空。'
      },
      {
        title: '地图定位',
        desc: '根据 IP 库返回的经纬度打开地图，查看城市级大致位置。'
      },
      {
        title: '隐私友好',
        desc: '不注册账号、不读取系统定位、不上传查询记录；剪贴板仅在主动点击「粘贴」时读取。'
      }
    ],
    scenes: ['查看本机出口 IP', '排查网络归属地', 'IPv6 地址查询', '海外 IP 归属参考'],
    screenshots: [
      { src: 'assets/img/ip-home.png', title: '查询结果', desc: '深色情报终端风 · 本机出口查询' }
    ],
    noteTitle: '使用说明',
    note: '归属地信息来自第三方 IP 库，仅供网络参考，无法用于精确定位。使用移动网络、代理或 VPN 时，显示位置可能与实际所在地不同。'
  },
  {
    id: 'charger',
    no: '04',
    code: 'CHARGING SAAS',
    name: '充电运营平台',
    en: 'EV CHARGING CLOUD',
    tagline: '多协议接入的充电桩 SaaS 运营平台',
    status: 'delivered',
    statusText: '客户案例',
    accent: '#9BE564',
    accentRgb: '155, 229, 100',
    icon: 'assets/img/charger-icon.svg',
    summary: '已为客户落地的充电桩运营平台：可对接云快充开放平台，也支持私有协议直连；打通互联互通与快电、滴滴等渠道，覆盖普通 / VIP / 大客户充电、洗车、SaaS 多租户、分账与加盟。',
    platforms: ['客户定制交付', 'SaaS 多租户', '云快充 · 私有协议', '互联互通 · 快电 · 滴滴'],
    meta: [
      { k: '项目类型', v: '客户定制 · 充电桩运营平台' },
      { k: '协议接入', v: '云快充开放平台 · 私有协议直连' },
      { k: '流量渠道', v: '互联互通 · 快电 · 滴滴' },
      { k: '运营能力', v: 'VIP / 大客户 · 洗车 · 分账 · 加盟' }
    ],
    highlights: [
      {
        title: '多协议接入',
        desc: '既可对接云快充开放平台，也支持私有协议对接、充电桩直连，不被单一平台绑定，存量桩与自有桩可以统一管理。'
      },
      {
        title: '互联互通',
        desc: '支持互联互通标准，打通快电、滴滴等第三方流量平台，让场站同时承接多个入口的订单，提升桩位利用率。'
      },
      {
        title: '分层用户与定价',
        desc: '支持普通用户、VIP 会员与大客户充电，按用户等级配置差异化价格与权益，兼顾散客与车队大客户。'
      },
      {
        title: '充电 + 洗车',
        desc: '充电业务之外支持洗车服务，适合充电洗车一体站，两类业务在同一个平台内管理与结算。'
      },
      {
        title: 'SaaS 多租户',
        desc: '支持 SaaS 化部署，多运营商、多站点独立管理，数据与权限相互隔离，开站即用。'
      },
      {
        title: '分账与加盟',
        desc: '支持平台分账与加盟商模式，场站收益按规则自动分账，加盟商、运营商与平台各方账目清晰。'
      }
    ],
    scenes: ['充电站运营商', '充电桩加盟商', '充电洗车一体站', '大客户车队充电', '多站点 SaaS 运营'],
    screenshots: [
      { src: 'assets/img/charger-concept.jpg', title: '充电场景示意', desc: '已交付客户项目 · 界面以实际版本为准', kind: 'concept' }
    ],
    galleryTitle: '场景示意',
    galleryCta: '查看场景示意',
    galleryNote: '以下为充电场景示意图，平台界面与功能以实际交付版本为准。',
    noteTitle: '案例说明',
    note: '该项目为已交付客户的充电桩运营平台，支持云快充对接、私有协议直连、互联互通（快电、滴滴）、普通 / VIP / 大客户充电、洗车、SaaS 多租户、分账与加盟等能力。如需类似定制或对接方案，欢迎联系交流。'
  },
  {
    id: 'peizhen',
    no: '05',
    code: 'MEDICAL ESCORT',
    name: '陪诊服务平台',
    en: 'CARE COMPANION',
    tagline: '约号、陪诊、陪护一站式就医服务',
    status: 'delivered',
    statusText: '项目案例',
    accent: '#FF8FA3',
    accentRgb: '255, 143, 163',
    icon: 'assets/img/peizhen-icon.svg',
    summary: '已落地的陪诊服务项目：围绕就医全流程，提供预约约号、全程陪诊、住院陪护与检查取药代办，连接患者、陪诊员与运营机构三端。',
    platforms: ['项目案例', '预约约号 · 陪诊 · 陪护', '用户端 · 陪诊员端 · 管理端'],
    meta: [
      { k: '项目类型', v: '医疗陪诊 · 就医服务平台' },
      { k: '核心服务', v: '预约约号 · 全程陪诊 · 住院陪护' },
      { k: '服务角色', v: '用户端 · 陪诊员端 · 平台管理端' },
      { k: '适用对象', v: '陪诊机构 · 护理公司 · 就医家庭' }
    ],
    highlights: [
      {
        title: '预约约号',
        desc: '在线选择医院、科室与就诊时段，提交预约挂号需求，陪诊员提前确认号源与就诊材料，到院即可直接就诊。'
      },
      {
        title: '全程陪诊',
        desc: '陪诊员陪同取号、候诊、缴费、检查、取药，就诊进度实时同步给家属，异地子女也能放心。'
      },
      {
        title: '住院陪护',
        desc: '按天或按时段预约住院陪护，护工信息、服务内容与费用清晰可查，订单状态全程可追踪。'
      },
      {
        title: '就医代办',
        desc: '支持代取报告、代取药、代缴费等跑腿事项，减少患者与家属往返医院的次数。'
      },
      {
        title: '陪诊员调度',
        desc: '陪诊员入驻、服务时段、接单与排班统一管理，平台派单或陪诊员抢单，服务资源不闲置。'
      },
      {
        title: '订单与评价',
        desc: '服务套餐与收费透明，下单、接单、服务中、已完成各节点清楚可见，服务后可评价反馈。'
      }
    ],
    scenes: ['陪诊服务机构', '护理与陪护公司', '异地子女为父母约诊', '老人独自就医陪同', '检查报告与取药代办'],
    screenshots: [
      { src: 'assets/img/peizhen-concept.jpg', title: '陪诊场景示意', desc: '已落地项目 · 界面与功能以实际交付版本为准', kind: 'concept' }
    ],
    galleryTitle: '场景示意',
    galleryCta: '查看场景示意',
    galleryNote: '以下为陪诊场景示意图，平台界面与功能以实际交付版本为准。',
    noteTitle: '项目说明',
    note: '该项目为已落地的医疗陪诊服务项目，覆盖预约约号、全程陪诊、住院陪护、报告与取药代办等就医环节，支持用户端、陪诊员端与平台管理端协同。如需类似定制或行业方案，欢迎联系交流。'
  }
];

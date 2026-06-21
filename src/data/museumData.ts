export interface TimelineNode {
  year: string;
  title: string;
  model: string;
  craftsmanship: string;
  socialMemory: string;
  image: string;
}

export interface NationalGift {
  id: string;
  region: string;
  country: string;
  recipient: string;
  model: string;
  element: string;
  meaning: string;
  image: string;
}

export interface Metric {
  key: string;
  label: string;
  value: number;
  unit: string;
  suffix: string;
}

export interface BikeModel {
  id: string;
  name: string;
  category: "二八大杠" | "竞技公路车" | "儿童车" | "漆画工艺车";
  year: string;
  description: string;
  image: string;
  details: string;
}

export const timelineData: TimelineNode[] = [
  {
    year: "1950",
    title: "新中国第一辆自行车",
    model: "飞鸽牌28英寸标准车",
    craftsmanship:
      "采用高锰钢车架，手工焊接工艺，奠定了新中国自行车工业的基础标准",
    socialMemory:
      "天津自行车厂试制成功新中国第一辆全部国产化的自行车，结束了中国人骑洋车的历史",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20Chinese%20bicycle%20from%201950s%2C%20steel%20frame%20heavy%20duty%2C%20black%20and%20white%20photograph%20style%2C%20industrial%20factory%20setting&image_size=landscape_16_9",
  },
  {
    year: "1955",
    title: "飞鸽品牌正式命名",
    model: "飞鸽牌ZA-28型",
    craftsmanship: "冲压成型工艺突破，车架几何优化设计，载重能力提升至120公斤",
    socialMemory:
      '以"飞鸽"为名，寓意和平与腾飞，成为新中国工业自主品牌的标志性象征',
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=flying%20pigeon%20bicycle%20brand%20logo%201955%2C%20vintage%20Chinese%20industrial%20design%2C%20red%20and%20gold%20emblem%2C%20retro%20style&image_size=landscape_16_9",
  },
  {
    year: "1960",
    title: "二八大杠量产时代",
    model: "飞鸽PA-01型二八大杠",
    craftsmanship: "整车流水线量产工艺，车把采用高强度锰钢，配备加重型后货架",
    socialMemory:
      '二八大杠成为一代人的集体记忆，是中国家庭"三大件"之一，婚礼嫁妆标配',
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=classic%20Chinese%2028%20inch%20black%20bicycle%20heavy%20duty%2C%20vintage%201960s%20style%2C%20carrying%20goods%20on%20rack%2C%20nostalgic%20scene&image_size=landscape_16_9",
  },
  {
    year: "1965",
    title: "年产量突破百万",
    model: "飞鸽QE-16轻便型",
    craftsmanship: "热处理工艺升级，车架减重15%，表面处理采用新电泳涂装技术",
    socialMemory:
      "飞鸽年产量首次突破百万辆大关，成为全球产量最大的自行车品牌之一",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1960s%20Chinese%20bicycle%20factory%20assembly%20line%2C%20mass%20production%2C%20industrial%20era%2C%20workers%20manufacturing%2C%20vintage%20photograph&image_size=landscape_16_9",
  },
  {
    year: "1970",
    title: "出口亚非拉",
    model: "飞鸽出口型QE-20",
    craftsmanship: "适应热带气候的防锈工艺，英制螺纹标准适配，多规格轮胎配置",
    socialMemory:
      "飞鸽自行车开始大规模出口亚非拉国家，成为中国制造走向世界的先驱之一",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1970s%20cargo%20ship%20loading%20bicycles%20for%20export%2C%20Chinese%20industrial%20export%2C%20vintage%20documentary%20style&image_size=landscape_16_9",
  },
  {
    year: "1978",
    title: "改革开放市场繁荣",
    model: "飞鸽QE-26城市轻便车",
    craftsmanship:
      "引进日本焊接设备，焊缝质量大幅提升，开始使用合金材料减轻车重",
    socialMemory:
      "改革开放后，飞鸽迎来黄金年代，城市街头清一色飞鸽车流成为时代风景",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1980s%20Chinese%20city%20street%20filled%20with%20bicycles%2C%20morning%20commute%2C%20sea%20of%20bikes%2C%20vintage%20photograph&image_size=landscape_16_9",
  },
  {
    year: "1985",
    title: "国礼车走向世界",
    model: "飞鸽国礼特制车",
    craftsmanship: "手工雕花车架，景泰蓝装饰件，24K镀金车标，定制皮质座椅",
    socialMemory: '飞鸽自行车作为国礼赠予多国元首，成为外交舞台上的"轮上国宝"',
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ornate%20diplomatic%20gift%20bicycle%2C%20gold%20decorations%2C%20cloisonne%20details%2C%20Chinese%20craftsmanship%2C%20luxury%20presentation&image_size=landscape_16_9",
  },
  {
    year: "1990",
    title: "山地车型引进",
    model: "飞鸽ATB-26山地车",
    craftsmanship: "变速系统技术引进，铝合金车架试制，前后避震结构设计",
    socialMemory:
      "山地车热潮席卷中国，年轻人从通勤代步转向运动休闲，骑行文化开始萌芽",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1990s%20mountain%20bike%20in%20China%2C%20aluminum%20frame%2C%20gear%20shifters%2C%20sporty%20design%2C%20outdoor%20trail&image_size=landscape_16_9",
  },
  {
    year: "1998",
    title: "合资与技术升级",
    model: "飞鸽CF-700公路车",
    craftsmanship: "铬钼钢车架技术，SHIMANO变速系统配套，空气动力学车把设计",
    socialMemory:
      "与海外品牌合资合作，引进先进生产线，飞鸽开始从传统制造向现代转型",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=1990s%20road%20bike%20chromoly%20steel%20frame%2C%20drop%20handlebars%2C%20modern%20factory%20setting%2C%20aerodynamic%20design&image_size=landscape_16_9",
  },
  {
    year: "2005",
    title: "城市通勤系列",
    model: "飞鸽都市折叠车",
    craftsmanship: "折叠机构专利设计，铝合金轻量化车架，快拆轮组系统",
    socialMemory:
      "城市化进程加速，折叠通勤车成为都市白领新宠，飞鸽品牌焕发新生",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20folding%20bicycle%20urban%20commuter%2C%20aluminum%20frame%2C%20city%20lifestyle%2C%20sleek%20design%2C%20contemporary%20style&image_size=landscape_16_9",
  },
  {
    year: "2012",
    title: "碳纤维竞技公路车",
    model: "飞鸽CF-R800碳纤公路车",
    craftsmanship: "T800碳纤维车架，整车重量降至7.8kg，风洞测试空气动力学设计",
    socialMemory:
      "碳纤维技术突破标志着飞鸽跻身高端竞技自行车领域，国产品牌开始冲击国际赛事",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=carbon%20fiber%20road%20racing%20bicycle%2C%20ultralight%20frame%2C%20competitive%20cycling%2C%20sleek%20aerodynamic%20design%2C%20professional%20racing&image_size=landscape_16_9",
  },
  {
    year: "2020",
    title: "智能骑行时代",
    model: "飞鸽Smart-E1智能电助力车",
    craftsmanship:
      "力矩传感器助力系统，GPS智能导航，APP互联数据管理，锂电池集成车架",
    socialMemory: "智能骑行设备引领新潮流，飞鸽从传统制造迈入智能出行新纪元",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20electric%20bicycle%20with%20digital%20display%2C%20modern%20technology%2C%20integrated%20battery%20frame%2C%20futuristic%20design%2C%20urban%20mobility&image_size=landscape_16_9",
  },
];

export const nationalGiftData: NationalGift[] = [
  {
    id: "ng1",
    region: "亚洲",
    country: "朝鲜",
    recipient: "金日成主席",
    model: "飞鸽特制金饰车",
    element: "车架镀金花纹，车头镶嵌和平鸽浮雕",
    meaning: "象征中朝友谊如金般珍贵，和平鸽寓意两国人民共同追求和平",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ornate%20golden%20bicycle%20with%20dove%20motif%2C%20diplomatic%20gift%2C%20Asian%20style%20decoration%2C%20luxury%20craft&image_size=landscape_16_9",
  },
  {
    id: "ng2",
    region: "亚洲",
    country: "越南",
    recipient: "胡志明主席",
    model: "飞鸽友谊纪念车",
    element: "车身红漆描金纹饰，把套刻有越中友谊铭文",
    meaning: "红漆代表革命精神，铭文铭记两国并肩战斗的深厚情谊",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20lacquer%20bicycle%20with%20gold%20inscriptions%2C%20Vietnamese%20Chinese%20friendship%20gift%2C%20traditional%20craft&image_size=landscape_16_9",
  },
  {
    id: "ng3",
    region: "欧洲",
    country: "英国",
    recipient: "伊丽莎白二世女王",
    model: "飞鸽皇家珍藏车",
    element: "景泰蓝装饰件，皮质英国式座椅，24K镀金车标",
    meaning: "景泰蓝融合东西方审美，镀金车标象征尊贵，致敬中英文化交流",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20bicycle%20with%20cloisonne%20enamel%20details%20and%20gold%20badge%2C%20royal%20gift%2C%20British%20style%20leather%20saddle%2C%20luxury%20craft&image_size=landscape_16_9",
  },
  {
    id: "ng4",
    region: "欧洲",
    country: "法国",
    recipient: "密特朗总统",
    model: "飞鸽法兰西纪念车",
    element: "车架漆面绘有长城与凯旋门意象，法式风格线缆走线",
    meaning: "双城意象象征两大文明的对话，线缆走线融合法式优雅设计哲学",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=artistic%20bicycle%20painted%20with%20Great%20Wall%20and%20Arc%20de%20Triomphe%20motifs%2C%20Franco-Chinese%20friendship%20gift%2C%20elegant%20design&image_size=landscape_16_9",
  },
  {
    id: "ng5",
    region: "非洲",
    country: "坦桑尼亚",
    recipient: "尼雷尔总统",
    model: "飞鸽非洲友谊车",
    element: "车架绘有乞力马扎罗山与长城图案，加强型载重结构",
    meaning: "双地标象征中非友谊跨越山海，加强结构寓意坚实持久的合作关系",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sturdy%20bicycle%20with%20Kilimanjaro%20and%20Great%20Wall%20painting%2C%20Africa%20China%20friendship%20gift%2C%20heavy%20duty%20design&image_size=landscape_16_9",
  },
  {
    id: "ng6",
    region: "非洲",
    country: "埃及",
    recipient: "穆巴拉克总统",
    model: "飞鸽尼罗河纪念车",
    element: "车架绘有金字塔与天坛意象，沙金色涂装",
    meaning: "两大古文明对话，沙金色致敬尼罗河与黄河共同孕育的人类智慧",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=sand%20gold%20colored%20bicycle%20with%20pyramid%20and%20temple%20of%20heaven%20motifs%2C%20Egypt%20China%20diplomatic%20gift%2C%20ancient%20civilization%20theme&image_size=landscape_16_9",
  },
  {
    id: "ng7",
    region: "美洲",
    country: "古巴",
    recipient: "卡斯特罗主席",
    model: "飞鸽加勒比纪念车",
    element: "车架红色火焰纹饰，橄榄枝与雪松叶装饰",
    meaning: "火焰纹象征革命热情，橄榄枝与雪松叶寓意和平与坚韧并存",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=red%20flame%20patterned%20bicycle%20with%20olive%20branch%20decoration%2C%20Cuba%20China%20friendship%20gift%2C%20revolutionary%20theme&image_size=landscape_16_9",
  },
  {
    id: "ng8",
    region: "美洲",
    country: "巴西",
    recipient: "卢拉总统",
    model: "飞鸽亚马逊纪念车",
    element: "车架绘有亚马逊雨林与竹林意象，翡翠绿涂装",
    meaning: "两大绿色宝库的对话，翡翠绿象征自然生态与可持续发展理念",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=emerald%20green%20bicycle%20with%20rainforest%20and%20bamboo%20motifs%2C%20Brazil%20China%20diplomatic%20gift%2C%20nature%20theme%20design&image_size=landscape_16_9",
  },
];

export const metricData: Metric[] = [
  {
    key: "production",
    label: "累计生产量",
    value: 100000000,
    unit: "",
    suffix: "辆+",
  },
  { key: "models", label: "车型数量", value: 200, unit: "", suffix: "款+" },
  { key: "gifts", label: "国礼数量", value: 30, unit: "", suffix: "次+" },
  { key: "smart", label: "智能骑行设备", value: 15, unit: "", suffix: "款" },
];

export const bikeModelData: BikeModel[] = [
  {
    id: "b1",
    name: "飞鸽PA-01 二八大杠",
    category: "二八大杠",
    year: "1960",
    description: "经典28英寸载重车型，锰钢车架坚固耐用",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=classic%2028%20inch%20black%20bicycle%20heavy%20duty%20frame%2C%20vintage%20Chinese%20style%2C%20retro%20photograph&image_size=landscape_4_3",
    details:
      "车架采用高锰钢材质，载重能力达120公斤，配备28×1.5英寸钢丝轮组。经典弯梁设计，后货架可加装儿童座椅，是一代中国家庭的出行标配。整车重量约22公斤，传动系统为单速链条驱动。",
  },
  {
    id: "b2",
    name: "飞鸽ZA-28 加重型",
    category: "二八大杠",
    year: "1965",
    description: "在PA-01基础上增加载重，面向农村市场",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=heavy%20duty%20bicycle%20for%20rural%20use%2C%20steel%20frame%20strong%20carrier%20rack%2C%20vintage%20Chinese%20style&image_size=landscape_4_3",
    details:
      '专为农村载重需求设计，后货架加宽加固，载重可达150公斤。配备加粗辐条钢丝轮，前后手动抱闸制动。车架采用加厚锰钢管材，适应土路和山路骑行，被农民亲切称为"铁驴子"。',
  },
  {
    id: "b3",
    name: "飞鸽QE-16 轻便型",
    category: "二八大杠",
    year: "1972",
    description: "面向城市用户减重设计的轻便28寸车型",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lightweight%20vintage%20city%20bicycle%2C%20slim%20steel%20frame%2C%20elegant%20design%2C%201970s%20Chinese%20style&image_size=landscape_4_3",
    details:
      "在保留28英寸轮径的同时，采用薄壁钢管减轻整车重量至18公斤。线闸制动替代抱闸，骑行更轻便省力。车身线条更流畅，推出墨绿和酒红两色，打破黑色单一局面，深受城市女性喜爱。",
  },
  {
    id: "b4",
    name: "飞鸽永生型 纪念版",
    category: "二八大杠",
    year: "1980",
    description: "改革开放纪念版二八大杠，收藏级工艺",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=commemorative%20edition%20bicycle%2C%20premium%20paint%20finish%2C%20special%20edition%20badge%2C%20vintage%20Chinese%20collectible&image_size=landscape_4_3",
    details:
      "为纪念改革开放推出的特别版，采用三层烤漆工艺，车身印有纪念标识。镀锌防锈处理，镀铬件光泽持久。限量编号发行，配有收藏证书，至今仍是自行车收藏界的热门藏品。",
  },
  {
    id: "b5",
    name: "飞鸽CF-R800 碳纤公路车",
    category: "竞技公路车",
    year: "2012",
    description: "T800碳纤维车架，7.8kg超轻竞技公路车",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=carbon%20fiber%20road%20racing%20bicycle%2C%20ultralight%20aerodynamic%2C%20drop%20handlebars%2C%20professional%20cycling&image_size=landscape_4_3",
    details:
      "车架采用东丽T800碳纤维，模内成型工艺，整车重量仅7.8公斤。SHIMANO Ultegra 22速变速系统，碳纤维刀圈轮组。经过CFD风洞优化设计，空气动力学性能优异，适合公路竞速。",
  },
  {
    id: "b6",
    name: "飞鸽CF-R500 竞速入门车",
    category: "竞技公路车",
    year: "2015",
    description: "碳纤维入门级公路车，性价比之选",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=entry%20level%20carbon%20road%20bike%2C%20sleek%20design%2C%20modern%20cycling%20equipment%2C%20affordable%20racing&image_size=landscape_4_3",
    details:
      "采用T700碳纤维车架，整车重量8.5公斤，SHIMANO 105变速套件。内走线设计美观整洁，兼容标准夹器。适合入门级公路车爱好者，兼顾训练与日常骑行。",
  },
  {
    id: "b7",
    name: "飞鸽AERO-TT 计时赛车",
    category: "竞技公路车",
    year: "2018",
    description: "铁三/计时赛专用，极致空气动力学",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TT%20triathlon%20time%20trial%20bicycle%2C%20aero%20bars%2C%20disc%20wheel%2C%20racing%20position%2C%20professional%20cycling&image_size=landscape_4_3",
    details:
      "专为铁人三项和计时赛设计的空气动力学战车。全内走线设计，休息把集成变速，封闭式后轮选项。高模量碳纤维车架，几何设定偏激进，适合追求速度的竞技选手。",
  },
  {
    id: "b8",
    name: "飞鸽TRACK-X 场地赛车",
    category: "竞技公路车",
    year: "2020",
    description: "场地自行车赛专用，刚性与传动效率极致优化",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=track%20bicycle%20velodrome%20racing%2C%20fixed%20gear%2C%20no%20brakes%2C%20stiff%20frame%2C%20competitive%20cycling&image_size=landscape_4_3",
    details:
      "场地赛专用固定齿比赛车，无制动系统，碳纤维一体式车架。超刚性BB86中轴规格确保动力传输零损耗。前叉刚性优化，弯道操控精准。车架几何专为场地赛道调校。",
  },
  {
    id: "b9",
    name: "飞鸽小飞侠 14寸",
    category: "儿童车",
    year: "1988",
    description: "经典14寸儿童自行车，辅助轮可拆卸",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=children%20bicycle%2014%20inch%20with%20training%20wheels%2C%20colorful%20design%2C%20cute%20style%2C%20retro%20Chinese&image_size=landscape_4_3",
    details:
      "面向3-5岁儿童设计，14英寸充气橡胶轮胎，可拆卸辅助轮。车架采用低跨度弯梁设计，方便儿童上下车。配有全链罩防止裤脚卷入，前后手刹安全可靠。红蓝黄三色可选。",
  },
  {
    id: "b10",
    name: "飞鸽少年号 20寸",
    category: "儿童车",
    year: "1995",
    description: "20寸少年自行车，BMX风格造型",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kids%20BMX%20style%20bicycle%2020%20inch%2C%20cool%20design%2C%20colorful%20frame%2C%20fun%20riding&image_size=landscape_4_3",
    details:
      "面向6-10岁少年设计，BMX风格外观搭配20英寸轮组。高碳钢车架强度高，把横可旋转360度。配备脚刹和手刹双制动系统，座管快拆可随身高调节。炫彩贴花设计深受孩子喜爱。",
  },
  {
    id: "b11",
    name: "飞鸽宝贝骑 16寸",
    category: "儿童车",
    year: "2008",
    description: "现代安全标准16寸童车，EVA免充气胎",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20safe%20children%20bicycle%2016%20inch%2C%20EVA%20foam%20tires%2C%20bright%20colors%2C%20protective%20design&image_size=landscape_4_3",
    details:
      "遵循最新儿童自行车安全标准，EVA免充气轮胎不怕扎。全封闭链罩，防夹手设计，柔软PVC把手套。车架采用轻量化铝合金，整车仅8.5公斤。配有铃铛和反光片，安全性全面升级。",
  },
  {
    id: "b12",
    name: "飞鸽成长陪伴 12寸",
    category: "儿童车",
    year: "2019",
    description: "平衡车/脚踏车二合一，陪伴孩子成长",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=convertible%20balance%20bike%20pedal%20bike%202%20in%201%2C%20toddler%20learning%20to%20ride%2C%20cute%20design&image_size=landscape_4_3",
    details:
      "创新二合一设计：拆除脚踏和曲柄即为平衡滑步车，安装后转换为脚踏车。镁合金一体成型车架，宽胎低重心设计提升稳定性。适合2-5岁儿童，一步到位陪伴孩子从滑行到骑行。",
  },
  {
    id: "b13",
    name: "飞鸽景泰蓝典藏车",
    category: "漆画工艺车",
    year: "1990",
    description: "景泰蓝工艺装饰车架，非遗技艺融合工业设计",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=ornate%20bicycle%20with%20cloisonne%20enamel%20decoration%2C%20Chinese%20traditional%20craft%2C%20intricate%20patterns%2C%20cultural%20heritage&image_size=landscape_4_3",
    details:
      "与北京景泰蓝工艺大师联名创作，车架前管和头管镶嵌手工景泰蓝饰件。铜胎掐丝填釉工艺，每件需经数十道工序。图案取材自敦煌飞天纹样，将非遗技艺与现代自行车设计完美融合。限量50辆。",
  },
  {
    id: "b14",
    name: "飞鸽漆画山水车",
    category: "漆画工艺车",
    year: "2000",
    description: "大漆工艺车架，山水画意境车身",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lacquer%20art%20bicycle%20with%20Chinese%20landscape%20painting%2C%20traditional%20lacquerware%20craft%2C%20mountain%20water%20motif%2C%20artistic%20design&image_size=landscape_4_3",
    details:
      "车架采用福建脱胎漆器工艺，经20余遍大漆髹涂打磨而成。车身绘有青绿山水画，远山近水意境悠远。漆面温润如玉，触感细腻。每辆车需历时三个月手工制作，堪称可骑行的艺术品。",
  },
  {
    id: "b15",
    name: "飞鸽珐琅花卉车",
    category: "漆画工艺车",
    year: "2010",
    description: "微缩珐琅工艺，花卉主题车身装饰",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=enamel%20painted%20bicycle%20with%20floral%20patterns%2C%20miniature%20enamel%20craft%2C%20colorful%20flowers%20design%2C%20artistic%20bicycle&image_size=landscape_4_3",
    details:
      "采用微缩珐琅工艺，在车架金属表面烧制花卉图案。以牡丹、梅兰竹菊为主题，每朵花瓣均由多层珐琅釉料反复烧制而成。色彩鲜艳历久弥新，金属与珐琅的碰撞展现工业与艺术的对话。",
  },
  {
    id: "b16",
    name: "飞鸽丝路金绘车",
    category: "漆画工艺车",
    year: "2022",
    description: "丝绸之路主题漆画，描金工艺车架",
    image:
      "https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Silk%20Road%20theme%20painted%20bicycle%20with%20gold%20detailing%2C%20desert%20caravan%20motif%2C%20Chinese%20lacquer%20and%20gold%20paint%2C%20cultural%20art&image_size=landscape_4_3",
    details:
      "以丝绸之路为创作主题，车架黑漆为底，描金绘制驼队、古城、胡杨林意象。采用传统描金漆艺，金线纤细流畅。车把和座管配铜质丝路纪念铭牌。此车致敬千年丝路精神，象征飞鸽品牌连接世界的愿景。",
  },
];

export interface TourRoute {
  id: string;
  name: string;
  subtitle: string;
  icon: string;
  color: string;
  description: string;
  timelineYears: string[];
  giftIds: string[];
  bikeIds: string[];
}

export const tourRoutes: TourRoute[] = [
  {
    id: "industrial",
    name: "工业记忆",
    subtitle: "INDUSTRIAL MEMORY",
    icon: "🏭",
    color: "#8B2500",
    description: "从新中国第一辆自行车到百万产能，重温飞鸽的工业崛起之路",
    timelineYears: ["1950", "1955", "1960", "1965", "1970", "1978"],
    giftIds: ["ng5", "ng6"],
    bikeIds: ["b1", "b2", "b3", "b4"],
  },
  {
    id: "diplomacy",
    name: "国礼外交",
    subtitle: "DIPLOMATIC GIFTS",
    icon: "🕊️",
    color: "#C4956A",
    description: "轮上国宝走向世界，飞鸽如何以车传情、连接文明",
    timelineYears: ["1970", "1985"],
    giftIds: ["ng1", "ng2", "ng3", "ng4", "ng5", "ng6", "ng7", "ng8"],
    bikeIds: ["b13", "b14", "b15", "b16"],
  },
  {
    id: "classic",
    name: "经典车型",
    subtitle: "CLASSIC MODELS",
    icon: "🚲",
    color: "#4A6741",
    description: "从二八大杠到碳纤公路，跨越七十载的车型演变长卷",
    timelineYears: ["1960", "1990", "1998", "2005", "2012"],
    giftIds: ["ng1", "ng3"],
    bikeIds: ["b1", "b4", "b5", "b9", "b13"],
  },
  {
    id: "smart",
    name: "智能骑行",
    subtitle: "SMART RIDING",
    icon: "⚡",
    color: "#3B82F6",
    description: "碳纤维、电助力、智能互联，探索飞鸽的未来出行方案",
    timelineYears: ["2012", "2020"],
    giftIds: ["ng4", "ng8"],
    bikeIds: ["b5", "b6", "b7", "b8", "b12"],
  },
];

export const regions = ["亚洲", "欧洲", "非洲", "美洲"] as const;
export type Region = (typeof regions)[number];

export const bikeCategories = [
  "二八大杠",
  "竞技公路车",
  "儿童车",
  "漆画工艺车",
] as const;
export type BikeCategory = (typeof bikeCategories)[number];

/**
 * Which card every province, state and district belongs to — the hand-kept
 * half of src/seasons/places.json. scripts/places.mjs reads it.
 *
 * A country with one card needs nothing here: every town in Iceland is on the
 * Iceland card. A country with several does, because nothing in the place
 * data knows that 大阪 is 関西 or that Hoi An is Central Vietnam.
 *
 * An id with a ~ in front is the nearest card rather than the card the place
 * is on: Chicago has no card of its own, and New York and the Northeast is
 * the nearest, so it is found there and the card says it is only the nearest.
 *
 * Names are as GeoNames spells them in admin1CodesASCII.txt and
 * admin2Codes.txt (the ASCII column), and as pca.json spells them for China.
 * "Kedah/Langkawi" is a district of a state, and wins over "Kedah". "*" is
 * every name in the country not given anywhere else. The build stops on a
 * name that is not in the data, and on one in the data given nowhere, so a
 * new province shows up as an error rather than as a town that cannot be
 * found.
 */

/**
 * China, from pca.json: 省 → 市 → 区县. A province with one card is a string;
 * one with several names each 市, and a 区县 where it belongs elsewhere —
 * 东川 is 昆明's, but its red land is on the 元阳罗平建水东川 card.
 */
export const CHINA = {
  北京市: 'cn-beijing',
  天津市: 'cn-tianjin',
  河北省: {
    石家庄市: 'cn-hebei-south',
    唐山市: 'cn-hebei-coast',
    秦皇岛市: 'cn-hebei-coast',
    邯郸市: 'cn-hebei-south',
    邢台市: '~cn-hebei-south',
    保定市: 'cn-hebei-south',
    张家口市: 'cn-hebei-chengde',
    承德市: 'cn-hebei-chengde',
    沧州市: '~cn-hebei-south',
    廊坊市: '~cn-hebei-south',
    衡水市: '~cn-hebei-south',
  },
  山西省: {
    太原市: 'cn-shanxi-pingyao',
    大同市: 'cn-shanxi-datong',
    阳泉市: '~cn-shanxi-pingyao',
    长治市: 'cn-shanxi-south',
    晋城市: 'cn-shanxi-south',
    朔州市: 'cn-shanxi-datong',
    晋中市: 'cn-shanxi-pingyao',
    运城市: 'cn-shanxi-south',
    忻州市: 'cn-shanxi-datong',
    临汾市: 'cn-shanxi-south',
    吕梁市: 'cn-shanxi-pingyao',
  },
  内蒙古自治区: {
    呼伦贝尔市: 'cn-neimenggu-east',
    兴安盟: 'cn-neimenggu-east',
    通辽市: 'cn-neimenggu-east',
    赤峰市: 'cn-neimenggu-east',
    锡林郭勒盟: 'cn-neimenggu-east',
    呼和浩特市: 'cn-neimenggu-west',
    包头市: 'cn-neimenggu-west',
    乌海市: 'cn-neimenggu-west',
    鄂尔多斯市: 'cn-neimenggu-west',
    巴彦淖尔市: 'cn-neimenggu-west',
    乌兰察布市: 'cn-neimenggu-west',
    阿拉善盟: 'cn-neimenggu-west',
  },
  辽宁省: {
    大连市: 'cn-liaoning-dalian',
    丹东市: 'cn-liaoning-dalian',
    营口市: '~cn-liaoning-dalian',
    沈阳市: 'cn-liaoning-shenyang',
    本溪市: 'cn-liaoning-shenyang',
    抚顺市: 'cn-liaoning-shenyang',
    盘锦市: 'cn-liaoning-shenyang',
    锦州市: 'cn-liaoning-shenyang',
    葫芦岛市: 'cn-liaoning-shenyang',
    鞍山市: '~cn-liaoning-shenyang',
    辽阳市: '~cn-liaoning-shenyang',
    铁岭市: '~cn-liaoning-shenyang',
    阜新市: '~cn-liaoning-shenyang',
    朝阳市: '~cn-liaoning-shenyang',
  },
  吉林省: {
    延边朝鲜族自治州: 'cn-jilin-changbai',
    白山市: 'cn-jilin-changbai',
    通化市: 'cn-jilin-changbai',
    长春市: 'cn-jilin-changchun',
    吉林市: 'cn-jilin-changchun',
    松原市: 'cn-jilin-changchun',
    四平市: '~cn-jilin-changchun',
    辽源市: '~cn-jilin-changchun',
    白城市: '~cn-jilin-changchun',
  },
  黑龙江省: {
    哈尔滨市: 'cn-heilongjiang-harbin',
    牡丹江市: 'cn-heilongjiang-harbin',
    绥化市: '~cn-heilongjiang-harbin',
    七台河市: '~cn-heilongjiang-harbin',
    鸡西市: '~cn-heilongjiang-harbin',
    佳木斯市: '~cn-heilongjiang-harbin',
    双鸭山市: '~cn-heilongjiang-harbin',
    鹤岗市: '~cn-heilongjiang-harbin',
    大兴安岭地区: 'cn-heilongjiang-north',
    黑河市: 'cn-heilongjiang-north',
    伊春市: 'cn-heilongjiang-north',
    齐齐哈尔市: 'cn-heilongjiang-north',
    大庆市: '~cn-heilongjiang-north',
  },
  上海市: 'cn-shanghai',
  江苏省: {
    南京市: 'cn-jiangsu-nanjing',
    无锡市: 'cn-jiangsu-suzhou',
    徐州市: '~cn-jiangsu-nanjing',
    常州市: 'cn-jiangsu-suzhou',
    苏州市: 'cn-jiangsu-suzhou',
    南通市: '~cn-jiangsu-suzhou',
    连云港市: '~cn-jiangsu-nanjing',
    淮安市: '~cn-jiangsu-nanjing',
    盐城市: '~cn-jiangsu-nanjing',
    扬州市: 'cn-jiangsu-nanjing',
    镇江市: 'cn-jiangsu-nanjing',
    泰州市: '~cn-jiangsu-nanjing',
    宿迁市: '~cn-jiangsu-nanjing',
  },
  浙江省: {
    杭州市: 'cn-zhejiang-hangzhou',
    宁波市: 'cn-zhejiang-ningbo',
    温州市: 'cn-zhejiang-south',
    嘉兴市: 'cn-zhejiang-hangzhou',
    湖州市: 'cn-zhejiang-hangzhou',
    绍兴市: 'cn-zhejiang-hangzhou',
    金华市: 'cn-zhejiang-south',
    衢州市: 'cn-zhejiang-south',
    舟山市: 'cn-zhejiang-ningbo',
    台州市: 'cn-zhejiang-ningbo',
    丽水市: 'cn-zhejiang-south',
  },
  安徽省: {
    合肥市: 'cn-anhui-hefei',
    芜湖市: 'cn-anhui-hefei',
    蚌埠市: '~cn-anhui-hefei',
    淮南市: '~cn-anhui-hefei',
    马鞍山市: '~cn-anhui-hefei',
    淮北市: '~cn-anhui-hefei',
    铜陵市: '~cn-anhui-huangshan',
    安庆市: 'cn-anhui-hefei',
    黄山市: 'cn-anhui-huangshan',
    滁州市: '~cn-anhui-hefei',
    阜阳市: '~cn-anhui-hefei',
    宿州市: '~cn-anhui-hefei',
    六安市: 'cn-anhui-hefei',
    亳州市: '~cn-anhui-hefei',
    池州市: 'cn-anhui-huangshan',
    宣城市: 'cn-anhui-huangshan',
  },
  福建省: {
    福州市: 'cn-fujian-fuzhou',
    厦门市: 'cn-fujian-xiamen',
    莆田市: 'cn-fujian-fuzhou',
    三明市: 'cn-fujian-wuyi',
    泉州市: 'cn-fujian-xiamen',
    漳州市: 'cn-fujian-xiamen',
    南平市: 'cn-fujian-wuyi',
    龙岩市: 'cn-fujian-xiamen',
    宁德市: 'cn-fujian-fuzhou',
  },
  江西省: {
    南昌市: 'cn-jiangxi-nanchang',
    景德镇市: 'cn-jiangxi-wuyuan',
    萍乡市: 'cn-jiangxi-nanchang',
    九江市: 'cn-jiangxi-nanchang',
    新余市: '~cn-jiangxi-nanchang',
    鹰潭市: 'cn-jiangxi-wuyuan',
    赣州市: 'cn-jiangxi-south',
    吉安市: 'cn-jiangxi-south',
    宜春市: 'cn-jiangxi-nanchang',
    抚州市: '~cn-jiangxi-nanchang',
    上饶市: 'cn-jiangxi-wuyuan',
  },
  山东省: {
    济南市: 'cn-shandong-jinan',
    青岛市: 'cn-shandong-qingdao',
    淄博市: 'cn-shandong-jinan',
    枣庄市: '~cn-shandong-jinan',
    东营市: '~cn-shandong-jinan',
    烟台市: 'cn-shandong-qingdao',
    潍坊市: '~cn-shandong-qingdao',
    济宁市: 'cn-shandong-jinan',
    泰安市: 'cn-shandong-jinan',
    威海市: 'cn-shandong-qingdao',
    日照市: '~cn-shandong-qingdao',
    临沂市: '~cn-shandong-jinan',
    德州市: '~cn-shandong-jinan',
    聊城市: '~cn-shandong-jinan',
    滨州市: '~cn-shandong-jinan',
    菏泽市: '~cn-shandong-jinan',
  },
  河南省: {
    郑州市: 'cn-henan-luoyang',
    开封市: 'cn-henan-luoyang',
    洛阳市: 'cn-henan-luoyang',
    平顶山市: '~cn-henan-luoyang',
    安阳市: 'cn-henan-taihang',
    鹤壁市: 'cn-henan-taihang',
    新乡市: 'cn-henan-taihang',
    焦作市: 'cn-henan-taihang',
    濮阳市: '~cn-henan-taihang',
    许昌市: '~cn-henan-luoyang',
    漯河市: '~cn-henan-luoyang',
    三门峡市: 'cn-henan-luoyang',
    南阳市: '~cn-henan-luoyang',
    商丘市: '~cn-henan-luoyang',
    信阳市: '~cn-henan-luoyang',
    周口市: '~cn-henan-luoyang',
    驻马店市: '~cn-henan-luoyang',
    省直辖县级行政区划: '~cn-henan-luoyang',
  },
  湖北省: {
    武汉市: 'cn-hubei-wuhan',
    咸宁市: 'cn-hubei-wuhan',
    黄冈市: 'cn-hubei-wuhan',
    鄂州市: '~cn-hubei-wuhan',
    黄石市: '~cn-hubei-wuhan',
    孝感市: '~cn-hubei-wuhan',
    随州市: '~cn-hubei-wuhan',
    宜昌市: 'cn-hubei-yichang',
    荆州市: 'cn-hubei-yichang',
    荆门市: '~cn-hubei-yichang',
    恩施土家族苗族自治州: 'cn-hubei-enshi',
    十堰市: 'cn-hubei-shennongjia',
    襄阳市: '~cn-hubei-shennongjia',
    省直辖县级行政区划: '~cn-hubei-wuhan',
    '省直辖县级行政区划/潜江市': '~cn-hubei-yichang',
    '省直辖县级行政区划/神农架林区': 'cn-hubei-shennongjia',
  },
  湖南省: {
    长沙市: 'cn-hunan-changsha',
    株洲市: '~cn-hunan-changsha',
    湘潭市: 'cn-hunan-changsha',
    衡阳市: 'cn-hunan-south',
    邵阳市: 'cn-hunan-south',
    岳阳市: 'cn-hunan-changsha',
    常德市: '~cn-hunan-changsha',
    张家界市: 'cn-hunan-zhangjiajie',
    益阳市: '~cn-hunan-changsha',
    郴州市: 'cn-hunan-south',
    永州市: '~cn-hunan-south',
    怀化市: '~cn-hunan-zhangjiajie',
    娄底市: '~cn-hunan-changsha',
    湘西土家族苗族自治州: 'cn-hunan-zhangjiajie',
  },
  广东省: {
    广州市: 'cn-guangdong-prd',
    深圳市: 'cn-guangdong-prd',
    佛山市: 'cn-guangdong-prd',
    珠海市: 'cn-guangdong-prd',
    江门市: 'cn-guangdong-prd',
    肇庆市: 'cn-guangdong-prd',
    中山市: 'cn-guangdong-prd',
    东莞市: '~cn-guangdong-prd',
    惠州市: '~cn-guangdong-prd',
    潮州市: 'cn-guangdong-chaoshan',
    汕头市: 'cn-guangdong-chaoshan',
    揭阳市: 'cn-guangdong-chaoshan',
    梅州市: 'cn-guangdong-chaoshan',
    汕尾市: '~cn-guangdong-chaoshan',
    河源市: '~cn-guangdong-chaoshan',
    韶关市: 'cn-guangdong-north',
    清远市: 'cn-guangdong-north',
    湛江市: 'cn-guangdong-west',
    阳江市: 'cn-guangdong-west',
    茂名市: 'cn-guangdong-west',
    云浮市: '~cn-guangdong-west',
  },
  广西壮族自治区: {
    桂林市: 'cn-guangxi-guilin',
    贺州市: 'cn-guangxi-guilin',
    柳州市: 'cn-guangxi-guilin',
    梧州市: '~cn-guangxi-guilin',
    来宾市: '~cn-guangxi-guilin',
    北海市: 'cn-guangxi-beihai',
    防城港市: 'cn-guangxi-beihai',
    钦州市: 'cn-guangxi-beihai',
    玉林市: '~cn-guangxi-beihai',
    贵港市: '~cn-guangxi-beihai',
    南宁市: 'cn-guangxi-nanning',
    崇左市: 'cn-guangxi-nanning',
    百色市: 'cn-guangxi-nanning',
    河池市: '~cn-guangxi-nanning',
  },
  海南省: 'cn-hainan',
  重庆市: 'cn-chongqing',
  四川省: {
    成都市: 'cn-sichuan-chengdu',
    乐山市: 'cn-sichuan-chengdu',
    眉山市: 'cn-sichuan-chengdu',
    德阳市: 'cn-sichuan-chengdu',
    雅安市: 'cn-sichuan-chengdu',
    // The rest of the basin is the same weather as 成都, a few hours away.
    自贡市: '~cn-sichuan-chengdu',
    泸州市: '~cn-sichuan-chengdu',
    绵阳市: '~cn-sichuan-chengdu',
    广元市: '~cn-sichuan-chengdu',
    遂宁市: '~cn-sichuan-chengdu',
    内江市: '~cn-sichuan-chengdu',
    南充市: '~cn-sichuan-chengdu',
    宜宾市: '~cn-sichuan-chengdu',
    广安市: '~cn-sichuan-chengdu',
    达州市: '~cn-sichuan-chengdu',
    巴中市: '~cn-sichuan-chengdu',
    资阳市: '~cn-sichuan-chengdu',
    阿坝藏族羌族自治州: 'cn-sichuan-jiuzhaigou',
    '阿坝藏族羌族自治州/小金县': 'cn-sichuan-west',
    '阿坝藏族羌族自治州/金川县': '~cn-sichuan-west',
    '阿坝藏族羌族自治州/马尔康市': '~cn-sichuan-west',
    '阿坝藏族羌族自治州/壤塘县': '~cn-sichuan-west',
    '阿坝藏族羌族自治州/汶川县': '~cn-sichuan-chengdu',
    甘孜藏族自治州: 'cn-sichuan-west',
    凉山彝族自治州: '~cn-sichuan-west',
    攀枝花市: '~cn-sichuan-west',
  },
  贵州省: {
    贵阳市: 'cn-guizhou-guiyang',
    六盘水市: '~cn-guizhou-guiyang',
    遵义市: 'cn-guizhou-north',
    安顺市: 'cn-guizhou-guiyang',
    毕节市: '~cn-guizhou-guiyang',
    铜仁市: 'cn-guizhou-north',
    黔西南布依族苗族自治州: 'cn-guizhou-guiyang',
    黔东南苗族侗族自治州: 'cn-guizhou-southeast',
    黔南布依族苗族自治州: 'cn-guizhou-southeast',
  },
  云南省: {
    昆明市: 'cn-yunnan-dali-lijiang',
    '昆明市/东川区': 'cn-yunnan-southeast',
    大理白族自治州: 'cn-yunnan-dali-lijiang',
    丽江市: 'cn-yunnan-dali-lijiang',
    楚雄彝族自治州: '~cn-yunnan-dali-lijiang',
    玉溪市: '~cn-yunnan-dali-lijiang',
    迪庆藏族自治州: 'cn-yunnan-shangri-la-meili',
    西双版纳傣族自治州: 'cn-yunnan-xishuangbanna',
    普洱市: '~cn-yunnan-xishuangbanna',
    红河哈尼族彝族自治州: 'cn-yunnan-southeast',
    曲靖市: 'cn-yunnan-southeast',
    文山壮族苗族自治州: 'cn-yunnan-southeast',
    昭通市: '~cn-yunnan-southeast',
    保山市: 'cn-yunnan-tengchong-nujiang',
    德宏傣族景颇族自治州: 'cn-yunnan-tengchong-nujiang',
    怒江傈僳族自治州: 'cn-yunnan-tengchong-nujiang',
    临沧市: '~cn-yunnan-tengchong-nujiang',
  },
  西藏自治区: {
    拉萨市: 'cn-tibet-lhasa-everest',
    日喀则市: 'cn-tibet-lhasa-everest',
    山南市: '~cn-tibet-lhasa-everest',
    那曲市: '~cn-tibet-lhasa-everest',
    林芝市: 'cn-tibet-nyingchi',
    昌都市: '~cn-tibet-nyingchi',
    阿里地区: 'cn-tibet-ngari',
  },
  陕西省: {
    西安市: 'cn-shaanxi-xian',
    铜川市: '~cn-shaanxi-xian',
    宝鸡市: 'cn-shaanxi-xian',
    咸阳市: 'cn-shaanxi-xian',
    渭南市: 'cn-shaanxi-xian',
    延安市: 'cn-shaanxi-north',
    汉中市: 'cn-shaanxi-south',
    榆林市: 'cn-shaanxi-north',
    安康市: 'cn-shaanxi-south',
    商洛市: 'cn-shaanxi-south',
  },
  甘肃省: {
    酒泉市: 'cn-gansu-hexi',
    嘉峪关市: 'cn-gansu-hexi',
    张掖市: 'cn-gansu-hexi',
    金昌市: 'cn-gansu-hexi',
    武威市: 'cn-gansu-hexi',
    兰州市: '~cn-gansu-hexi',
    白银市: '~cn-gansu-hexi',
    定西市: '~cn-gansu-gannan',
    甘南藏族自治州: 'cn-gansu-gannan',
    临夏回族自治州: 'cn-gansu-gannan',
    天水市: '~cn-gansu-gannan',
    陇南市: '~cn-gansu-gannan',
    平凉市: '~cn-gansu-gannan',
    庆阳市: '~cn-gansu-gannan',
  },
  青海省: {
    西宁市: 'cn-qinghai-lake',
    海东市: 'cn-qinghai-lake',
    海北藏族自治州: 'cn-qinghai-lake',
    黄南藏族自治州: 'cn-qinghai-lake',
    海南藏族自治州: 'cn-qinghai-lake',
    果洛藏族自治州: 'cn-qinghai-south',
    玉树藏族自治州: 'cn-qinghai-south',
    海西蒙古族藏族自治州: 'cn-qinghai-qaidam',
  },
  宁夏回族自治区: 'cn-ningxia',
  新疆维吾尔自治区: {
    乌鲁木齐市: 'cn-xinjiang-north',
    克拉玛依市: 'cn-xinjiang-north',
    昌吉回族自治州: 'cn-xinjiang-north',
    博尔塔拉蒙古自治州: 'cn-xinjiang-north',
    塔城地区: 'cn-xinjiang-north',
    阿勒泰地区: 'cn-xinjiang-north',
    伊犁哈萨克自治州: 'cn-xinjiang-yili',
    吐鲁番市: 'cn-xinjiang-south-east',
    哈密市: 'cn-xinjiang-south-east',
    巴音郭楞蒙古自治州: 'cn-xinjiang-south-east',
    阿克苏地区: 'cn-xinjiang-south-east',
    克孜勒苏柯尔克孜自治州: 'cn-xinjiang-south-east',
    喀什地区: 'cn-xinjiang-south-east',
    和田地区: 'cn-xinjiang-south-east',
    // The 兵团 towns the region runs itself, each with the card it sits in.
    自治区直辖县级行政区划: 'cn-xinjiang-north',
    '自治区直辖县级行政区划/可克达拉市': 'cn-xinjiang-yili',
    '自治区直辖县级行政区划/阿拉尔市': 'cn-xinjiang-south-east',
    '自治区直辖县级行政区划/图木舒克市': 'cn-xinjiang-south-east',
    '自治区直辖县级行政区划/铁门关市': 'cn-xinjiang-south-east',
    '自治区直辖县级行政区划/昆玉市': 'cn-xinjiang-south-east',
    '自治区直辖县级行政区划/新星市': 'cn-xinjiang-south-east',
  },
}

/**
 * The rest of the world, by GeoNames' first-level divisions. Taiwan's are
 * too coarse to be any use (one of them is "Taiwan"), so ADMIN2 says to go by
 * its counties instead; the Philippines' provinces are searched as well as
 * its regions, because Palawan, Bohol and Aklan are what people type.
 */
export const ADMIN2 = { TW: 'instead', PH: 'also' }

export const SPLIT = {
  JP: {
    'jp-hokkaido': ['Hokkaido'],
    'jp-tohoku': ['Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima'],
    'jp-kanto': ['Tokyo', 'Kanagawa', 'Chiba', 'Saitama', 'Ibaraki', 'Tochigi', 'Gunma'],
    'jp-chubu': ['Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu', 'Shizuoka', 'Aichi'],
    'jp-kansai': ['Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama'],
    'jp-chugoku-shikoku': ['Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi', 'Tokushima', 'Kagawa', 'Ehime', 'Kochi'],
    'jp-kyushu': ['Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki', 'Kagoshima'],
    'jp-okinawa': ['Okinawa'],
  },
  KR: {
    'kr-seoul-gyeonggi': ['Seoul', 'Incheon', 'Gyeonggi-do', '~North Chungcheong', '~Chungcheongnam-do', '~Daejeon', '~Sejong-si', '~Jeollabuk-do'],
    'kr-gangwon': ['Gangwon-do'],
    'kr-busan-gyeongsang': ['Busan', 'Daegu', 'Ulsan', 'Gyeongsangbuk-do', 'Gyeongsangnam-do', '~Jeollanam-do', '~Gwangju'],
    'kr-jeju': ['Jeju-do'],
  },
  TW: {
    'tw-taipei-north': [
      'Taipei/New Taipei City', 'Taiwan/Taipei City', 'Taiwan/Keelung', 'Taiwan/Taoyuan',
      'Taiwan/Hsinchu', 'Taiwan/Hsinchu County', 'Taiwan/Yilan',
    ],
    'tw-central-south': [
      'Taiwan/Taichung City', 'Taiwan/Changhua', 'Taiwan/Nantou', 'Taiwan/Yunlin', 'Taiwan/Chiayi', 'Taiwan/Chiayi County',
      'Taiwan/Tainan', 'Takao/Kaohsiung', 'Taiwan/Pingtung', '~Taiwan/Miaoli',
    ],
    'tw-east-islands': ['Taiwan/Hualien', 'Taiwan/Taitung', 'Taiwan/Penghu County', 'Fujian/Kinmen County', 'Fujian/Lienchiang'],
  },
  MY: {
    'my-kuala-lumpur': ['Kuala Lumpur', 'Putrajaya', 'Selangor', 'Melaka', 'Perak', 'Negeri Sembilan', '~Johor'],
    'my-penang': ['Penang', '~Kedah', '~Perlis'],
    'my-langkawi': ['Kedah/Langkawi'],
    'my-highlands': ['Pahang/Cameron Highlands', 'Pahang/Bentong', 'Pahang/Raub'],
    'my-east-coast': [
      'Terengganu', 'Kelantan', 'Pahang', 'Pahang/Kuantan', 'Pahang/Pekan', 'Pahang/Daerha Rompin',
      '~Pahang/Maran', '~Pahang/Temerluh', '~Pahang/Bera', '~Pahang/Daerah Jerantut', '~Pahang/Lipis',
    ],
    'my-sabah': ['Sabah', '~Labuan'],
    'my-sarawak': ['Sarawak'],
  },
  TH: {
    'th-bangkok-central': [
      'Bangkok', 'Nonthaburi', 'Pathum Thani', 'Samut Prakan', 'Samut Sakhon', 'Samut Songkhram', 'Nakhon Pathom',
      'Phra Nakhon Si Ayutthaya', 'Ang Thong', 'Sing Buri', 'Chai Nat', 'Lopburi', 'Saraburi', 'Nakhon Nayok',
      'Suphan Buri', 'Kanchanaburi', 'Ratchaburi', 'Phetchaburi', 'Prachuap Khiri Khan', 'Chon Buri', 'Rayong',
      'Chachoengsao', 'Prachin Buri', 'Sa Kaeo', '~Chanthaburi', '~Trat',
      '~Kamphaeng Phet', '~Phichit', '~Phetchabun', '~Nakhon Sawan', '~Uthai Thani',
      // 东北部 (Isan) has no card of its own.
      '~Nong Khai', '~Sakon Nakhon', '~Khon Kaen', '~Kalasin', '~Maha Sarakham', '~Roi Et', '~Chaiyaphum',
      '~Nakhon Ratchasima', '~Buriram', '~Surin', '~Si Sa Ket', '~Yasothon', '~Nakhon Phanom', '~Ubon Ratchathani',
      '~Udon Thani', '~Amnat Charoen', '~Mukdahan', '~Nong Bua Lamphu', '~Bueng Kan',
    ],
    'th-chiang-mai-north': [
      'Chiang Mai', 'Chiang Rai', 'Mae Hong Son', 'Lamphun', 'Lampang', 'Phrae', 'Nan', 'Phayao', 'Uttaradit',
      '~Tak', '~Sukhothai', '~Phitsanulok', '~Loei',
    ],
    'th-phuket-andaman': ['Phuket', 'Krabi', 'Phang Nga', 'Ranong province', 'Trang', 'Satun'],
    'th-samui-gulf': [
      'Surat Thani', 'Chumphon', 'Nakhon Si Thammarat', '~Phatthalung', '~Songkhla', '~Pattani', '~Yala', '~Narathiwat',
    ],
  },
  VN: {
    'vn-north': [
      'Hanoi', 'Cao Bang Province', 'Tuyen Quang', 'GJien Bien Province', 'Lai Chau Province', 'Son La Province',
      'Lao Cai', 'Thai Nguyen', 'Lang Son Province', 'Quang Ninh', 'Bac Ninh', 'Phu Tho', 'Hai Phong',
      'Hung Yen Province', 'Ninh Binh', '~Thanh Hoa Province', '~Nghe An Province',
    ],
    'vn-central': ['Quang Tri', 'Thua Thien Hue Province', 'Da Nang City', 'Quang Ngai', '~Ha Tinh Province'],
    'vn-south-central': ['Gia Lai', 'Khanh Hoa', 'Lam Dong', 'Dak Lak'],
    'vn-south': [
      'Ho Chi Minh City (HCMC)', 'Dong Nai', 'Tay Ninh', 'Dong Thap', 'Vinh Long', 'An Giang', 'Can Tho City', 'Ca Mau',
    ],
  },
  PH: {
    'ph-manila-luzon': [
      'National Capital Region', 'Calabarzon', 'Central Luzon', 'Ilocos', 'Cordillera', 'Cagayan Valley', 'Bicol Region',
      '~Mimaropa',
    ],
    'ph-palawan': ['Mimaropa/Province of Palawan'],
    'ph-boracay': ['~Western Visayas', 'Western Visayas/Province of Aklan'],
    'ph-cebu-bohol': ['Central Visayas', '~Eastern Visayas'],
    'ph-siargao-mindanao': [
      'Caraga', 'Davao Region', '~Northern Mindanao', '~Zamboanga Peninsula', '~Soccsksargen',
      '~Autonomous Region in Muslim Mindanao',
    ],
  },
  ID: {
    'id-bali': ['Bali'],
    'id-lombok-gili': ['West Nusa Tenggara'],
    'id-java': [
      'Jakarta', 'West Java', 'Central Java', 'East Java', 'Yogyakarta', 'Banten',
      '~West Kalimantan', '~South Kalimantan', '~Central Kalimantan', '~East Kalimantan', '~North Kalimantan',
    ],
    'id-komodo-flores': [
      'East Nusa Tenggara', '~Central Sulawesi', '~Southeast Sulawesi', '~North Sulawesi', '~Gorontalo',
      '~South Sulawesi', '~West Sulawesi',
    ],
    'id-sumatra': [
      'Aceh', 'North Sumatra', 'West Sumatra', 'Riau', 'Riau Islands', 'Jambi', 'South Sumatra', 'Bengkulu', 'Lampung',
      'Bangka-Belitung Islands',
    ],
    'id-raja-ampat-papua': [
      'Papua', 'West Papua', 'Southwest Papua', 'Highland Papua', 'South Papua', 'Central Papua', '~Maluku', '~North Maluku',
    ],
  },
  IN: {
    'in-north-plains': [
      'Delhi', 'Uttar Pradesh', 'Rajasthan', 'Haryana', 'Punjab', 'Chandigarh',
      '~Madhya Pradesh', '~Bihar', '~Gujarat', '~Jharkhand', '~Chhattisgarh',
    ],
    'in-ladakh-himachal': ['Ladakh', 'Himachal Pradesh', '~Jammu and Kashmir', '~Uttarakhand'],
    'in-goa': ['Goa', '~Maharashtra', '~Dadra and Nagar Haveli and Daman and Diu'],
    'in-kerala-south': [
      'Kerala', 'Tamil Nadu', 'Karnataka', 'Puducherry', 'Lakshadweep',
      '~Andhra Pradesh', '~Telangana', '~Andaman and Nicobar',
    ],
    'in-darjeeling-sikkim': [
      'West Bengal', 'Sikkim', 'Meghalaya', 'Assam', 'Arunachal Pradesh', 'Nagaland', 'Manipur', 'Mizoram', 'Tripura',
      '~Odisha',
    ],
  },
  LK: {
    'lk-southwest-coast': ['Western Province', 'Southern Province', '~North Western Province'],
    'lk-hill-country': ['Central Province', 'Uva Province', 'North Central Province', '~Sabaragamuwa Province'],
    'lk-east-north': ['Eastern Province', 'Northern Province'],
  },
  TR: {
    'tr-istanbul': [
      'Istanbul', '~Edirne', '~Kirklareli', '~Tekirdag', '~Kocaeli', '~Sakarya', '~Yalova', '~Bursa Province',
      '~Bilecik', '~Duzce', '~Bolu', '~Zonguldak Province', '~Bartin', '~Karabuek Province', '~Kastamonu', '~Sinop',
    ],
    'tr-cappadocia': ['Nevsehir Province', 'Kayseri', 'Aksaray', 'Nigde Province', 'Kirsehir', '~*'],
    'tr-aegean-med': [
      'Izmir Province', 'Aydin', 'Mugla', 'Denizli', 'Antalya',
      '~Manisa', '~Usak', '~Kuetahya', '~Afyonkarahisar Province', '~Isparta', '~Burdur', '~Balikesir', '~Canakkale',
      '~Mersin', '~Adana', '~Hatay', '~Osmaniye',
    ],
  },
  GB: {
    'gb-england': ['England', '~Wales'],
    'gb-scotland': ['Scotland', '~Northern Ireland'],
  },
  FR: {
    'fr-paris-north': [
      'Ile-de-France', 'Normandy', 'Hauts-de-France', '~Brittany', '~Pays de la Loire', '~Centre-Val de Loire',
      '~New Aquitaine',
    ],
    'fr-provence': ["Provence-Alpes-Cote d'Azur", '~Occitanie', '~Corsica'],
    'fr-alps-east': ['Auvergne-Rhone-Alpes', 'Grand Est', 'Bourgogne-Franche-Comte'],
  },
  ES: {
    'es-madrid-central': ['Madrid', 'Castille-La Mancha', 'Castille and Leon', '~Extremadura'],
    'es-barcelona-north': [
      'Catalonia', 'Basque Country', 'Navarre', 'La Rioja', 'Aragon', 'Cantabria', 'Asturias', 'Galicia', '~Valencia',
    ],
    'es-andalusia': ['Andalusia', '~Murcia', '~Ceuta', '~Melilla'],
    'es-balearic': ['Balearic Islands'],
    'es-canary': ['Canary Islands'],
  },
  PT: {
    'pt-lisbon-porto': ['*', '~Evora', '~Portalegre', '~Beja'],
    'pt-algarve-islands': ['Faro', 'Madeira', 'Azores'],
  },
  IT: {
    'it-north': [
      'Lombardy', 'Veneto', 'Liguria', 'Emilia-Romagna', 'Piedmont', 'Aosta Valley', 'Trentino-Alto Adige',
      'Friuli Venezia Giulia',
    ],
    'it-central': ['Lazio', 'Tuscany', 'Umbria', '~The Marches', '~Abruzzo', '~Molise'],
    'it-south-islands': ['Campania', 'Basilicate', 'Apulia', 'Calabria', 'Sicily', 'Sardinia'],
  },
  GR: {
    'gr-athens-mainland': [
      'Attica', 'Central Greece', 'Thessaly', 'Peloponnese', '~Central Macedonia', '~East Macedonia and Thrace',
      '~West Macedonia', '~Epirus', '~West Greece', '~Mount Athos',
    ],
    'gr-islands': ['Ionian Islands', 'North Aegean', 'South Aegean', 'Crete'],
  },
  DE: {
    'de-north': [
      'State of Berlin', 'Hamburg', 'Bremen', 'Schleswig-Holstein', 'Lower Saxony', 'Mecklenburg-Vorpommern',
      'Brandenburg', 'Saxony', 'Saxony-Anhalt', 'North Rhine-Westphalia', '~Thuringia',
    ],
    'de-south': ['Bavaria', 'Baden-Wurttemberg', '~Hesse', '~Rheinland-Pfalz', '~Saarland'],
  },
  NO: {
    'no-fjords': ['*', '~Trondelag'],
    'no-arctic': ['Nordland', 'Troms', 'Finnmark'],
  },
  FI: {
    'fi-south': [
      'Uusimaa', 'Southwest Finland', 'Pirkanmaa', 'Kanta-Haeme', 'Paijat-Hame', 'Kymenlaakso', 'South Karelia',
      'Satakunta', '~*',
    ],
    'fi-lapland': ['Lapland', '~North Ostrobothnia', '~Kainuu'],
  },
  RU: {
    // Everything west of the Urals that has no card is nearest Moscow.
    'ru-moscow-spb': ['Moscow', 'Moscow Oblast', 'St. Petersburg', "Leningradskaya Oblast'", 'Vladimir Oblast', '~*'],
    'ru-murmansk': ['Murmansk', '~Karelia', '~Arkhangelskaya', '~Nenets', '~Komi'],
    'ru-baikal': [
      'Irkutsk Oblast', 'Buryatiya Republic', '~Zabaykalskiy (Transbaikal) Kray', '~Krasnoyarsk Krai',
      '~Republic of Tyva', '~Khakasiya Republic', '~Kuzbass', '~Novosibirsk Oblast', '~Tomsk Oblast', '~Omsk Oblast',
      '~Altai', '~Altai Krai', '~Tyumen Oblast', '~Khanty-Mansia', '~Yamalo-Nenets',
    ],
    'ru-far-east': [
      'Primorye', 'Kamchatka', '~Khabarovsk', '~Amur Oblast', '~Jewish Autonomous Oblast', '~Sakhalin Oblast',
      '~Magadan Oblast', '~Chukotka', '~Sakha',
    ],
  },
  TZ: {
    'tz-tanzania-north': ['Arusha', 'Kilimanjaro', 'Manyara', 'Mara', 'Simiyu', '~*'],
    'tz-zanzibar': [
      'Zanzibar Central/South', 'Zanzibar North', 'Zanzibar Urban/West', 'Pemba North', 'Pemba South',
      '~Dar es Salaam Region', '~Pwani',
    ],
  },
  ZA: {
    'za-cape-town': ['Western Cape', '~Eastern Cape', '~Northern Cape'],
    'za-kruger': ['Mpumalanga', 'Limpopo', 'Gauteng', '~KwaZulu-Natal', '~Free State', '~North West'],
  },
  AU: {
    'au-sydney-nsw': ['New South Wales', '~Australian Capital Territory'],
    'au-melbourne-vic': ['Victoria'],
    'au-queensland': ['Queensland'],
    'au-northern-territory': ['Northern Territory'],
    'au-western-australia': ['Western Australia'],
    'au-south-australia': ['South Australia'],
    'au-tasmania': ['Tasmania'],
  },
  NZ: {
    'nz-north-island': [
      'Auckland', 'Bay of Plenty', 'Waikato Region', 'Wellington Region', 'Gisborne', "Hawke's Bay Region",
      'Manawatu-Wanganui', 'Taranaki Region', 'Northland',
    ],
    'nz-south-island': [
      'Canterbury', 'Otago', 'Southland', 'West Coast', 'Marlborough', 'Nelson Region', 'Tasman District',
      '~Chatham Islands',
    ],
  },
  US: {
    'us-northeast': [
      'New York', 'New Jersey', 'Pennsylvania', 'Massachusetts', 'Connecticut', 'Rhode Island', 'Vermont',
      'New Hampshire', 'Maine', 'District of Columbia', 'Maryland', 'Delaware',
      '~Virginia', '~West Virginia', '~Ohio', '~Michigan', '~Indiana', '~Illinois', '~Wisconsin',
    ],
    'us-south': [
      'Louisiana', 'Texas', 'Tennessee', 'South Carolina', 'Georgia', 'North Carolina', 'Kentucky', 'Alabama',
      'Mississippi', 'Arkansas', '~Oklahoma', '~Missouri',
    ],
    'us-florida': ['Florida'],
    'us-california': ['California'],
    'us-southwest': ['Arizona', 'Nevada', 'Utah', 'New Mexico'],
    'us-yellowstone': [
      'Wyoming', 'Montana', 'Colorado', 'Idaho',
      '~Minnesota', '~Iowa', '~North Dakota', '~South Dakota', '~Nebraska', '~Kansas',
    ],
    'us-pacificnw': ['Washington', 'Oregon'],
    'us-hawaii': ['Hawaii'],
    'us-alaska': ['Alaska'],
  },
  CA: {
    'ca-rockies': ['Alberta', '~Saskatchewan'],
    'ca-bc': ['British Columbia'],
    'ca-east': ['Ontario', 'Quebec', '~New Brunswick', '~Nova Scotia', '~Prince Edward Island', '~Newfoundland and Labrador'],
    'ca-north': ['Yukon', 'Northwest Territories', 'Nunavut', '~Manitoba'],
  },
  MX: {
    'mx-cancun': ['Quintana Roo', 'Yucatan', 'Campeche', '~Tabasco', '~Chiapas'],
    'mx-central': ['Mexico City', 'Mexico', 'Oaxaca', 'Guanajuato', 'Puebla', 'Queretaro', 'Hidalgo', 'Morelos', 'Tlaxcala', '~*'],
  },
  CL: {
    'cl-santiago-atacama': [
      'Santiago Metropolitan', 'Valparaiso', 'Antofagasta', 'Atacama', 'Coquimbo Region', 'Tarapaca',
      'Arica y Parinacota Region', "~O'Higgins Region", '~Maule Region', '~Nuble', '~Biobio',
    ],
    'cl-patagonia': ['Aysen', 'Region of Magallanes', '~Araucania', '~Los Rios Region', '~Los Lagos Region'],
    'cl-easter-island': ['Valparaiso/Provincia de Isla de Pascua'],
  },
  AR: {
    'ar-buenosaires-north': ['Buenos Aires', 'Buenos Aires F.D.', 'Misiones', 'Mendoza', 'Salta', 'Jujuy', '~*'],
    'ar-patagonia': ['Santa Cruz', 'Tierra del Fuego', 'Rio Negro', 'Chubut', 'Neuquen'],
  },
  BR: {
    'br-rio': ['Rio de Janeiro', 'Sao Paulo', 'Parana', '~Minas Gerais', '~Espirito Santo', '~Santa Catarina', '~Rio Grande do Sul'],
    'br-amazon-pantanal': [
      'Amazonas', 'Para', 'Acre', 'Rondonia', 'Roraima', 'Amapa', 'Mato Grosso', 'Mato Grosso do Sul', 'Bahia', 'Ceara',
      '~*',
    ],
  },
  // Split in December 2026, one card per part where the seasons differ.
  IR: {
    'ir-tehran-north': [
      'Tehran', 'Alborz Province', 'Qazvin Province', 'Gilan Province', 'Mazandaran', 'Golestan', 'East Azerbaijan',
      '~West Azerbaijan', '~Ardabil Province', '~Zanjan', '~Semnan', '~Qom Province', '~Razavi Khorasan',
      '~North Khorasan', '~Kurdistan Province', '~Hamadan Province', '~Kermanshah Province',
    ],
    'ir-isfahan-shiraz': [
      'Isfahan', 'Yazd Province', 'Fars', 'Kerman', '~Markazi', '~Chaharmahal and Bakhtiari', '~Kohgiluyeh and Boyer-Ahmad',
      '~Lorestan Province', '~South Khorasan Province', '~Sistan and Baluchestan', '~Ilam Province', '~*',
    ],
    'ir-persian-gulf': ['Hormozgan', 'Bushehr', '~Khuzestan'],
  },
  SA: {
    'sa-riyadh-alula': ['Riyadh Region', 'Medina Region', "Ha'il Region", 'Al-Qassim Region', 'Eastern Province', '~*'],
    'sa-jeddah': ['Mecca Region', 'Tabuk Region'],
    'sa-abha': ["'Asir Region", 'Al Bahah Region', 'Jazan Region', 'Najran Region'],
  },
  EG: {
    'eg-nile': ['Cairo', 'Giza', 'Alexandria', 'Luxor', 'Aswan', '~*'],
    'eg-red-sea': ['Red Sea', 'South Sinai', '~North Sinai', '~Suez'],
  },
  MA: {
    'ma-marrakech-sahara': [
      'Marrakesh-Safi', 'Draa-Tafilalet', 'Souss-Massa', '~Beni Mellal-Khenifra', '~Guelmim-Oued Noun',
      '~Laayoune-Sakia El Hamra', '~Dakhla-Oued Ed-Dahab',
    ],
    'ma-fes-north': ['Fes-Meknes', 'Tanger-Tetouan-Al Hoceima', 'Rabat-Sale-Kenitra', 'Casablanca-Settat', '~*'],
  },
  KE: {
    'ke-safari': ['Nairobi County', 'Narok County', 'Nakuru County', 'Kajiado County', 'Samburu County', '~*'],
    'ke-coast': ['Mombasa County', 'Kwale County', 'Kilifi County', 'Lamu', '~Tana River County', '~Taita Taveta'],
  },
  PE: {
    'pe-lima-coast': [
      'Lima Province', 'Lima region', 'Callao', 'Ica', 'La Libertad', '~Lambayeque', '~Piura', '~Tumbes', '~Tacna',
      '~Moquegua Department',
    ],
    'pe-cusco-andes': ['Cuzco Department', 'Puno', 'Arequipa', '~*'],
    'pe-amazon': ['Loreto', 'Madre de Dios', '~Ucayali', '~San Martin Department', '~Amazonas'],
  },
  CO: {
    'co-andes': [
      'Bogota D.C.', 'Cundinamarca', 'Antioquia', 'Quindio Department', 'Risaralda Department', 'Caldas Department',
      'Boyaca', '~*',
    ],
    'co-caribbean': [
      'Bolivar', 'Magdalena Department', 'La Guajira Department', 'Atlantico', 'San Andres y Providencia',
      '~Cesar Department', '~Sucre Department', '~Cordoba',
    ],
  },
  EC: {
    'ec-mainland': ['Pichincha', 'Azuay', 'Tungurahua Province', 'Imbabura', 'Cotopaxi', '~*'],
    'ec-galapagos': ['Galapagos'],
  },
  SE: {
    'se-south': ['Stockholm', 'Vaestra Goetaland', 'Gotland', 'Skane', 'Uppsala', '~*'],
    'se-lapland': ['Norrbotten', 'Vaesterbotten', '~Jaemtland', '~Vaesternorrland'],
  },
  AT: {
    'at-vienna': ['Vienna', 'Lower Austria', 'Burgenland', 'Styria'],
    'at-alps': ['Salzburg', 'Upper Austria', 'Tyrol', 'Vorarlberg', 'Carinthia'],
  },
  HR: {
    'hr-coast': ['Dubrovnik-Neretva', 'Split-Dalmatia', 'Zadar', 'Sibenik-Knin', 'Istria', 'Primorje-Gorski Kotar'],
    'hr-inland': ['Zagreb', 'Zagreb County', 'Lika-Senj', 'Karlovac', '~*'],
  },
  KZ: {
    'kz-almaty': [
      'Almaty', 'Almaty Region', 'Turkistan', 'Shymkent', 'Zhetysu Region', '~Zhambyl', '~Kyzylorda', '~Baikonur',
      '~East Kazakhstan', '~Abai Region',
    ],
    'kz-astana': ['Astana', 'Aqmola', '~*'],
  },
  MM: {
    'mm-yangon': ['Yangon', 'Bago Region', 'Mon', 'Ayeyarwady', '~Kayin State', '~Tanintharyi Region', '~Rakhine'],
    'mm-bagan-inle': ['Mandalay Region', 'Shan State', '~*'],
  },
  LA: {
    'la-north': [
      'Luang Prabang Province', 'Vientiane', 'Loungnamtha', '~Oudomxai', '~Phongsali', '~Bokeo', '~Xiagnabouli',
      '~Houaphan', '~Xiangkhoang', '~Xaisomboun',
    ],
    'la-south': ['Vientiane Prefecture', 'Champasak Province', '~*'],
  },
  MN: {
    'mn-central': ['Ulaanbaatar', 'Central Aimak', 'OEvoerhangay', 'Arkhangai Province', 'Khoevsgoel Province', '~*'],
    'mn-gobi': ['OEmnoegovi', 'Middle Govi', 'East Gobi Aymag', '~Bayankhongor'],
    'mn-west': ['Bayan-OElgii Province', 'Hovd', 'Uvs Province', '~Dzabkhan', '~Govi-Altai Province'],
  },
  // One card for the country, but for part of it.
  PK: { 'pk-north': ['Gilgit-Baltistan', '~*'] },
  ZW: { 'zw-victoria-falls': ['Matabeleland North', '~*'] },
  ZM: { 'zw-victoria-falls': ['Southern Province', '~*'] },
}

/**
 * Places GeoNames files under a country of their own that are on a card with
 * another's: Svalbard is SJ, and its card is the Arctic one with Greenland.
 */
export const EXTRA = { SJ: 'xx-arctic' }

/**
 * Where a card's pin goes on the map when none of its towns is a GeoNames
 * town of 15,000 people: the Antarctic Peninsula, Easter Island.
 */
export const PINS = {
  'cn-sichuan-jiuzhaigou': [33.26, 103.92], // 九寨沟 沟口
  // 木鱼镇, where most stay for 神农架; its biggest town, 十堰, is two hours north.
  'cn-hubei-shennongjia': [31.46, 110.4],
  // 漠河; the prefecture's seat, 加格达奇, is 400 km south and no one goes for it.
  'cn-heilongjiang-north': [52.97, 122.54],
  'cn-fujian-wuyi': [27.76, 118.04], // 武夷山; its 市, 南平, is two hours south
  'cn-jiangxi-wuyuan': [29.25, 117.86], // 婺源, a county of 上饶
  'cn-qinghai-qaidam': [36.79, 99.08], // 茶卡, the card's first stop; 茫崖 would be the far west
  'cn-yunnan-tengchong-nujiang': [25.02, 98.49], // 腾冲
  'cn-tibet-ngari': [30.29, 81.18], // 普兰
  'my-highlands': [4.47, 101.38], // Tanah Rata, Cameron Highlands
  'th-samui-gulf': [9.51, 100.01], // Koh Samui
  'id-lombok-gili': [-8.35, 116.04], // Gili Trawangan
  'lu-luxembourg': [49.61, 6.13], // Luxembourg City
  'es-canary': [28.47, -16.25], // Santa Cruz de Tenerife
  'sc-seychelles': [-4.62, 55.45], // Victoria, Mahé
  'pw-palau': [7.34, 134.48], // Koror
  'vu-vanuatu-cook-islands': [-17.73, 168.32], // Port Vila
  'aq-antarctica': [-64.6, -62.5], // the Antarctic Peninsula, by Paradise Bay
  'cl-easter-island': [-27.15, -109.43], // Hanga Roa
  'ec-galapagos': [-0.74, -90.31], // Puerto Ayora, Santa Cruz
  'xx-arctic': [78.22, 15.65], // Longyearbyen
  // GeoNames calls it New York City, so New York would find Boston, the next town.
  'us-northeast': [40.71, -74.01],
}

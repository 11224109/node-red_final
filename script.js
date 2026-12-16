/* 智慧出門隨身管家 — script.js */

var CWA_API_KEY   = 'CWA-54A9B777-F424-4046-BF99-DBC473918D6D';
var MOENV_API_KEY = '1911cdd6-6252-49b9-a508-2de801230978';

function getTodayDateStr(){
  var d = new Date();
  var y = d.getFullYear();
  var m = (d.getMonth() + 1 < 10 ? '0' : '') + (d.getMonth() + 1);
  var day = (d.getDate() < 10 ? '0' : '') + d.getDate();
  return y + '-' + m + '-' + day;
}
function getNowMinutes(){
  var d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}
function formatLiveDateLine(cityName){
  var d = new Date();
  var week = ['日','一','二','三','四','五','六'][d.getDay()];
  var m = d.getMonth() + 1;
  var day = d.getDate();
  var h = d.getHours();
  var min = (d.getMinutes() < 10 ? '0' : '') + d.getMinutes();
  var sec = (d.getSeconds() < 10 ? '0' : '') + d.getSeconds();
  var period = h < 6 ? '凌晨' : (h < 12 ? '上午' : (h === 12 ? '中午' : (h < 18 ? '下午' : '晚上')));
  var h12 = h % 12 || 12;
  return m + ' 月 ' + day + ' 日星期' + week + ' · ' + period + ' ' + h12 + ':' + min + ':' + sec + ' · ' + cityName;
}
function toOfficialCityName(name){
  return name.replace(/^台/, '臺');
}
function formatDuration(totalMins){
  var mins = Math.max(0, Math.round(totalMins));
  var h = Math.floor(mins / 60);
  var m = mins % 60;
  if (h > 0 && m > 0) return h + ' 小時 ' + m + ' 分鐘';
  if (h > 0) return h + ' 小時';
  return m + ' 分鐘';
}

var ICONS = {
  book:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  briefcase:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>',
  dumbbell:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/></svg>',
  heart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3.4 1-4.5 2.5C10.9 4 9.3 3 7.5 3A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/></svg>',
  suitcase:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="8" width="18" height="13" rx="2"/><path d="M8 8V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v3M3 13h18"/></svg>',
  cross:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M3 12h18"/><circle cx="12" cy="12" r="10"/></svg>',
  cart:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.6"/><circle cx="19" cy="21" r="1.6"/><path d="M2.5 3h2l2.6 12.5a2 2 0 0 0 2 1.5h8.7a2 2 0 0 0 2-1.6L21.5 7H6"/></svg>',
  coffee:'<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z"/><path d="M7 2v2M11 2v2"/></svg>',
  shirt:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.4 5.6 16 3a4 4 0 0 1-8 0L3.6 5.6a2 2 0 0 0-1.3 2.4L4 12l3-1v9h10v-9l3 1 1.7-4a2 2 0 0 0-1.3-2.4z"/></svg>',
  umbrella:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 0 1 9 9H3a9 9 0 0 1 9-9z"/><path d="M12 12v6a3 3 0 0 0 6 0"/></svg>',
  sun:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
  bell:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
  check:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>'
};

var DEFAULT_SCENARIOS = [
  { id:'school', label:'上學', icon:'book', desc:'筆電、課本、學生證一次帶齊',
    dest:'學校教室', arrive:'09:00', travel:38, modeKey:'transit', transitSubId:'mrt', mode:'大眾交通工具',
    summary:'<b>9 點有課</b>，清單都幫你列好了，<b>8:12 前出門</b>最剛好。',
    items:[
      ['手機','出門必備','情境'],['錢包與悠遊卡','搭大眾運輸要用','情境'],['鑰匙','回家開門','情境'],
      ['筆電與充電器','今天有專題討論','情境'],['課本與筆記本','上午兩堂課','情境'],['學生證','進圖書館要刷卡','情境'],
      ['折疊傘','備著，臨時下雨不慌','情境'],['水壺','教室飲水機可裝水','情境']
    ],
    outfit:[
      ['shirt','短袖加薄外套','教室冷氣強，外套隨身帶著。'],
      ['umbrella','折疊傘放書包側袋','拿取方便，臨時下雨不慌。'],
      ['sun','出門前擦防曬','步行到車站約 8 分鐘，出門前先擦好。']
    ],
    timeline:[
      { time:'08:12', endTime:'08:50', title:'出發通勤', note:'', autoRole:'outbound' },
      { time:'09:00', endTime:'12:00', title:'上午課程', note:'' },
      { time:'12:10', endTime:'13:10', title:'午餐時間', note:'' },
      { time:'17:30', endTime:'18:08', title:'放學回家', note:'', autoRole:'inbound' }
    ]
  },
  { id:'work', label:'上班', icon:'briefcase', desc:'識別證、筆電、會議資料',
    dest:'公司辦公室', arrive:'09:30', travel:25, modeKey:'car', transitSubId:'mrt', mode:'開車',
    summary:'<b>10 點有週會</b>，資料記得帶齊，<b>8:55 前出門</b>即可。',
    items:[
      ['手機','出門必備','情境'],['錢包','出門必備','情境'],['鑰匙','回家開門','情境'],
      ['公司識別證','刷卡進辦公室','情境'],['筆電與充電器','週會要簡報','情境'],['會議資料','已印好放桌上','情境'],
      ['折疊傘','備著，臨時下雨不慌','情境'],['耳機','通勤聽 podcast','情境']
    ],
    outfit:[
      ['shirt','襯衫加薄西裝外套','週會需要正式一點，辦公室冷氣偏冷。'],
      ['umbrella','長傘放車上','臨時下雨時比較擋得住。'],
      ['bell','提早 5 分鐘到會議室','先測試投影設備，避免簡報出狀況。']
    ],
    timeline:[
      { time:'08:55', endTime:'09:20', title:'出發前往公司', note:'', autoRole:'outbound' },
      { time:'09:30', endTime:'10:00', title:'抵達公司', note:'' },
      { time:'10:00', endTime:'11:30', title:'部門週會', note:'' },
      { time:'18:00', endTime:'18:25', title:'下班回家', note:'', autoRole:'inbound' }
    ]
  },
  { id:'sport', label:'運動', icon:'dumbbell', desc:'水壺、毛巾、換洗衣物',
    dest:'河濱公園', arrive:'08:30', travel:18, modeKey:'moto', transitSubId:'bus', mode:'騎機車',
    summary:'記得補水和熱身，<b>8:02 前出門</b>剛好。',
    items:[
      ['手機','出門必備','情境'],['鑰匙','回家開門','情境'],['運動水壺','至少帶 700ml','情境'],
      ['毛巾','擦汗用','情境'],['換洗衣物','運動後更換','情境'],['耳機','跑步聽音樂','情境'],
      ['防曬乳','戶外運動記得防曬','情境'],['輕便雨衣','備著，臨時下雨不慌','情境']
    ],
    outfit:[
      ['shirt','透氣短袖加運動褲','選排汗材質，活動起來比較舒服。'],
      ['sun','帽子加防曬','河濱遮蔽少，帽子和防曬都帶著。'],
      ['bell','運動前先熱身 10 分鐘','避免拉傷，結束後記得收操。']
    ],
    timeline:[
      { time:'08:02', endTime:'08:20', title:'出發前往運動', note:'', autoRole:'outbound' },
      { time:'08:30', endTime:'09:30', title:'開始運動', note:'' },
      { time:'09:45', endTime:'10:15', title:'補充水分', note:'' },
      { time:'10:30', endTime:'10:48', title:'運動結束回家', note:'', autoRole:'inbound' }
    ]
  },
  { id:'date', label:'約會', icon:'heart', desc:'穿搭、訂位、提早出門',
    dest:'信義區餐廳', arrive:'12:00', travel:38, modeKey:'transit', transitSubId:'mrt', mode:'大眾交通工具',
    summary:'餐廳已訂位，建議<b>11:12 前出門</b>，提早到不慌張。',
    items:[
      ['手機','出門必備','情境'],['錢包','出門必備','情境'],['鑰匙','回家開門','情境'],
      ['訂位確認訊息','12 點兩位，已截圖','情境'],['行動電源','拍照打卡不怕沒電','情境'],
      ['折疊傘','備著，臨時下雨不慌','情境'],['薄外套','餐廳冷氣強','情境'],['小禮物','放在玄關櫃上','情境']
    ],
    outfit:[
      ['shirt','淺色襯衫加長褲','清爽乾淨，拍照也好看。'],
      ['umbrella','折疊傘放包包','臨時下雨時兩個人共撐剛好。'],
      ['bell','提早 10 分鐘抵達','先到先等，印象加分。']
    ],
    timeline:[
      { time:'11:12', endTime:'11:50', title:'出發前往約會', note:'', autoRole:'outbound' },
      { time:'12:00', endTime:'13:45', title:'午餐約會', note:'' },
      { time:'14:30', endTime:'16:40', title:'看電影', note:'' },
      { time:'17:00', endTime:'17:38', title:'結束返程回家', note:'', autoRole:'inbound' }
    ]
  },
  { id:'travel', label:'旅行', icon:'suitcase', desc:'證件、行李、充電器全檢',
    dest:'台北車站', arrive:'10:20', travel:45, modeKey:'transit', transitSubId:'bus', mode:'大眾交通工具',
    summary:'今天出發去旅行，火車 <b>10:40 開</b>，<b>9:25 前出門</b>最保險。',
    items:[
      ['手機','出門必備','情境'],['錢包與證件','身分證、健保卡','情境'],['鑰匙','確認門窗都鎖好','情境'],
      ['車票','10:40 自強號','情境'],['行李箱','衣物已打包完成','情境'],['充電器與行動電源','兩天一夜夠用','情境'],
      ['折疊傘','備著，臨時下雨不慌','情境'],['盥洗用品','牙刷、保養品分裝','情境'],['常備藥','暈車藥、止痛藥','情境']
    ],
    outfit:[
      ['shirt','好走的鞋加輕便外套','車站到飯店要走一段路。'],
      ['umbrella','傘放行李箱外層','下車遇到雨不用翻箱子。'],
      ['bell','出門前檢查瓦斯與插座','旅行兩天，安全檢查不能省。']
    ],
    timeline:[
      { time:'09:25', endTime:'10:10', title:'出發前往車站', note:'', autoRole:'outbound' },
      { time:'10:20', endTime:'10:35', title:'抵達車站', note:'' },
      { time:'10:40', endTime:'13:05', title:'搭乘火車', note:'' },
      { time:'13:15', endTime:'13:45', title:'飯店放行李', note:'' }
    ]
  },
  { id:'medical', label:'看醫生', icon:'cross', desc:'健保卡、藥單、病歷資料',
    dest:'診所', arrive:'09:00', travel:18, modeKey:'moto', transitSubId:'bus', mode:'騎機車',
    summary:'診所 <b>9 點</b>開始看診，建議提早報到。<b>8:32 前出門</b>，健保卡別忘了。',
    items:[
      ['手機','出門必備','情境'],['錢包','掛號費與藥費','情境'],['鑰匙','回家開門','情境'],
      ['健保卡','看診必備，最重要','情境'],['上次藥單','給醫生參考','情境'],['症狀紀錄','手機備忘錄已寫好','情境'],
      ['口罩','診所人多，保護自己','情境'],['折疊傘','備著，臨時下雨不慌','情境']
    ],
    outfit:[
      ['shirt','寬鬆好穿脫的上衣','量血壓、聽診都方便。'],
      ['umbrella','折疊傘隨身帶','備著，臨時下雨不慌。'],
      ['bell','提早 10 分鐘報到','熱門時段人多，早到早看。']
    ],
    timeline:[
      { time:'08:32', endTime:'08:50', title:'出發前往診所', note:'', autoRole:'outbound' },
      { time:'09:00', endTime:'09:40', title:'診所報到看診', note:'' },
      { time:'09:40', endTime:'09:55', title:'隔壁藥局領藥', note:'' },
      { time:'10:15', endTime:'10:33', title:'看診結束回家', note:'', autoRole:'inbound' }
    ]
  },
  { id:'shopping', label:'購物採買', icon:'cart', desc:'購物清單、環保袋、會員卡',
    dest:'大賣場', arrive:'10:00', travel:25, modeKey:'car', transitSubId:'bus', mode:'開車',
    summary:'購物清單已經列好了，<b>9:25 前出門</b>避開人潮。',
    items:[
      ['手機','出門必備','情境'],['錢包與信用卡','出門必備','情境'],['鑰匙','回家開門','情境'],
      ['購物清單','牛奶、雞蛋、青菜、衛生紙','情境'],['環保袋兩個','買得多才裝得下','情境'],
      ['會員卡','累積點數','情境'],['保冷袋','冷凍食品專用','情境'],['折疊傘','備著，臨時下雨不慌','情境']
    ],
    outfit:[
      ['shirt','輕便休閒服','賣場冷氣強，帶件薄外套。'],
      ['umbrella','傘放車上就好','備著，臨時下雨再拿。'],
      ['bell','先買常溫、最後買冷凍','冷凍食品不會退冰。']
    ],
    timeline:[
      { time:'09:25', endTime:'09:50', title:'出發前往賣場', note:'', autoRole:'outbound' },
      { time:'10:00', endTime:'11:15', title:'賣場採買', note:'' },
      { time:'11:15', endTime:'11:40', title:'結帳返程回家', note:'', autoRole:'inbound' },
      { time:'12:00', endTime:'12:20', title:'到家整理', note:'' }
    ]
  },
  { id:'dinner', label:'朋友聚餐', icon:'coffee', desc:'訂位、禮物、回程交通',
    dest:'中山站餐酒館', arrive:'18:30', travel:38, modeKey:'transit', transitSubId:'mrt', mode:'大眾交通工具',
    summary:'晚上聚餐，<b>17:42 前出門</b>搭大眾運輸最穩。',
    items:[
      ['手機','出門必備','情境'],['錢包','分帳用','情境'],['鑰匙','回家開門','情境'],
      ['訂位資訊','18:30 六位','情境'],['行動電源','拍照、叫車都要電','情境'],
      ['折疊傘','備著，臨時下雨不慌','情境'],['薄外套','晚上和餐廳冷氣都偏涼','情境']
    ],
    outfit:[
      ['shirt','襯衫加薄外套','餐廳冷氣強，帶件薄外套比較舒服。'],
      ['umbrella','折疊傘隨身帶','放包包裡，臨時下雨不慌。'],
      ['bell','搭大眾運輸不要開車','聚餐可能小酌，安全第一。']
    ],
    timeline:[
      { time:'17:42', endTime:'18:20', title:'出發前往聚餐', note:'', autoRole:'outbound' },
      { time:'18:30', endTime:'20:45', title:'朋友聚餐', note:'' },
      { time:'21:00', endTime:'22:15', title:'散步續攤', note:'' },
      { time:'22:30', endTime:'23:08', title:'結束返程回家', note:'', autoRole:'inbound' }
    ]
  }
];

var CITIES = [
  { id:'keelung',        name:'基隆市', lat:25.128, lon:121.742 },
  { id:'taipei',         name:'台北市', lat:25.033, lon:121.565 },
  { id:'new-taipei',     name:'新北市', lat:25.012, lon:121.465 },
  { id:'taoyuan',        name:'桃園市', lat:24.993, lon:121.301 },
  { id:'hsinchu-city',   name:'新竹市', lat:24.814, lon:120.967 },
  { id:'hsinchu-county', name:'新竹縣', lat:24.838, lon:121.018 },
  { id:'miaoli',         name:'苗栗縣', lat:24.560, lon:120.821 },
  { id:'taichung',       name:'台中市', lat:24.137, lon:120.687 },
  { id:'changhua',       name:'彰化縣', lat:24.052, lon:120.516 },
  { id:'nantou',         name:'南投縣', lat:23.961, lon:120.971 },
  { id:'yunlin',         name:'雲林縣', lat:23.709, lon:120.431 },
  { id:'chiayi-city',    name:'嘉義市', lat:23.480, lon:120.449 },
  { id:'chiayi-county',  name:'嘉義縣', lat:23.452, lon:120.255 },
  { id:'tainan',         name:'台南市', lat:22.999, lon:120.227 },
  { id:'kaohsiung',      name:'高雄市', lat:22.627, lon:120.301 },
  { id:'pingtung',       name:'屏東縣', lat:22.551, lon:120.548 },
  { id:'yilan',          name:'宜蘭縣', lat:24.702, lon:121.738 },
  { id:'hualien',        name:'花蓮縣', lat:23.987, lon:121.601 },
  { id:'taitung',        name:'台東縣', lat:22.758, lon:121.144 },
  { id:'penghu',         name:'澎湖縣', lat:23.571, lon:119.579 },
  { id:'kinmen',         name:'金門縣', lat:24.449, lon:118.376 },
  { id:'lienchiang',     name:'連江縣', lat:26.150, lon:119.949 }
];
function lookupCity(id){
  for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i];
  return null;
}
function currentCity(){ return lookupCity(state.locationId) || CITIES[1]; }

var DEFAULT_SAVED_PLACES = [
  { id:'p-taipei-sta', name:'🚉 台北車站', label:'台北車站', lat:25.0478, lon:121.5170 },
  { id:'p-101',        name:'🏢 台北101',  label:'台北101',  lat:25.0339, lon:121.5645 },
  { id:'p-ntu',        name:'🏫 臺灣大學', label:'臺灣大學', lat:25.0173, lon:121.5398 },
  { id:'p-taichung',   name:'🚉 台中車站', label:'台中車站', lat:24.1368, lon:120.6850 }
];

var STORAGE_KEY = 'goout-assistant.schedule.v7';

function seedSchedule(scn){
  return (scn.timeline || []).map(function(t, idx){
    if (Array.isArray(t)){
      return {
        id:'seed-' + scn.id + '-' + idx,
        time:t[0],
        endTime:t[1] || '',
        title:t[2],
        note:'',
        autoRole: idx === 0 ? 'outbound' : ''
      };
    }
    return {
      id:'seed-' + scn.id + '-' + idx,
      time:t.time,
      endTime:t.endTime || '',
      title:t.title,
      note:t.note || '',
      autoRole:t.autoRole || ''
    };
  });
}
function seedAllSchedules(scnList){
  var all = {};
  scnList.forEach(function(s){ all[s.id] = seedSchedule(s); });
  return all;
}
function loadStored(){
  try {
    var raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    var data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return null;

    var customScenarios = Array.isArray(data.customScenarios) ? data.customScenarios.filter(function(c){
      return c && typeof c.id === 'string' && typeof c.label === 'string' && c.label.trim();
    }) : [];
    var allScns = DEFAULT_SCENARIOS.concat(customScenarios);

    var schedules = seedAllSchedules(allScns);
    if (data.schedules && typeof data.schedules === 'object'){
      allScns.forEach(function(s){
        if (Array.isArray(data.schedules[s.id])){
          schedules[s.id] = data.schedules[s.id].filter(function(e){
            return e && typeof e.time === 'string' && /^\d{1,2}:\d{2}$/.test(e.time) &&
                   typeof e.title === 'string' && e.title.trim();
          }).map(function(e, idx){
            return {
              id: typeof e.id === 'string' && e.id ? e.id : 'restored-' + s.id + '-' + idx,
              time: e.time,
              endTime: (typeof e.endTime === 'string' && /^\d{1,2}:\d{2}$/.test(e.endTime)) ? e.endTime : '',
              title: e.title,
              note: typeof e.note === 'string' ? e.note : '',
              autoRole: typeof e.autoRole === 'string' ? e.autoRole : ''
            };
          });
        }
      });
    }
    return {
      customScenarios: customScenarios,
      schedules: schedules,
      checklists: (data.checklists && typeof data.checklists === 'object') ? data.checklists : {},
      calendarPlans: (data.calendarPlans && typeof data.calendarPlans === 'object') ? data.calendarPlans : {},
      appliedCalDate: typeof data.appliedCalDate === 'string' ? data.appliedCalDate : '',
      scenarioId: data.scenarioId,
      locationId: data.locationId,
      savedPlaces: Array.isArray(data.savedPlaces) ? data.savedPlaces : null,
      butlerPos: (data.butlerPos && typeof data.butlerPos.left === 'number' && typeof data.butlerPos.top === 'number') ? data.butlerPos : null
    };
  } catch (err) {
    return null;
  }
}

var stored = loadStored();
var nowObj = new Date();
var state = {
  activeTab: 'today',
  customScenarios: stored ? stored.customScenarios : [],
  scn: DEFAULT_SCENARIOS[0],
  items: [],
  checklists: stored ? stored.checklists : {},
  schedules: stored ? stored.schedules : seedAllSchedules(DEFAULT_SCENARIOS),
  calendarPlans: stored ? stored.calendarPlans : {},
  appliedCalDate: stored ? stored.appliedCalDate : '',
  calYear: nowObj.getFullYear(),
  calMonth: nowObj.getMonth(),
  calSelectedDate: getTodayDateStr(),
  calDraftEvents: [],
  calDraftOriginCoords: null,
  calDraftDestCoords: null,
  savedPlaces: (stored && stored.savedPlaces) ? stored.savedPlaces : DEFAULT_SAVED_PLACES.slice(),
  butlerPos: stored ? stored.butlerPos : null,
  editingId: null,
  locationId: (stored && lookupCity(stored.locationId)) ? stored.locationId : 'taipei',
  restoredLocation: !!(stored && lookupCity(stored.locationId)),
  weather: null,
  hourlyWx: null,
  hourlyAq: null,
  airLive: null,
  airAqi: 82,
  isAirPreview: false,
  selectedModeKey: 'transit',
  selectedTransitId: 'mrt',
  routeCalc: null,
  originCoords: null,
  destCoords: null,
  mapClickTarget: 'origin',
  previewPlace: null
};

function allScenarios(){
  return DEFAULT_SCENARIOS.concat(state.customScenarios);
}
function findScenarioById(id){
  var list = allScenarios();
  for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
  return null;
}
if (stored && stored.scenarioId){
  var found0 = findScenarioById(stored.scenarioId);
  if (found0) state.scn = found0;
}

function saveStored(){
  try {
    state.checklists[state.scn.id] = state.items;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
      customScenarios: state.customScenarios,
      schedules: state.schedules,
      checklists: state.checklists,
      calendarPlans: state.calendarPlans,
      appliedCalDate: state.appliedCalDate,
      scenarioId: state.scn.id,
      locationId: state.locationId,
      savedPlaces: state.savedPlaces,
      butlerPos: state.butlerPos
    }));
    return true;
  } catch (err) {
    return false;
  }
}
function currentSchedule(){
  if (!Array.isArray(state.schedules[state.scn.id])){
    state.schedules[state.scn.id] = seedSchedule(state.scn);
  }
  return state.schedules[state.scn.id];
}
function sortSchedule(list){
  list.sort(function(a, b){ return parseTime(a.time) - parseTime(b.time); });
}
function escapeHtml(s){
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
}

function $(id){ return document.getElementById(id); }
function setText(id, val){ var el = $(id); if (el) el.textContent = val; }
function setHtml(id, val){ var el = $(id); if (el) el.innerHTML = val; }
function fmt(mins){
  mins = ((mins % 1440) + 1440) % 1440;
  var h = Math.floor(mins/60), m = mins % 60;
  return h + ':' + (m < 10 ? '0' : '') + m;
}
function fmtPad(mins){
  mins = ((mins % 1440) + 1440) % 1440;
  var h = Math.floor(mins/60), m = mins % 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
}
function parseTime(s){ var p = s.split(':'); return (+p[0])*60 + (+p[1]); }

var toastTimer;
function toast(msg){
  var t = $('toast'); if (!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove('show'); }, 3400);
}

/* ---------- 同步更新今日行程中的交通方式與時間 ---------- */
function getEffectiveModeLabel(){
  var mObj = getModeObj(state.selectedModeKey);
  if (state.selectedModeKey === 'transit'){
    var subName = getSelectedTransitOption().label.replace(/^[^\u4e00-\u9fa5A-Za-z0-9]+\s*/, '');
    return '大眾交通工具（' + subName + '）';
  }
  return mObj.label;
}

function syncCommuteTimelineEntries(departMins, travelMins, bufferMins, modeLabel, destName){
  var list = currentSchedule();
  if (!Array.isArray(list) || !list.length) return;
  var changed = false;

  for (var i = 0; i < list.length; i++){
    var item = list[i];
    if (item.autoRole === 'outbound'){
      item.time = fmtPad(departMins);
      item.endTime = fmtPad(departMins + travelMins);
      item.note = modeLabel + '，車程約 ' + formatDuration(travelMins) +
        (bufferMins > 0 ? ('（含緩衝 ' + formatDuration(bufferMins) + '）') : '') +
        (destName ? (' · 前往' + destName) : '');
      changed = true;
    } else if (item.autoRole === 'inbound'){
      var startM = parseTime(item.time);
      item.endTime = fmtPad(startM + travelMins);
      item.note = modeLabel + '，車程約 ' + formatDuration(travelMins);
      changed = true;
    }
  }

  if (changed){
    sortSchedule(list);
    renderTimeline();
  }
}

/* ---------- 分頁式畫面切換 ---------- */
function switchTab(tabName){
  var validTabs = ['today','air','checklist','scenarios','planner','calendar'];
  if (validTabs.indexOf(tabName) < 0) tabName = 'today';
  state.activeTab = tabName;

  var navBtns = document.querySelectorAll('.nav-tab');
  for (var i = 0; i < navBtns.length; i++){
    var isMatch = navBtns[i].getAttribute('data-tab') === tabName;
    navBtns[i].classList.toggle('active', isMatch);
    navBtns[i].setAttribute('aria-selected', isMatch ? 'true' : 'false');
  }

  for (var j = 0; j < validTabs.length; j++){
    var panel = $('view-' + validTabs[j]);
    if (panel){
      var show = validTabs[j] === tabName;
      panel.hidden = !show;
      panel.classList.toggle('active', show);
    }
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (tabName === 'planner' && routeMap){
    setTimeout(function(){ routeMap.invalidateSize(); }, 80);
  }
  if (tabName === 'calendar'){
    renderCalendarGrid();
    loadCalendarDateForm(state.calSelectedDate);
  }
}

document.addEventListener('click', function(e){
  var trigger = e.target.closest('[data-tab]');
  if (trigger){
    switchTab(trigger.getAttribute('data-tab'));
  }
});

/* ---------- 全站常駐：可拖曳移動的動態小管家 ---------- */
function positionButlerDrawer(){
  var widget = $('butlerWidget');
  var drawer = $('butlerDrawer');
  if (!widget || !drawer || drawer.hidden) return;

  var rect = widget.getBoundingClientRect();
  var dw = Math.min(window.innerWidth * 0.92, 390);
  var dh = drawer.offsetHeight || 420;

  var left = rect.right - dw;
  if (left < 12) left = 12;
  if (left + dw > window.innerWidth - 12) left = window.innerWidth - dw - 12;

  var top = rect.top - dh - 12;
  if (top < 12){
    top = rect.bottom + 12;
    if (top + dh > window.innerHeight - 12){
      top = Math.max(12, window.innerHeight - dh - 12);
    }
  }

  drawer.style.left = Math.round(left) + 'px';
  drawer.style.top = Math.round(top) + 'px';
  drawer.style.right = 'auto';
  drawer.style.bottom = 'auto';
}

function toggleButlerDrawer(forceOpen){
  var drawer = $('butlerDrawer');
  var btn = $('butlerToggleBtn');
  if (!drawer || !btn) return;
  var nextOpen = typeof forceOpen === 'boolean' ? forceOpen : drawer.hidden;
  drawer.hidden = !nextOpen;
  btn.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
  if (nextOpen){
    positionButlerDrawer();
    var box = $('chatEl');
    if (box) box.scrollTop = box.scrollHeight;
    setTimeout(function(){
      if ($('chatInput')) $('chatInput').focus();
    }, 100);
  }
}

function initDraggableButler(){
  var widget = $('butlerWidget');
  var btn = $('butlerToggleBtn');
  var closeBtn = $('butlerCloseBtn');
  if (!widget || !btn) return;

  if (state.butlerPos){
    var maxL = Math.max(10, window.innerWidth - 82);
    var maxT = Math.max(10, window.innerHeight - 86);
    var clampedL = Math.min(Math.max(10, state.butlerPos.left), maxL);
    var clampedT = Math.min(Math.max(10, state.butlerPos.top), maxT);
    widget.style.left = clampedL + 'px';
    widget.style.top = clampedT + 'px';
    widget.style.right = 'auto';
    widget.style.bottom = 'auto';
  }

  var isDragging = false;
  var hasMoved = false;
  var startX = 0, startY = 0, origLeft = 0, origTop = 0;

  btn.addEventListener('pointerdown', function(e){
    if (e.button !== undefined && e.button !== 0) return;
    isDragging = true;
    hasMoved = false;
    var rect = widget.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    widget.classList.add('dragging');
    if (btn.setPointerCapture) btn.setPointerCapture(e.pointerId);
  });

  window.addEventListener('pointermove', function(e){
    if (!isDragging) return;
    var dx = e.clientX - startX;
    var dy = e.clientY - startY;
    if (Math.abs(dx) > 5 || Math.abs(dy) > 5){
      hasMoved = true;
    }
    if (!hasMoved) return;

    var maxL = Math.max(8, window.innerWidth - widget.offsetWidth - 8);
    var maxT = Math.max(8, window.innerHeight - widget.offsetHeight - 8);
    var nextL = Math.min(Math.max(8, origLeft + dx), maxL);
    var nextT = Math.min(Math.max(8, origTop + dy), maxT);

    widget.style.left = Math.round(nextL) + 'px';
    widget.style.top = Math.round(nextT) + 'px';
    widget.style.right = 'auto';
    widget.style.bottom = 'auto';
    positionButlerDrawer();
  });

  window.addEventListener('pointerup', function(e){
    if (!isDragging) return;
    isDragging = false;
    widget.classList.remove('dragging');
    if (btn.releasePointerCapture && e.pointerId !== undefined){
      try { btn.releasePointerCapture(e.pointerId); } catch (err){}
    }
    if (hasMoved){
      var rect = widget.getBoundingClientRect();
      state.butlerPos = { left: Math.round(rect.left), top: Math.round(rect.top) };
      saveStored();
    } else {
      toggleButlerDrawer();
    }
  });

  if (closeBtn){
    closeBtn.addEventListener('click', function(){
      toggleButlerDrawer(false);
    });
  }

  window.addEventListener('resize', function(){
    if (state.butlerPos){
      var maxL = Math.max(8, window.innerWidth - widget.offsetWidth - 8);
      var maxT = Math.max(8, window.innerHeight - widget.offsetHeight - 8);
      var clampedL = Math.min(Math.max(8, state.butlerPos.left), maxL);
      var clampedT = Math.min(Math.max(8, state.butlerPos.top), maxT);
      widget.style.left = clampedL + 'px';
      widget.style.top = clampedT + 'px';
    }
    positionButlerDrawer();
  });
}

/* ---------- 行事曆提前預約功能 ---------- */
function applyCalendarPlanForDate(dateStr, isAutoOnLoad){
  var plan = state.calendarPlans[dateStr];
  if (!plan) return false;
  var scn = findScenarioById(plan.scenarioId) || DEFAULT_SCENARIOS[0];
  selectScenario(scn, false);

  if (plan.modeKey && getModeObj(plan.modeKey)){
    state.selectedModeKey = plan.modeKey;
    renderModeGrid();
    renderTransitOptions();
  }

  if (plan.origin && plan.origin.trim()){
    if (plan.originCoords){
      setOriginPoint(plan.originCoords.lat, plan.originCoords.lon, plan.origin.trim());
    } else if ($('originInput')){
      $('originInput').value = plan.origin.trim();
    }
  }

  if (plan.dest && plan.dest.trim()){
    setText('statDest', plan.dest.trim());
    if (plan.destCoords){
      setDestPoint(plan.destCoords.lat, plan.destCoords.lon, plan.dest.trim());
    } else if ($('destInput')){
      $('destInput').value = plan.dest.trim();
    }
  }

  if (plan.arrive && /^\d{1,2}:\d{2}$/.test(plan.arrive)){
    setText('statArrive', plan.arrive);
    if ($('arriveInput')) $('arriveInput').value = plan.arrive;
  }

  if (Array.isArray(plan.events) && plan.events.length > 0){
    var sched = currentSchedule();
    plan.events.forEach(function(ev){
      var exists = sched.some(function(s){ return s.time === ev.time && s.title === ev.title; });
      if (!exists){
        sched.push({
          id: 'cal-' + dateStr + '-' + Date.now() + '-' + Math.floor(Math.random()*1000),
          time: ev.time,
          endTime: '',
          title: ev.title,
          note: '',
          autoRole: ''
        });
      }
    });
    sortSchedule(sched);
    renderTimeline();
  }

  if (plan.originCoords && plan.destCoords){
    computeRouteFromCoords(plan.originCoords, plan.destCoords);
  } else if (plan.origin && plan.origin.trim() && plan.dest && plan.dest.trim()){
    searchAndCalculateRoute();
  } else {
    updateCalc();
  }

  if (isAutoOnLoad){
    state.appliedCalDate = dateStr;
  }
  saveStored();
  return true;
}

function renderCalendarScenarioOptions(){
  var sel = $('calScenarioSelect');
  if (!sel) return;
  var currentVal = sel.value;
  sel.innerHTML = allScenarios().map(function(s){
    return '<option value="' + escapeHtml(s.id) + '">' + escapeHtml(s.label) + '</option>';
  }).join('');
  if (currentVal && findScenarioById(currentVal)){
    sel.value = currentVal;
  }
}

function renderCalendarGrid(){
  var grid = $('calDaysGrid');
  if (!grid) return;
  var y = state.calYear;
  var m = state.calMonth;
  setText('calMonthTitle', y + ' 年 ' + (m + 1) + ' 月');

  var firstDay = new Date(y, m, 1).getDay();
  var daysInMonth = new Date(y, m + 1, 0).getDate();
  var todayStr = getTodayDateStr();

  var cells = [];
  for (var b = 0; b < firstDay; b++){
    cells.push('<div class="cal-day empty"></div>');
  }
  for (var d = 1; d <= daysInMonth; d++){
    var mStr = (m + 1 < 10 ? '0' : '') + (m + 1);
    var dStr = (d < 10 ? '0' : '') + d;
    var fullDate = y + '-' + mStr + '-' + dStr;
    var plan = state.calendarPlans[fullDate];
    var scnObj = plan ? findScenarioById(plan.scenarioId) : null;

    var cls = 'cal-day';
    if (fullDate === todayStr) cls += ' is-today';
    if (plan) cls += ' has-plan';
    if (fullDate === state.calSelectedDate) cls += ' selected';

    cells.push(
      '<button type="button" class="' + cls + '" data-cal-date="' + fullDate + '">' +
        '<span class="day-num">' + d + '</span>' +
        (scnObj ? '<span class="cal-plan-tag">' + escapeHtml(scnObj.label) + '</span>' : '') +
      '</button>'
    );
  }
  grid.innerHTML = cells.join('');

  var dayBtns = grid.querySelectorAll('[data-cal-date]');
  for (var i = 0; i < dayBtns.length; i++){
    dayBtns[i].addEventListener('click', function(){
      state.calSelectedDate = this.getAttribute('data-cal-date');
      renderCalendarGrid();
      loadCalendarDateForm(state.calSelectedDate);
    });
  }
}

function renderCalDraftEvents(){
  var listEl = $('calEventList');
  if (!listEl) return;
  if (!state.calDraftEvents.length){
    listEl.innerHTML = '<li style="justify-content:center;color:var(--muted);font-size:12.5px;">尚未新增額外行程（可下方輸入時間與名稱加入）</li>';
    return;
  }
  state.calDraftEvents.sort(function(a, b){ return parseTime(a.time) - parseTime(b.time); });
  listEl.innerHTML = state.calDraftEvents.map(function(ev, idx){
    return '<li>' +
      '<span><b>' + escapeHtml(ev.time) + '</b>' + escapeHtml(ev.title) + '</span>' +
      '<button type="button" data-del-cal-ev="' + idx + '">刪除</button>' +
    '</li>';
  }).join('');

  var delBtns = listEl.querySelectorAll('[data-del-cal-ev]');
  for (var i = 0; i < delBtns.length; i++){
    delBtns[i].addEventListener('click', function(){
      state.calDraftEvents.splice(+this.getAttribute('data-del-cal-ev'), 1);
      renderCalDraftEvents();
    });
  }
}

function loadCalendarDateForm(dateStr){
  renderCalendarScenarioOptions();
  var todayStr = getTodayDateStr();
  setText('calSelectedDateTitle', dateStr + ' 預約設定');
  setText('calDateBadge', dateStr === todayStr ? '今天' : (dateStr > todayStr ? '未來預約' : '過去日期'));

  var plan = state.calendarPlans[dateStr];
  if (plan){
    $('calScenarioSelect').value = findScenarioById(plan.scenarioId) ? plan.scenarioId : state.scn.id;
    if ($('calModeSelect')) $('calModeSelect').value = plan.modeKey || state.scn.modeKey || 'transit';
    $('calArriveInput').value = plan.arrive || '';
    if ($('calOriginInput')) $('calOriginInput').value = plan.origin || '';
    $('calDestInput').value = plan.dest || '';
    state.calDraftOriginCoords = plan.originCoords || null;
    state.calDraftDestCoords = plan.destCoords || null;
    state.calDraftEvents = Array.isArray(plan.events) ? plan.events.map(function(e){ return { time:e.time, title:e.title }; }) : [];
    if ($('calDeletePlanBtn')) $('calDeletePlanBtn').hidden = false;
  } else {
    $('calScenarioSelect').value = state.scn.id;
    if ($('calModeSelect')) $('calModeSelect').value = state.scn.modeKey || 'transit';
    $('calArriveInput').value = '';
    if ($('calOriginInput')) $('calOriginInput').value = '';
    $('calDestInput').value = '';
    state.calDraftOriginCoords = null;
    state.calDraftDestCoords = null;
    state.calDraftEvents = [];
    if ($('calDeletePlanBtn')) $('calDeletePlanBtn').hidden = true;
  }
  renderCalDraftEvents();
}

if ($('calScenarioSelect')){
  $('calScenarioSelect').addEventListener('change', function(){
    var scn = findScenarioById(this.value);
    if (scn && $('calModeSelect') && !state.calendarPlans[state.calSelectedDate]){
      $('calModeSelect').value = scn.modeKey || 'transit';
    }
  });
}

if ($('calOriginGpsBtn')){
  $('calOriginGpsBtn').addEventListener('click', function(){
    if (!navigator.geolocation){
      toast('瀏覽器不支援定位，請直接輸入出發地。');
      return;
    }
    var btn = this;
    btn.disabled = true;
    btn.textContent = '定位中…';
    navigator.geolocation.getCurrentPosition(function(pos){
      btn.disabled = false;
      btn.textContent = '目前位置';
      var lat = +pos.coords.latitude.toFixed(5);
      var lon = +pos.coords.longitude.toFixed(5);
      var label = '目前 GPS 位置 (' + lat + ', ' + lon + ')';
      state.calDraftOriginCoords = { lat:lat, lon:lon, label:label };
      if ($('calOriginInput')) $('calOriginInput').value = label;
      reverseGeocodeLabel(lat, lon, function(name){
        if (name && $('calOriginInput')){
          $('calOriginInput').value = name;
          if (state.calDraftOriginCoords) state.calDraftOriginCoords.label = name;
        }
      });
      toast('已用 GPS 定位設定此日預約的出發地！');
    }, function(){
      btn.disabled = false;
      btn.textContent = '目前位置';
      toast('無法取得目前位置，請確認瀏覽器定位權限或直接輸入地點。');
    }, { timeout:8000 });
  });
}

if ($('calPrevMonthBtn')){
  $('calPrevMonthBtn').addEventListener('click', function(){
    state.calMonth--;
    if (state.calMonth < 0){ state.calMonth = 11; state.calYear--; }
    renderCalendarGrid();
  });
}
if ($('calNextMonthBtn')){
  $('calNextMonthBtn').addEventListener('click', function(){
    state.calMonth++;
    if (state.calMonth > 11){ state.calMonth = 0; state.calYear++; }
    renderCalendarGrid();
  });
}
if ($('calJumpTodayBtn')){
  $('calJumpTodayBtn').addEventListener('click', function(){
    var d = new Date();
    state.calYear = d.getFullYear();
    state.calMonth = d.getMonth();
    state.calSelectedDate = getTodayDateStr();
    renderCalendarGrid();
    loadCalendarDateForm(state.calSelectedDate);
  });
}
if ($('calAddEvBtn')){
  $('calAddEvBtn').addEventListener('click', function(){
    var t = $('calNewEvTime').value;
    var title = $('calNewEvTitle').value.trim();
    if (!t || !title){
      toast('請先選擇行程時間並輸入行程名稱。');
      return;
    }
    state.calDraftEvents.push({ time:t, title:title });
    $('calNewEvTime').value = '';
    $('calNewEvTitle').value = '';
    renderCalDraftEvents();
  });
}
if ($('calPlanForm')){
  $('calPlanForm').addEventListener('submit', function(e){
    e.preventDefault();
    var dateStr = state.calSelectedDate;
    var scnId = $('calScenarioSelect').value;
    var modeKey = $('calModeSelect') ? $('calModeSelect').value : 'transit';
    var arrive = $('calArriveInput').value;
    var origin = $('calOriginInput') ? $('calOriginInput').value.trim() : '';
    var dest = $('calDestInput').value.trim();

    var originCoords = (state.calDraftOriginCoords && state.calDraftOriginCoords.label === origin) ? state.calDraftOriginCoords : null;
    var destCoords = (state.calDraftDestCoords && state.calDraftDestCoords.label === dest) ? state.calDraftDestCoords : null;

    state.calendarPlans[dateStr] = {
      scenarioId: scnId,
      modeKey: modeKey,
      arrive: arrive,
      origin: origin,
      originCoords: originCoords,
      dest: dest,
      destCoords: destCoords,
      events: state.calDraftEvents.slice()
    };

    if (dateStr === getTodayDateStr()){
      applyCalendarPlanForDate(dateStr, false);
    } else {
      saveStored();
    }

    renderCalendarGrid();
    loadCalendarDateForm(dateStr);
    var scnObj = findScenarioById(scnId);
    toast('已預約 ' + dateStr + ' 為「' + (scnObj ? scnObj.label : '指定') + '」（' + getModeObj(modeKey).label + '），當天打開網頁會自動套用！');
  });
}
if ($('calApplyNowBtn')){
  $('calApplyNowBtn').addEventListener('click', function(){
    var scnId = $('calScenarioSelect').value;
    var modeKey = $('calModeSelect') ? $('calModeSelect').value : 'transit';
    var arrive = $('calArriveInput').value;
    var origin = $('calOriginInput') ? $('calOriginInput').value.trim() : '';
    var dest = $('calDestInput').value.trim();
    var tempKey = state.calSelectedDate;

    var originCoords = (state.calDraftOriginCoords && state.calDraftOriginCoords.label === origin) ? state.calDraftOriginCoords : null;
    var destCoords = (state.calDraftDestCoords && state.calDraftDestCoords.label === dest) ? state.calDraftDestCoords : null;

    state.calendarPlans[tempKey] = {
      scenarioId: scnId,
      modeKey: modeKey,
      arrive: arrive,
      origin: origin,
      originCoords: originCoords,
      dest: dest,
      destCoords: destCoords,
      events: state.calDraftEvents.slice()
    };
    applyCalendarPlanForDate(tempKey, false);
    renderCalendarGrid();
    switchTab('today');
    toast('已立即將 ' + tempKey + ' 的預約設定套用至今日畫面！');
  });
}
if ($('calDeletePlanBtn')){
  $('calDeletePlanBtn').addEventListener('click', function(){
    var dateStr = state.calSelectedDate;
    delete state.calendarPlans[dateStr];
    saveStored();
    renderCalendarGrid();
    loadCalendarDateForm(dateStr);
    toast('已清除 ' + dateStr + ' 的行事曆預約。');
  });
}

/* ---------- 像 Google Maps 一樣的地圖搜尋直接跳轉 (flyTo) ---------- */
var routeMap = null;
var originMarker = null;
var destMarker = null;
var previewMarker = null;
var routeLine = null;

function makePinIcon(colorHex, text){
  if (typeof L === 'undefined') return null;
  return L.divIcon({
    className: '',
    html: '<div style="background:' + colorHex + ';color:#fff;font-weight:900;font-size:12px;' +
          'padding:4px 9px;border-radius:999px;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,.35);white-space:nowrap;">' +
          text + '</div>',
    iconSize: [52, 26],
    iconAnchor: [26, 13]
  });
}

function flyToPlaceOnMap(lat, lon, title, subText){
  state.previewPlace = { lat:lat, lon:lon, label:title, sub:subText || '' };
  setText('mpcTitle', title);
  setText('mpcSub', subText || ('座標 ' + lat + ', ' + lon));
  if ($('mapPlaceCard')) $('mapPlaceCard').hidden = false;

  if (routeMap && typeof L !== 'undefined'){
    if (previewMarker) routeMap.removeLayer(previewMarker);
    previewMarker = L.marker([lat, lon], { icon: makePinIcon('#3d7ea6', '📍 ' + title) }).addTo(routeMap);
    routeMap.flyTo([lat, lon], 15, { duration: 0.9 });
  }
}

function queryMapPlaces(rawQuery, cb){
  var q = rawQuery.trim();
  if (!q) return;
  var url = 'https://nominatim.openstreetmap.org/search?format=json&limit=5&addressdetails=1&countrycodes=tw&accept-language=zh-TW&q=' + encodeURIComponent(q);
  fetch(url).then(function(r){ return r.json(); }).then(function(results){
    cb(Array.isArray(results) ? results : []);
  }).catch(function(){
    cb([]);
  });
}

if ($('mapQuickSearchForm')){
  $('mapQuickSearchForm').addEventListener('submit', function(e){
    e.preventDefault();
    var q = $('mapQuickSearchInput').value.trim();
    if (!q){
      toast('請輸入想搜尋的地點名稱或地址。');
      return;
    }
    var btn = $('mapQuickSearchBtn');
    btn.disabled = true;
    btn.textContent = '搜尋中…';
    if ($('mapQuickAcList')) $('mapQuickAcList').hidden = true;

    queryMapPlaces(q, function(results){
      btn.disabled = false;
      btn.textContent = '搜尋地圖';
      if (!results.length){
        toast('地圖找不到「' + q + '」，試試加上縣市或更完整的地標名稱。');
        return;
      }
      var top = results[0];
      var title = top.name || top.display_name.split(',')[0];
      var sub = top.display_name.split(',').slice(1, 4).join(' ');
      flyToPlaceOnMap(+(+top.lat).toFixed(5), +(+top.lon).toFixed(5), title, sub);
    });
  });
}

if ($('mpcSetOriginBtn')){
  $('mpcSetOriginBtn').addEventListener('click', function(){
    if (!state.previewPlace) return;
    var p = state.previewPlace;
    setOriginPoint(p.lat, p.lon, p.label);
    if (previewMarker && routeMap){ routeMap.removeLayer(previewMarker); previewMarker = null; }
    if ($('mapPlaceCard')) $('mapPlaceCard').hidden = true;
    state.mapClickTarget = 'dest';
    updateMapPinModeUI();
    if (state.originCoords && state.destCoords){
      computeRouteFromCoords(state.originCoords, state.destCoords);
    } else {
      toast('已設為出發地：「' + p.label + '」，請再搜尋或點選目的地。');
    }
  });
}

if ($('mpcSetDestBtn')){
  $('mpcSetDestBtn').addEventListener('click', function(){
    if (!state.previewPlace) return;
    var p = state.previewPlace;
    setDestPoint(p.lat, p.lon, p.label);
    if (previewMarker && routeMap){ routeMap.removeLayer(previewMarker); previewMarker = null; }
    if ($('mapPlaceCard')) $('mapPlaceCard').hidden = true;
    if (state.originCoords && state.destCoords){
      computeRouteFromCoords(state.originCoords, state.destCoords);
    } else {
      updateCalc();
      toast('已設為目的地：「' + p.label + '」，請再設定出發地即可規劃路線。');
    }
  });
}

function renderSavedPlaces(){
  var wrap = $('savedPlacesChips');
  if (!wrap) return;
  wrap.innerHTML = state.savedPlaces.map(function(p, idx){
    return '<span class="place-chip">' +
      '<button type="button" data-apply-place="' + idx + '" style="border:none;background:none;padding:0;font-weight:700;">' +
        escapeHtml(p.name) +
      '</button>' +
      '<button type="button" class="del-place" data-del-place="' + idx + '" title="移除此常用地點" aria-label="移除 ' + escapeHtml(p.name) + '">✕</button>' +
    '</span>';
  }).join('');

  var applyBtns = wrap.querySelectorAll('[data-apply-place]');
  for (var i = 0; i < applyBtns.length; i++){
    applyBtns[i].addEventListener('click', function(){
      var p = state.savedPlaces[+this.getAttribute('data-apply-place')];
      if (!p) return;
      if (state.mapClickTarget === 'origin'){
        setOriginPoint(p.lat, p.lon, p.label);
        state.mapClickTarget = 'dest';
        updateMapPinModeUI();
        toast('已將出發地設為「' + p.label + '」，再選一個目的地即可規劃路線。');
      } else {
        setDestPoint(p.lat, p.lon, p.label);
        toast('已將目的地設為「' + p.label + '」。');
      }
      if (routeMap) routeMap.flyTo([p.lat, p.lon], 14, { duration: 0.8 });
      if (state.originCoords && state.destCoords){
        computeRouteFromCoords(state.originCoords, state.destCoords);
      }
    });
  }

  var delBtns = wrap.querySelectorAll('[data-del-place]');
  for (var j = 0; j < delBtns.length; j++){
    delBtns[j].addEventListener('click', function(){
      var idx = +this.getAttribute('data-del-place');
      var removed = state.savedPlaces.splice(idx, 1)[0];
      saveStored();
      renderSavedPlaces();
      if (removed) toast('已移除常用地點「' + removed.name + '」。');
    });
  }
}

if ($('saveCurrentPlaceBtn')){
  $('saveCurrentPlaceBtn').addEventListener('click', function(){
    var target = state.previewPlace || state.destCoords || state.originCoords;
    var inputVal = ($('destInput').value.trim() || $('originInput').value.trim());
    if (!target && !inputVal){
      toast('請先搜尋地圖或點選一個地點，再按儲存。');
      return;
    }
    var doSave = function(pt){
      var exists = state.savedPlaces.some(function(p){ return p.label === pt.label; });
      if (exists){
        toast('「' + pt.label + '」已經在常用地點清單裡了。');
        return;
      }
      state.savedPlaces.push({
        id: 'place-' + Date.now(),
        name: '📍 ' + pt.label,
        label: pt.label,
        lat: pt.lat,
        lon: pt.lon
      });
      saveStored();
      renderSavedPlaces();
      toast('已將「' + pt.label + '」加入常用地點！');
    };

    if (target){
      doSave(target);
    } else {
      geocodePlace(inputVal).then(doSave).catch(function(){
        toast('找不到該地點座標，請先按「規劃路線」確認地點後再儲存。');
      });
    }
  });
}

function setupAutocomplete(inputId, listId, modeType){
  var input = $(inputId);
  var listEl = $(listId);
  if (!input || !listEl) return;
  var debounceTimer = null;

  input.addEventListener('input', function(){
    var q = input.value.trim();
    clearTimeout(debounceTimer);
    if (q.length < 2){
      listEl.hidden = true;
      return;
    }
    debounceTimer = setTimeout(function(){
      queryMapPlaces(q, function(results){
        if (!results.length){
          listEl.hidden = true;
          return;
        }
        listEl.innerHTML = results.map(function(item, idx){
          var title = item.name || item.display_name.split(',')[0];
          var addr = item.display_name.split(',').slice(1, 4).join(' ');
          return '<li><button type="button" data-ac-idx="' + idx + '">' +
            '<b>' + escapeHtml(title) + '</b>' +
            '<span>' + escapeHtml(addr) + '</span>' +
          '</button></li>';
        }).join('');
        listEl.hidden = false;

        var btns = listEl.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++){
          btns[i].addEventListener('click', function(){
            var chosen = results[+this.getAttribute('data-ac-idx')];
            var shortLabel = chosen.name || chosen.display_name.split(',')[0];
            var subAddr = chosen.display_name.split(',').slice(1, 4).join(' ');
            var lat = +(+chosen.lat).toFixed(5);
            var lon = +(+chosen.lon).toFixed(5);
            listEl.hidden = true;

            if (modeType === 'map'){
              input.value = shortLabel;
              flyToPlaceOnMap(lat, lon, shortLabel, subAddr);
              return;
            }
            if (modeType === 'cal-origin'){
              input.value = shortLabel;
              state.calDraftOriginCoords = { lat:lat, lon:lon, label:shortLabel };
              return;
            }
            if (modeType === 'cal-dest'){
              input.value = shortLabel;
              state.calDraftDestCoords = { lat:lat, lon:lon, label:shortLabel };
              return;
            }
            if (modeType === 'origin'){
              setOriginPoint(lat, lon, shortLabel);
              state.mapClickTarget = 'dest';
              updateMapPinModeUI();
            } else {
              setDestPoint(lat, lon, shortLabel);
            }
            if (routeMap) routeMap.flyTo([lat, lon], 15, { duration: 0.8 });
            if (state.originCoords && state.destCoords){
              computeRouteFromCoords(state.originCoords, state.destCoords);
            }
          });
        }
      });
    }, 380);
  });

  document.addEventListener('click', function(e){
    if (!input.contains(e.target) && !listEl.contains(e.target)){
      listEl.hidden = true;
    }
  });
}

/* ---------- 互動地圖初始化與點選 ---------- */
function updateMapPinModeUI(){
  var oBtn = $('setOriginPinBtn');
  var dBtn = $('setDestPinBtn');
  if (!oBtn || !dBtn) return;
  oBtn.classList.toggle('active-origin', state.mapClickTarget === 'origin');
  dBtn.classList.toggle('active-dest', state.mapClickTarget === 'dest');
}

function initRouteMap(){
  if (typeof L === 'undefined' || !$('routeMap')) return;
  var city = currentCity();
  routeMap = L.map('routeMap').setView([city.lat, city.lon], 13);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
    attribution: '© OpenStreetMap'
  }).addTo(routeMap);

  routeMap.on('click', function(e){
    var lat = +e.latlng.lat.toFixed(5);
    var lon = +e.latlng.lng.toFixed(5);
    if (previewMarker){ routeMap.removeLayer(previewMarker); previewMarker = null; }
    if ($('mapPlaceCard')) $('mapPlaceCard').hidden = true;

    if (state.mapClickTarget === 'origin'){
      setOriginPoint(lat, lon, '地圖選點 (' + lat + ', ' + lon + ')');
      state.mapClickTarget = 'dest';
      updateMapPinModeUI();
      reverseGeocodeLabel(lat, lon, function(name){
        if (name && $('originInput')){
          $('originInput').value = name;
          if (state.originCoords) state.originCoords.label = name;
        }
      });
    } else {
      setDestPoint(lat, lon, '地圖選點 (' + lat + ', ' + lon + ')');
      reverseGeocodeLabel(lat, lon, function(name){
        if (name && $('destInput')){
          $('destInput').value = name;
          if (state.destCoords) state.destCoords.label = name;
          updateCalc();
        }
      });
    }
    if (state.originCoords && state.destCoords){
      computeRouteFromCoords(state.originCoords, state.destCoords);
    }
  });
}

function reverseGeocodeLabel(lat, lon, cb){
  var url = 'https://nominatim.openstreetmap.org/reverse?format=json&accept-language=zh-TW&lat=' + lat + '&lon=' + lon;
  fetch(url).then(function(r){ return r.json(); }).then(function(d){
    if (d && d.address){
      var a = d.address;
      var shortName = a.amenity || a.building || a.road || a.suburb || a.town || a.city_district || '';
      if (shortName) cb(shortName);
    }
  }).catch(function(){});
}

function setOriginPoint(lat, lon, label){
  state.originCoords = { lat:lat, lon:lon, label:label };
  if ($('originInput')) $('originInput').value = label;
  if (!routeMap) return;
  if (originMarker) routeMap.removeLayer(originMarker);
  originMarker = L.marker([lat, lon], { icon: makePinIcon('#1a8a3c', '起點') }).addTo(routeMap);
}

function setDestPoint(lat, lon, label){
  state.destCoords = { lat:lat, lon:lon, label:label };
  if ($('destInput')) $('destInput').value = label;
  if (!routeMap) return;
  if (destMarker) routeMap.removeLayer(destMarker);
  destMarker = L.marker([lat, lon], { icon: makePinIcon('#f0643c', '終點') }).addTo(routeMap);
}

function clearMapMarkers(){
  state.originCoords = null;
  state.destCoords = null;
  state.routeCalc = null;
  state.previewPlace = null;
  state.mapClickTarget = 'origin';
  updateMapPinModeUI();
  if ($('originInput')) $('originInput').value = '';
  if ($('destInput')) $('destInput').value = state.scn.dest;
  if ($('mapQuickSearchInput')) $('mapQuickSearchInput').value = '';
  if ($('mapPlaceCard')) $('mapPlaceCard').hidden = true;
  setText('routeStatus', '');
  setText('routeTag', '搜尋地圖或點選地點');
  if ($('gmapLink')) $('gmapLink').hidden = true;
  if (routeMap){
    if (originMarker){ routeMap.removeLayer(originMarker); originMarker = null; }
    if (destMarker){ routeMap.removeLayer(destMarker); destMarker = null; }
    if (previewMarker){ routeMap.removeLayer(previewMarker); previewMarker = null; }
    if (routeLine){ routeMap.removeLayer(routeLine); routeLine = null; }
  }
  renderModeGrid();
  renderTransitOptions();
  updateCalc();
}

if ($('setOriginPinBtn')){
  $('setOriginPinBtn').addEventListener('click', function(){
    state.mapClickTarget = 'origin';
    updateMapPinModeUI();
  });
}
if ($('setDestPinBtn')){
  $('setDestPinBtn').addEventListener('click', function(){
    state.mapClickTarget = 'dest';
    updateMapPinModeUI();
  });
}
if ($('clearMapBtn')){
  $('clearMapBtn').addEventListener('click', clearMapMarkers);
}

/* ---------- 中央氣象署 & 環境部即時 API + 每小時趨勢折線／長條圖 ---------- */
function renderWeatherBox(){
  var box = $('wxBox');
  if (!box) return;
  if (!state.weather){
    box.innerHTML = '正在讀取中央氣象署預報資料…';
    return;
  }
  var w = state.weather;
  box.innerHTML =
    '<div style="font-size:18px;font-weight:900;color:var(--ink);margin-bottom:4px;">' +
      escapeHtml(w.wx) + ' · ' + w.minT + '°C ～ ' + w.maxT + '°C' +
    '</div>' +
    '<div style="font-size:13.5px;color:var(--muted);">' +
      '降雨機率 <b style="color:var(--teal-deep);">' + w.pop + '%</b> · 舒適度：' + escapeHtml(w.ci) +
    '</div>';
}

function renderHourlyWeatherChart(){
  var wrap = $('wxTrendChart');
  if (!wrap) return;
  var pts = state.hourlyWx;
  if (!Array.isArray(pts) || !pts.length){
    wrap.innerHTML = '<div class="chart-loading">正在載入每小時氣象趨勢…</div>';
    return;
  }

  var W = 560, H = 195;
  var padL = 32, padR = 20, padT = 28, padB = 34;
  var plotW = W - padL - padR;
  var plotH = H - padT - padB;

  var temps = pts.map(function(p){ return p.temp; });
  var minT = Math.min.apply(null, temps) - 2;
  var maxT = Math.max.apply(null, temps) + 2;
  if (maxT - minT < 4){ minT -= 2; maxT += 2; }

  var stepX = plotW / pts.length;
  var barW = Math.min(26, stepX * 0.48);

  var gridHtml = '';
  for (var g = 0; g <= 2; g++){
    var gy = padT + (plotH * g / 2);
    gridHtml += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + gy.toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3,3" />';
  }

  var barsHtml = '';
  var labelsHtml = '';
  var lineCoords = [];

  pts.forEach(function(p, idx){
    var cx = padL + stepX * (idx + 0.5);
    var popH = (Math.max(0, Math.min(100, p.pop)) / 100) * (plotH * 0.85);
    var barY = padT + plotH - popH;
    barsHtml += '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + barY.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + popH.toFixed(1) + '" rx="4" fill="var(--blue)" opacity="0.28" />';
    if (p.pop > 0){
      barsHtml += '<text x="' + cx.toFixed(1) + '" y="' + Math.max(padT + 10, barY - 3).toFixed(1) + '" text-anchor="middle" font-size="10" font-weight="700" fill="var(--blue)">' + p.pop + '%</text>';
    }

    var ty = padT + plotH - ((p.temp - minT) / (maxT - minT)) * plotH;
    lineCoords.push(cx.toFixed(1) + ',' + ty.toFixed(1));

    labelsHtml += '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-weight="' + (idx === 0 ? '900' : '700') + '" fill="' + (idx === 0 ? 'var(--teal-deep)' : 'var(--muted)') + '">' + escapeHtml(p.hourLabel) + '</text>';
  });

  var dotsHtml = '';
  pts.forEach(function(p, idx){
    var xy = lineCoords[idx].split(',');
    var cx = +xy[0], cy = +xy[1];
    dotsHtml += '<circle cx="' + cx + '" cy="' + cy + '" r="4.5" fill="var(--card)" stroke="var(--coral)" stroke-width="2.5" />';
    dotsHtml += '<text x="' + cx + '" y="' + (cy - 9).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--coral)">' + Math.round(p.temp) + '°</text>';
  });

  wrap.innerHTML =
    '<svg class="trend-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' +
      gridHtml +
      barsHtml +
      '<polyline fill="none" stroke="var(--coral)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="' + lineCoords.join(' ') + '" />' +
      dotsHtml +
      labelsHtml +
    '</svg>';
}

function renderHourlyAqiChart(){
  var wrap = $('aqTrendChart');
  if (!wrap) return;
  var pts = state.hourlyAq;
  if (!Array.isArray(pts) || !pts.length){
    wrap.innerHTML = '<div class="chart-loading">正在載入每小時空氣品質趨勢…</div>';
    return;
  }

  var W = 560, H = 195;
  var padL = 32, padR = 20, padT = 28, padB = 34;
  var plotW = W - padL - padR;
  var plotH = H - padT - padB;

  var maxVal = Math.max(120, Math.max.apply(null, pts.map(function(p){ return p.aqi; })) + 20);
  var stepX = plotW / pts.length;
  var barW = Math.min(30, stepX * 0.54);

  var gridHtml = '';
  [50, 100].forEach(function(refVal){
    if (refVal <= maxVal){
      var ry = padT + plotH - (refVal / maxVal) * plotH;
      gridHtml += '<line x1="' + padL + '" y1="' + ry.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + ry.toFixed(1) + '" stroke="var(--line)" stroke-dasharray="3,3" />';
      gridHtml += '<text x="' + (padL - 4) + '" y="' + (ry + 3).toFixed(1) + '" text-anchor="end" font-size="9.5" font-weight="700" fill="var(--muted)">' + refVal + '</text>';
    }
  });

  var barsHtml = '';
  var labelsHtml = '';
  pts.forEach(function(p, idx){
    var cx = padL + stepX * (idx + 0.5);
    var bh = Math.max(6, (p.aqi / maxVal) * plotH);
    var by = padT + plotH - bh;
    var color = p.aqi <= 50 ? '#2fbf5a' : (p.aqi <= 100 ? '#e9a13b' : (p.aqi <= 150 ? '#f0643c' : '#d32f2f'));

    barsHtml += '<rect x="' + (cx - barW / 2).toFixed(1) + '" y="' + by.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + bh.toFixed(1) + '" rx="6" fill="' + color + '" opacity="0.88" />';
    barsHtml += '<text x="' + cx.toFixed(1) + '" y="' + (by - 6).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="900" fill="var(--ink)">' + p.aqi + '</text>';
    labelsHtml += '<text x="' + cx.toFixed(1) + '" y="' + (H - 12) + '" text-anchor="middle" font-size="11" font-weight="' + (idx === 0 ? '900' : '700') + '" fill="' + (idx === 0 ? 'var(--teal-deep)' : 'var(--muted)') + '">' + escapeHtml(p.hourLabel) + '</text>';
  });

  wrap.innerHTML =
    '<svg class="trend-svg" viewBox="0 0 ' + W + ' ' + H + '" role="img">' +
      gridHtml +
      barsHtml +
      labelsHtml +
    '</svg>';
}

function fetchHourlyTrends(city){
  setText('wxTrendTag', city.name + ' · 未來 24 小時');
  setText('aqTrendTag', city.name + ' · 未來 24 小時');

  var wxUrl = 'https://api.open-meteo.com/v1/forecast?latitude=' + city.lat + '&longitude=' + city.lon +
    '&hourly=temperature_2m,precipitation_probability&timezone=Asia%2FTaipei&forecast_days=2';
  fetch(wxUrl).then(function(r){ return r.json(); }).then(function(d){
    if (d && d.hourly && Array.isArray(d.hourly.time)){
      var now = new Date();
      var startIdx = 0;
      for (var i = 0; i < d.hourly.time.length; i++){
        if (new Date(d.hourly.time[i]).getTime() >= now.getTime() - 3600000){
          startIdx = i;
          break;
        }
      }
      var list = [];
      for (var k = 0; k < 24 && (startIdx + k) < d.hourly.time.length; k += 3){
        var idx = startIdx + k;
        var tStr = d.hourly.time[idx].split('T')[1].slice(0, 5);
        list.push({
          hourLabel: k === 0 ? '現在' : tStr,
          temp: d.hourly.temperature_2m[idx],
          pop: d.hourly.precipitation_probability[idx] || 0
        });
      }
      state.hourlyWx = list;
      renderHourlyWeatherChart();
    }
  }).catch(function(){});

  var aqUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' + city.lat + '&longitude=' + city.lon +
    '&hourly=us_aqi&timezone=Asia%2FTaipei&forecast_days=2';
  fetch(aqUrl).then(function(r){ return r.json(); }).then(function(d){
    if (d && d.hourly && Array.isArray(d.hourly.time)){
      var now = new Date();
      var startIdx = 0;
      for (var i = 0; i < d.hourly.time.length; i++){
        if (new Date(d.hourly.time[i]).getTime() >= now.getTime() - 3600000){
          startIdx = i;
          break;
        }
      }
      var list = [];
      for (var k = 0; k < 24 && (startIdx + k) < d.hourly.time.length; k += 3){
        var idx = startIdx + k;
        var tStr = d.hourly.time[idx].split('T')[1].slice(0, 5);
        var val = d.hourly.us_aqi[idx];
        if (k === 0 && state.airLive && typeof state.airLive.aqi === 'number'){
          val = state.airLive.aqi;
        }
        list.push({
          hourLabel: k === 0 ? '現在' : tStr,
          aqi: Math.round(val || state.airAqi)
        });
      }
      state.hourlyAq = list;
      renderHourlyAqiChart();
    }
  }).catch(function(){});
}

function fetchOfficialApis(){
  var city = currentCity();
  var officialCity = toOfficialCityName(city.name);

  fetchHourlyTrends(city);

  if (CWA_API_KEY.indexOf('在這裡貼上') >= 0){
    setText('wxBox', '請先在 script.js 最上方填入氣象署 API Key。');
  } else {
    setText('wxBox', '正在更新' + city.name + '即時氣象…');
    var cwaUrl = 'https://opendata.cwa.gov.tw/api/v1/rest/datastore/F-C0032-001' +
      '?Authorization=' + encodeURIComponent(CWA_API_KEY) +
      '&locationName=' + encodeURIComponent(officialCity);
    fetch(cwaUrl)
      .then(function(r){ if (!r.ok) throw new Error('CWA ' + r.status); return r.json(); })
      .then(function(cwaData){
        var locs = cwaData && cwaData.records && cwaData.records.location;
        if (Array.isArray(locs) && locs.length > 0){
          var elMap = {};
          locs[0].weatherElement.forEach(function(el){ elMap[el.elementName] = el.time[0].parameter; });
          state.weather = {
            wx: elMap.Wx ? elMap.Wx.parameterName : '多雲',
            pop: elMap.PoP ? +elMap.PoP.parameterName : 0,
            minT: elMap.MinT ? +elMap.MinT.parameterName : 20,
            maxT: elMap.MaxT ? +elMap.MaxT.parameterName : 26,
            ci: elMap.CI ? elMap.CI.parameterName : '舒適'
          };
          renderWeatherBox();
          renderTodayBrief();
        }
      })
      .catch(function(){ setText('wxBox', '氣象署連線失敗，請檢查 API Key。'); });
  }

  setText('aqApiTag', '環境部 AQI · 讀取中');
  var fallbackDone = false;
  var fallbackAir = function(){
    if (fallbackDone) return;
    fallbackDone = true;
    var backupUrl = 'https://air-quality-api.open-meteo.com/v1/air-quality?latitude=' +
      city.lat + '&longitude=' + city.lon + '&current=us_aqi,pm2_5,pm10';
    fetch(backupUrl).then(function(r){ return r.json(); }).then(function(d){
      if (d && d.current){
        state.airLive = {
          aqi: Math.round(d.current.us_aqi || 50),
          pm25: d.current.pm2_5 != null ? d.current.pm2_5 : '--',
          pm10: d.current.pm10 != null ? d.current.pm10 : '--',
          pollutant: 'PM2.5',
          station: city.name + '區',
          publishtime: '即時環境測站數據'
        };
        if (!state.isAirPreview) state.airAqi = state.airLive.aqi;
        renderAirQuality();
        if (state.hourlyAq && state.hourlyAq.length){
          state.hourlyAq[0].aqi = state.airLive.aqi;
          renderHourlyAqiChart();
        }
        if (!state.isAirPreview) setText('aqApiTag', '環境空品 · 即時');
      }
    }).catch(function(){
      setText('aqApiTag', '空品連線異常');
    });
  };

  if (MOENV_API_KEY.indexOf('在這裡貼上') >= 0){
    fallbackAir();
    return;
  }

  var timer = setTimeout(fallbackAir, 3000);
  var moenvUrl = 'https://data.moenv.gov.tw/api/v2/aqx_p_432?format=json&limit=100&api_key=' + encodeURIComponent(MOENV_API_KEY);
  fetch(moenvUrl)
    .then(function(r){ if (!r.ok) throw new Error('MOENV ' + r.status); return r.json(); })
    .then(function(moenvData){
      clearTimeout(timer);
      if (fallbackDone) return;
      var records = moenvData && moenvData.records;
      var stations = Array.isArray(records) ? records.filter(function(r){
        return r.county === officialCity && r.aqi && !isNaN(+r.aqi);
      }) : [];
      if (stations.length > 0){
        var st = stations[0];
        state.airLive = {
          aqi: Math.round(+st.aqi),
          pm25: st['pm2.5'] || '0',
          pm10: st.pm10 || '0',
          pollutant: (st.pollutant && st.pollutant.trim()) ? st.pollutant : '無（空氣良好）',
          station: st.sitename || '測站',
          publishtime: st.publishtime || ''
        };
        if (!state.isAirPreview) state.airAqi = state.airLive.aqi;
        renderAirQuality();
        if (state.hourlyAq && state.hourlyAq.length){
          state.hourlyAq[0].aqi = state.airLive.aqi;
          renderHourlyAqiChart();
        }
      } else {
        fallbackAir();
      }
    })
    .catch(function(){
      clearTimeout(timer);
      fallbackAir();
    });
}

/* ---------- 情境中心（僅需：情境名稱、圖示、必帶物品） ---------- */
function renderScenarios(){
  var list = allScenarios();
  setHtml('scenarioGrid', list.map(function(s){
    var isCustom = !!s.isCustom;
    return '<div class="scn-card-wrap">' +
      '<button type="button" class="scn" data-id="'+escapeHtml(s.id)+'" aria-pressed="'+(s.id===state.scn.id)+'">' +
        '<span class="ic" aria-hidden="true">'+(ICONS[s.icon] || ICONS.briefcase)+'</span>' +
        '<b>'+escapeHtml(s.label)+(isCustom ? '<span class="custom-badge">自訂</span>' : '')+'</b>' +
        '<span>'+escapeHtml(s.desc)+'</span>' +
      '</button>' +
      (isCustom ? '<button type="button" class="del-scn-btn" data-del-scn="'+escapeHtml(s.id)+'" title="刪除此自訂情境" aria-label="刪除 '+escapeHtml(s.label)+'">✕</button>' : '') +
    '</div>';
  }).join(''));

  var btns = $('scenarioGrid').querySelectorAll('.scn');
  for (var i=0;i<btns.length;i++){
    btns[i].addEventListener('click', function(){
      var id = this.getAttribute('data-id');
      var found = findScenarioById(id);
      if (found) selectScenario(found, true);
    });
  }

  var delBtns = $('scenarioGrid').querySelectorAll('[data-del-scn]');
  for (var k=0;k<delBtns.length;k++){
    delBtns[k].addEventListener('click', function(e){
      e.stopPropagation();
      var id = this.getAttribute('data-del-scn');
      var removed = null;
      state.customScenarios = state.customScenarios.filter(function(c){
        if (c.id === id) removed = c;
        return c.id !== id;
      });
      delete state.checklists[id];
      delete state.schedules[id];
      if (state.scn.id === id){
        selectScenario(DEFAULT_SCENARIOS[0], false);
      } else {
        renderScenarios();
        saveStored();
      }
      if (removed) toast('已刪除自訂情境「' + removed.label + '」。');
    });
  }
}

if ($('openNewScenarioBtn')){
  $('openNewScenarioBtn').addEventListener('click', function(){
    var form = $('newScenarioForm');
    if (!form) return;
    form.hidden = !form.hidden;
    if (!form.hidden && $('nsfLabel')) $('nsfLabel').focus();
  });
}
if ($('cancelNewScenarioBtn')){
  $('cancelNewScenarioBtn').addEventListener('click', function(){
    if ($('newScenarioForm')) $('newScenarioForm').hidden = true;
  });
}
if ($('newScenarioForm')){
  $('newScenarioForm').addEventListener('submit', function(e){
    e.preventDefault();
    var label = $('nsfLabel').value.trim();
    var icon = $('nsfIcon').value || 'briefcase';
    var rawItems = $('nsfItems').value.trim();

    if (!label || !rawItems){
      toast('請填寫「情境名稱」與「必帶物品」。');
      return;
    }

    var itemNames = rawItems.split(/[、,，\n]+/).map(function(x){ return x.trim(); }).filter(Boolean);
    if (!itemNames.length){
      toast('請至少輸入一項必帶物品。');
      return;
    }

    var parsedItems = itemNames.map(function(name){
      return [name, label + '必備物品', '情境'];
    });

    var newScn = {
      id: 'custom-' + Date.now(),
      isCustom: true,
      label: label,
      icon: icon,
      desc: itemNames.slice(0, 4).join('、') + (itemNames.length > 4 ? ' 等' : ''),
      dest: label + '地點',
      arrive: '10:00',
      travel: 30,
      modeKey: 'transit',
      transitSubId: 'mrt',
      mode: '大眾交通工具',
      summary: '今天要去<b>' + escapeHtml(label) + '</b>，必帶物品都幫你列好在清單裡了。',
      items: parsedItems,
      outfit: [
        ['shirt','舒適好活動的服裝','依「' + label + '」活動需求搭配，隨身帶件薄外套。'],
        ['umbrella','折疊傘隨身放包包','備著，臨時下雨不慌。'],
        ['bell','出門前再檢查一次清單','確認物品都帶齊再關門。']
      ],
      timeline: [
        { time:'09:20', endTime:'09:50', title:'出發前往' + label, note:'', autoRole:'outbound' },
        { time:'10:00', endTime:'12:00', title:label, note:'' }
      ]
    };

    state.customScenarios.push(newScn);
    state.schedules[newScn.id] = seedSchedule(newScn);
    $('newScenarioForm').reset();
    $('newScenarioForm').hidden = true;
    selectScenario(newScn, false);
    toast('已新增「' + label + '」情境並自動切換套用！');
  });
}

function selectScenario(scn, announce){
  state.scn = scn;
  if (Array.isArray(state.checklists[scn.id]) && state.checklists[scn.id].length > 0){
    state.items = state.checklists[scn.id];
  } else {
    state.items = scn.items.map(function(it){
      return { name:it[0], why:it[1], src:it[2], done:false };
    });
  }
  state.selectedModeKey = scn.modeKey;
  if (scn.transitSubId) state.selectedTransitId = scn.transitSubId;
  setText('heroScenario', scn.label);
  setHtml('heroSummary', scn.summary);
  setText('statDest', scn.dest);
  setText('statArrive', scn.arrive);
  if ($('destInput')) $('destInput').value = scn.dest;
  if ($('arriveInput')) $('arriveInput').value = scn.arrive;
  setText('departMode', scn.mode);
  renderScenarios();
  renderChecklist();
  renderOutfit();
  renderLocationCard();
  renderAirQuality();
  renderModeGrid();
  renderTransitOptions();
  closeScheduleForm();
  renderTimeline();
  updateCalc();
  saveStored();
  if (announce) toast('已切換到「'+scn.label+'」情境。');
}

/* ---------- 出門清單（刪除按鈕放在物品最右邊） ---------- */
function renderChecklist(){
  var el = $('checklistEl');
  if (!el) return;
  if (state.items.length === 0){
    el.innerHTML = '<li style="text-align:center;color:var(--muted);padding:18px;border:1.5px dashed var(--line);border-radius:16px;">目前清單是空的，在下方輸入框加入今天要帶的東西吧！</li>';
  } else {
    el.innerHTML = state.items.map(function(it, idx){
      var cls = it.src==='自加' ? 'me' : '';
      return '<li>' +
        '<div class="item-card'+(it.done?' done':'')+'">' +
          '<button type="button" class="item-toggle" data-idx="'+idx+'" aria-pressed="'+it.done+'">' +
            '<span class="box" aria-hidden="true">'+ICONS.check+'</span>' +
            '<span><span class="name">'+escapeHtml(it.name)+'</span><span class="why">'+escapeHtml(it.why)+'</span></span>' +
          '</button>' +
          '<div class="item-right-actions">' +
            '<span class="src '+cls+'">'+escapeHtml(it.src)+'</span>' +
            '<button type="button" class="item-del-btn" data-del-item="'+idx+'" aria-label="刪除 '+escapeHtml(it.name)+'">刪除</button>' +
          '</div>' +
        '</div>' +
      '</li>';
    }).join('');
  }

  var btns = el.querySelectorAll('.item-toggle');
  for (var i=0;i<btns.length;i++){
    btns[i].addEventListener('click', function(){
      var idx = +this.getAttribute('data-idx');
      state.items[idx].done = !state.items[idx].done;
      saveStored();
      renderChecklist();
    });
  }

  var delBtns = el.querySelectorAll('[data-del-item]');
  for (var d=0;d<delBtns.length;d++){
    delBtns[d].addEventListener('click', function(){
      var idx = +this.getAttribute('data-del-item');
      var removed = state.items.splice(idx, 1)[0];
      saveStored();
      renderChecklist();
      if (removed) toast('已從清單刪除「' + removed.name + '」。');
    });
  }

  var done = state.items.filter(function(it){return it.done;}).length;
  var total = state.items.length;
  var pct = total ? Math.round(done/total*100) : 0;
  if ($('ring')) $('ring').style.setProperty('--p', pct);
  setText('ringPct', pct + '%');
  setText('statDone', done);
  setText('statTotal', ' / ' + total + ' 項');
  var left = total - done;
  setText('progressTitle', total === 0 ? '清單目前沒有項目' :
    (left === 0 ? '全部帶齊，可以出門了' :
    (done === 0 ? '開始準備吧' : '還差 ' + left + ' 項')));
  setText('progressSub', total === 0
    ? '可在下方自行加入要攜帶的隨身物品。'
    : (left === 0
      ? '「'+state.scn.label+'」情境的東西都確認完畢，安心出門。'
      : '已確認 ' + done + ' 項，逐項點選打勾，不需要的項目可按最右側「刪除」。'));
  var rb = $('readyBtn');
  if (rb){
    rb.textContent = left === 0 ? '全部帶齊，出發！' : '出門前最後確認（還差 ' + left + ' 項）';
    rb.classList.toggle('all', left === 0);
  }
  updateAirAction();
}

function renderOutfit(){
  setText('outfitTag', state.scn.label + '情境');
  setHtml('outfitEl', state.scn.outfit.map(function(o){
    return '<li><span class="dot" aria-hidden="true">'+(ICONS[o[0]] || ICONS.shirt)+'</span>' +
      '<span><b>'+escapeHtml(o[1])+'</b><span>'+escapeHtml(o[2])+'</span></span></li>';
  }).join(''));
}

/* ---------- 今日行程甘特時段 + 空檔計算 + 即時時間紅線 ---------- */
function renderTimeline(){
  var list = currentSchedule();
  sortSchedule(list);
  setText('scheduleScenarioTag', state.scn.label + '情境');
  if ($('scheduleEmpty')) $('scheduleEmpty').hidden = list.length > 0;

  var nowMins = getNowMinutes();
  var nowStr = fmtPad(nowMins);
  var nextIdx = -1;
  for (var i = 0; i < list.length; i++){
    if (parseTime(list[i].time) >= nowMins){ nextIdx = i; break; }
  }

  var htmlParts = [];
  var nowLineInserted = false;

  list.forEach(function(e, idx){
    var startM = parseTime(e.time);
    var endM = e.endTime ? parseTime(e.endTime) : null;
    if (endM !== null && endM <= startM) endM = null;

    if (!nowLineInserted && nowMins <= startM){
      nowLineInserted = true;
      htmlParts.push(
        '<li class="tl-now-line" aria-label="現在時間 ' + nowStr + '">' +
          '<span class="now-clock">' + nowStr + '</span>' +
          '<span class="now-dot" aria-hidden="true"></span>' +
          '<div class="now-rule"><span>現在進度</span></div>' +
        '</li>'
      );
    }

    var isNext = idx === nextIdx;
    var spanBadge = '';
    if (endM !== null){
      var dur = endM - startM;
      spanBadge = '<span class="tl-span">' + escapeHtml(e.time) + ' – ' + escapeHtml(e.endTime) + ' · ' + formatDuration(dur) + '</span>';
    }

    htmlParts.push(
      '<li class="tl-item' + (isNext ? ' next' : '') + '">' +
        '<span class="tm">' + escapeHtml(e.time) + '</span>' +
        '<span class="pt-dot" aria-hidden="true"></span>' +
        '<div class="tl-body">' +
          '<b>' + escapeHtml(e.title) + (isNext ? '<span class="now-tag">下一站</span>' : '') + '</b>' +
          spanBadge +
          (e.note ? '<span class="tl-note">' + escapeHtml(e.note) + '</span>' : '') +
        '</div>' +
        '<span class="tl-actions">' +
          '<button type="button" data-edit="' + escapeHtml(e.id) + '">編輯</button>' +
          '<button type="button" class="del" data-del="' + escapeHtml(e.id) + '">刪除</button>' +
        '</span>' +
      '</li>'
    );

    if (idx < list.length - 1){
      var nextStartM = parseTime(list[idx + 1].time);
      var prevEndM = endM !== null ? endM : startM;
      var gapMins = nextStartM - prevEndM;
      if (gapMins >= 20){
        htmlParts.push(
          '<li class="tl-gap">' +
            '<span class="tm">空檔</span>' +
            '<span class="gap-dot" aria-hidden="true"></span>' +
            '<span class="gap-pill">空檔 ' + formatDuration(gapMins) + ' · 可安排移動或休息</span>' +
          '</li>'
        );
      }
    }
  });

  if (!nowLineInserted && list.length > 0){
    htmlParts.push(
      '<li class="tl-now-line" aria-label="現在時間 ' + nowStr + '">' +
        '<span class="now-clock">' + nowStr + '</span>' +
        '<span class="now-dot" aria-hidden="true"></span>' +
        '<div class="now-rule"><span>現在進度</span></div>' +
      '</li>'
    );
  }

  setHtml('timelineEl', htmlParts.join(''));

  var editBtns = $('timelineEl').querySelectorAll('[data-edit]');
  for (var a = 0; a < editBtns.length; a++){
    editBtns[a].addEventListener('click', function(){
      openScheduleForm(this.getAttribute('data-edit'));
    });
  }
  var delBtns = $('timelineEl').querySelectorAll('[data-del]');
  for (var b = 0; b < delBtns.length; b++){
    delBtns[b].addEventListener('click', function(){
      deleteScheduleEntry(this.getAttribute('data-del'));
    });
  }
}

function openScheduleForm(entryId){
  var entry = null;
  if (entryId){
    var list = currentSchedule();
    for (var i = 0; i < list.length; i++) if (list[i].id === entryId) entry = list[i];
  }
  state.editingId = entry ? entry.id : null;
  setText('scheduleFormTitle', entry ? '修改行程' : '新增行程');
  setText('sfSaveBtn', entry ? '儲存修改' : '儲存行程');
  $('sfTime').value = entry ? entry.time : '';
  if ($('sfEndTime')) $('sfEndTime').value = entry ? (entry.endTime || '') : '';
  $('sfTitle').value = entry ? entry.title : '';
  $('sfNote').value = entry ? (entry.note || '') : '';
  $('scheduleForm').classList.add('open');
  $('scheduleForm').scrollIntoView({ behavior:'smooth', block:'nearest' });
  setTimeout(function(){ (entry ? $('sfTitle') : $('sfTime')).focus(); }, 250);
}
function closeScheduleForm(){
  state.editingId = null;
  var form = $('scheduleForm');
  if (form) form.classList.remove('open');
}
function deleteScheduleEntry(entryId){
  var list = currentSchedule();
  var removed = null;
  state.schedules[state.scn.id] = list.filter(function(e){
    if (e.id === entryId) removed = e;
    return e.id !== entryId;
  });
  if (state.editingId === entryId) closeScheduleForm();
  var saved = saveStored();
  renderTimeline();
  if (removed){
    toast(saved
      ? '已刪除「'+removed.title+'」，變更已存在此瀏覽器。'
      : '已刪除「'+removed.title+'」，但此瀏覽器不允許本地儲存，重新整理後會還原。');
  }
}

$('addScheduleBtn').addEventListener('click', function(){ openScheduleForm(null); });
$('sfCancelBtn').addEventListener('click', closeScheduleForm);
$('scheduleForm').addEventListener('submit', function(e){
  e.preventDefault();
  var time = $('sfTime').value;
  var endTime = $('sfEndTime') ? $('sfEndTime').value : '';
  var title = $('sfTitle').value.trim();
  var note = $('sfNote').value.trim();
  if (!time || !title){
    toast('請先填好開始時間和行程名稱。');
    return;
  }
  if (endTime && parseTime(endTime) <= parseTime(time)){
    toast('結束時間必須晚於開始時間，若不確定可留白。');
    return;
  }
  var list = currentSchedule();
  var wasEditing = !!state.editingId;
  if (wasEditing){
    for (var i = 0; i < list.length; i++){
      if (list[i].id === state.editingId){
        list[i].time = time;
        list[i].endTime = endTime;
        list[i].title = title;
        list[i].note = note;
        list[i].autoRole = '';
      }
    }
  } else {
    list.push({
      id:'entry-' + Date.now() + '-' + Math.floor(Math.random()*100000),
      time:time, endTime:endTime, title:title, note:note, autoRole:''
    });
  }
  sortSchedule(list);
  var saved = saveStored();
  closeScheduleForm();
  renderTimeline();
  toast(saved
    ? (wasEditing ? '已修改為 '+time+'「'+title+'」，並存在此瀏覽器。'
                  : '已新增 '+time+'「'+title+'」，並存在此瀏覽器。')
    : '行程已更新，但此瀏覽器不允許本地儲存，重新整理後會還原。');
});

/* ---------- 天氣地點：下拉選單＋自動定位＋連動地圖中心 ---------- */
function renderLocationCard(){
  var city = currentCity();
  var sel = $('citySelect');
  if (!sel.options.length){
    sel.innerHTML = CITIES.map(function(c){
      return '<option value="'+c.id+'">'+c.name+'</option>';
    }).join('');
  }
  sel.value = city.id;
  setText('dateLine', formatLiveDateLine(city.name));
  if (!$('wxStatus').textContent){
    setText('wxStatus', state.restoredLocation
      ? '已顯示上次選擇的地點，下次打開也會記住。'
      : '選好地點後會記在此瀏覽器，下次打開自動顯示。');
  }
}

/* ---------- 空氣品質 ---------- */
var AQI_LEVELS = [
  { max:50,       id:'good',      label:'良好',
    advice:'空氣清新，正常出門就好，戶外運動也適合。',
    sport:'空氣清新，很適合戶外運動，記得補水就好。' },
  { max:100,      id:'moderate',  label:'普通',
    advice:'一般人可正常活動；敏感族群若覺得不適，減少戶外劇烈活動。',
    sport:'大致適合運動；敏感族群運動時留意呼吸狀況，不舒服就降低強度。' },
  { max:150,      id:'usg',       label:'對敏感族群不健康',
    advice:'建議戴口罩，敏感族群減少戶外劇烈活動。',
    sport:'建議把戶外運動改到室內，或縮短時間、降低強度，出門戴口罩。' },
  { max:200,      id:'unhealthy', label:'對所有族群不健康',
    advice:'建議戴口罩並減少戶外活動，敏感族群盡量留在室內。',
    sport:'不建議戶外運動，改成室內活動，出門務必戴口罩。' },
  { max:300,      id:'very',      label:'非常不健康',
    advice:'避免戶外活動，非必要不要出門，出門戴口罩。',
    sport:'取消戶外運動，留在室內，非必要不要出門。' },
  { max:Infinity, id:'hazardous', label:'危害',
    advice:'留在室內並關好門窗，非必要不要出門。',
    sport:'留在室內並關好門窗，不要進行戶外運動。' }
];
function aqiLevel(value){
  for (var i = 0; i < AQI_LEVELS.length; i++){
    if (value <= AQI_LEVELS[i].max) return AQI_LEVELS[i];
  }
  return AQI_LEVELS[AQI_LEVELS.length - 1];
}
function airAdviceText(){
  var level = aqiLevel(state.airAqi);
  return state.scn.id === 'sport' ? level.sport : level.advice;
}
function updateAirAction(){
  var btn = $('aqActionBtn');
  if (!btn) return;
  var needsMask = state.airAqi >= 101;
  var hasMask = state.items.some(function(it){ return it.name.indexOf('口罩') >= 0; });
  btn.disabled = !needsMask || hasMask;
  btn.classList.toggle('ghost', !needsMask || hasMask);
  btn.textContent = !needsMask ? '目前不需特別準備口罩' :
    (hasMask ? '口罩已在出門清單中' : '把口罩加入出門清單');
}
function airShortText(){
  var id = aqiLevel(state.airAqi).id;
  if (id === 'good') return '正常出門就好';
  if (id === 'moderate') return '敏感族群留意';
  if (id === 'usg') return '建議戴口罩';
  if (id === 'unhealthy') return '戴口罩、減少外出';
  if (id === 'very') return '避免戶外活動';
  return '留在室內';
}
function renderTodayBrief(){
  var level = aqiLevel(state.airAqi);
  var wxText = currentCity().name + '，讀取預報中';
  if (state.weather){
    var umbrellaTip = (/雨|雷/.test(state.weather.wx) || state.weather.pop >= 40) ? '，記得帶傘' : '';
    wxText = currentCity().name + ' ' + state.weather.wx + '（' + state.weather.minT + '~' + state.weather.maxT + '°C，降雨 ' + state.weather.pop + '%）' + umbrellaTip;
  }
  var aqTag = state.isAirPreview ? 'AQI 預覽 ' : 'AQI ';
  setHtml('todayBrief',
    '<b>今日建議</b> 天氣：' + wxText + '；' +
    '空氣：' + level.label + '（' + aqTag + state.airAqi + '），' + airShortText() + '；' +
    '穿搭：' + state.scn.outfit[0][1] + '。');
}

function ensureResetAirBtn(){
  var btn = $('aqResetBtn');
  if (btn) return btn;
  var rangeEl = $('aqRange');
  if (!rangeEl || !rangeEl.parentNode) return null;

  btn = document.createElement('button');
  btn.type = 'button';
  btn.id = 'aqResetBtn';
  btn.className = 'ghost';
  btn.textContent = '切回即時數據';
  btn.style.cssText = 'margin-left:8px;padding:4px 10px;font-size:12.5px;border-radius:999px;cursor:pointer;display:none;';

  btn.addEventListener('click', function(){
    state.isAirPreview = false;
    if (state.airLive && typeof state.airLive.aqi === 'number'){
      state.airAqi = state.airLive.aqi;
    } else {
      fetchOfficialApis();
    }
    btn.style.display = 'none';
    renderAirQuality();
    toast('已切換回' + currentCity().name + '的即時空氣品質數據。');
  });

  rangeEl.parentNode.appendChild(btn);
  return btn;
}

function renderAirQuality(){
  var level = aqiLevel(state.airAqi);
  if ($('air')) $('air').setAttribute('data-level', level.id);
  var stLabel = (state.airLive && state.airLive.station) ? (' · ' + state.airLive.station + '測站') : '';
  setText('aqCity', currentCity().name + stLabel + (state.isAirPreview ? '（拖動預覽中）' : ''));
  setText('aqNum', state.airAqi);
  setText('aqLevel', level.label);
  setText('aqAdviceTitle', state.scn.id === 'sport' ? '出門建議（運動情境）' : '出門建議');
  setText('aqAdvice', airAdviceText());
  if ($('aqMarker')) $('aqMarker').style.left = (Math.min(state.airAqi, 350) / 350 * 100) + '%';
  if ($('aqRange')) $('aqRange').value = state.airAqi;
  setText('aqRangeVal', state.airAqi);

  var resetBtn = ensureResetAirBtn();
  if (resetBtn) resetBtn.style.display = state.isAirPreview ? 'inline-block' : 'none';

  if (state.isAirPreview){
    setText('aqApiTag', '環境空品 · 預覽模式');
  } else if (state.airLive){
    setText('aqApiTag', '環境空品 · 即時');
  }

  if (state.airLive){
    setHtml('aqPm25', state.airLive.pm25 + ' <small>µg/m³</small>');
    setHtml('aqPm10', state.airLive.pm10 + ' <small>µg/m³</small>');
    setText('aqPollutant', state.airLive.pollutant);
    setText('aqStation', state.airLive.station);
    if (state.airLive.publishtime){
      setText('aqNote', '環境測站發布時間：' + state.airLive.publishtime + '（拖動下方滑桿可模擬不同數值建議）。');
    }
  }

  updateAirAction();
  renderTodayBrief();
  updateCalc();
}

$('aqRange').addEventListener('input', function(){
  state.airAqi = +this.value;
  state.isAirPreview = true;
  renderAirQuality();
});

$('aqActionBtn').addEventListener('click', function(){
  var level = aqiLevel(state.airAqi);
  state.items.push({
    name:'口罩',
    why:'AQI ' + state.airAqi + '（' + level.label + '），出門戴著',
    src:'空氣', done:false
  });
  saveStored();
  renderChecklist();
  updateAirAction();
  toast('已依空氣品質建議，把口罩加入出門清單。');
});

function distanceKm(lat1, lon1, lat2, lon2){
  var rad = Math.PI / 180;
  var dLat = (lat2 - lat1) * rad, dLon = (lon2 - lon1) * rad;
  var a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * rad) * Math.cos(lat2 * rad) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

$('citySelect').addEventListener('change', function(){
  state.locationId = this.value;
  state.isAirPreview = false;
  var saved = saveStored();
  renderLocationCard();
  renderAirQuality();
  fetchOfficialApis();
  var city = currentCity();
  if (routeMap && !state.originCoords && !state.destCoords){
    routeMap.flyTo([city.lat, city.lon], 13, { duration: 0.8 });
  }
  renderTransitOptions();
  updateCalc();
  setText('wxStatus', '已切換到' + city.name +
    (saved ? '，下次打開會記住這個地點。'
           : '，但此瀏覽器不允許本地儲存，下次打開會回到預設地點。'));
});

var locating = false;
$('locateBtn').addEventListener('click', function(){
  if (locating) return;
  var btn = this;
  if (!navigator.geolocation){
    setText('wxStatus', '這個瀏覽器不支援自動定位，請用下拉選單選擇地點。');
    return;
  }
  locating = true;
  var original = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = '定位中…';
  setText('wxStatus', '正在取得你的位置…');
  function finish(){
    locating = false;
    btn.disabled = false;
    btn.innerHTML = original;
  }
  navigator.geolocation.getCurrentPosition(function(pos){
    finish();
    var nearest = null, nearestDist = Infinity;
    CITIES.forEach(function(c){
      var d = distanceKm(pos.coords.latitude, pos.coords.longitude, c.lat, c.lon);
      if (d < nearestDist){ nearestDist = d; nearest = c; }
    });
    state.locationId = nearest.id;
    state.isAirPreview = false;
    var saved = saveStored();
    renderLocationCard();
    renderAirQuality();
    fetchOfficialApis();
    if (routeMap){
      routeMap.flyTo([pos.coords.latitude, pos.coords.longitude], 14, { duration: 0.8 });
    }
    setText('wxStatus', (nearestDist > 200
      ? '你目前不在台灣附近，已選最接近的' + nearest.name + '。'
      : '已定位到' + nearest.name + '附近。') +
      (saved ? '下次打開會記住這個地點。' : '但此瀏覽器不允許本地儲存，下次打開會回到預設地點。'));
  }, function(err){
    finish();
    setText('wxStatus',
      err.code === 1 ? '你沒有允許定位，沒關係，用下拉選單選地點就好。' :
      err.code === 3 ? '定位逾時，請再試一次或用下拉選單選擇地點。' :
                       '目前抓不到位置，請用下拉選單選擇地點。');
  }, { timeout:10000, maximumAge:600000 });
});

/* ---------- 合併為「大眾交通工具」並背後智慧運算可到達方式 ---------- */
var MODES = [
  { key:'transit', label:'大眾交通工具', defaultMins:38 },
  { key:'moto',    label:'騎機車',       defaultMins:18 },
  { key:'car',     label:'開車',         defaultMins:25 },
  { key:'bike',    label:'騎 YouBike',   defaultMins:55 },
  { key:'walk',    label:'步行',         defaultMins:70 }
];

function hasMetroNetwork(lat, lon){
  if (lat >= 24.85 && lat <= 25.30 && lon >= 121.18 && lon <= 121.85) return true;
  if (lat >= 24.05 && lat <= 24.28 && lon >= 120.55 && lon <= 120.78) return true;
  if (lat >= 22.50 && lat <= 22.82 && lon >= 120.22 && lon <= 120.42) return true;
  return false;
}

function getAvailableTransitOptions(){
  if (!state.routeCalc){
    var cityId = state.locationId;
    var metroCities = ['taipei','new-taipei','taoyuan','keelung','taichung','kaohsiung'];
    var hasLocalMetro = metroCities.indexOf(cityId) >= 0;
    var list = [];
    if (hasLocalMetro){
      list.push({ id:'mrt', label:'🚇 捷運 + 步行', desc:'班次密集、時間最穩定', mins:38 });
    }
    list.push({ id:'bus', label:'🚌 市區公車 / 客運', desc:'站點多、無需頻繁轉乘', mins:45 });
    list.push({ id:'train', label:'🚆 台鐵區間車 + 轉乘', desc:'適合跨區或沿線車站移動', mins:32 });
    return list;
  }

  var dist = state.routeCalc.distanceKm;
  var drive = state.routeCalc.baseDriveMins;
  var p1 = state.originCoords;
  var p2 = state.destCoords;
  var metroAvailable = p1 && p2 && hasMetroNetwork(p1.lat, p1.lon) && hasMetroNetwork(p2.lat, p2.lon);

  var options = [];

  if (dist <= 35){
    if (metroAvailable){
      options.push({
        id:'mrt',
        label:'🚇 捷運 + 步行',
        desc:'約 ' + dist + ' 公里 · 含進站候車與步行接駁',
        mins: Math.max(12, Math.round(dist * 2.3 + 12))
      });
    }
    options.push({
      id:'bus',
      label:'🚌 市區公車 / 公路客運',
      desc:'約 ' + dist + ' 公里 · 視路況與停靠站數而定',
      mins: Math.max(12, Math.round(drive * 1.65 + 8))
    });
    if (dist >= 3.5){
      options.push({
        id:'train',
        label:'🚆 台鐵區間車 + 接駁',
        desc:'約 ' + dist + ' 公里 · 含前後站轉乘時間',
        mins: Math.max(15, Math.round(dist * 1.6 + 18))
      });
    }
  } else {
    options.push({
      id:'train',
      label:'🚆 台鐵（自強 / 區間快）',
      desc:'跨區約 ' + dist + ' 公里 · 含市區往返車站接駁',
      mins: Math.max(40, Math.round(dist * 0.95 + 32))
    });
    if (dist >= 45){
      options.push({
        id:'hsr',
        label:'🚄 高鐵 + 轉乘接駁',
        desc:'跨縣市約 ' + dist + ' 公里 · 最省時（含高鐵站接駁）',
        mins: Math.max(45, Math.round(dist * 0.35 + 48))
      });
    }
    options.push({
      id:'bus',
      label:'🚌 國道客運 / 轉乘公車',
      desc:'跨區約 ' + dist + ' 公里 · 票價實惠、視國道路況',
      mins: Math.max(50, Math.round(drive * 1.25 + 20))
    });
  }

  return options;
}

function getSelectedTransitOption(){
  var opts = getAvailableTransitOptions();
  for (var i = 0; i < opts.length; i++){
    if (opts[i].id === state.selectedTransitId) return opts[i];
  }
  state.selectedTransitId = opts[0].id;
  return opts[0];
}

function getModeObj(key){
  for (var i = 0; i < MODES.length; i++) if (MODES[i].key === key) return MODES[i];
  return MODES[0];
}

function calcTravelMinsForMode(modeKey){
  if (modeKey === 'transit'){
    return getSelectedTransitOption().mins;
  }
  var mObj = getModeObj(modeKey);
  if (!state.routeCalc) return mObj.defaultMins;

  var dist = state.routeCalc.distanceKm;
  var drive = state.routeCalc.baseDriveMins;
  if (modeKey === 'car')  return Math.max(5, Math.round(drive * 1.15));
  if (modeKey === 'moto') return Math.max(4, Math.round(drive * 0.92));
  if (modeKey === 'bike') return Math.max(6, Math.round(dist * 4.5));
  if (modeKey === 'walk') return Math.max(5, Math.round(dist * 13.5));
  return mObj.defaultMins;
}

function renderModeGrid(){
  var grid = $('modeGrid');
  if (!grid) return;
  var prefix = state.routeCalc ? '' : '約 ';
  grid.innerHTML = MODES.map(function(m){
    var mins = calcTravelMinsForMode(m.key);
    var active = m.key === state.selectedModeKey;
    return '<button type="button" class="mode-card" data-mode="' + m.key + '" aria-pressed="' + active + '">' +
      '<b>' + m.label + '</b>' +
      '<span>' + prefix + formatDuration(mins) + '</span>' +
    '</button>';
  }).join('');

  var cards = grid.querySelectorAll('.mode-card');
  for (var i = 0; i < cards.length; i++){
    cards[i].addEventListener('click', function(){
      state.selectedModeKey = this.getAttribute('data-mode');
      renderModeGrid();
      renderTransitOptions();
      updateCalc();
      saveStored();
    });
  }
}

function renderTransitOptions(){
  var box = $('transitOptionsBox');
  var listEl = $('transitList');
  if (!box || !listEl) return;

  if (state.selectedModeKey !== 'transit'){
    box.hidden = true;
    return;
  }
  box.hidden = false;
  var opts = getAvailableTransitOptions();
  var chosen = getSelectedTransitOption();
  var prefix = state.routeCalc ? '' : '約 ';

  setText('transitSummaryTag', state.routeCalc
    ? ('依 ' + state.routeCalc.distanceKm + ' 公里推算 ' + opts.length + ' 種方案')
    : '點選下方可到達方式');

  listEl.innerHTML = opts.map(function(o){
    var isSelected = o.id === chosen.id;
    return '<button type="button" class="transit-option" data-transit-id="' + o.id + '" aria-pressed="' + isSelected + '">' +
      '<div class="to-left">' +
        '<b>' + escapeHtml(o.label) + '</b>' +
        '<span>' + escapeHtml(o.desc) + '</span>' +
      '</div>' +
      '<span class="to-time">' + prefix + formatDuration(o.mins) + '</span>' +
    '</button>';
  }).join('');

  var btns = listEl.querySelectorAll('.transit-option');
  for (var i = 0; i < btns.length; i++){
    btns[i].addEventListener('click', function(){
      state.selectedTransitId = this.getAttribute('data-transit-id');
      renderTransitOptions();
      renderModeGrid();
      updateCalc();
      saveStored();
    });
  }
}

function geocodePlace(query){
  var q = query.trim();
  if (/^目前 GPS 位置/.test(q) && state.originCoords) return Promise.resolve(state.originCoords);
  if (state.originCoords && state.originCoords.label === q) return Promise.resolve(state.originCoords);
  if (state.destCoords && state.destCoords.label === q) return Promise.resolve(state.destCoords);

  var url = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=tw&accept-language=zh-TW&q=' + encodeURIComponent(q);
  return fetch(url)
    .then(function(r){ return r.json(); })
    .then(function(arr){
      if (Array.isArray(arr) && arr.length > 0){
        return { lat:+arr[0].lat, lon:+arr[0].lon, label:q };
      }
      var fallbackUrl = 'https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=tw&accept-language=zh-TW&q=' + encodeURIComponent(currentCity().name + ' ' + q);
      return fetch(fallbackUrl).then(function(r){ return r.json(); }).then(function(arr2){
        if (Array.isArray(arr2) && arr2.length > 0){
          return { lat:+arr2[0].lat, lon:+arr2[0].lon, label:q };
        }
        throw new Error('NOT_FOUND');
      });
    });
}

function computeRouteFromCoords(p1, p2){
  var osrmUrl = 'https://router.project-osrm.org/route/v1/driving/' +
    p1.lon + ',' + p1.lat + ';' + p2.lon + ',' + p2.lat + '?overview=full&geometries=geojson';

  setText('routeStatus', '正在分析路程並計算所有可到達的交通方式…');
  return fetch(osrmUrl).then(function(r){ return r.json(); }).then(function(routeData){
    var distKm, baseMins;
    if (routeData && routeData.routes && routeData.routes.length > 0){
      distKm = +(routeData.routes[0].distance / 1000).toFixed(1);
      baseMins = Math.max(3, Math.round(routeData.routes[0].duration / 60));

      if (routeMap && typeof L !== 'undefined' && routeData.routes[0].geometry){
        if (routeLine) routeMap.removeLayer(routeLine);
        var latlngs = routeData.routes[0].geometry.coordinates.map(function(c){ return [c[1], c[0]]; });
        routeLine = L.polyline(latlngs, { color:'#0d7a66', weight:5, opacity:0.85 }).addTo(routeMap);
        routeMap.fitBounds(routeLine.getBounds(), { padding:[28, 28] });
      }
    } else {
      distKm = +(distanceKm(p1.lat, p1.lon, p2.lat, p2.lon) * 1.35).toFixed(1);
      baseMins = Math.max(5, Math.round(distKm * 2.2));
      if (routeMap && typeof L !== 'undefined'){
        if (routeLine) routeMap.removeLayer(routeLine);
        routeLine = L.polyline([[p1.lat, p1.lon], [p2.lat, p2.lon]], { color:'#0d7a66', weight:4, dashArray:'6,6' }).addTo(routeMap);
        routeMap.fitBounds(routeLine.getBounds(), { padding:[28, 28] });
      }
    }

    state.routeCalc = {
      distanceKm: distKm,
      baseDriveMins: baseMins
    };
    setText('routeTag', '距離約 ' + distKm + ' 公里');
    setText('routeStatus', '已算出路程：約 ' + distKm + ' 公里，下方已列出所有可到達方式。');

    var gmap = $('gmapLink');
    if (gmap){
      gmap.href = 'https://www.google.com/maps/dir/?api=1&origin=' +
        p1.lat + ',' + p1.lon + '&destination=' + p2.lat + ',' + p2.lon;
      gmap.hidden = false;
    }
    renderTransitOptions();
    renderModeGrid();
    updateCalc();
    saveStored();
  });
}

function searchAndCalculateRoute(){
  var originText = $('originInput').value.trim();
  var destText = $('destInput').value.trim();
  if (!originText || !destText){
    setText('routeStatus', '請先搜尋地圖、點選常用地點或輸入「出發地」與「目的地」。');
    return;
  }
  var btn = $('calcRouteBtn');
  btn.disabled = true;
  btn.textContent = '規劃中…';
  setText('routeStatus', '正在定位「' + originText + '」與「' + destText + '」…');

  Promise.all([geocodePlace(originText), geocodePlace(destText)])
    .then(function(pts){
      setOriginPoint(pts[0].lat, pts[0].lon, originText);
      setDestPoint(pts[1].lat, pts[1].lon, destText);
      return computeRouteFromCoords(pts[0], pts[1]);
    })
    .then(function(){
      toast('已完成路線與可到達方式規劃！');
    })
    .catch(function(){
      setText('routeStatus', '找不到其中一個地點，建議直接在上方地圖搜尋框搜尋地點再設為起終點。');
    })
    .finally(function(){
      btn.disabled = false;
      btn.textContent = '規劃路線';
    });
}

if ($('calcRouteBtn')){
  $('calcRouteBtn').addEventListener('click', searchAndCalculateRoute);
}
if ($('originGpsBtn')){
  $('originGpsBtn').addEventListener('click', function(){
    if (!navigator.geolocation){
      toast('瀏覽器不支援定位，請直接搜尋地圖或輸入地址。');
      return;
    }
    var btn = this;
    btn.disabled = true;
    btn.textContent = '定位中…';
    navigator.geolocation.getCurrentPosition(function(pos){
      btn.disabled = false;
      btn.textContent = '目前位置';
      var lat = +pos.coords.latitude.toFixed(5);
      var lon = +pos.coords.longitude.toFixed(5);
      setOriginPoint(lat, lon, '目前 GPS 位置');
      if (routeMap) routeMap.flyTo([lat, lon], 14, { duration: 0.8 });
      if (state.destCoords){
        computeRouteFromCoords(state.originCoords, state.destCoords);
      } else if ($('destInput').value.trim()){
        searchAndCalculateRoute();
      }
    }, function(){
      btn.disabled = false;
      btn.textContent = '目前位置';
      toast('無法取得目前位置，請直接搜尋地圖設定起點。');
    }, { timeout:8000 });
  });
}

function updateCalc(){
  var arrive = parseTime($('arriveInput').value || state.scn.arrive);
  var effectiveLabel = getEffectiveModeLabel();
  var travel = calcTravelMinsForMode(state.selectedModeKey);
  var buffer = +$('bufferRange').value;
  var destName = ($('destInput') && $('destInput').value.trim()) ? $('destInput').value.trim() : state.scn.dest;

  setText('departMode', effectiveLabel);
  setText('statArrive', fmt(arrive));
  setText('statDest', destName);
  setText('bufferVal', formatDuration(buffer));
  var depart = arrive - travel - buffer;
  setText('calcOut', fmt(depart));
  setText('departTime', fmt(depart));
  setText('statDepart', fmt(depart));

  setText('tbDepart', fmt(depart) + ' 出發');
  setText('tbArrive', fmt(arrive) + ' 抵達');
  var totalSpan = Math.max(1, travel + buffer);
  var travelPct = Math.round(travel / totalSpan * 100);
  var bufferPct = 100 - travelPct;
  if ($('tbTravelBar')){
    $('tbTravelBar').style.width = travelPct + '%';
    $('tbTravelBar').textContent = '車程 ' + formatDuration(travel);
  }
  if ($('tbBufferBar')){
    $('tbBufferBar').style.width = bufferPct + '%';
    $('tbBufferBar').textContent = buffer > 0 ? ('緩衝 ' + formatDuration(buffer)) : '';
  }

  var distHint = state.routeCalc ? ('（路程約 ' + state.routeCalc.distanceKm + ' 公里）') : '';
  setText('calcNote', effectiveLabel + '約 ' + formatDuration(travel) + distHint + '，預留 ' + formatDuration(buffer) + '緩衝，' + fmt(arrive) + ' 準時抵達。');

  var diff = depart - getNowMinutes();
  setText('departCd', diff > 0 ? '還有 ' + formatDuration(diff) :
    (diff === 0 ? '就是現在，出發！' : '已超過建議時間 ' + formatDuration(-diff)));
  var aqTag = state.isAirPreview ? 'AQI 預覽 ' : 'AQI ';
  setText('departNote', '前往' + destName + '，' + effectiveLabel +
    '約 ' + formatDuration(travel) + '。空氣' + aqiLevel(state.airAqi).label +
    '（' + aqTag + state.airAqi + '），' + airShortText() +
    '。出發前記得再確認一次清單。');

  syncCommuteTimelineEntries(depart, travel, buffer, effectiveLabel, destName);
}
$('arriveInput').addEventListener('input', function(){ updateCalc(); saveStored(); });
$('bufferRange').addEventListener('input', function(){ updateCalc(); saveStored(); });

/* ---------- 自加項目 / 出門確認 ---------- */
$('addForm').addEventListener('submit', function(e){
  e.preventDefault();
  var v = $('addInput').value.trim();
  if (!v) return;
  state.items.push({ name:v, why:'自己加入的項目', src:'自加', done:false });
  $('addInput').value = '';
  saveStored();
  renderChecklist();
  toast('已把「'+v+'」加入清單。');
});

$('readyBtn').addEventListener('click', function(){
  var missing = state.items.filter(function(it){return !it.done;});
  var destName = ($('destInput') && $('destInput').value.trim()) ? $('destInput').value.trim() : state.scn.dest;
  if (missing.length === 0){
    toast('全部帶齊了！前往' + destName + '，路上小心，祝你今天順利。');
  } else {
    toast('等一下，還有 ' + missing.length + ' 項沒確認：' +
      missing.slice(0,3).map(function(it){return it.name;}).join('、') +
      (missing.length > 3 ? ' 等' : '') + '。');
  }
});

/* ---------- 智慧管家（全站常駐動態小精靈：支援排程 + 加入/移除清單 + 查詢） ---------- */
var RULES = [
  { keys:['面試'], reply:'面試最重要的是文件和儀容，我幫你把這幾項加進清單：',
    add:[['履歷影本兩份','面試官可能臨時要','自加'],['身分證件','報到核對身分','自加'],['作品集','展示你的專題成果','自加']] },
  { keys:['運動','跑步','健身'], reply:'運動記得補水和換洗衣物，這幾項我幫你加進清單：',
    add:[['運動水壺','至少 700ml','自加'],['毛巾','擦汗用','自加'],['換洗衣物','運動後更換','自加']] },
  { keys:['旅行','出遊','露營'], reply:'旅行最怕忘記證件和充電器，我先幫你加這幾項，完整清單可以切換到「旅行」情境：',
    add:[['證件','身分證、健保卡','自加'],['充電器與行動電源','出門在外最怕沒電','自加'],['常備藥','暈車藥、止痛藥','自加']] },
  { keys:['遲到','來不及','趕'], reply:'別慌。依目前的規劃，最晚出門時間已經算好了；如果真的來不及，建議切換到「大眾交通工具」選擇捷運或高鐵方案，時間最穩定，也先傳訊息告知對方會晚到幾分鐘。', add:[] }
];
var CHIPS = ['幫我把行動電源加到清單','幫我新增 15:00 專題討論','我等一下要去面試','空氣品質如何？','今天會下雨嗎？','今天穿什麼好？'];

function addMsg(text, who, listItems){
  var d = document.createElement('div');
  d.className = 'msg ' + who;
  d.innerHTML = text;
  if (listItems && listItems.length){
    var ul = document.createElement('ul');
    listItems.forEach(function(n){
      var li = document.createElement('li'); li.textContent = n; ul.appendChild(li);
    });
    d.appendChild(ul);
  }
  $('chatEl').appendChild(d);
  $('chatEl').scrollTop = $('chatEl').scrollHeight;
}

function parseChecklistItemsFromChat(q){
  var raw = '';
  // 形式 1：把 A、B 加入/加到/放進 清單
  var m1 = q.match(/(?:幫我|請)?(?:把|將)\s*(.+?)\s*(?:加入|加到|加進|放進|放到|新增到|新增至)(?:出門)?清單/);
  if (m1){
    raw = m1[1];
  } else {
    // 形式 2：清單加入/新增 A、B
    var m2 = q.match(/(?:出門)?清單(?:裡|中)?(?:幫我|請)?(?:加入|新增|加上|加|放進)\s*[：:]?\s*(.+)/);
    if (m2){
      raw = m2[1];
    } else {
      // 形式 3：加入清單 A / 新增物品 A / 記得帶 A
      var m3 = q.match(/(?:幫我|請)?(?:加入(?:出門)?清單|加進(?:出門)?清單|加到(?:出門)?清單|新增(?:出門)?(?:物品|項目)|記得帶|要帶)\s*[：:]?\s*(.+)/);
      if (m3) raw = m3[1];
    }
  }
  if (!raw) return [];
  raw = raw.replace(/[。！!？?]+$/g, '').replace(/(?:到|進|在)(?:出門)?清單(?:裡|中)?$/g, '').trim();
  return raw.split(/[、,，\n]+|\s+(?:和|跟|以及|還有)\s+|(?<=[\u4e00-\u9fa5A-Za-z0-9])(?:和|跟|以及|還有)(?=[\u4e00-\u9fa5A-Za-z0-9])/)
    .map(function(s){ return s.trim(); })
    .filter(function(s){ return s && !/^(嗎|呢|吧|啊|喔|哦|清單|出門清單)$/.test(s); });
}

function parseRemoveItemFromChat(q){
  var raw = '';
  var m1 = q.match(/(?:幫我|請)?(?:從(?:出門)?清單(?:裡|中)?)?(?:刪除|移除|拿掉|取消)\s*(?:清單(?:裡的|中的)?)?\s*(.+)/);
  if (m1) raw = m1[1];
  var m2 = q.match(/(?:幫我|請)?(?:把|將)\s*(.+?)\s*(?:從(?:出門)?清單(?:裡|中)?)?(?:刪除|移除|拿掉)/);
  if (m2) raw = m2[1];
  if (!raw) return [];
  raw = raw.replace(/[。！!？?]+$/g, '').replace(/從(?:出門)?清單(?:裡|中)?$/g, '').trim();
  return raw.split(/[、,，\n]+/).map(function(s){ return s.trim(); }).filter(Boolean);
}

function askBot(q){
  addMsg(escapeHtml(q), 'me');

  // 1. 詢問是否能加入清單（教學引導）
  if (/(沒辦法|不能|可以|怎麼|如何).*(加入|加|新增).*(清單|物品)/.test(q) && !/(把|將|：|:)/.test(q)){
    setTimeout(function(){
      addMsg('當然可以！你只要直接跟我說：<br><b>「幫我把行動電源加到清單」</b> 或 <b>「清單加入 護照、充電線」</b>，我就會立刻幫你放進「' + escapeHtml(state.scn.label) + '」情境的出門清單裡！', 'bot');
    }, 400);
    return;
  }

  // 2. 從清單刪除物品
  if (/(刪除|移除|拿掉)/.test(q) && /(清單|物品|項目)/.test(q)){
    var toRemove = parseRemoveItemFromChat(q);
    if (toRemove.length > 0){
      setTimeout(function(){
        var removedNames = [];
        state.items = state.items.filter(function(it){
          var hit = toRemove.some(function(target){ return it.name === target || it.name.indexOf(target) >= 0; });
          if (hit) removedNames.push(it.name);
          return !hit;
        });
        if (removedNames.length){
          saveStored();
          renderChecklist();
          toast('已從清單移除：' + removedNames.join('、'));
          addMsg('沒問題，已經從「' + escapeHtml(state.scn.label) + '」出門清單移除：', 'bot', removedNames);
        } else {
          addMsg('我在目前的出門清單裡沒找到「' + escapeHtml(toRemove.join('、')) + '」喔！', 'bot');
        }
      }, 400);
      return;
    }
  }

  // 3. 加入物品到出門清單（優先於排程判斷，避免「新增 行動電源 到清單」誤判）
  var isChecklistAddIntent = /(清單|記得帶|要帶)/.test(q) && /(加|放|新增|帶)/.test(q) && !/(\d{1,2})[:：](\d{2})/.test(q);
  if (isChecklistAddIntent){
    var parsedList = parseChecklistItemsFromChat(q);
    if (parsedList.length > 0){
      setTimeout(function(){
        var added = [];
        var existed = [];
        parsedList.forEach(function(itemName){
          var dup = state.items.some(function(it){ return it.name === itemName; });
          if (dup){
            existed.push(itemName);
          } else {
            state.items.push({ name:itemName, why:'小管家幫忙加入', src:'自加', done:false });
            added.push(itemName);
          }
        });
        if (added.length){
          saveStored();
          renderChecklist();
          toast('已加入出門清單：' + added.join('、'));
          var msg = '好，已經幫你把以下物品加入「' + escapeHtml(state.scn.label) + '」情境的出門清單：';
          if (existed.length) msg += '<br><small>（' + escapeHtml(existed.join('、')) + ' 原本就在清單裡了）</small>';
          addMsg(msg, 'bot', added);
        } else {
          addMsg('「' + escapeHtml(existed.join('、')) + '」已經在你的出門清單裡囉！', 'bot');
        }
      }, 400);
      return;
    }
  }

  // 4. 新增今日行程排程
  var timeMatch = q.match(/(\d{1,2})[:：](\d{2})/);
  if (timeMatch && /(新增|加入|排|提醒)/.test(q)){
    var hh = Math.min(23, +timeMatch[1]), mm = Math.min(59, +timeMatch[2]);
    var timeStr = (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
    var title = q.replace(timeMatch[0], '')
      .replace(/幫我|請|新增|加入|行程|提醒我|排一下|排/g, '').trim() || '新行程';
    setTimeout(function(){
      var list = currentSchedule();
      list.push({
        id:'entry-' + Date.now() + '-' + Math.floor(Math.random()*100000),
        time:timeStr, endTime:'', title:title, note:'', autoRole:''
      });
      sortSchedule(list);
      var saved = saveStored();
      renderTimeline();
      addMsg('好，已經把 '+timeStr+'「'+escapeHtml(title)+'」排進「'+state.scn.label+'」情境的今日行程'+
        (saved ? '，並同步到「清單與行程」分頁。' : '。'), 'bot');
    }, 450);
    return;
  }

  // 5. 空氣品質查詢
  if (/(空氣|AQI|空品|口罩)/i.test(q)){
    setTimeout(function(){
      var level = aqiLevel(state.airAqi);
      var prefix = state.airLive && !state.isAirPreview
        ? currentCity().name + '（' + state.airLive.station + '測站）即時 AQI 為 ' + state.airAqi + '（' + level.label + '），PM2.5 為 ' + state.airLive.pm25 + ' µg/m³。'
        : '目前畫面上的 AQI 預覽值為 ' + state.airAqi + '（' + level.label + '）。';
      addMsg(prefix + airAdviceText(), 'bot');
    }, 450);
    return;
  }

  // 6. 天氣與降雨查詢
  if (/(下雨|雨傘|天氣)/.test(q)){
    setTimeout(function(){
      if (!state.weather){
        addMsg('目前尚未取得中央氣象署預報資料，出門前包包裡先備一把折疊傘比較安心。', 'bot');
        return;
      }
      var rainTip = (/雨|雷/.test(state.weather.wx) || state.weather.pop >= 40)
        ? '降雨機率偏高，出門務必記得帶雨傘！'
        : '降雨機率不高，不過隨身放把折疊傘依然最安心。';
      addMsg('依中央氣象署預報，' + currentCity().name + '目前「' + state.weather.wx + '」，氣溫 ' + state.weather.minT + '～' + state.weather.maxT + '°C，降雨機率 ' + state.weather.pop + '%。' + rainTip, 'bot');
    }, 450);
    return;
  }

  // 7. 穿搭建議查詢
  if (/(穿|衣服|穿搭)/.test(q)){
    setTimeout(function(){
      var first = state.scn.outfit[0];
      var wxTip = state.weather ? '今天' + currentCity().name + '氣溫約 ' + state.weather.minT + '～' + state.weather.maxT + '°C（' + state.weather.ci + '），' : '';
      addMsg('依「'+state.scn.label+'」情境，建議：'+first[1]+'。'+wxTip+first[2], 'bot');
    }, 450);
    return;
  }

  // 8. 關鍵字情境推薦清單
  var rule = null;
  for (var i=0;i<RULES.length;i++){
    for (var j=0;j<RULES[i].keys.length;j++){
      if (q.indexOf(RULES[i].keys[j]) >= 0) rule = RULES[i];
    }
    if (rule) break;
  }
  setTimeout(function(){
    if (!rule){
      addMsg('我聽到了！你可以叫我：<br>• <b>加清單</b>：「幫我把行動電源加到清單」<br>• <b>排行程</b>：「幫我新增 15:00 專題討論」<br>• <b>問建議</b>：面試／運動要帶什麼、今天會下雨嗎、穿什麼好。', 'bot');
      return;
    }
    var added = [];
    rule.add.forEach(function(a){
      var exists = state.items.some(function(it){ return it.name === a[0]; });
      if (!exists){
        state.items.push({ name:a[0], why:a[1], src:a[2], done:false });
        added.push(a[0]);
      }
    });
    if (added.length){
      saveStored();
      renderChecklist();
    }
    addMsg(rule.reply + (rule.add.length && !added.length ? '（清單裡都已經有了）' : ''), 'bot', added);
  }, 450);
}

$('chipRow').innerHTML = CHIPS.map(function(c){
  return '<button type="button" class="chip">'+c+'</button>';
}).join('');
var chips = $('chipRow').querySelectorAll('.chip');
for (var ci=0; ci<chips.length; ci++){
  chips[ci].addEventListener('click', function(){ askBot(this.textContent); });
}
$('chatForm').addEventListener('submit', function(e){
  e.preventDefault();
  var v = $('chatInput').value.trim();
  if (!v) return;
  $('chatInput').value = '';
  askBot(v);
});

/* ---------- 即時時鐘每秒更新 ---------- */
var lastMinute = -1;
setInterval(function(){
  setText('dateLine', formatLiveDateLine(currentCity().name));
  var nowMins = getNowMinutes();
  if (nowMins !== lastMinute){
    lastMinute = nowMins;
    renderTimeline();
    updateCalc();
  }
}, 1000);

/* ---------- init（自動檢查今日是否有行事曆預約 + 啟動常駐動態小管家） ---------- */
initRouteMap();
initDraggableButler();

var todayStrInit = getTodayDateStr();
var autoAppliedToday = false;
if (state.calendarPlans[todayStrInit] && state.appliedCalDate !== todayStrInit){
  autoAppliedToday = applyCalendarPlanForDate(todayStrInit, true);
} else {
  selectScenario(state.scn, false);
}

renderSavedPlaces();
renderCalendarGrid();
loadCalendarDateForm(state.calSelectedDate);
setupAutocomplete('mapQuickSearchInput', 'mapQuickAcList', 'map');
setupAutocomplete('originInput', 'originAcList', 'origin');
setupAutocomplete('destInput', 'destAcList', 'dest');
setupAutocomplete('calOriginInput', 'calOriginAcList', 'cal-origin');
setupAutocomplete('calDestInput', 'calDestAcList', 'cal-dest');
fetchOfficialApis();
switchTab('today');

if (autoAppliedToday){
  toast('已自動套用今日（' + todayStrInit + '）的行事曆預約設定！');
  addMsg('早安！我已自動幫你套用今天（' + todayStrInit + '）在行事曆預約的「' + state.scn.label + '」情境、交通工具、地點與行程！', 'bot');
} else {
  addMsg('嗨！我是你的隨身小管家，你可以拖曳我移動到畫面任何角落，在任何分頁點我都能幫你加清單、排行程或查天氣空品！', 'bot');
}
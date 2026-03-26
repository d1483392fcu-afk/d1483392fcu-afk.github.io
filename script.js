// 占卜結果資料（集中管理，方便修改）
const fortuneData = [
    {
        title: "大吉 🌟",
        work: "表現亮眼，有升遷或加薪的機會！",
        study: "思緒清晰，考試或報告都能輕鬆過關。",
        love: "桃花朵朵開，有機會遇到令人心動的對象。",
        money: "財運亨通，投資或意料之外的收入入帳。",
        desc: "今天是你運氣爆棚的一天，無論做什麼都非常順利。放手去挑戰一直想做的地方吧，宇宙都在背後支持你！",
        quote: "「好運是留給準備好的人，而你已經準備好了！」"
    },
    {
        title: "中吉 ✨",
        work: "進展順利，與同事合作無間，效率極高。",
        study: "穩紮穩打，只要按部就班就能獲得不錯的成績。",
        love: "感情穩定溫馨，適合安排一場簡單的小約會。",
        money: "收支平衡，偶爾有小確幸的折扣或優惠。",
        desc: "整體運勢相當不錯，是個充滿穩定與希望的一天。保持好心情，好運自然會被吸引過來。",
        quote: "「微笑是你今天最好的幸運符。」"
    },
    {
        title: "小吉 🌱",
        work: "有些小忙碌，但都在掌握之中，能學到新東西。",
        study: "需要多花點心思在較弱的科目上，會有意想不到的突破。",
        love: "平淡中見真情，多一點關心會有暖心的回應。",
        money: "適合謹慎理財，別衝動購物哦！",
        desc: "今天適合稍微放慢腳步，去欣賞身邊微小的事物。雖然沒有大驚喜，但平平淡淡也是一種幸福。",
        quote: "「一點一滴的累積，終會匯聚成偉大的成果。」"
    },
    {
        title: "吉 🍀",
        work: "按部就班就能順利完成任務，不宜過度冒險。",
        study: "溫故知新是今天的關鍵，先把基礎打好。",
        love: "順其自然最好，不用刻意強求發展。",
        money: "財運平平，適合存錢或做保守的理財規劃。",
        desc: "今天是個平安順遂的一天，沒有太多波折。適合做些日常喜歡的事，享受愜意的時光。",
        quote: "「平凡的日子裡，藏著最真實的快樂。」"
    },
    {
        title: "末吉 🍂",
        work: "可能會遇到一些小插曲，保持冷靜就能化解。",
        study: "容易分心，建議找個安靜的地方專心念書。",
        love: "溝通可能有些不在同個頻道，多點耐心去傾聽。",
        money: "小心破財，出門在外注意隨身物品。",
        desc: "今天運勢稍微低迷，可能會覺得做事稍微卡卡的。深呼吸，告訴自己這只是暫時的，轉個念頭就會不同。",
        quote: "「黑夜再長，也總會迎來黎明。」"
    },
    {
        title: "凶 🌧️",
        work: "工作壓力較大，建議適時休息，別太勉強自己。",
        study: "進度不如預期，不要焦慮，重新調整計劃即可。",
        love: "容易發生小摩擦，記得退一步海闊天空。",
        money: "容易有意外支出，請看緊荷包。",
        desc: "今天的挑戰稍微多了一些，但請把它當成磨練心智的機會。只要保持警覺，依然可以平安度過。",
        quote: "「雨後總會天晴，逆境使我們更強大。」"
    },
    {
        title: "大凶 🌩️",
        work: "諸事不宜，最好低調行事，避免與人起衝突。",
        study: "腦袋容易打結，今天不適合死磕難題，去睡個覺吧。",
        love: "冷靜是王道，有什麼話明天再說比較好。",
        money: "絕對要避免投資或大筆花費，容易血本無歸。",
        desc: "今天請開啟『節能模式』，一切以保守、安全為上策。不如早點回家休息，泡個熱水澡放鬆一下。",
        quote: "「跌倒了，就順便躺著休息一下吧！明天又是新的一天。」"
    },
    {
        title: "財運爆棚 💸",
        work: "你的點子可能會帶來意想不到的商業價值。",
        study: "發現學習的新捷徑，事半功倍。",
        love: "和伴侶討論財務規劃，會有不錯的共識。",
        money: "買張彩券吧！今天的你財神爺就在身邊！",
        desc: "雖然這是財運爆棚的籤，但也代表著你過去的努力終於要結出豐碩的果實了，好好享受吧！",
        quote: "「金幣的聲音，今天為你響起！」"
    },
    {
        title: "桃花朵朵 🌸",
        work: "人際關係極佳，會有人主動伸出援手幫你。",
        study: "和同學一起討論，效果會比自己一個人好很多。",
        love: "單身者準備迎接浪漫邂逅；有伴者感情將大升溫！",
        money: "可能會在打扮自己或約會上花點錢，但很值得。",
        desc: "今天你散發著迷人的魅力，無論走到哪裡都是眾人的焦點。大方展現自己，好緣份就在門外！",
        quote: "「愛自己，是終身浪漫的開始；然後，別人也會愛上你。」"
    },
    {
        title: "奇蹟降臨 🦄",
        work: "原本卡關的企劃突然有了突破性的發展！",
        study: "猜題神準，剛好考到你昨天複習的內容。",
        love: "意想不到的驚喜正在等著你。",
        money: "走在路上都可能撿到錢（但請記得交給警察）。",
        desc: "這是一個發生機率只有 1% 的隱藏版結果！今天什麼神奇的事情都有可能發生，請對這個世界充滿期待。",
        quote: "「相信奇蹟，奇蹟就會為你而來。」"
    }
];

// 獲取 DOM 元素
const drawSection = document.getElementById('draw-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');
const crystalBall = document.getElementById('crystal-ball');

// 結果顯示元素
const resultTitle = document.getElementById('result-title');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultDesc = document.getElementById('result-desc');
const resultQuote = document.getElementById('result-quote');

// 占卜功能
function drawFortune() {
    // 增加一點動畫和延遲，營造神秘感
    drawBtn.disabled = true;
    crystalBall.classList.add('animating');
    
    setTimeout(() => {
        // 隨機抽選結果
        const randomIndex = Math.floor(Math.random() * fortuneData.length);
        const fortune = fortuneData[randomIndex];
        
        // 填寫結果資料
        resultTitle.textContent = fortune.title;
        resultWork.textContent = fortune.work;
        resultStudy.textContent = fortune.study;
        resultLove.textContent = fortune.love;
        resultMoney.textContent = fortune.money;
        resultDesc.textContent = fortune.desc;
        resultQuote.textContent = fortune.quote;
        
        // 切換顯示區塊
        crystalBall.classList.remove('animating');
        drawSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        drawBtn.disabled = false;
        
    }, 1500); // 1.5秒的動畫時間
}

// 重新占卜功能
function resetFortune() {
    resultSection.classList.add('hidden');
    drawSection.classList.remove('hidden');
}

// 綁定事件監聽器
drawBtn.addEventListener('click', drawFortune);
retryBtn.addEventListener('click', resetFortune);

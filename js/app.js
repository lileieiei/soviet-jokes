// 苏联笑话数据集
const jokes = [
    {
        id: 1,
        title: "排队",
        content: "莫斯科街头，排队买面包的队伍排了整整一条街。一个人不耐烦地说：'我要去克里姆林宫杀了那个混蛋！'说完他走了。过了一个小时他回来了。别人问他：'杀了吗？'他说：'杀什么啊，那边排的队更长。'",
        punchline: "在苏联，连愤怒都要排队。"
    },
    {
        id: 2,
        title: "未来的共产主义",
        content: "一个苏联人问另一个：'你觉得未来的共产主义会是什么样子？''那时候东西应该应有尽有吧？''对，但排队的人也会应有尽有。'",
        punchline: "有些东西比物质短缺更顽固。"
    },
    {
        id: 3,
        title: "言论自由",
        content: "美国人夸口：'我们美国有言论自由，我可以站在白宫门口骂总统是白痴。'苏联人冷笑：'那有什么，我在红场也可以骂美国总统是白痴。'",
        punchline: "自由的边界，决定了自由的本质。"
    },
    {
        id: 4,
        title: "历史考试",
        content: "历史考试：'列宁是在哪里发表《四月提纲》的？'学生不知道答案，写下：'我不确定，但肯定不在列宁格勒。'（因为那时还叫彼得格勒）",
        punchline: "改名比改历史容易。"
    },
    {
        id: 5,
        title: "地震之后",
        content: "亚美尼亚发生地震。丈夫说：'看，又是我们这一边。'妻子：'别傻了，我们是住在格鲁吉亚的。'丈夫：'我是说我们这一边又不会有地震了。'",
        punchline: "在帝国，自私是一种生存智慧。"
    },
    {
        id: 6,
        title: "真理报与消息报",
        content: "《真理报》（Pravda）里面真的什么都没有吗？不，有。《真理报》里有真理（Pravda），《消息报》（Izvestia）里有消息（izvestia）。那区别在哪？《真理报》里没有消息，《消息报》里没有真理。",
        punchline: "完美的文字游戏，残酷的真相。"
    },
    {
        id: 7,
        title: "radio和电视",
        content: "苏联电台正在广播：'今天上午，我们的宇航员成功登上月球，并在一块石头上写下了'苏联万岁'。''为什么是在石头上？'听众问。'因为这样的话，美国人就擦不掉了。'",
        punchline: "宣传的对象从来不是事实，是人心。"
    },
    {
        id: 8,
        title: "鸡和鸡蛋",
        content: "老师问：'先有鸡还是先有鸡蛋？'学生答：'在苏联，是先有排队的人，然后才有了鸡和鸡蛋。'",
        punchline: "有些哲学问题在特定语境下有标准答案。"
    },
    {
        id: 9,
        title: "天堂与地狱",
        content: "一个美国人、一个法国人和一个苏联人谈论什么是幸福。美国人说：'幸福就是拥有一辆崭新的凯迪拉克。'法国人说：'幸福就是和美丽的女人共进晚餐。'苏联人说：'幸福就是半夜有人敲门，你说'不是找我的'。'",
        punchline: "最大的幸福，是麻烦没有找上门。"
    },
    {
        id: 10,
        title: "斯大林的烟斗",
        content: "斯大林的烟斗丢了。NKVD（秘密警察）抓了十个嫌疑人，第二天烟斗找到了。斯大林问：'怎么处理那些嫌疑人？''他们全都招了，就在您找到烟斗之前。'",
        punchline: "在极权下，有罪与否与事实无关。"
    },
    {
        id: 11,
        title: "经济增长",
        content: "勃列日涅夫在演讲中宣布：'我们的经济增长速度超过了美国！''那我们的生活水平呢？'有人问。勃列日涅夫：'那是另外一件事。'",
        punchline: "数字是数字，生活是生活。"
    },
    {
        id: 12,
        title: "盐",
        content: "苏联商店里，一个人问：'有盐吗？''没有。'他过了一个小时又来：'有盐吗？''没有。'他又过了一个小时来：'有盐吗？'售货员：'我说了多少遍了！你要是再问，我就把你的名字记下来！'他说：'太好了，我就是来登记的。'",
        punchline: "在短缺经济中，排队本身就是一种资源。"
    }
];

// DOM 元素
const jokesGrid = document.getElementById('jokesGrid');
const randomBtn = document.getElementById('randomBtn');
const shareBtn = document.getElementById('shareBtn');
const shareModal = document.getElementById('shareModal');
const closeModal = document.getElementById('closeModal');
const copyBtn = document.getElementById('copyBtn');
const shareText = document.getElementById('shareText');

let currentJoke = null;
let displayedJokes = [];

// 初始化
function init() {
    displayRandomJokes(6);
    setupEventListeners();
}

// 显示随机笑话
function displayRandomJokes(count) {
    jokesGrid.innerHTML = '';
    const shuffled = [...jokes].sort(() => Math.random() - 0.5);
    displayedJokes = shuffled.slice(0, count);
    
    displayedJokes.forEach((joke, index) => {
        const card = createJokeCard(joke, index);
        jokesGrid.appendChild(card);
    });
}

// 创建笑话卡片
function createJokeCard(joke, index) {
    const card = document.createElement('div');
    card.className = 'joke-card';
    card.dataset.id = joke.id;
    
    card.innerHTML = `
        <span class="joke-number">#${String(joke.id).padStart(2, '0')}</span>
        <h3 class="joke-title">${joke.title}</h3>
        <p class="joke-content">${joke.content}</p>
        <div class="joke-punchline">
            <strong>💡 ${joke.punchline}</strong>
        </div>
    `;
    
    // 点击卡片高亮
    card.addEventListener('click', () => {
        document.querySelectorAll('.joke-card').forEach(c => c.classList.remove('joke-highlight'));
        card.classList.add('joke-highlight');
        currentJoke = joke;
    });
    
    return card;
}

// 随机一个笑话
function showRandomJoke() {
    const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
    currentJoke = randomJoke;
    
    // 清空网格并显示选中的笑话
    jokesGrid.innerHTML = '';
    const card = createJokeCard(randomJoke, 0);
    card.classList.add('joke-highlight');
    card.style.animationDelay = '0s';
    jokesGrid.appendChild(card);
    
    // 添加重播按钮
    const replayBtn = document.createElement('button');
    replayBtn.className = 'btn btn-secondary';
    replayBtn.style.marginTop = '20px';
    replayBtn.innerHTML = '<span class="btn-icon">🔄</span>换一个';
    replayBtn.onclick = showRandomJoke;
    
    const controls = document.querySelector('.controls');
    controls.appendChild(replayBtn);
    
    // 滚动到笑话位置
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// 打开分享弹窗
function openShareModal() {
    if (!currentJoke) {
        currentJoke = jokes[Math.floor(Math.random() * jokes.length)];
    }
    
    const text = `【苏联笑话】${currentJoke.title}\n\n${currentJoke.content}\n\n💡 ${currentJoke.punchline}\n\n来自苏联笑话集`;
    shareText.textContent = text;
    shareModal.classList.add('active');
}

// 关闭分享弹窗
function closeShareModal() {
    shareModal.classList.remove('active');
}

// 复制文本
function copyToClipboard() {
    const text = shareText.textContent;
    navigator.clipboard.writeText(text).then(() => {
        copyBtn.textContent = '已复制！';
        copyBtn.style.background = '#4CAF50';
        setTimeout(() => {
            copyBtn.textContent = '复制文本';
            copyBtn.style.background = '';
        }, 2000);
    }).catch(err => {
        // 降级方案
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        copyBtn.textContent = '已复制！';
        setTimeout(() => {
            copyBtn.textContent = '复制文本';
        }, 2000);
    });
}

// 设置事件监听
function setupEventListeners() {
    randomBtn.addEventListener('click', showRandomJoke);
    shareBtn.addEventListener('click', openShareModal);
    closeModal.addEventListener('click', closeShareModal);
    copyBtn.addEventListener('click', copyToClipboard);
    
    // 点击弹窗外部关闭
    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            closeShareModal();
        }
    });
    
    // ESC键关闭弹窗
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && shareModal.classList.contains('active')) {
            closeShareModal();
        }
    });
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

// 添加一些交互效果
document.addEventListener('DOMContentLoaded', () => {
    // 鼠标跟随效果
    document.addEventListener('mousemove', (e) => {
        const cursor = document.querySelector('.cursor');
        if (!cursor) {
            const newCursor = document.createElement('div');
            newCursor.className = 'cursor';
            newCursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                border: 2px solid rgba(204, 0, 0, 0.5);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s;
            `;
            document.body.appendChild(newCursor);
        }
        const actualCursor = document.querySelector('.cursor');
        actualCursor.style.left = e.clientX - 10 + 'px';
        actualCursor.style.top = e.clientY - 10 + 'px';
    });
});

console.log('☭ 苏联笑话集已加载 - 享受你的幽默感');

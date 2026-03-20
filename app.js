// 模拟数据
const mockData = {
    // 用户信息
    user: {
        name: 'jodo',
        totalAsset: 1286543.28,
        todayChange: 12456.78,
        todayChangeRate: 0.98,
        totalProfit: 128765.43,
        holdProfit: 86234.56
    },
    
    // 资产分布
    assetDistribution: [
        { name: '基金', percent: 50, color: '#FF6B6B', amount: 643271.64 },
        { name: '股票', percent: 25, color: '#4ECDC4', amount: 321635.82 },
        { name: '黄金', percent: 15, color: '#FFE66D', amount: 192981.49 },
        { name: '银行理财', percent: 10, color: '#95E1D3', amount: 128654.33 }
    ],
    
    // 基金数据
    funds: [
        { code: '161039', name: '易方达消费行业股票', type: '股票型', netValue: 3.4567, change: 2.34, risk: '高风险' },
        { code: '161725', name: '招商中证白酒指数', type: '指数型', netValue: 1.8923, change: -1.23, risk: '高风险' },
        { code: '110011', name: '易方达中小盘混合', type: '混合型', netValue: 4.1234, change: 0.87, risk: '中高风险' },
        { code: '000311', name: '景顺长城沪深300', type: '指数型', netValue: 2.5678, change: -0.56, risk: '高风险' },
        { code: '166002', name: '中欧新蓝筹混合', type: '混合型', netValue: 2.3456, change: 1.45, risk: '中高风险' },
        { code: '110022', name: '华夏上证50ETF', type: '指数型', netValue: 3.1234, change: -0.89, risk: '高风险' },
        { code: '161706', name: '诺安成长混合', type: '混合型', netValue: 1.8765, change: 3.21, risk: '中高风险' },
        { code: '100032', name: '富国天惠成长混合', type: '混合型', netValue: 5.6789, change: 0.45, risk: '中高风险' }
    ],
    
    // 股票数据
    stocks: [
        { code: '600519', name: '贵州茅台', price: 1689.50, change: 2.35, volume: 28456 },
        { code: '000858', name: '五粮液', price: 156.80, change: 1.89, volume: 89234 },
        { code: '601318', name: '中国平安', price: 48.23, change: -0.56, volume: 156789 },
        { code: '600036', name: '招商银行', price: 35.67, change: 0.45, volume: 98765 },
        { code: '000333', name: '美的集团', price: 62.34, change: -1.23, volume: 67890 },
        { code: '002594', name: '比亚迪', price: 256.78, change: 3.45, volume: 45678 },
        { code: '600900', name: '长江电力', price: 23.45, change: 0.78, volume: 34567 },
        { code: '601888', name: '中国中免', price: 198.30, change: -2.10, volume: 23456 }
    ],
    
    // 自选股
    watchList: [
        { code: '600519', name: '贵州茅台', price: 1689.50, change: 2.35, cost: 1550.00 },
        { code: '000858', name: '五粮液', price: 156.80, change: 1.89, cost: 145.00 },
        { code: '002594', name: '比亚迪', price: 256.78, change: 3.45, cost: 230.00 }
    ],
    
    // 持仓
    holdings: [
        { code: '161039', name: '易方达消费行业股票', amount: 50000, cost: 2.85, netValue: 3.4567, profit: 30335 },
        { code: '161725', name: '招商中证白酒指数', amount: 80000, cost: 2.10, netValue: 1.8923, profit: -16616 },
        { code: '600519', name: '贵州茅台', amount: 100, cost: 1550, price: 1689.50, profit: 13950 },
        { code: '000858', name: '五粮液', amount: 1000, cost: 145, price: 156.80, profit: 11800 }
    ],
    
    // 交易记录
    transactions: [
        { date: '2026-03-20', name: '买入 贵州茅台', amount: -168950, type: '买入' },
        { date: '2026-03-18', name: '卖出 宁德时代', amount: 45678, type: '卖出' },
        { date: '2026-03-15', name: '定投 易方达消费', amount: -1000, type: '定投' },
        { date: '2026-03-10', name: '买入 五粮液', amount: -145000, type: '买入' },
        { date: '2026-03-05', name: '分红 招商中证白酒', amount: 2345, type: '分红' }
    ],
    
    // 新闻
    news: [
        { title: 'A股三大指数今日涨跌互现，沪指失守3400点', time: '2小时前', source: '财经网', hot: true },
        { title: '易方达基金规模突破2万亿，稳居行业第一', time: '3小时前', source: '基金报' },
        { title: '美联储维持利率不变，市场预期波动', time: '4小时前', source: '华尔街见闻' },
        { title: '新能源板块持续火热，相关ETF年内涨超30%', time: '5小时前', source: '证券时报' },
        { title: '贵州茅台发布年报，净利润同比增长15%', time: '6小时前', source: '公司公告' },
        { title: '个人养老金账户开户人数突破5000万', time: '昨天', source: '人社部' },
        { title: 'A股上市公司分红再创新高', time: '昨天', source: '证监会' }
    ]
};

// 格式化数字
function formatMoney(num) {
    if (num >= 10000) {
        return (num / 10000).toFixed(2) + '万';
    }
    return num.toFixed(2);
}

// 渲染基金列表
function renderFunds(funds, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = funds.map(fund => `
        <div class="fund-item" data-code="${fund.code}">
            <div class="fund-header">
                <div>
                    <div class="fund-name">${fund.name}</div>
                    <div class="fund-code">${fund.code}</div>
                </div>
                <div class="fund-price">${fund.netValue}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div class="fund-info">
                    <span>类型: ${fund.type}</span>
                    <span>风险: ${fund.risk}</span>
                </div>
                <div class="fund-change ${fund.change >= 0 ? 'up' : 'down'}">
                    ${fund.change >= 0 ? '+' : ''}${fund.change}%
                </div>
            </div>
        </div>
    `).join('');
    
    // 添加点击事件
    container.querySelectorAll('.fund-item').forEach(item => {
        item.addEventListener('click', () => showFundDetail(item.dataset.code));
    });
}

// 渲染股票列表
function renderStocks(stocks, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = stocks.map(stock => `
        <div class="stock-item">
            <div class="stock-header">
                <div>
                    <div class="stock-name">${stock.name}</div>
                    <div class="stock-code">${stock.code}</div>
                </div>
                <div class="stock-price">${stock.price}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div class="fund-info">
                    <span>成交量: ${formatMoney(stock.volume)}</span>
                </div>
                <div class="stock-change ${stock.change >= 0 ? 'up' : 'down'}">
                    ${stock.change >= 0 ? '+' : ''}${stock.change}%
                </div>
            </div>
        </div>
    `).join('');
}

// 渲染自选股
function renderWatchList() {
    const container = document.getElementById('watchList');
    container.innerHTML = mockData.watchList.map(stock => {
        const profit = (stock.price - stock.cost) * stock.volume;
        return `
        <div class="stock-item">
            <div class="stock-header">
                <div>
                    <div class="stock-name">${stock.name}</div>
                    <div class="stock-code">${stock.code}</div>
                </div>
                <div class="stock-price">${stock.price}</div>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div class="fund-info">
                    <span>持仓: ${stock.volume}股</span>
                    <span>成本: ${stock.cost}</span>
                </div>
                <div class="stock-change ${profit >= 0 ? 'up' : 'down'}">
                    ${profit >= 0 ? '+' : ''}${(profit/stock.cost/stock.volume*100).toFixed(2)}%
                </div>
            </div>
        </div>
    `}).join('');
}

// 渲染持仓
function renderHoldings() {
    const container = document.getElementById('holdings');
    container.innerHTML = mockData.holdings.map(hold => {
        const isStock = hold.price !== undefined;
        const currentValue = isStock ? hold.price * hold.amount : hold.netValue * hold.amount;
        const profitRate = ((currentValue - hold.cost * hold.amount) / (hold.cost * hold.amount) * 100).toFixed(2);
        return `
        <div class="holding-item">
            <div class="holding-info">
                <div class="holding-name">${hold.name}</div>
                <div class="holding-code">${hold.code}</div>
            </div>
            <div class="holding-value">
                <div class="holding-amount">${formatMoney(currentValue)}</div>
                <div class="holding-profit ${hold.profit >= 0 ? 'green' : 'red'}">
                    ${hold.profit >= 0 ? '+' : ''}${profitRate}%
                </div>
            </div>
        </div>
    `}).join('');
}

// 渲染交易记录
function renderTransactions() {
    const container = document.getElementById('transactions');
    container.innerHTML = mockData.transactions.map(trans => `
        <div class="transaction-item">
            <div class="transaction-info">
                <div class="transaction-name">${trans.name}</div>
                <div class="transaction-date">${trans.date}</div>
            </div>
            <div style="display:flex;align-items:center;">
                <div class="transaction-amount ${trans.amount >= 0 ? 'green' : 'red'}">
                    ${trans.amount >= 0 ? '+' : ''}${formatMoney(Math.abs(trans.amount))}
                </div>
                <span class="transaction-type ${trans.type === '买入' || trans.type === '定投' ? 'down' : 'up'}">
                    ${trans.type}
                </span>
            </div>
        </div>
    `).join('');
}

// 渲染新闻
function renderNews(news, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = news.map(item => `
        <div class="news-item">
            <div class="news-title">${item.hot ? '🔥 ' : ''}${item.title}</div>
            <div class="news-meta">
                <span>${item.source}</span>
                <span>${item.time}</span>
            </div>
        </div>
    `).join('');
}

// 显示基金详情
function showFundDetail(code) {
    const fund = mockData.funds.find(f => f.code === code);
    if (!fund) return;
    
    document.getElementById('modalFundName').textContent = fund.name;
    document.getElementById('modalFundContent').innerHTML = `
        <div class="chart-placeholder">📊 K线图走势</div>
        <div style="margin-bottom:15px;">
            <div style="color:#999;font-size:13px;margin-bottom:5px;">基金代码</div>
            <div style="font-size:15px;">${fund.code}</div>
        </div>
        <div style="margin-bottom:15px;">
            <div style="color:#999;font-size:13px;margin-bottom:5px;">基金类型</div>
            <div style="font-size:15px;">${fund.type}</div>
        </div>
        <div style="margin-bottom:15px;">
            <div style="color:#999;font-size:13px;margin-bottom:5px;">风险等级</div>
            <div style="font-size:15px;">${fund.risk}</div>
        </div>
        <div style="margin-bottom:15px;">
            <div style="color:#999;font-size:13px;margin-bottom:5px;">单位净值</div>
            <div style="font-size:24px;font-weight:bold;">${fund.netValue}</div>
        </div>
        <div style="display:flex;gap:10px;margin-bottom:20px;">
            <button style="flex:1;padding:12px;background:#FF6B35;border:none;border-radius:25px;color:white;font-size:15px;cursor:pointer;">买入</button>
            <button style="flex:1;padding:12px;background:white;border:1px solid #FF6B35;border-radius:25px;color:#FF6B35;font-size:15px;cursor:pointer;">定投</button>
        </div>
    `;
    document.getElementById('fundModal').classList.add('active');
}

// 关闭弹窗
document.querySelector('.modal-close').addEventListener('click', () => {
    document.getElementById('fundModal').classList.remove('active');
});

document.getElementById('fundModal').addEventListener('click', (e) => {
    if (e.target.id === 'fundModal') {
        document.getElementById('fundModal').classList.remove('active');
    }
});

// 标签页切换
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
        item.classList.add('active');
        
        // 显示对应内容
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        document.getElementById(tab).classList.add('active');
    });
});

// 筛选标签
document.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
        tag.classList.add('active');
    });
});

// 资讯标签
document.querySelectorAll('.news-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.news-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// 初始化
function init() {
    renderFunds(mockData.funds.slice(0, 3), 'hotFunds');
    renderFunds(mockData.funds, 'allFunds');
    renderStocks(mockData.stocks, 'stockRank');
    renderWatchList();
    renderHoldings();
    renderTransactions();
    renderNews(mockData.news, 'homeNews');
    renderNews(mockData.news, 'allNews');
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', init);

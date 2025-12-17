// 右侧工具栏功能实现 - 统一面板版本
// 依赖：mindMap, selectedNode 全局变量

// 全局变量
let currentOpenPanelId = null;
const panelContents = {};

// 初始化右侧工具栏
function initRightToolbar() {
    // console.log('初始化右侧工具栏...');
    
    // 定义所有面板内容
    definePanelContents();
    
    // 绑定事件
    bindEvents();
}

// 定义所有面板内容
function definePanelContents() {
    // 节点样式面板
    panelContents.nodeStyle = {
        title: '节点样式',
        content: `
            <div class="style-group">
                <label>字体大小</label>
                <select id="nodeFontSize">
                    <option value="12">12px</option>
                    <option value="14" selected>14px</option>
                    <option value="16">16px</option>
                    <option value="18">18px</option>
                    <option value="20">20px</option>
                    <option value="24">24px</option>
                </select>
            </div>
            <div class="style-group">
                <label>字体颜色</label>
                <input type="color" id="nodeFontColor" value="#333333">
            </div>
            <div class="style-group">
                <label>背景颜色</label>
                <input type="color" id="nodeBgColor" value="#ffffff">
            </div>
            <div class="style-group">
                <label>边框颜色</label>
                <input type="color" id="nodeBorderColor" value="#007bff">
            </div>
            <div class="style-group">
                <label>边框宽度</label>
                <input type="range" id="nodeBorderWidth" min="0" max="5" value="1">
            </div>
            <div class="style-group">
                <label>边框样式</label>
                <select id="nodeBorderStyle">
                    <option value="solid" selected>实线</option>
                    <option value="dashed">虚线</option>
                    <option value="dotted">点线</option>
                </select>
            </div>
            <div class="float-menu-actions">
                <button class="btn btn-primary" id="applyNodeStyle">应用</button>
                <button class="btn btn-secondary" id="resetNodeStyle">重置</button>
            </div>
        `
    };
    
    // 基础样式面板
    panelContents.basicStyle = {
        title: '基础样式',
        content: `
            <div class="style-group">
                <label>连线颜色</label>
                <input type="color" id="lineColor" value="#666666">
            </div>
            <div class="style-group">
                <label>连线宽度</label>
                <input type="range" id="lineWidth" min="1" max="10" value="2">
            </div>
            <div class="style-group">
                <label>连线样式</label>
                <select id="lineStyle">
                    <option value="solid" selected>实线</option>
                    <option value="dashed">虚线</option>
                    <option value="dotted">点线</option>
                </select>
            </div>
            <div class="style-group">
                <label>背景颜色</label>
                <input type="color" id="canvasBgColor" value="#f8f9fa">
            </div>
            <div class="float-menu-actions">
                <button class="btn btn-primary" id="applyBasicStyle">应用</button>
                <button class="btn btn-secondary" id="resetBasicStyle">重置</button>
            </div>
        `
    };
    
    // 主题面板
    panelContents.theme = {
        title: '主题选择',
        content: `
            <div class="theme-panel">
                <div class="theme-tabs">
                    <button class="theme-tab active" data-tab="light">浅色主题</button>
                    <button class="theme-tab" data-tab="dark">深色主题</button>
                    <button class="theme-tab" data-tab="classic">经典主题</button>
                </div>
                <div class="theme-content">
                    <div class="theme-list" id="lightThemes">
                        <!-- 浅色主题将通过JavaScript动态生成 -->
                        <div class="theme-loading">正在加载主题...</div>
                    </div>
                    <div class="theme-list" id="darkThemes" style="display: none;">
                        <!-- 深色主题将通过JavaScript动态生成 -->
                        <div class="theme-loading">正在加载主题...</div>
                    </div>
                    <div class="theme-list" id="classicThemes" style="display: none;">
                        <!-- 经典主题将通过JavaScript动态生成 -->
                        <div class="theme-loading">正在加载主题...</div>
                    </div>
                </div>
            </div>
        `
    };
    
    // 结构面板
    panelContents.structure = {
        title: '结构选择',
        content: `
            <div class="structure-grid">
                <div class="structure-item" data-layout="logicalStructure">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; flex-direction: column; align-items: center;">
                            <div style="width: 60px; height: 30px; background: #007bff; margin: 5px;"></div>
                            <div style="display: flex;">
                                <div style="width: 40px; height: 25px; background: #28a745; margin: 5px;"></div>
                                <div style="width: 40px; height: 25px; background: #28a745; margin: 5px;"></div>
                            </div>
                        </div>
                    </div>
                    <div class="structure-name">逻辑结构图</div>
                </div>
                <div class="structure-item" data-layout="mindMap">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; justify-content: center; align-items: center;">
                            <div style="width: 40px; height: 25px; background: #007bff; margin: 5px;"></div>
                            <div style="width: 30px; height: 20px; background: #28a745; margin: 5px;"></div>
                            <div style="width: 30px; height: 20px; background: #28a745; margin: 5px;"></div>
                        </div>
                    </div>
                    <div class="structure-name">思维导图</div>
                </div>
            </div>
        `
    };
    
    // 大纲面板
    panelContents.outline = {
        title: '大纲视图',
        content: `
            <div id="outlineContent" class="outline-content">
                <p class="text-muted">点击展开/收起按钮更新大纲</p>
            </div>
            <div class="float-menu-actions">
                <button class="btn btn-outline-primary" id="expandAll">全部展开</button>
                <button class="btn btn-outline-secondary" id="collapseAll">全部收起</button>
            </div>
        `
    };
    
    // 设置面板
    panelContents.settings = {
        title: '设置',
        content: `
            <div class="settings-group">
                <h6>编辑器设置</h6>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" id="enableAutoSave" checked>
                        自动保存
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" id="enableHistory" checked>
                        启用历史记录
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" id="enableShortcuts" checked>
                        启用快捷键
                    </label>
                </div>
            </div>
            <div class="float-menu-actions">
                <button class="btn btn-primary" id="saveSettings">保存设置</button>
                <button class="btn btn-secondary" id="resetSettings">重置</button>
            </div>
        `
    };
}

// 绑定事件
function bindEvents() {
    // 工具栏按钮点击事件
    document.addEventListener('click', function(e) {
        // 工具栏按钮点击
        if (e.target.closest('#nodeStyleBtn')) {
            showPanel('nodeStyle');
        } else if (e.target.closest('#basicStyleBtn')) {
            showPanel('basicStyle');
        } else if (e.target.closest('#themeBtn')) {
            showPanel('theme');
        } else if (e.target.closest('#structureBtn')) {
            showPanel('structure');
        } else if (e.target.closest('#outlineBtn')) {
            showPanel('outline');
            updateOutlineContent();
        } else if (e.target.closest('#settingsBtn')) {
            showPanel('settings');
            loadSettings();
        }
        
        // 面板关闭按钮点击
        if (e.target.id === 'panelCloseBtn') {
            hidePanel();
        }
        
        // 主题项点击
        if (e.target.closest('.theme-item')) {
            const themeItem = e.target.closest('.theme-item');
            const theme = themeItem.getAttribute('data-theme');
            applyTheme(theme);
            hidePanel();
        }
        
        // 结构项点击
        if (e.target.closest('.structure-item')) {
            const structureItem = e.target.closest('.structure-item');
            const layout = structureItem.getAttribute('data-layout');
            applyStructure(layout);
            hidePanel();
        }
        
        // 节点样式应用按钮点击
        if (e.target.id === 'applyNodeStyle') {
            applyNodeStyle();
        }
        
        // 节点样式重置按钮点击
        if (e.target.id === 'resetNodeStyle') {
            resetNodeStyle();
        }
        
        // 基础样式应用按钮点击
        if (e.target.id === 'applyBasicStyle') {
            applyBasicStyle();
        }
        
        // 基础样式重置按钮点击
        if (e.target.id === 'resetBasicStyle') {
            resetBasicStyle();
        }
        
        // 大纲按钮点击
        if (e.target.id === 'expandAll') {
            expandAllNodes();
        } else if (e.target.id === 'collapseAll') {
            collapseAllNodes();
        }
        
        // 设置按钮点击
        if (e.target.id === 'saveSettings') {
            saveSettings();
        } else if (e.target.id === 'resetSettings') {
            resetSettings();
        }
    });
    
    // 点击外部关闭面板
    document.addEventListener('click', function(e) {
        const panel = document.getElementById('rightUnifiedPanel');
        const isClickInsidePanel = e.target.closest('#rightUnifiedPanel');
        const isClickOnToolbar = e.target.closest('.right-center-toolbar .btn');
        
        if (!isClickInsidePanel && !isClickOnToolbar && panel && panel.style.display !== 'none') {
            hidePanel();
        }
    });
}

// 显示面板
function showPanel(panelId) {
    const panel = document.getElementById('rightUnifiedPanel');
    const titleEl = document.getElementById('panelTitle');
    const contentEl = document.getElementById('panelContent');
    
    if (!panel || !titleEl || !contentEl) {
        console.error('统一面板元素未找到');
        return;
    }
    
    // 如果是同一个面板，直接隐藏
    if (currentOpenPanelId === panelId) {
        hidePanel();
        return;
    }
    
    const panelData = panelContents[panelId];
    if (!panelData) {
        console.error('面板内容未定义:', panelId);
        return;
    }
    
    // 重置面板位置样式，确保位置计算准确
    panel.style.position = 'fixed';
    panel.style.right = '';
    panel.style.left = '';
    panel.style.top = '';
    panel.style.bottom = '';
    
    // 更新面板内容
    titleEl.textContent = panelData.title;
    contentEl.innerHTML = panelData.content;
    
    // 获取对应的工具栏按钮
    const buttonId = panelId + 'Btn';
    const button = document.getElementById(buttonId);
    
    if (button) {
        // 获取按钮位置
        const buttonRect = button.getBoundingClientRect();
        
        // 设置面板位置 - 右侧居中
        const panelRight = 20; // 固定距离右侧边缘的距离
        const panelHeight = 400; // 面板预估高度
        const viewportHeight = window.innerHeight;
        const centeredTop = (viewportHeight - panelHeight) / 2;
        
        panel.style.right = panelRight + 'px';
        panel.style.top = centeredTop + 'px';
        
        // 移动工具栏按钮到左侧（与面板一起）
        const toolbar = document.querySelector('.right-center-toolbar');
        if (toolbar) {
            // 固定面板宽度300px
            const panelWidth = 300;
            // 获取当前工具栏的原始位置（从CSS或默认值）
            const originalRight = 20; // CSS中定义的原始位置
            // 计算当前应该移动到的位置
            const targetRight = originalRight + panelWidth + 20;
            toolbar.style.transition = 'right 0.3s ease';
            toolbar.style.right = targetRight + 'px';
        }
    } else {
        // 如果找不到按钮，使用默认位置
        panel.style.right = '20px';
        panel.style.top = '50%';
        panel.style.transform = 'translateY(-50%)';
    }
    
    // 显示面板
    panel.style.display = 'block';
    setTimeout(() => {
        panel.classList.add('show');
        
        // 如果是主题面板，初始化主题相关功能
        if (panelId === 'theme') {
            initThemePanel();
        }
    }, 10);
    
    currentOpenPanelId = panelId;
}

// 隐藏面板
function hidePanel() {
    const panel = document.getElementById('rightUnifiedPanel');
    if (!panel) return;
    
    panel.classList.remove('show');
    setTimeout(() => {
        panel.style.display = 'none';
        panel.style.right = '20px'; // 重置面板位置
        panel.style.top = '10px'; // 重置面板位置
        
        // 恢复工具栏按钮位置
        const toolbar = document.querySelector('.right-center-toolbar');
        if (toolbar) {
            // 恢复原始位置
            const originalRight = 20; // CSS中定义的原始位置
            toolbar.style.transition = 'right 0.3s ease';
            toolbar.style.right = originalRight + 'px';
        }
    }, 300);
    
    currentOpenPanelId = null;
}

// ==================== 功能函数 ====================

// 应用节点样式
function applyNodeStyle() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    const style = {
        fontSize: parseInt(document.getElementById('nodeFontSize').value),
        color: document.getElementById('nodeFontColor').value,
        backgroundColor: document.getElementById('nodeBgColor').value,
        borderColor: document.getElementById('nodeBorderColor').value,
        borderWidth: parseInt(document.getElementById('nodeBorderWidth').value),
        borderStyle: document.getElementById('nodeBorderStyle').value
    };
    
    if (window.mindMap) {
        window.mindMap.execCommand('SET_NODE_STYLE', window.selectedNode, style);
        window.toast.success('节点样式已应用');
    }
}

// 重置节点样式
function resetNodeStyle() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    const defaultStyle = {
        fontSize: 14,
        color: '#333333',
        backgroundColor: '#ffffff',
        borderColor: '#007bff',
        borderWidth: 1,
        borderStyle: 'solid'
    };
    
    // 重置表单
    document.getElementById('nodeFontSize').value = defaultStyle.fontSize;
    document.getElementById('nodeFontColor').value = defaultStyle.color;
    document.getElementById('nodeBgColor').value = defaultStyle.backgroundColor;
    document.getElementById('nodeBorderColor').value = defaultStyle.borderColor;
    document.getElementById('nodeBorderWidth').value = defaultStyle.borderWidth;
    document.getElementById('nodeBorderStyle').value = defaultStyle.borderStyle;
    
    if (window.mindMap) {
        window.mindMap.execCommand('SET_NODE_STYLE', window.selectedNode, defaultStyle);
        window.toast.success('节点样式已重置为默认值');
    }
}

// 应用基础样式
function applyBasicStyle() {
    const style = {
        lineColor: document.getElementById('lineColor').value,
        lineWidth: parseInt(document.getElementById('lineWidth').value),
        lineStyle: document.getElementById('lineStyle').value,
        canvasBgColor: document.getElementById('canvasBgColor').value
    };
    
    window.toast.info('基础样式设置已保存');
    localStorage.setItem('mindMapBasicStyle', JSON.stringify(style));
}

// 重置基础样式
function resetBasicStyle() {
    const defaultStyle = {
        lineColor: '#666666',
        lineWidth: 2,
        lineStyle: 'solid',
        canvasBgColor: '#f8f9fa'
    };
    
    document.getElementById('lineColor').value = defaultStyle.lineColor;
    document.getElementById('lineWidth').value = defaultStyle.lineWidth;
    document.getElementById('lineStyle').value = defaultStyle.lineStyle;
    document.getElementById('canvasBgColor').value = defaultStyle.canvasBgColor;
    
    window.toast.success('基础样式已重置为默认值');
    localStorage.removeItem('mindMapBasicStyle');
}

// 应用主题
function applyTheme(theme) {
    console.log('应用主题:', theme);
    console.log('window.mindMap:', window.mindMap);
    console.log('window.mindMap类型:', typeof window.mindMap);
    
    if (window.mindMap) {
        try {
            console.log('调用setTheme前，当前主题:', window.mindMap.getTheme());
            console.log('调用setTheme...');
            
            // 直接应用主题
            window.mindMap.setTheme(theme);
            
            console.log('调用setTheme后，当前主题:', window.mindMap.getTheme());
            
            // 更新主题选择状态
            updateThemeSelection(theme);
            
            // 显示成功消息
            const themeName = getThemeName(theme);
            console.log('主题应用成功:', themeName);
            
            if (window.toast) {
                window.toast.success(`已切换到${themeName}主题`);
            }
        } catch (error) {
            console.error('应用主题失败:', error);
            console.error('错误详情:', error.stack);
            
            if (window.toast) {
                window.toast.error('应用主题失败，请重试');
            }
        }
    } else {
        console.error('mindMap对象不存在');
        console.log('检查全局对象:', Object.keys(window).filter(k => k.includes('mind')));
        
        if (window.toast) {
            window.toast.error('思维导图未初始化');
        }
    }
}

// 获取主题名称
function getThemeName(themeValue) {
    // 首先尝试从主题插件中获取名称
    if (typeof window.simpleMindMapPluginThemes !== 'undefined') {
        try {
            const themePlugin = window.simpleMindMapPluginThemes;
            
            // 在浅色主题中查找
            const lightTheme = themePlugin.lightList?.find(t => t.value === themeValue);
            if (lightTheme) return lightTheme.name;
            
            // 在深色主题中查找
            const darkTheme = themePlugin.darkList?.find(t => t.value === themeValue);
            if (darkTheme) return darkTheme.name;
        } catch (error) {
            console.warn('从主题插件获取名称失败:', error);
        }
    }
    
    // 默认名称映射
    const defaultThemeNames = {
        'default': '默认主题',
        'skyGreen': '天空绿',
        'freshGreen': '清新绿',
        'dark': '深色主题',
        'darkBlack': '深黑主题',
        'classic2': '经典蓝',
        'classic3': '经典橙',
        'classic': '经典主题',
        'blackHumour': '黑色幽默',
        'lateNightOffice': '深夜办公室',
        'blackGold': '黑金',
        'orangeJuice': '橙汁',
        'neonLamp': '霓虹灯',
        'darkNightLceBlade': '暗夜冰刃',
        'dark2': '暗色2',
        'dark3': '暗色3',
        'dark4': '暗色4',
        'dark5': '暗色5',
        'dark6': '暗色6',
        'dark7': '暗色7'
    };
    
    return defaultThemeNames[themeValue] || themeValue;
}

// 更新主题选择状态
function updateThemeSelection(themeValue) {
    // 移除所有主题项的选中状态
    document.querySelectorAll('.theme-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 添加当前主题的选中状态
    const currentThemeItem = document.querySelector(`[data-theme="${themeValue}"]`);
    if (currentThemeItem) {
        currentThemeItem.classList.add('active');
    }
}

// 初始化主题面板
function initThemePanel() {
    // 初始化标签切换功能
    handleThemeTabSwitch();
    
    // 加载主题数据
    loadThemeData();
    
    // 获取当前主题并设置选中状态
    if (window.mindMap) {
        const currentTheme = window.mindMap.getTheme();
        updateThemeSelection(currentTheme);
    }
}

// 加载主题数据
function loadThemeData() {
    console.log('开始加载主题数据...');
    
    // 检查主题插件是否可用
    if (typeof window.simpleMindMapPluginThemes === 'undefined') {
        console.warn('主题插件未加载，使用默认主题');
        console.log('window.simpleMindMapPluginThemes:', window.simpleMindMapPluginThemes);
        console.log('检查全局对象:', Object.keys(window).filter(k => k.includes('simpleMindMap')));
        loadDefaultThemes();
        return;
    }
    
    try {
        const themePlugin = window.simpleMindMapPluginThemes;
        console.log('主题插件对象:', themePlugin);
        console.log('插件类型:', typeof themePlugin);
        console.log('插件属性:', Object.keys(themePlugin));
        
        // 直接访问主题列表
        let lightThemes = [];
        let darkThemes = [];
        
        // 从插件对象中获取主题列表
        if (themePlugin.lightList && Array.isArray(themePlugin.lightList)) {
            lightThemes = themePlugin.lightList;
            console.log('浅色主题数量:', lightThemes.length);
            console.log('浅色主题示例:', lightThemes.slice(0, 3));
        } else {
            console.warn('无法找到浅色主题列表，检查lightList属性');
            console.log('themePlugin.lightList:', themePlugin.lightList);
        }
        
        if (themePlugin.darkList && Array.isArray(themePlugin.darkList)) {
            darkThemes = themePlugin.darkList;
            console.log('深色主题数量:', darkThemes.length);
            console.log('深色主题示例:', darkThemes.slice(0, 3));
        } else {
            console.warn('无法找到深色主题列表，检查darkList属性');
            console.log('themePlugin.darkList:', themePlugin.darkList);
        }
        
        // 如果主题列表为空，尝试访问default属性
        if (lightThemes.length === 0 && themePlugin.default && themePlugin.default.lightList) {
            console.log('尝试通过default属性访问浅色主题');
            lightThemes = themePlugin.default.lightList;
        }
        
        if (darkThemes.length === 0 && themePlugin.default && themePlugin.default.darkList) {
            console.log('尝试通过default属性访问深色主题');
            darkThemes = themePlugin.default.darkList;
        }
        
        // 渲染主题列表
        console.log('渲染浅色主题列表，数量:', lightThemes.length);
        renderThemeList('lightThemes', lightThemes);
        
        console.log('渲染深色主题列表，数量:', darkThemes.length);
        renderThemeList('darkThemes', darkThemes);
        
        // 经典主题（合并浅色和深色中的经典主题）
        const classicThemes = [
            ...lightThemes.filter(t => t && t.value && t.value.includes('classic')),
            ...darkThemes.filter(t => t && t.value && (t.value.includes('classic') || t.value === 'classic'))
        ];
        console.log('经典主题数量:', classicThemes.length);
        renderThemeList('classicThemes', classicThemes);
        
        // 如果没有主题，使用默认主题
        if (lightThemes.length === 0 && darkThemes.length === 0) {
            console.warn('主题数据为空，使用默认主题');
            loadDefaultThemes();
        } else {
            console.log('主题数据加载成功！');
            console.log('总计浅色主题:', lightThemes.length);
            console.log('总计深色主题:', darkThemes.length);
            console.log('总计经典主题:', classicThemes.length);
        }
        
    } catch (error) {
        console.error('加载主题数据失败:', error);
        console.error('错误详情:', error.stack);
        loadDefaultThemes();
    }
}

// 渲染主题列表
function renderThemeList(containerId, themes) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    if (!themes || themes.length === 0) {
        container.innerHTML = '<div class="theme-empty">暂无主题</div>';
        return;
    }
    
    let html = '';
    themes.forEach(theme => {
        const themeColor = getThemePreviewColor(theme.theme);
        html += `
            <div class="theme-item" data-theme="${theme.value}">
                <div class="theme-preview" style="background: ${themeColor}">
                    <div class="theme-preview-inner">
                        <div class="preview-root" style="background: ${theme.theme?.root?.fillColor || '#007bff'}"></div>
                        <div class="preview-branch" style="background: ${theme.theme?.second?.fillColor || '#28a745'}"></div>
                    </div>
                </div>
                <div class="theme-name">${theme.name}</div>
            </div>
        `;
    });
    
    
    container.innerHTML = html;
    
    // 重新绑定主题点击事件
    bindThemeItemEvents();
}

// 获取主题预览颜色
function getThemePreviewColor(themeConfig) {
    if (!themeConfig) return '#f8f9fa';
    
    // 优先使用背景色
    if (themeConfig.backgroundColor) {
        return themeConfig.backgroundColor;
    }
    
    // 其次使用根节点填充色
    if (themeConfig.root?.fillColor) {
        return themeConfig.root.fillColor;
    }
    
    // 最后使用默认颜色
    return '#f8f9fa';
}

// 加载默认主题（当插件不可用时）
function loadDefaultThemes() {
    console.log('加载默认主题...');
    
    const defaultThemes = [
        { value: 'default', name: '默认主题', theme: { backgroundColor: '#f7faf5' } },
        { value: 'skyGreen', name: '天空绿', theme: { backgroundColor: '#54a55c' } },
        { value: 'freshGreen', name: '清新绿', theme: { backgroundColor: '#28a745' } },
        { value: 'dark', name: '深色主题', theme: { backgroundColor: '#2c3550' } },
        { value: 'darkBlack', name: '深黑主题', theme: { backgroundColor: '#000000' } },
        { value: 'classic', name: '经典主题', theme: { backgroundColor: '#f0f0f0' } },
        { value: 'classic2', name: '经典蓝', theme: { backgroundColor: '#000bff' } },
        { value: 'classic3', name: '经典橙', theme: { backgroundColor: '#f83c64' } },
        { value: 'classic4', name: '经典绿', theme: { backgroundColor: '#00ff00' } },
        { value: 'classic5', name: '经典紫', theme: { backgroundColor: '#800080' } }
    ];
    
    console.log('默认主题数量:', defaultThemes.length);
    
    // 浅色主题（不包含dark的）
    const lightThemes = defaultThemes.filter(t => !t.value.includes('dark'));
    console.log('浅色默认主题:', lightThemes.length);
    renderThemeList('lightThemes', lightThemes);
    
    // 深色主题（包含dark的）
    const darkThemes = defaultThemes.filter(t => t.value.includes('dark'));
    console.log('深色默认主题:', darkThemes.length);
    renderThemeList('darkThemes', darkThemes);
    
    // 经典主题（包含classic的）
    const classicThemes = defaultThemes.filter(t => t.value.includes('classic'));
    console.log('经典默认主题:', classicThemes.length);
    renderThemeList('classicThemes', classicThemes);
}

// 绑定主题项事件
function bindThemeItemEvents() {
    document.querySelectorAll('.theme-item').forEach(item => {
        item.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            applyTheme(theme);
        });
    });
}

// 处理主题标签切换
function handleThemeTabSwitch() {
    const themeTabs = document.querySelectorAll('.theme-tab');
    const themeLists = document.querySelectorAll('.theme-list');
    
    themeTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // 更新标签状态
            themeTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 显示对应的主题列表
            themeLists.forEach(list => {
                list.style.display = 'none';
            });
            
            const targetList = document.getElementById(targetTab + 'Themes');
            if (targetList) {
                targetList.style.display = 'block';
            }
        });
    });
}

// 应用结构
function applyStructure(layout) {
    if (window.mindMap) {
        window.mindMap.setLayout(layout);
        window.toast.success(`已切换到${layout}结构`);
    }
}

// 更新大纲内容
function updateOutlineContent() {
    const outlineContent = document.getElementById('outlineContent');
    if (!outlineContent || !window.mindMap) return;
    
    const data = window.mindMap.getData();
    if (!data || !data.root) {
        outlineContent.innerHTML = '<p class="text-muted">暂无数据</p>';
        return;
    }
    
    let html = '<ul class="outline-tree">';
    html += buildOutlineTree(data.root, 0);
    html += '</ul>';
    
    outlineContent.innerHTML = html;
}

// 构建大纲树
function buildOutlineTree(node, level) {
    if (!node) return '';
    
    const nodeText = node.data?.text || '未命名节点';
    const cleanText = nodeText.replace(/<[^>]*>/g, '').substring(0, 50);
    const hasChildren = node.children && node.children.length > 0;
    
    let html = `<li class="outline-level-${level}">`;
    html += `<div class="outline-node">`;
    
    if (hasChildren) {
        html += `<span class="outline-toggle">▶</span>`;
    } else {
        html += '<span class="outline-spacer"></span>';
    }
    
    html += `<span class="outline-text">${cleanText}</span>`;
    html += '</div>';
    
    if (hasChildren) {
        html += '<ul class="outline-children">';
        node.children.forEach(child => {
            html += buildOutlineTree(child, level + 1);
        });
        html += '</ul>';
    }
    
    html += '</li>';
    return html;
}

// 展开所有节点
function expandAllNodes() {
    if (window.mindMap) {
        window.mindMap.execCommand('EXPAND_ALL');
        updateOutlineContent();
        window.toast.success('已展开所有节点');
    }
}

// 收起所有节点
function collapseAllNodes() {
    if (window.mindMap) {
        window.mindMap.execCommand('COLLAPSE_ALL');
        updateOutlineContent();
        window.toast.success('已收起所有节点');
    }
}

// 加载设置
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('mindMapSettings') || '{}');

    const autoSaveEl = document.getElementById('enableAutoSave');
    if (autoSaveEl) autoSaveEl.checked = settings.enableAutoSave !== false;

    const historyEl = document.getElementById('enableHistory');
    if (historyEl) historyEl.checked = settings.enableHistory !== false;

    const shortcutsEl = document.getElementById('enableShortcuts');
    if (shortcutsEl) shortcutsEl.checked = settings.enableShortcuts !== false;
}

// 保存设置
function saveSettings() {
    const settings = {
        enableAutoSave: document.getElementById('enableAutoSave')?.checked || false,
        enableHistory: document.getElementById('enableHistory')?.checked || false,
        enableShortcuts: document.getElementById('enableShortcuts')?.checked || false
    };

    localStorage.setItem('mindMapSettings', JSON.stringify(settings));
    window.toast.success('设置已保存');
}

// 重置设置
function resetSettings() {
    if (window.toast && window.toast.confirm) {
        window.toast.confirm('确定要重置所有设置为默认值吗？')
            .then(confirmed => {
                if (confirmed) {
                    localStorage.removeItem('mindMapSettings');
                    loadSettings();
                    window.toast.success('设置已重置为默认值');
                }
            });
    } else {
        localStorage.removeItem('mindMapSettings');
        loadSettings();
        window.toast.success('设置已重置为默认值');
    }
}

// 导出函数
window.rightToolbar = {
    initRightToolbar,
    applyNodeStyle,
    resetNodeStyle,
    applyBasicStyle,
    resetBasicStyle,
    applyTheme,
    applyStructure,
    updateOutlineContent,
    expandAllNodes,
    collapseAllNodes,
    loadSettings,
    saveSettings,
    resetSettings
};

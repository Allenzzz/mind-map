// 思维导图工具函数库

// 全局变量
let mindMap = null;
let selectedNode = null;

// 初始化思维导图
function initMindMap(containerId) {
    const container = document.getElementById(containerId);

    if (!container) {
        console.error('思维导图容器未找到:', containerId);
        return null;
    }


    // 检查SimpleMindMap库是否加载
    if (typeof SimpleMindMap === 'undefined') {
        console.error('SimpleMindMap库未加载！');
        window.toast.error('SimpleMindMap库未加载，请检查static/js/simpleMindMap.umd.min.js是否已正确引入');
        return null;
    }

    // console.log('SimpleMindMap库已加载:', typeof SimpleMindMap);
    
    // 检查主题插件是否加载
    if (typeof simpleMindMapPluginThemes !== 'undefined') {
        console.log('主题插件已加载:', simpleMindMapPluginThemes);
        console.log('主题插件类型:', typeof simpleMindMapPluginThemes);
        console.log('主题插件属性:', Object.keys(simpleMindMapPluginThemes));
        
        // 主题插件可能不是一个构造函数，而是一个包含主题数据的对象
        // 尝试使用主题插件中的数据定义主题
        try {
            const themePlugin = simpleMindMapPluginThemes;
            
            // 检查是否有lightList和darkList
            if (themePlugin.lightList && Array.isArray(themePlugin.lightList)) {
                console.log('注册浅色主题:', themePlugin.lightList.length);
                themePlugin.lightList.forEach(theme => {
                    if (theme && theme.value && theme.theme) {
                        // 使用MindMap.defineTheme定义主题
                        SimpleMindMap.defineTheme(theme.value, theme.theme);
                        console.log('定义主题:', theme.value);
                    }
                });
            }
            
            if (themePlugin.darkList && Array.isArray(themePlugin.darkList)) {
                console.log('注册深色主题:', themePlugin.darkList.length);
                themePlugin.darkList.forEach(theme => {
                    if (theme && theme.value && theme.theme) {
                        // 使用MindMap.defineTheme定义主题
                        SimpleMindMap.defineTheme(theme.value, theme.theme);
                        console.log('定义主题:', theme.value);
                    }
                });
            }
            
            console.log('主题插件数据已注册为SimpleMindMap主题');
        } catch (error) {
            console.error('注册主题插件数据失败:', error);
        }
    } else {
        console.warn('主题插件未加载，主题功能可能受限');
    }

    // 初始化数据 - SimpleMindMap构造函数期望的是root对象
    const initRootData = {
        "data": {
            "text": "根节点",
            "expand": true,
            "isActive": false
        },
        "children": [{
            "data": {
                "text": "二级节点",
                "generalization": {
                    "text": "概要",
                    "expand": true,
                    "isActive": false
                },
                "expand": true,
                "isActive": false
            },
            "children": [{
                "data": {
                    "text": "分支主题",
                    "expand": true,
                    "isActive": false
                },
                "children": []
            }, {
                "data": {
                    "text": "分支主题",
                    "expand": true,
                    "isActive": false
                },
                "children": []
            }, {
                "data": {
                    "text": "<a href='http://lxqnsys.com/' target='_blank'>理想去年实验室</a>",
                    "richText": true
                },
                "children": []
            }]
        }]
    };

    // 完整数据（用于setFullData）
    const initFullData = {
        "layout": "logicalStructure",
        "root": initRootData,
        "theme": {
            "template": "classic4",
            "config": {}
        },
        "view": {
            "transform": {
                "scaleX": 1,
                "scaleY": 1,
                "shear": 0,
                "rotate": 0,
                "translateX": 0,
                "translateY": 0,
                "originX": 0,
                "originY": 0,
                "a": 1,
                "b": 0,
                "c": 0,
                "d": 1,
                "e": 0,
                "f": 0
            },
            "state": {
                "scale": 1,
                "x": 0,
                "y": 0,
                "sx": 0,
                "sy": 0
            }
        },
        "config": {}
    };


    // 初始化配置
    const theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'default';
    // console.log('主题设置:', theme);

    // 初始化思维导图 - 使用与web项目相同的示例数据
    try {
        window.mindMap = new SimpleMindMap({
            el: container,
            data: initRootData,  // 使用root数据，不是完整数据
            theme: theme,
            layout: 'logicalStructure',
            readonly: false,
            enableFreeDrag: true,
            mousewheelAction: 'move',  // 改为拖动位置，而不是缩放

            // 添加更多调试选项
            debug: true,
            fit: true,  // 自动适应容器

        });

        // console.log('思维导图初始化成功！');

    } catch (error) {
        console.error('思维导图初始化失败:', error);
        return null;
    }

    // 设置全局变量
    mindMap = window.mindMap;
    selectedNode = null;

    // 绑定节点选择事件 - 确保全局变量更新
    mindMap.on('node_click', function (node) {
        selectedNode = node;
        window.selectedNode = node; // 更新全局变量
        // console.log('节点点击选中:', node);
    });

    mindMap.on('node_active', function (node) {
        selectedNode = node;
        window.selectedNode = node; // 更新全局变量
        // console.log('节点激活选中:', node);
    });

    mindMap.on('node_active_change', function (node) {
        selectedNode = node;
        window.selectedNode = node; // 更新全局变量
        // console.log('节点选中状态变化:', node);
    });

    // 初始化时也设置全局变量
    window.selectedNode = selectedNode;

    return mindMap;
}



// 绑定工具栏事件 - 使用模块化工具栏
function bindToolbarEvents() {
    if (!mindMap) {
        console.error('思维导图未初始化');
        return;
    }

    // console.log('使用模块化工具栏初始化...');

    // 初始化各工具栏模块
    if (window.topToolbar && typeof window.topToolbar.initTopToolbar === 'function') {
        window.topToolbar.initTopToolbar();
    } else {
        console.error('顶部工具栏模块未加载');
    }

    if (window.rightToolbar && typeof window.rightToolbar.initRightToolbar === 'function') {
        window.rightToolbar.initRightToolbar();
    } else {
        console.error('右侧工具栏模块未加载');
        console.log('window.rightToolbar:', window.rightToolbar);
    }
    
    if (window.bottomToolbar && typeof window.bottomToolbar.initBottomToolbar === 'function') {
        window.bottomToolbar.initBottomToolbar();
    } else {
        console.error('底部工具栏模块未加载');
    }
}

// 保存思维导图
function saveMindMap(data, filename = null) {
    const payload = {
        data: JSON.stringify(data),
        filename: filename || 'mindmap_' + Date.now()
    };

    axios.post('/save/', payload)
        .then(response => {
            if (response.data.status === 'success') {
                window.toast.success('保存成功！文件名: ' + response.data.filename);
            } else {
                window.toast.error('保存失败: ' + response.data.message);
            }
        })
        .catch(error => {
            window.toast.error('保存失败: ' + error.message);
        });
}

// 主题切换功能
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    themeToggle.addEventListener('click', function () {
        const isDark = document.body.classList.toggle('dark-mode');
        const icon = this.querySelector('i');
        icon.className = isDark ? 'bi bi-sun' : 'bi bi-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');

        // 更新Bootstrap主题
        document.documentElement.setAttribute('data-bs-theme', isDark ? 'dark' : 'light');

        // 更新思维导图主题
        if (mindMap) {
            mindMap.setTheme(isDark ? 'dark' : 'default');
        }
    });

    // 初始化主题
    const savedTheme = localStorage.getItem('theme') || 'light';
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        const icon = themeToggle.querySelector('i');
        if (icon) icon.className = 'bi bi-sun';
    }
}

// 页面初始化
function initPage() {
    // 初始化主题切换
    initThemeToggle();

    // 初始化思维导图
    const mindMapInstance = initMindMap('mindMapContainer');

    if (mindMapInstance) {
        // 延迟绑定工具栏事件，确保DOM完全加载
        setTimeout(() => {
            bindToolbarEvents();
        }, 100);
        // console.log('思维导图页面初始化完成');
    } else {
        console.error('思维导图初始化失败');
    }
}

// DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPage);
} else {
    initPage();
}

// 导出函数供外部使用
window.mindMapTools = {
    initMindMap,
    bindToolbarEvents,
    saveMindMap,
    initThemeToggle,
    initPage,
    getMindMap: () => mindMap,
    getSelectedNode: () => selectedNode
};

// 右侧工具栏功能实现
// 依赖：mindMap, selectedNode 全局变量

// 初始化右侧工具栏
function initRightToolbar() {
    if (!window.mindMap) {
        console.error('思维导图未初始化，无法初始化右侧工具栏');
        return;
    }
    
    console.log('初始化右侧工具栏...');
    
    // 绑定右侧工具栏事件
    bindRightToolbarEvents();
    
    // 初始化样式面板
    initStylePanels();
}

// 绑定右侧工具栏事件
function bindRightToolbarEvents() {
    // 样式相关按钮
    document.getElementById('nodeStyleBtn')?.addEventListener('click', handleNodeStyle);
    document.getElementById('basicStyleBtn')?.addEventListener('click', handleBasicStyle);
    document.getElementById('themeBtn')?.addEventListener('click', handleTheme);
    document.getElementById('structureBtn')?.addEventListener('click', handleStructure);
    document.getElementById('outlineBtn')?.addEventListener('click', handleOutline);
    document.getElementById('settingsBtn')?.addEventListener('click', handleSettings);
}

// 初始化样式面板
function initStylePanels() {
    // 创建节点样式面板
    createNodeStylePanel();
    
    // 创建基础样式面板
    createBasicStylePanel();
    
    // 创建主题选择面板
    createThemePanel();
    
    // 创建结构选择面板
    createStructurePanel();
    
    // 创建大纲面板
    createOutlinePanel();
    
    // 创建设置面板
    createSettingsPanel();
}

// ==================== 面板创建函数 ====================

// 创建节点样式面板
function createNodeStylePanel() {
    const panel = document.createElement('div');
    panel.id = 'nodeStylePanel';
    panel.className = 'style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>节点样式</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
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
            <div class="style-group">
                <label>形状</label>
                <select id="nodeShape">
                    <option value="rectangle" selected>矩形</option>
                    <option value="circle">圆形</option>
                    <option value="diamond">菱形</option>
                    <option value="parallelogram">平行四边形</option>
                </select>
            </div>
            <div class="style-group">
                <label>字体粗细</label>
                <select id="nodeFontWeight">
                    <option value="normal">正常</option>
                    <option value="bold" selected>加粗</option>
                    <option value="bolder">更粗</option>
                    <option value="lighter">更细</option>
                </select>
            </div>
            <div class="style-group">
                <label>字体样式</label>
                <select id="nodeFontStyle">
                    <option value="normal" selected>正常</option>
                    <option value="italic">斜体</option>
                    <option value="oblique">倾斜</option>
                </select>
            </div>
            <div class="panel-actions">
                <button id="applyNodeStyle" class="btn btn-primary">应用样式</button>
                <button id="resetNodeStyle" class="btn btn-secondary">重置样式</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    document.getElementById('applyNodeStyle')?.addEventListener('click', applyNodeStyle);
    document.getElementById('resetNodeStyle')?.addEventListener('click', resetNodeStyle);
}

// 创建基础样式面板
function createBasicStylePanel() {
    const panel = document.createElement('div');
    panel.id = 'basicStylePanel';
    panel.className = 'style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>基础样式</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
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
                    <option value="curve">曲线</option>
                    <option value="straight">直线</option>
                </select>
            </div>
            <div class="style-group">
                <label>连线箭头</label>
                <select id="lineArrow">
                    <option value="none">无箭头</option>
                    <option value="triangle" selected>三角形</option>
                    <option value="circle">圆形</option>
                    <option value="diamond">菱形</option>
                </select>
            </div>
            <div class="style-group">
                <label>背景颜色</label>
                <input type="color" id="canvasBgColor" value="#f8f9fa">
            </div>
            <div class="style-group">
                <label>网格显示</label>
                <input type="checkbox" id="showGrid" checked>
            </div>
            <div class="style-group">
                <label>网格颜色</label>
                <input type="color" id="gridColor" value="#e9ecef">
            </div>
            <div class="style-group">
                <label>网格大小</label>
                <input type="range" id="gridSize" min="10" max="100" value="20">
            </div>
            <div class="panel-actions">
                <button id="applyBasicStyle" class="btn btn-primary">应用样式</button>
                <button id="resetBasicStyle" class="btn btn-secondary">重置样式</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    document.getElementById('applyBasicStyle')?.addEventListener('click', applyBasicStyle);
    document.getElementById('resetBasicStyle')?.addEventListener('click', resetBasicStyle);
}

// 创建主题选择面板
function createThemePanel() {
    const panel = document.createElement('div');
    panel.id = 'themePanel';
    panel.className = 'style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>主题选择</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
            <div class="theme-grid">
                <div class="theme-item" data-theme="default">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>
                    <div class="theme-name">默认主题</div>
                </div>
                <div class="theme-item" data-theme="dark">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);"></div>
                    <div class="theme-name">深色主题</div>
                </div>
                <div class="theme-item" data-theme="classic">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);"></div>
                    <div class="theme-name">经典主题</div>
                </div>
                <div class="theme-item" data-theme="fresh">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);"></div>
                    <div class="theme-name">清新主题</div>
                </div>
                <div class="theme-item" data-theme="warm">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);"></div>
                    <div class="theme-name">温暖主题</div>
                </div>
                <div class="theme-item" data-theme="cool">
                    <div class="theme-preview" style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);"></div>
                    <div class="theme-name">凉爽主题</div>
                </div>
            </div>
            <div class="panel-actions">
                <button id="customizeTheme" class="btn btn-secondary">自定义主题</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    // 绑定主题选择事件
    panel.querySelectorAll('.theme-item').forEach(item => {
        item.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            applyTheme(theme);
        });
    });
    
    document.getElementById('customizeTheme')?.addEventListener('click', customizeTheme);
}

// 创建结构选择面板
function createStructurePanel() {
    const panel = document.createElement('div');
    panel.id = 'structurePanel';
    panel.className = 'style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>结构选择</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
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
                <div class="structure-item" data-layout="organizationStructure">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; flex-direction: column; align-items: center;">
                            <div style="width: 80px; height: 35px; background: #007bff; margin: 5px;"></div>
                            <div style="width: 60px; height: 25px; background: #28a745; margin: 2px;"></div>
                            <div style="width: 60px; height: 25px; background: #28a745; margin: 2px;"></div>
                        </div>
                    </div>
                    <div class="structure-name">组织结构图</div>
                </div>
                <div class="structure-item" data-layout="catalogOrganization">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; flex-direction: column;">
                            <div style="width: 70px; height: 25px; background: #007bff; margin: 2px;"></div>
                            <div style="width: 60px; height: 20px; background: #28a745; margin-left: 15px; margin: 2px;"></div>
                            <div style="width: 60px; height: 20px; background: #28a745; margin-left: 15px; margin: 2px;"></div>
                        </div>
                    </div>
                    <div class="structure-name">目录组织图</div>
                </div>
                <div class="structure-item" data-layout="timeline">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; align-items: center;">
                            <div style="width: 25px; height: 25px; background: #007bff; border-radius: 50%; margin: 5px;"></div>
                            <div style="width: 40px; height: 3px; background: #666; margin: 5px;"></div>
                            <div style="width: 25px; height: 25px; background: #28a745; border-radius: 50%; margin: 5px;"></div>
                        </div>
                    </div>
                    <div class="structure-name">时间轴</div>
                </div>
                <div class="structure-item" data-layout="fishbone">
                    <div class="structure-preview">
                        <div class="structure-demo" style="display: flex; align-items: center;">
                            <div style="width: 40px; height: 3px; background: #666; margin: 5px;"></div>
                            <div style="width: 25px; height: 25px; background: #007bff; margin: 5px;"></div>
                            <div style="width: 40px; height: 3px; background: #666; margin: 5px;"></div>
                        </div>
                    </div>
                    <div class="structure-name">鱼骨图</div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    // 绑定结构选择事件
    panel.querySelectorAll('.structure-item').forEach(item => {
        item.addEventListener('click', function() {
            const layout = this.getAttribute('data-layout');
            applyStructure(layout);
        });
    });
}

// 创建大纲面板
function createOutlinePanel() {
    const panel = document.createElement('div');
    panel.id = 'outlinePanel';
    panel.className = 'style-panel outline-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>大纲视图</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
            <div id="outlineContent" class="outline-content">
                <!-- 大纲内容将通过JavaScript动态生成 -->
            </div>
            <div class="panel-actions">
                <button id="expandAll" class="btn btn-sm btn-outline-primary">全部展开</button>
                <button id="collapseAll" class="btn btn-sm btn-outline-secondary">全部收起</button>
                <button id="exportOutline" class="btn btn-sm btn-outline-success">导出大纲</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    document.getElementById('expandAll')?.addEventListener('click', expandAllNodes);
    document.getElementById('collapseAll')?.addEventListener('click', collapseAllNodes);
    document.getElementById('exportOutline')?.addEventListener('click', exportOutline);
}

// 创建设置面板
function createSettingsPanel() {
    const panel = document.createElement('div');
    panel.id = 'settingsPanel';
    panel.className = 'style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>设置</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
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
                <div class="setting-item">
                    <label>
                        <input type="checkbox" id="enableDrag" checked>
                        启用拖拽
                    </label>
                </div>
                <div class="setting-item">
                    <label>
                        <input type="checkbox" id="enableMouseWheelZoom" checked>
                        启用鼠标滚轮缩放
                    </label>
                </div>
            </div>
            
            <div class="settings-group">
                <h6>显示设置</h6>
                <div class="setting-item">
                    <label>默认字体大小</label>
                    <input type="range" id="defaultFontSize" min="12" max="24" value="14">
                    <span id="fontSizeValue">14px</span>
                </div>
                <div class="setting-item">
                    <label>连线默认宽度</label>
                    <input type="range" id="defaultLineWidth" min="1" max="5" value="2">
                    <span id="lineWidthValue">2px</span>
                </div>
                <div class="setting-item">
                    <label>节点默认间距</label>
                    <input type="range" id="nodeSpacing" min="10" max="50" value="20">
                    <span id="spacingValue">20px</span>
                </div>
                <div class="setting-item">
                    <label>画布背景</label>
                    <input type="color" id="canvasBackground" value="#f8f9fa">
                </div>
            </div>
            
            <div class="settings-group">
                <h6>导出设置</h6>
                <div class="setting-item">
                    <label>默认导出格式</label>
                    <select id="defaultExportFormat">
                        <option value="json">JSON</option>
                        <option value="png">PNG</option>
                        <option value="svg">SVG</option>
                        <option value="pdf">PDF</option>
                    </select>
                </div>
                <div class="setting-item">
                    <label>导出图片质量</label>
                    <input type="range" id="exportQuality" min="50" max="100" value="90">
                    <span id="qualityValue">90%</span>
                </div>
                <div class="setting-item">
                    <label>导出包含水印</label>
                    <input type="checkbox" id="includeWatermark" checked>
                </div>
            </div>
            
            <div class="panel-actions">
                <button id="saveSettings" class="btn btn-primary">保存设置</button>
                <button id="resetSettings" class="btn btn-secondary">重置设置</button>
                <button id="exportSettings" class="btn btn-outline-success">导出设置</button>
                <button id="importSettings" class="btn btn-outline-primary">导入设置</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    // 绑定设置事件
    document.getElementById('defaultFontSize')?.addEventListener('input', function() {
        document.getElementById('fontSizeValue').textContent = this.value + 'px';
    });
    
    document.getElementById('defaultLineWidth')?.addEventListener('input', function() {
        document.getElementById('lineWidthValue').textContent = this.value + 'px';
    });
    
    document.getElementById('nodeSpacing')?.addEventListener('input', function() {
        document.getElementById('spacingValue').textContent = this.value + 'px';
    });
    
    document.getElementById('exportQuality')?.addEventListener('input', function() {
        document.getElementById('qualityValue').textContent = this.value + '%';
    });
    
    document.getElementById('saveSettings')?.addEventListener('click', saveSettings);
    document.getElementById('resetSettings')?.addEventListener('click', resetSettings);
    document.getElementById('exportSettings')?.addEventListener('click', exportSettings);
    document.getElementById('importSettings')?.addEventListener('click', importSettings);
}

// ==================== 面板处理函数 ====================

// 显示/隐藏面板
function showPanel(panelId) {
    // 隐藏所有面板
    document.querySelectorAll('.style-panel').forEach(panel => {
        panel.style.display = 'none';
    });
    
    // 显示指定面板
    const panel = document.getElementById(panelId);
    if (panel) {
        panel.style.display = 'block';
        
        // 如果是大纲面板，更新内容
        if (panelId === 'outlinePanel') {
            updateOutlineContent();
        }
        
        // 如果是设置面板，加载设置
        if (panelId === 'settingsPanel') {
            loadSettings();
        }
    }
}

// 节点样式处理
function handleNodeStyle() {
    showPanel('nodeStylePanel');
    
    // 如果已选择节点，加载节点样式
    if (window.selectedNode) {
        loadNodeStyle(window.selectedNode);
    }
}

// 基础样式处理
function handleBasicStyle() {
    showPanel('basicStylePanel');
}

// 主题处理
function handleTheme() {
    showPanel('themePanel');
}

// 结构处理
function handleStructure() {
    showPanel('structurePanel');
}

// 大纲处理
function handleOutline() {
    showPanel('outlinePanel');
}

// 设置处理
function handleSettings() {
    showPanel('settingsPanel');
}

// ==================== 样式应用函数 ====================

// 加载节点样式
function loadNodeStyle(node) {
    if (!node || !node.data) return;
    
    const data = node.data;
    
    // 设置表单值
    document.getElementById('nodeFontSize').value = data.fontSize || 14;
    document.getElementById('nodeFontColor').value = data.color || '#333333';
    document.getElementById('nodeBgColor').value = data.backgroundColor || '#ffffff';
    document.getElementById('nodeBorderColor').value = data.borderColor || '#007bff';
    document.getElementById('nodeBorderWidth').value = data.borderWidth || 1;
    document.getElementById('nodeBorderStyle').value = data.borderStyle || 'solid';
    document.getElementById('nodeShape').value = data.shape || 'rectangle';
    document.getElementById('nodeFontWeight').value = data.fontWeight || 'bold';
    document.getElementById('nodeFontStyle').value = data.fontStyle || 'normal';
}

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
        borderStyle: document.getElementById('nodeBorderStyle').value,
        shape: document.getElementById('nodeShape').value,
        fontWeight: document.getElementById('nodeFontWeight').value,
        fontStyle: document.getElementById('nodeFontStyle').value
    };
    
    window.mindMap.execCommand('SET_NODE_STYLE', window.selectedNode, style);
    window.toast.success('节点样式已应用');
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
        borderStyle: 'solid',
        shape: 'rectangle',
        fontWeight: 'bold',
        fontStyle: 'normal'
    };
    
    // 重置表单
    loadNodeStyle({ data: defaultStyle });
    
    window.mindMap.execCommand('SET_NODE_STYLE', window.selectedNode, defaultStyle);
    window.toast.success('节点样式已重置为默认值');
}

// 应用基础样式
function applyBasicStyle() {
    const style = {
        lineColor: document.getElementById('lineColor').value,
        lineWidth: parseInt(document.getElementById('lineWidth').value),
        lineStyle: document.getElementById('lineStyle').value,
        lineArrow: document.getElementById('lineArrow').value,
        canvasBgColor: document.getElementById('canvasBgColor').value,
        showGrid: document.getElementById('showGrid').checked,
        gridColor: document.getElementById('gridColor').value,
        gridSize: parseInt(document.getElementById('gridSize').value)
    };
    
    // 这里需要调用相应的API来应用基础样式
    // 由于SimpleMindMap API限制，部分功能可能需要插件支持
    window.toast.info('基础样式设置已保存，部分功能需要插件支持');
    
    // 保存到本地存储
    localStorage.setItem('mindMapBasicStyle', JSON.stringify(style));
}

// 重置基础样式
function resetBasicStyle() {
    const defaultStyle = {
        lineColor: '#666666',
        lineWidth: 2,
        lineStyle: 'solid',
        lineArrow: 'triangle',
        canvasBgColor: '#f8f9fa',
        showGrid: true,
        gridColor: '#e9ecef',
        gridSize: 20
    };
    
    // 重置表单
    document.getElementById('lineColor').value = defaultStyle.lineColor;
    document.getElementById('lineWidth').value = defaultStyle.lineWidth;
    document.getElementById('lineStyle').value = defaultStyle.lineStyle;
    document.getElementById('lineArrow').value = defaultStyle.lineArrow;
    document.getElementById('canvasBgColor').value = defaultStyle.canvasBgColor;
    document.getElementById('showGrid').checked = defaultStyle.showGrid;
    document.getElementById('gridColor').value = defaultStyle.gridColor;
    document.getElementById('gridSize').value = defaultStyle.gridSize;
    
    window.toast.success('基础样式已重置为默认值');
    localStorage.removeItem('mindMapBasicStyle');
}

// 应用主题
function applyTheme(theme) {
    window.mindMap.setTheme(theme);
    window.toast.success(`已切换到${theme}主题`);
    document.getElementById('themePanel').style.display = 'none';
}

// 自定义主题
function customizeTheme() {
    window.toast.info('自定义主题功能将在后续版本实现');
}

// 应用结构
function applyStructure(layout) {
    window.mindMap.setLayout(layout);
    window.toast.success(`已切换到${layout}结构`);
    document.getElementById('structurePanel').style.display = 'none';
}

// ==================== 大纲相关函数 ====================

// 更新大纲内容
function updateOutlineContent() {
    const outlineContent = document.getElementById('outlineContent');
    if (!outlineContent) return;
    
    const data = window.mindMap.getData();
    if (!data || !data.root) {
        outlineContent.innerHTML = '<p class="text-muted">暂无数据</p>';
        return;
    }
    
    let html = '<ul class="outline-tree">';
    html += buildOutlineTree(data.root, 0);
    html += '</ul>';
    
    outlineContent.innerHTML = html;
    
    // 绑定大纲节点点击事件
    outlineContent.querySelectorAll('.outline-node').forEach(node => {
        node.addEventListener('click', function() {
            const nodeId = this.getAttribute('data-node-id');
            focusNodeById(nodeId);
        });
    });
}

// 构建大纲树
function buildOutlineTree(node, level) {
    if (!node) return '';
    
    const nodeText = node.data?.text || '未命名节点';
    const cleanText = nodeText.replace(/<[^>]*>/g, '').substring(0, 50);
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = node.data?.expand !== false;
    
    let html = `<li class="outline-level-${level}">`;
    html += `<div class="outline-node" data-node-id="${node.data?.uid || ''}">`;
    
    if (hasChildren) {
        html += `<span class="outline-toggle">${isExpanded ? '▼' : '▶'}</span>`;
    } else {
        html += '<span class="outline-spacer"></span>';
    }
    
    html += `<span class="outline-text">${cleanText}</span>`;
    html += '</div>';
    
    if (hasChildren && isExpanded) {
        html += '<ul class="outline-children">';
        node.children.forEach(child => {
            html += buildOutlineTree(child, level + 1);
        });
        html += '</ul>';
    }
    
    html += '</li>';
    return html;
}

// 通过ID聚焦节点
function focusNodeById(nodeId) {
    // 这里需要实现通过节点ID找到并聚焦节点的逻辑
    // 由于SimpleMindMap API限制，可能需要遍历节点树
    window.toast.info('聚焦节点功能将在后续版本实现');
}

// 展开所有节点
function expandAllNodes() {
    window.mindMap.execCommand('EXPAND_ALL');
    updateOutlineContent();
    window.toast.success('已展开所有节点');
}

// 收起所有节点
function collapseAllNodes() {
    window.mindMap.execCommand('COLLAPSE_ALL');
    updateOutlineContent();
    window.toast.success('已收起所有节点');
}

// 导出大纲
function exportOutline() {
    const data = window.mindMap.getData();
    const outlineText = generateOutlineText(data.root);
    
    const blob = new Blob([outlineText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `outline_${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    window.toast.success('大纲已导出为文本文件');
}

// 生成大纲文本
function generateOutlineText(node, level = 0) {
    if (!node) return '';
    
    const indent = '  '.repeat(level);
    const nodeText = node.data?.text || '未命名节点';
    const cleanText = nodeText.replace(/<[^>]*>/g, '');
    
    let text = indent + cleanText + '\n';
    
    if (node.children) {
        node.children.forEach(child => {
            text += generateOutlineText(child, level + 1);
        });
    }
    
    return text;
}

// ==================== 设置相关函数 ====================

// 加载设置
function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('mindMapSettings') || '{}');
    
    // 编辑器设置
    document.getElementById('enableAutoSave').checked = settings.enableAutoSave !== false;
    document.getElementById('enableHistory').checked = settings.enableHistory !== false;
    document.getElementById('enableShortcuts').checked = settings.enableShortcuts !== false;
    document.getElementById('enableDrag').checked = settings.enableDrag !== false;
    document.getElementById('enableMouseWheelZoom').checked = settings.enableMouseWheelZoom !== false;
    
    // 显示设置
    document.getElementById('defaultFontSize').value = settings.defaultFontSize || 14;
    document.getElementById('fontSizeValue').textContent = (settings.defaultFontSize || 14) + 'px';
    document.getElementById('defaultLineWidth').value = settings.defaultLineWidth || 2;
    document.getElementById('lineWidthValue').textContent = (settings.defaultLineWidth || 2) + 'px';
    document.getElementById('nodeSpacing').value = settings.nodeSpacing || 20;
    document.getElementById('spacingValue').textContent = (settings.nodeSpacing || 20) + 'px';
    document.getElementById('canvasBackground').value = settings.canvasBackground || '#f8f9fa';
    
    // 导出设置
    document.getElementById('defaultExportFormat').value = settings.defaultExportFormat || 'json';
    document.getElementById('exportQuality').value = settings.exportQuality || 90;
    document.getElementById('qualityValue').textContent = (settings.exportQuality || 90) + '%';
    document.getElementById('includeWatermark').checked = settings.includeWatermark !== false;
}

// 保存设置
function saveSettings() {
    const settings = {
        // 编辑器设置
        enableAutoSave: document.getElementById('enableAutoSave').checked,
        enableHistory: document.getElementById('enableHistory').checked,
        enableShortcuts: document.getElementById('enableShortcuts').checked,
        enableDrag: document.getElementById('enableDrag').checked,
        enableMouseWheelZoom: document.getElementById('enableMouseWheelZoom').checked,
        
        // 显示设置
        defaultFontSize: parseInt(document.getElementById('defaultFontSize').value),
        defaultLineWidth: parseInt(document.getElementById('defaultLineWidth').value),
        nodeSpacing: parseInt(document.getElementById('nodeSpacing').value),
        canvasBackground: document.getElementById('canvasBackground').value,
        
        // 导出设置
        defaultExportFormat: document.getElementById('defaultExportFormat').value,
        exportQuality: parseInt(document.getElementById('exportQuality').value),
        includeWatermark: document.getElementById('includeWatermark').checked
    };
    
    localStorage.setItem('mindMapSettings', JSON.stringify(settings));
    window.toast.success('设置已保存');
}

// 重置设置
function resetSettings() {
    window.toast.confirm('确定要重置所有设置为默认值吗？')
        .then(confirmed => {
            if (confirmed) {
                localStorage.removeItem('mindMapSettings');
                loadSettings();
                window.toast.success('设置已重置为默认值');
            }
        });
}

// 导出设置
function exportSettings() {
    const settings = JSON.parse(localStorage.getItem('mindMapSettings') || '{}');
    const settingsStr = JSON.stringify(settings, null, 2);
    
    const blob = new Blob([settingsStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap_settings_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    window.toast.success('设置已导出为JSON文件');
}

// 导入设置
function importSettings() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json';
    
    fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const settings = JSON.parse(e.target.result);
                localStorage.setItem('mindMapSettings', JSON.stringify(settings));
                loadSettings();
                window.toast.success('设置已导入并应用');
            } catch (error) {
                window.toast.error('解析设置文件失败：' + error.message);
            }
        };
        reader.readAsText(file);
    };
    
    fileInput.click();
}

// 导出函数
window.rightToolbar = {
    initRightToolbar,
    bindRightToolbarEvents,
    initStylePanels,
    handleNodeStyle,
    handleBasicStyle,
    handleTheme,
    handleStructure,
    handleOutline,
    handleSettings,
    applyNodeStyle,
    resetNodeStyle,
    applyBasicStyle,
    resetBasicStyle,
    applyTheme,
    applyStructure,
    updateOutlineContent,
    expandAllNodes,
    collapseAllNodes,
    exportOutline,
    loadSettings,
    saveSettings,
    resetSettings,
    exportSettings,
    importSettings
};

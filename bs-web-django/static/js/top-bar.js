// 顶部工具栏功能实现
// 依赖：mindMap, selectedNode 全局变量

// 初始化顶部工具栏
function initTopToolbar() {
    if (!window.mindMap) {
        console.error('思维导图未初始化，无法初始化顶部工具栏');
        return;
    }
      
    // 绑定顶部工具栏事件
    bindTopToolbarEvents();
}

// 绑定顶部工具栏事件
function bindTopToolbarEvents() {
    const mindMap = window.mindMap;
    
    // 文件操作
    document.getElementById('newBtn')?.addEventListener('click', handleNewFile);
    document.getElementById('openBtn')?.addEventListener('click', handleOpenFile);
    document.getElementById('saveAsBtn')?.addEventListener('click', handleSaveAs);
    document.getElementById('importBtn')?.addEventListener('click', handleImport);
    document.getElementById('exportBtn')?.addEventListener('click', handleExport);
    
    // 编辑操作
    document.getElementById('undoBtn')?.addEventListener('click', handleUndo);
    document.getElementById('redoBtn')?.addEventListener('click', handleRedo);
    document.getElementById('formatBrushBtn')?.addEventListener('click', handleFormatBrush);
    
    // 节点操作
    document.getElementById('siblingNodeBtn')?.addEventListener('click', handleAddSiblingNode);
    document.getElementById('childNodeBtn')?.addEventListener('click', handleAddChildNode);
    document.getElementById('deleteNodeBtn')?.addEventListener('click', handleDeleteNode);
    
    // 内容操作
    document.getElementById('imageBtn')?.addEventListener('click', handleAddImage);
    document.getElementById('iconBtn')?.addEventListener('click', handleAddIcon);
    document.getElementById('linkBtn')?.addEventListener('click', handleAddLink);
    document.getElementById('noteBtn')?.addEventListener('click', handleAddNote);
    document.getElementById('tagBtn')?.addEventListener('click', handleAddTag);
    document.getElementById('summaryBtn')?.addEventListener('click', handleAddSummary);
    document.getElementById('associativeLineBtn')?.addEventListener('click', handleAddAssociativeLine);
    document.getElementById('formulaBtn')?.addEventListener('click', handleAddFormula);
    document.getElementById('outerFrameBtn')?.addEventListener('click', handleAddOuterFrame);
    document.getElementById('catalogBtn')?.addEventListener('click', handleShowCatalog);
    
    // 绑定思维导图选择事件
    if (mindMap) {
        mindMap.on('node_active', updateNodeOperationButtons);
        mindMap.on('node_unactive', updateNodeOperationButtons);
    }
    
    // 初始化按钮状态
    updateNodeOperationButtons();
}

// 更新节点操作按钮状态
function updateNodeOperationButtons() {
    const hasSelectedNode = window.selectedNode !== null && window.selectedNode !== undefined;
    
    // 需要选中节点的按钮列表
    const nodeRequiredButtons = [
        'formatBrushBtn',
        'siblingNodeBtn',
        'childNodeBtn', 
        'deleteNodeBtn',
        'imageBtn',
        'iconBtn',
        'linkBtn',
        'noteBtn',
        'tagBtn',
        'summaryBtn',
        'associativeLineBtn',
        'formulaBtn',
        'outerFrameBtn'
    ];
    
    // 更新按钮状态
    nodeRequiredButtons.forEach(btnId => {
        const button = document.getElementById(btnId);
        if (button) {
            if (hasSelectedNode) {
                button.classList.remove('disabled');
                button.disabled = false;
            } else {
                button.classList.add('disabled');
                button.disabled = true;
            }
        }
    });
}

// ==================== 文件操作函数 ====================

// 新建文件
function handleNewFile() {
    window.toast.confirm('确定要创建新的思维导图吗？当前内容将丢失。')
        .then(confirmed => {
            if (confirmed) {
                const newData = {
                    data: {
                        text: '新的中心主题',
                        expand: true,
                        color: '#333',
                        fontSize: 18,
                        fontWeight: 'bold'
                    },
                    children: []
                };
                
                window.mindMap.setData(newData);
                window.selectedNode = null;
                window.toast.success('已创建新的思维导图');
            }
        });
}

// 打开文件
function handleOpenFile() {
    // 获取已保存的文件列表
    axios.get('/list/')
        .then(response => {
            if (response.data.status === 'success') {
                const mindmaps = response.data.mindmaps;
                if (mindmaps.length === 0) {
                    window.toast.warning('没有已保存的思维导图文件');
                    return;
                }
                
                // 创建文件选择对话框
                let fileList = '请选择要打开的文件：\n\n';
                mindmaps.forEach((file, index) => {
                    fileList += `${index + 1}. ${file.display_name} (${file.root_text})\n`;
                });
                
                const choice = prompt(fileList + '\n请输入文件编号：');
                if (choice && !isNaN(choice)) {
                    const index = parseInt(choice) - 1;
                    if (index >= 0 && index < mindmaps.length) {
                        const filename = mindmaps[index].name;
                        loadMindMapFile(filename);
                    } else {
                        window.toast.warning('无效的文件编号');
                    }
                }
            } else {
                window.toast.error('获取文件列表失败：' + response.data.message);
            }
        })
        .catch(error => {
            window.toast.error('获取文件列表失败：' + error.message);
        });
}

// 加载思维导图文件
function loadMindMapFile(filename) {
    axios.get(`/load/${filename}/`)
        .then(response => {
            if (response.data.status === 'success') {
                window.mindMap.setFullData(response.data.data);
                window.toast.success(`已加载文件：${filename}`);
            } else {
                window.toast.error('加载文件失败：' + response.data.message);
            }
        })
        .catch(error => {
            window.toast.error('加载文件失败：' + error.message);
        });
}

// 另存为
function handleSaveAs() {
    const filename = prompt('请输入文件名（不需要扩展名）:', 
        'mindmap_' + new Date().toISOString().slice(0, 10).replace(/-/g, ''));
    
    if (filename) {
        const data = window.mindMap.getData(true);
        saveMindMap(data, filename);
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

// 导入
function handleImport() {
    // 创建文件输入元素
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json,.xmind,.mindmap,.txt';
    
    fileInput.onchange = function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const fileName = file.name.toLowerCase();
                
                // 根据文件扩展名处理不同的格式
                if (fileName.endsWith('.json') || fileName.endsWith('.mindmap')) {
                    // JSON格式或思维导图格式
                    importJSONFile(e.target.result);
                } else if (fileName.endsWith('.xmind')) {
                    // XMind格式
                    importXMindFile(e.target.result, file);
                } else {
                    window.toast.error('不支持的文件格式，请选择JSON、XMind或思维导图文件');
                }
            } catch (error) {
                window.toast.error('解析文件失败：' + error.message);
                console.error('导入错误:', error);
            }
        };
        
        // 根据文件类型选择读取方式
        if (file.name.toLowerCase().endsWith('.xmind')) {
            // XMind文件是ZIP格式，需要读取为ArrayBuffer
            reader.readAsArrayBuffer(file);
        } else {
            // JSON和思维导图文件读取为文本
            reader.readAsText(file);
        }
    };
    
    fileInput.click();
}

// 导入JSON文件
function importJSONFile(content) {
    try {
        const data = JSON.parse(content);
        
        // 检查数据格式
        if (data.root || data.data) {
            // SimpleMindMap格式
            window.mindMap.setFullData(data);
            window.toast.success('JSON/思维导图文件导入成功！');
        } else if (data.nodeData || data.topic) {
            // 其他思维导图格式（如FreeMind等）
            window.toast.info('检测到其他思维导图格式，将在后续版本支持');
        } else {
            window.toast.error('文件格式不正确，无法导入');
        }
    } catch (error) {
        window.toast.error('解析JSON文件失败：' + error.message);
    }
}

// 导入XMind文件
function importXMindFile(content, file) {
    window.toast.info('正在解析XMind文件...');
    
    // 检查SimpleMindMap库是否支持XMind导入
    if (typeof SimpleMindMap === 'undefined' || typeof SimpleMindMap.xmind === 'undefined') {
        window.toast.error('XMind导入功能不可用，请检查SimpleMindMap库是否包含XMind解析功能');
        return;
    }
    
    // 创建Blob对象
    const blob = new Blob([content], { type: 'application/zip' });
    
    // 使用SimpleMindMap的xmind解析功能
    SimpleMindMap.xmind.parseXmindFile(blob).then(nodeTree => {
        if (nodeTree && nodeTree.data) {
            // XMind解析返回的是节点树，需要包装成完整数据格式
            const fullData = {
                root: nodeTree,
                layout: 'logicalStructure',
                theme: {
                    template: 'default',
                    config: {}
                },
                view: {
                    transform: {
                        scaleX: 1,
                        scaleY: 1,
                        shear: 0,
                        rotate: 0,
                        translateX: 0,
                        translateY: 0,
                        originX: 0,
                        originY: 0,
                        a: 1,
                        b: 0,
                        c: 0,
                        d: 1,
                        e: 0,
                        f: 0
                    },
                    state: {
                        scale: 1,
                        x: 0,
                        y: 0,
                        sx: 0,
                        sy: 0
                    }
                }
            };
            
            window.mindMap.setFullData(fullData);
            window.toast.success('XMind文件导入成功！');
        } else {
            window.toast.error('XMind文件解析失败，返回的数据格式不正确');
            console.error('XMind解析返回的数据:', nodeTree);
        }
    }).catch(error => {
        window.toast.error('导入XMind文件失败：' + error.message);
        console.error('XMind导入错误:', error);
    });
}

// 导出
function handleExport() {
    showExportPanel();
}

// 导出为JSON
function exportAsJSON() {
    const data = window.mindMap.getData(true);
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    window.toast.success('JSON文件已导出');
}

// 创建导出面板
function createExportPanel() {
    const panel = document.createElement('div');
    panel.id = 'exportPanel';
    panel.className = 'export-panel style-panel';
    panel.style.display = 'none';
    panel.innerHTML = `
        <div class="panel-header">
            <h5>导出思维导图</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
            <div class="export-layout">
                <div class="export-left">
                    <div class="export-options-vertical">
                        <div class="export-option-vertical" data-format="png">
                            <div class="export-icon-vertical">
                                <i class="bi bi-file-earmark-image"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">图片</div>
                                <div class="export-desc-vertical">导出为PNG图片</div>
                            </div>
                        </div>
                        <div class="export-option-vertical" data-format="svg">
                            <div class="export-icon-vertical">
                                <i class="bi bi-filetype-svg"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">SVG</div>
                                <div class="export-desc-vertical">导出为SVG矢量图</div>
                            </div>
                        </div>
                        <div class="export-option-vertical" data-format="pdf">
                            <div class="export-icon-vertical">
                                <i class="bi bi-file-earmark-pdf"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">PDF</div>
                                <div class="export-desc-vertical">导出为PDF文档</div>
                            </div>
                        </div>
                        <div class="export-option-vertical" data-format="json">
                            <div class="export-icon-vertical">
                                <i class="bi bi-filetype-json"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">JSON</div>
                                <div class="export-desc-vertical">导出为JSON数据</div>
                            </div>
                        </div>
                        <div class="export-option-vertical" data-format="xmind">
                            <div class="export-icon-vertical">
                                <i class="bi bi-diagram-3"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">XMind</div>
                                <div class="export-desc-vertical">导出为XMind文件</div>
                            </div>
                        </div>
                        <div class="export-option-vertical" data-format="smm">
                            <div class="export-icon-vertical">
                                <i class="bi bi-file-earmark-text"></i>
                            </div>
                            <div class="export-info-vertical">
                                <div class="export-title-vertical">思绪文件</div>
                                <div class="export-desc-vertical">SimpleMindMap私有文件格式</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="export-right">
                    <div class="export-filename-section">
                        <div class="filename-header">
                            <h6>导出设置</h6>
                        </div>
                        <div class="filename-input-group">
                            <label for="exportFilename">文件名称</label>
                            <div class="filename-input-wrapper">
                                <input type="text" id="exportFilename" value="思维导图" class="filename-input">
                                <span id="filenameExtension" class="filename-extension">.png</span>
                            </div>
                            <div class="filename-hint">将导出为: <span id="fullFilename">思维导图.png</span></div>
                        </div>
                    </div>
                    
                    <div class="export-settings" id="exportSettings">
                        <!-- 导出设置将根据选择的格式动态显示 -->
                    </div>
                </div>
            </div>
            
            <div class="panel-actions">
                <button id="exportBtnAction" class="btn btn-primary">导出</button>
                <button id="cancelExport" class="btn btn-secondary">取消</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
// 绑定导出选项点击事件
panel.querySelectorAll('.export-option-vertical').forEach(option => {
    option.addEventListener('click', function() {
        // 移除所有选中状态
        panel.querySelectorAll('.export-option-vertical').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // 添加当前选中状态
        this.classList.add('selected');
        
        // 显示对应格式的设置
        const format = this.getAttribute('data-format');
        showExportSettings(format);
        
        // 更新文件名后缀
        updateFilenameExtension(format);
    });
});
    
    // 绑定取消按钮事件
    document.getElementById('cancelExport')?.addEventListener('click', () => {
        panel.style.display = 'none';
    });
    
    // 绑定导出按钮事件
    document.getElementById('exportBtnAction')?.addEventListener('click', performExport);
    
    // 绑定文件名输入事件
    const filenameInput = document.getElementById('exportFilename');
    if (filenameInput) {
        filenameInput.addEventListener('input', updateFullFilename);
    }
    
    return panel;
}

// 显示导出面板
function showExportPanel() {
    let panel = document.getElementById('exportPanel');
    if (!panel) {
        panel = createExportPanel();
    }
    
    // 重置选择状态
    panel.querySelectorAll('.export-option-vertical').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // 清空设置区域
    document.getElementById('exportSettings').innerHTML = '';
    
    // 重置文件名
    const filenameInput = document.getElementById('exportFilename');
    if (filenameInput) {
        filenameInput.value = '思维导图';
    }
    
    // 默认选择PNG格式
    const defaultOption = panel.querySelector('.export-option-vertical[data-format="png"]');
    if (defaultOption) {
        defaultOption.classList.add('selected');
        updateFilenameExtension('png');
    }
    
    // 显示面板
    panel.style.display = 'block';
}

// 更新文件名后缀
function updateFilenameExtension(format) {
    const extensionMap = {
        'png': '.png',
        'svg': '.svg',
        'pdf': '.pdf',
        'json': '.json',
        'xmind': '.xmind',
        'smm': '.smm'
    };
    
    const extension = extensionMap[format] || '.png';
    const extensionElement = document.getElementById('filenameExtension');
    if (extensionElement) {
        extensionElement.textContent = extension;
    }
    
    updateFullFilename();
}

// 更新完整文件名显示
function updateFullFilename() {
    const filenameInput = document.getElementById('exportFilename');
    const extensionElement = document.getElementById('filenameExtension');
    const fullFilenameElement = document.getElementById('fullFilename');
    
    if (filenameInput && extensionElement && fullFilenameElement) {
        const filename = filenameInput.value.trim() || '思维导图';
        const extension = extensionElement.textContent;
        fullFilenameElement.textContent = filename + extension;
    }
}

// 显示导出设置
function showExportSettings(format) {
    const settingsContainer = document.getElementById('exportSettings');
    if (!settingsContainer) return;
    
    let settingsHTML = '';
    
    switch (format) {
        case 'png':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>图片设置</h6>
                    <div class="setting-item">
                        <label>图片质量</label>
                        <input type="range" id="pngQuality" min="50" max="100" value="90">
                        <span id="pngQualityValue">90%</span>
                    </div>
                    <div class="setting-item">
                        <label>包含水印</label>
                        <input type="checkbox" id="pngWatermark" checked>
                    </div>
                    <div class="setting-item">
                        <label>背景透明</label>
                        <input type="checkbox" id="pngTransparent">
                    </div>
                </div>
            `;
            break;
            
        case 'svg':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>SVG设置</h6>
                    <div class="setting-item">
                        <label>包含样式</label>
                        <input type="checkbox" id="svgIncludeStyle" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含图片</label>
                        <input type="checkbox" id="svgIncludeImages" checked>
                    </div>
                    <div class="setting-item">
                        <label>压缩SVG</label>
                        <input type="checkbox" id="svgCompress" checked>
                    </div>
                </div>
            `;
            break;
            
        case 'pdf':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>PDF设置</h6>
                    <div class="setting-item">
                        <label>页面方向</label>
                        <select id="pdfOrientation">
                            <option value="portrait">纵向</option>
                            <option value="landscape">横向</option>
                        </select>
                    </div>
                    <div class="setting-item">
                        <label>页面尺寸</label>
                        <select id="pdfSize">
                            <option value="A4">A4</option>
                            <option value="A3">A3</option>
                            <option value="Letter">Letter</option>
                            <option value="Legal">Legal</option>
                        </select>
                    </div>
                    <div class="setting-item">
                        <label>包含水印</label>
                        <input type="checkbox" id="pdfWatermark" checked>
                    </div>
                </div>
            `;
            break;
            
        case 'json':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>JSON设置</h6>
                    <div class="setting-item">
                        <label>格式化输出</label>
                        <input type="checkbox" id="jsonFormat" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含样式</label>
                        <input type="checkbox" id="jsonIncludeStyle" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含视图状态</label>
                        <input type="checkbox" id="jsonIncludeView" checked>
                    </div>
                </div>
            `;
            break;
            
        case 'xmind':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>XMind设置</h6>
                    <div class="setting-item">
                        <label>XMind版本</label>
                        <select id="xmindVersion">
                            <option value="8">XMind 8</option>
                            <option value="zen">XMind Zen</option>
                            <option value="2021">XMind 2021</option>
                        </select>
                    </div>
                    <div class="setting-item">
                        <label>包含样式</label>
                        <input type="checkbox" id="xmindIncludeStyle" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含图片</label>
                        <input type="checkbox" id="xmindIncludeImages" checked>
                    </div>
                </div>
            `;
            break;
            
        case 'smm':
            settingsHTML = `
                <div class="export-setting-group">
                    <h6>思绪文件设置</h6>
                    <div class="setting-item">
                        <label>包含样式</label>
                        <input type="checkbox" id="smmIncludeStyle" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含图片</label>
                        <input type="checkbox" id="smmIncludeImages" checked>
                    </div>
                    <div class="setting-item">
                        <label>包含视图状态</label>
                        <input type="checkbox" id="smmIncludeView" checked>
                    </div>
                    <div class="setting-item">
                        <label>格式化输出</label>
                        <input type="checkbox" id="smmFormat" checked>
                    </div>
                </div>
            `;
            break;
    }
    
    settingsContainer.innerHTML = settingsHTML;
    
    // 绑定设置项事件
    if (format === 'png') {
        const qualitySlider = document.getElementById('pngQuality');
        const qualityValue = document.getElementById('pngQualityValue');
        if (qualitySlider && qualityValue) {
            qualitySlider.addEventListener('input', function() {
                qualityValue.textContent = this.value + '%';
            });
        }
    }
}

// 执行导出
function performExport() {
    const panel = document.getElementById('exportPanel');
    if (!panel) return;
    
    const selectedOption = panel.querySelector('.export-option-vertical.selected');
    if (!selectedOption) {
        window.toast.warning('请选择导出格式');
        return;
    }
    
    const format = selectedOption.getAttribute('data-format');
    
    switch (format) {
        case 'png':
            exportAsPNG();
            break;
        case 'svg':
            exportAsSVG();
            break;
        case 'pdf':
            exportAsPDF();
            break;
        case 'json':
            exportAsJSON();
            break;
        case 'xmind':
            exportAsXMind();
            break;
        case 'smm':
            exportAsSMM();
            break;
    }
    
    // 关闭面板
    panel.style.display = 'none';
}

// 导出为PNG
function exportAsPNG() {
    // 检查导出功能是否可用
    if (!window.mindMap || typeof window.mindMap.export !== 'function') {
        window.toast.error('导出功能不可用，请检查SimpleMindMap库是否包含导出插件');
        return;
    }
    
    const quality = parseInt(document.getElementById('pngQuality')?.value || 90) / 100;
    const watermark = document.getElementById('pngWatermark')?.checked || false;
    const transparent = document.getElementById('pngTransparent')?.checked || false;
    
    window.toast.info('正在生成PNG图片...');
    
    // 使用SimpleMindMap的导出方法
    window.mindMap.export('png', true, '思维导图', transparent, null, false)
        .then(() => {
            window.toast.success('PNG图片已导出');
        })
        .catch(error => {
            window.toast.error('导出PNG失败: ' + error.message);
        });
}

// 导出为SVG
function exportAsSVG() {
    // 检查导出功能是否可用
    if (!window.mindMap || typeof window.mindMap.export !== 'function') {
        window.toast.error('导出功能不可用，请检查SimpleMindMap库是否包含导出插件');
        return;
    }
    
    window.toast.info('正在生成SVG文件...');
    
    // 使用SimpleMindMap的导出方法
    window.mindMap.export('svg', true, '思维导图')
        .then(() => {
            window.toast.success('SVG文件已导出');
        })
        .catch(error => {
            window.toast.error('导出SVG失败: ' + error.message);
        });
}

// 导出为PDF
function exportAsPDF() {
    // 检查导出功能是否可用
    if (!window.mindMap || typeof window.mindMap.export !== 'function') {
        window.toast.error('导出功能不可用，请检查SimpleMindMap库是否包含导出插件');
        return;
    }
    
    window.toast.info('正在生成PDF文件...');
    
    // 使用SimpleMindMap的导出方法
    window.mindMap.export('pdf', true, '思维导图')
        .then(() => {
            window.toast.success('PDF文件已导出');
        })
        .catch(error => {
            window.toast.error('导出PDF失败: ' + error.message);
        });
}

// 导出为JSON
function exportAsJSON() {
    const format = document.getElementById('jsonFormat')?.checked || true;
    const includeStyle = document.getElementById('jsonIncludeStyle')?.checked || true;
    const includeView = document.getElementById('jsonIncludeView')?.checked || true;
    
    let data = window.mindMap.getData(includeStyle);
    
    // 如果包含视图状态，需要手动添加布局、主题等信息
    if (includeView) {
        const fullData = {
            root: data,
            layout: window.mindMap.getLayout(),
            theme: {
                template: window.mindMap.getTheme(),
                config: window.mindMap.getCustomThemeConfig()
            },
            view: window.mindMap.view?.getTransformData?.() || {
                transform: {
                    scaleX: 1,
                    scaleY: 1,
                    shear: 0,
                    rotate: 0,
                    translateX: 0,
                    translateY: 0,
                    originX: 0,
                    originY: 0,
                    a: 1,
                    b: 0,
                    c: 0,
                    d: 1,
                    e: 0,
                    f: 0
                },
                state: {
                    scale: 1,
                    x: 0,
                    y: 0,
                    sx: 0,
                    sy: 0
                }
            }
        };
        data = fullData;
    }
    
    const jsonStr = format ? JSON.stringify(data, null, 2) : JSON.stringify(data);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `mindmap_${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    window.toast.success('JSON文件已导出');
}

// 导出为XMind
function exportAsXMind() {
    // 检查导出功能是否可用
    if (!window.mindMap || typeof window.mindMap.export !== 'function') {
        window.toast.error('导出功能不可用，请检查SimpleMindMap库是否包含导出插件');
        return;
    }
    
    window.toast.info('正在生成XMind文件...');
    
    // 使用SimpleMindMap的导出方法
    window.mindMap.export('xmind', true, '思维导图')
        .then(() => {
            window.toast.success('XMind文件已导出');
        })
        .catch(error => {
            window.toast.error('导出XMind失败: ' + error.message);
        });
}

// 导出为思绪文件 (.smm)
function exportAsSMM() {
    const includeStyle = document.getElementById('smmIncludeStyle')?.checked || true;
    const includeImages = document.getElementById('smmIncludeImages')?.checked || true;
    const includeView = document.getElementById('smmIncludeView')?.checked || true;
    const format = document.getElementById('smmFormat')?.checked || true;
    
    // 获取数据
    let data = window.mindMap.getData(includeStyle);
    
    // 如果包含视图状态，需要手动添加布局、主题等信息
    if (includeView) {
        const fullData = {
            root: data,
            layout: window.mindMap.getLayout(),
            theme: {
                template: window.mindMap.getTheme(),
                config: window.mindMap.getCustomThemeConfig()
            },
            view: window.mindMap.view?.getTransformData?.() || {
                transform: {
                    scaleX: 1,
                    scaleY: 1,
                    shear: 0,
                    rotate: 0,
                    translateX: 0,
                    translateY: 0,
                    originX: 0,
                    originY: 0,
                    a: 1,
                    b: 0,
                    c: 0,
                    d: 1,
                    e: 0,
                    f: 0
                },
                state: {
                    scale: 1,
                    x: 0,
                    y: 0,
                    sx: 0,
                    sy: 0
                }
            }
        };
        data = fullData;
    }
    
    // 添加文件类型标识
    data.fileType = 'SimpleMindMap';
    data.version = '1.0';
    data.exportTime = new Date().toISOString();
    
    const jsonStr = format ? JSON.stringify(data, null, 2) : JSON.stringify(data);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // 获取文件名
    const filenameInput = document.getElementById('exportFilename');
    const filename = (filenameInput?.value.trim() || '思绪文件') + '.smm';
    
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    window.toast.success('思绪文件已导出');
}

// ==================== 编辑操作函数 ====================

// 撤销
function handleUndo() {
    try {
        // 检查是否有历史记录可以撤销
        if (window.mindMap.command.activeHistoryIndex > 0) {
            window.mindMap.command.back();
            window.toast.success('已撤销操作');
        } else {
            window.toast.warning('没有可撤销的操作');
        }
    } catch (error) {
        console.error('撤销操作失败:', error);
        window.toast.error('撤销操作失败');
    }
}

// 重做
function handleRedo() {
    try {
        // 检查是否有历史记录可以重做
        if (window.mindMap.command.activeHistoryIndex < window.mindMap.command.history.length - 1) {
            window.mindMap.command.forward();
            window.toast.success('已重做操作');
        } else {
            window.toast.warning('没有可重做的操作');
        }
    } catch (error) {
        console.error('重做操作失败:', error);
        window.toast.error('重做操作失败');
    }
}

// 格式刷
function handleFormatBrush() {
    window.toast.info('格式刷功能将在后续版本实现');
}

// ==================== 节点操作函数 ====================

// 添加同级节点
function handleAddSiblingNode() {
    if (window.selectedNode) {
        window.mindMap.execCommand('INSERT_NODE', 'brother', window.selectedNode, {
            data: { 
                text: '同级节点',
                fontSize: 16,
                color: '#007bff'
            }
        });
    } else {
        window.toast.warning('请先选择一个节点');
    }
}

// 添加子节点
function handleAddChildNode() {
    if (window.selectedNode) {
        window.mindMap.execCommand('INSERT_CHILD_NODE', 'child', window.selectedNode, {
            data: { 
                text: '子节点',
                fontSize: 14,
                color: '#28a745'
            }
        });
    } else {
        window.toast.warning('请先选择一个节点');
    }
}

// 删除节点
function handleDeleteNode() {
    if (window.selectedNode && window.selectedNode.uid !== window.mindMap.renderer.root.uid) {
        window.toast.confirm('确定要删除这个节点吗？')
            .then(confirmed => {
                if (confirmed) {
                    window.mindMap.execCommand('REMOVE_NODE', window.selectedNode);
                    window.selectedNode = null;
                }
            });
    } else {
        window.toast.warning('不能删除根节点或未选择节点');
    }
}

// ==================== 内容操作函数 ====================

// 添加图片
function handleAddImage() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    const imageUrl = prompt('请输入图片URL：');
    if (imageUrl) {
        window.mindMap.execCommand('SET_NODE_IMAGE', window.selectedNode, imageUrl);
        window.toast.success('图片已添加');
    }
}

// 添加图标
function handleAddIcon() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    // 显示图标设置panel
    showIconPanel();
}

// 添加超链接
function handleAddLink() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    const url = prompt('请输入链接URL：', 'https://');
    if (url) {
        const text = window.selectedNode.data.text || '链接';
        const linkText = `<a href="${url}" target="_blank">${text}</a>`;
        window.mindMap.execCommand('SET_NODE_TEXT', window.selectedNode, linkText, true);
        window.toast.success('超链接已添加');
    }
}

// 添加备注
function handleAddNote() {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    const note = prompt('请输入备注内容：');
    if (note) {
        window.mindMap.execCommand('SET_NODE_NOTE', window.selectedNode, note);
        window.toast.success('备注已添加');
    }
}

// 添加标签
function handleAddTag() {
    window.toast.info('标签功能将在后续版本实现');
}

// 添加概要
function handleAddSummary() {
    
    // 检查selectedNode是否存在
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    // 检查是否为根节点，根节点通常不能有概要
    if (window.selectedNode.isRoot) {
        window.toast.warning('不能为根节点添加概要');
        return;
    }

    // 检查节点是否已有概要
    // 直接检查selectedNode.data.generalization，但使用可选链操作符避免错误
    try {
        if (window.selectedNode.data?.generalization) {
            window.toast.warning('当前节点已存在概要');
            return;
        }
    } catch (error) {
        console.warn('检查节点概要失败:', error);
        // 如果检查失败，继续执行添加操作
    }

    // 使用mindMap的execCommand添加概要
    // 根据SimpleMindMap的API，使用ADD_GENERALIZATION命令
    try {
        window.mindMap.execCommand('ADD_GENERALIZATION', {
            text: "概要",
            expand: true,
            isActive: false
        });
        
        window.toast.success('概要已添加');
    } catch (error) {
        console.error('添加概要失败:', error);
        
        // 如果execCommand失败，尝试直接设置数据
        try {
            if (window.selectedNode.data) {
                window.selectedNode.data.generalization = {
                    text: "概要",
                    expand: true,
                    isActive: false
                };
                
                // 刷新该节点
                if (window.selectedNode.render) {
                    window.selectedNode.render();
                } else {
                    window.mindMap.render();
                }
                
                window.toast.success('概要已添加（使用备用方法）');
            } else {
                window.toast.error('添加概要失败：节点数据异常');
            }
        } catch (fallbackError) {
            console.error('备用方法也失败:', fallbackError);
            window.toast.error('添加概要失败，请重试');
        }
    }
}

// 添加关联线
function handleAddAssociativeLine() {
    window.mindMap.associativeLine.createLineFromActiveNode()
}

// 添加公式
function handleAddFormula() {
    window.toast.info('公式功能将在后续版本实现');
}

// 添加外框
function handleAddOuterFrame() {
    window.toast.info('外框功能将在后续版本实现');
}

// 显示目录
function handleShowCatalog() {
    window.toast.info('目录功能将在后续版本实现');
}

// ==================== 图标功能函数 ====================

// 显示图标设置panel
function showIconPanel() {
    let panel = document.getElementById('iconPanel');
    if (!panel) {
        panel = createIconPanel();
    }
    
    // 重置选择状态
    panel.querySelectorAll('.icon-category').forEach(category => {
        category.classList.remove('active');
    });
    
    // 重置图标选择状态
    panel.querySelectorAll('.icon-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // 显示面板
    panel.style.display = 'block';
    
    // 调整右侧工具栏位置
    adjustRightToolbarForIconPanel();
}

// 创建图标设置panel
function createIconPanel() {
    const panel = document.createElement('div');
    panel.id = 'iconPanel';
    panel.className = 'icon-panel style-panel';

    // 获取图标数据
    const iconData = getIconData();
    
    // 构建panel内容
    let panelHTML = `
        <div class="panel-header">
            <h5>选择图标</h5>
            <button class="close-panel">&times;</button>
        </div>
        <div class="panel-content">
    `;
    
    // 按分类顺序添加所有图标
    iconData.forEach((category, index) => {
        panelHTML += `
            <div class="icon-category-section">
                <h6 class="icon-category-title">${category.name}</h6>
                <div class="icon-list">
        `;
        
        category.list.forEach((icon, iconIndex) => {
            panelHTML += `
                <div class="icon-item" data-type="${category.type}" data-name="${icon.name}" title="${icon.name}">
                    <div class="icon-preview">${icon.icon}</div>
                </div>
            `;
        });
        
        panelHTML += `
                </div>
            </div>
        `;
    });
    
    panelHTML += `
        </div>
    `;
    
    panel.innerHTML = panelHTML;
    document.body.appendChild(panel);
    
    // 绑定面板事件
    panel.querySelector('.close-panel').addEventListener('click', () => {
        hideIconPanel();
    });
    
    // 绑定图标点击事件
    panel.querySelectorAll('.icon-item').forEach(item => {
        item.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            const name = this.getAttribute('data-name');
            
            // 添加图标到节点
            addIconToNode(type, name);
            
            // 隐藏面板
            hideIconPanel();
        });
    });
    
    // 点击面板外部关闭
    panel.addEventListener('click', (e) => {
        if (e.target === panel) {
            hideIconPanel();
        }
    });
    
    return panel;
}

// 获取图标数据
function getIconData() {
    // 尝试从SimpleMindMap库中获取图标数据
    try {
        // 方法1: 从window.SimpleMindMap获取
        if (window.SimpleMindMap && window.SimpleMindMap.svg && window.SimpleMindMap.svg.icons) {
            const iconsModule = window.SimpleMindMap.svg.icons;
            if (iconsModule.nodeIconList) {
                return iconsModule.nodeIconList;
            }
        }
        
        // 方法2: 从window.mindMap获取
        if (window.mindMap && window.mindMap.constructor && window.mindMap.constructor.svg) {
            const iconsModule = window.mindMap.constructor.svg.icons;
            if (iconsModule && iconsModule.nodeIconList) {
                return iconsModule.nodeIconList;
            }
        }
        
        // 方法3: 直接访问全局变量（如果SimpleMindMap库已经加载了图标模块）
        if (window.nodeIconList) {
            return window.nodeIconList;
        }
        
        // 方法4: 尝试动态导入（如果支持ES模块）
        if (typeof SimpleMindMap !== 'undefined' && SimpleMindMap.svg && SimpleMindMap.svg.icons) {
            return SimpleMindMap.svg.icons.nodeIconList || [];
        }
        
        console.warn('无法从SimpleMindMap获取图标数据，使用备用数据');
    } catch (error) {
        console.error('获取图标数据失败:', error);
    }
    
    // 备用方案：使用硬编码的emoji图标
    return [
        {
            name: '优先级图标',
            type: 'priority',
            list: [
                { name: '1', icon: '1️⃣' },
                { name: '2', icon: '2️⃣' },
                { name: '3', icon: '3️⃣' },
                { name: '4', icon: '4️⃣' },
                { name: '5', icon: '5️⃣' },
                { name: '6', icon: '6️⃣' },
                { name: '7', icon: '7️⃣' },
                { name: '8', icon: '8️⃣' },
                { name: '9', icon: '9️⃣' },
                { name: '10', icon: '🔟' }
            ]
        },
        {
            name: '进度图标',
            type: 'progress',
            list: [
                { name: '1', icon: '⭕' },
                { name: '2', icon: '🟢' },
                { name: '3', icon: '🟡' },
                { name: '4', icon: '🔴' },
                { name: '5', icon: '✅' },
                { name: '6', icon: '❌' },
                { name: '7', icon: '⚠️' },
                { name: '8', icon: '⭐' }
            ]
        },
        {
            name: '表情图标',
            type: 'expression',
            list: [
                { name: '1', icon: '😀' },
                { name: '2', icon: '😃' },
                { name: '3', icon: '😄' },
                { name: '4', icon: '😁' },
                { name: '5', icon: '😆' },
                { name: '6', icon: '😅' },
                { name: '7', icon: '😂' },
                { name: '8', icon: '🤣' },
                { name: '9', icon: '😊' },
                { name: '10', icon: '😇' },
                { name: '11', icon: '🙂' },
                { name: '12', icon: '🙃' },
                { name: '13', icon: '😉' },
                { name: '14', icon: '😌' },
                { name: '15', icon: '😍' },
                { name: '16', icon: '🥰' },
                { name: '17', icon: '😘' },
                { name: '18', icon: '😗' },
                { name: '19', icon: '😙' },
                { name: '20', icon: '😚' }
            ]
        },
        {
            name: '标记图标',
            type: 'sign',
            list: [
                { name: '1', icon: '📍' },
                { name: '2', icon: '📌' },
                { name: '3', icon: '🔖' },
                { name: '4', icon: '🏷️' },
                { name: '5', icon: '🎯' },
                { name: '6', icon: '⭐' },
                { name: '7', icon: '🌟' },
                { name: '8', icon: '✨' },
                { name: '9', icon: '💫' },
                { name: '10', icon: '🔥' },
                { name: '11', icon: '💥' },
                { name: '12', icon: '💯' },
                { name: '13', icon: '✅' },
                { name: '14', icon: '❌' },
                { name: '15', icon: '⚠️' },
                { name: '16', icon: '🚫' },
                { name: '17', icon: '⛔' },
                { name: '18', icon: '🔄' },
                { name: '19', icon: '🔃' },
                { name: '20', icon: '🔼' },
                { name: '21', icon: '🔽' },
                { name: '22', icon: '⏫' },
                { name: '23', icon: '⏬' }
            ]
        }
    ];
}

// 添加图标到节点
function addIconToNode(type, name) {
    if (!window.selectedNode) {
        window.toast.warning('请先选择一个节点');
        return;
    }
    
    try {
        // 使用SimpleMindMap的API添加图标
        // 图标数据格式为: ["type_name"]
        const iconValue = [`${type}_${name}`];
        
        // 检查节点是否已有图标
        if (window.selectedNode.data?.icon) {
            // 如果已有图标，询问是否替换
            window.toast.confirm('当前节点已有图标，是否替换？')
                .then(confirmed => {
                    if (confirmed) {
                        updateNodeIcon(iconValue);
                    }
                });
        } else {
            updateNodeIcon(iconValue);
        }
    } catch (error) {
        console.error('添加图标失败:', error);
        window.toast.error('添加图标失败，请重试');
    }
}

// 更新节点图标
function updateNodeIcon(iconValue) {
    // 使用SimpleMindMap的API设置图标
    if (window.mindMap && typeof window.mindMap.execCommand === 'function') {
        window.mindMap.execCommand('SET_NODE_ICON', window.selectedNode, iconValue);
        // window.toast.success('图标已添加');
        
        // 刷新节点显示
        if (window.selectedNode.render) {
            window.selectedNode.render();
        } else {
            window.mindMap.render();
        }
        
        // 绑定图标点击事件用于编辑
        bindIconClickEvent();
    } else {
        // 备用方案：直接设置节点数据
        if (window.selectedNode.data) {
            window.selectedNode.data.icon = iconValue;
            
            // 刷新节点显示
            if (window.selectedNode.render) {
                window.selectedNode.render();
            } else {
                window.mindMap.render();
            }
            
            // window.toast.success('图标已添加（使用备用方法）');
            
            // 绑定图标点击事件用于编辑
            bindIconClickEvent();
        } else {
            window.toast.error('添加图标失败：节点数据异常');
        }
    }
}

// 隐藏图标设置panel
function hideIconPanel() {
    const panel = document.getElementById('iconPanel');
    if (panel) {
        panel.style.display = 'none';
    }
    
    // 恢复右侧工具栏位置
    restoreRightToolbarPosition();
}

// 调整右侧工具栏位置
function adjustRightToolbarForIconPanel() {
    const rightToolbar = document.querySelector('.right-toolbar');
    if (rightToolbar) {
        // 保存原始位置
        rightToolbar.dataset.originalRight = rightToolbar.style.right || '';
        
        // 向右移动300px，为图标panel腾出空间
        rightToolbar.style.right = '300px';
    }
}

// 恢复右侧工具栏位置
function restoreRightToolbarPosition() {
    const rightToolbar = document.querySelector('.right-toolbar');
    if (rightToolbar && rightToolbar.dataset.originalRight !== undefined) {
        rightToolbar.style.right = rightToolbar.dataset.originalRight;
        delete rightToolbar.dataset.originalRight;
    }
}

// 绑定图标点击事件用于编辑
function bindIconClickEvent() {
    // 等待一小段时间让图标渲染完成
    setTimeout(() => {
        // 查找所有节点图标
        const iconElements = document.querySelectorAll('.node-icon');
        
        iconElements.forEach(icon => {
            // 移除旧的事件监听器
            icon.removeEventListener('click', handleIconClick);
            
            // 添加新的事件监听器
            icon.addEventListener('click', handleIconClick);
        });
    }, 100);
}

// 处理图标点击事件
function handleIconClick(event) {
    event.stopPropagation();
    
    // 找到对应的节点
    const nodeElement = event.target.closest('.node');
    if (!nodeElement) return;
    
    // 获取节点ID
    const nodeId = nodeElement.getAttribute('data-node-id');
    if (!nodeId) return;
    
    // 找到对应的节点对象
    const node = findNodeById(nodeId);
    if (!node) return;
    
    // 设置当前选中节点
    window.selectedNode = node;
    
    // 显示图标编辑panel
    showIconEditPanel(event, node);
}

// 根据ID查找节点
function findNodeById(nodeId) {
    // 遍历思维导图节点树查找节点
    function findNode(node) {
        if (node.uid === nodeId) {
            return node;
        }
        
        if (node.children) {
            for (const child of node.children) {
                const found = findNode(child);
                if (found) return found;
            }
        }
        
        return null;
    }
    
    return findNode(window.mindMap.renderer.root);
}

// 显示图标编辑panel
function showIconEditPanel(event, node) {
    // 隐藏其他编辑panel
    hideIconEditPanel();
    
    // 创建编辑panel
    const editPanel = document.createElement('div');
    editPanel.id = 'iconEditPanel';
    editPanel.className = 'icon-edit-panel';
    
    // 获取当前节点的图标
    const currentIcon = node.data?.icon?.[0] || '';
    let currentType = '';
    let currentName = '';
    
    if (currentIcon) {
        const parts = currentIcon.split('_');
        if (parts.length >= 2) {
            currentType = parts[0];
            currentName = parts.slice(1).join('_');
        }
    }
    
    // 获取当前图标所属分类的所有图标
    const iconData = getIconData();
    const currentCategory = iconData.find(cat => cat.type === currentType);
    
    if (!currentCategory) {
        window.toast.warning('无法找到当前图标的分类');
        return;
    }
    
    // 构建编辑panel内容
    let panelHTML = `
        <div class="edit-panel-header">
            <h6>编辑图标</h6>
            <button class="close-edit-panel">&times;</button>
        </div>
        <div class="edit-panel-content">
            <div class="current-icon-section">
                <div class="current-icon-label">当前图标:</div>
                <div class="current-icon-preview">
                    ${getIconPreview(currentIcon)}
                </div>
            </div>
            <div class="edit-icon-list">
    `;
    
    // 添加当前分类的所有图标
    currentCategory.list.forEach(icon => {
        const isSelected = icon.name === currentName;
        panelHTML += `
            <div class="edit-icon-item ${isSelected ? 'selected' : ''}" 
                 data-type="${currentCategory.type}" 
                 data-name="${icon.name}">
                <div class="edit-icon-preview">${icon.icon}</div>
            </div>
        `;
    });
    
    panelHTML += `
            </div>
            <div class="edit-panel-actions">
                <button class="btn btn-danger delete-icon-btn">删除图标</button>
                <button class="btn btn-secondary cancel-edit-btn">取消</button>
            </div>
        </div>
    `;
    
    editPanel.innerHTML = panelHTML;
    document.body.appendChild(editPanel);
    
    // 显示面板
    editPanel.style.display = 'block';
    editPanel.classList.add('show');
    
    // 定位panel到图标位置
    const iconRect = event.target.getBoundingClientRect();
    editPanel.style.position = 'fixed';
    editPanel.style.left = `${iconRect.left}px`;
    editPanel.style.top = `${iconRect.bottom + 5}px`;
    editPanel.style.zIndex = '1001';
    
    // 确保面板在视口内
    const panelRect = editPanel.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // 如果面板超出右边界，调整位置
    if (panelRect.right > viewportWidth) {
        editPanel.style.left = `${viewportWidth - panelRect.width - 10}px`;
    }
    
    // 如果面板超出下边界，调整位置
    if (panelRect.bottom > viewportHeight) {
        editPanel.style.top = `${iconRect.top - panelRect.height - 5}px`;
    }
    
    // 绑定编辑panel事件
    editPanel.querySelector('.close-edit-panel').addEventListener('click', hideIconEditPanel);
    editPanel.querySelector('.cancel-edit-btn').addEventListener('click', hideIconEditPanel);
    
    // 绑定图标点击事件
    editPanel.querySelectorAll('.edit-icon-item').forEach(item => {
        item.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            const name = this.getAttribute('data-name');
            
            // 更新节点图标
            updateNodeIcon([`${type}_${name}`]);
            
            // 隐藏编辑panel
            hideIconEditPanel();
        });
    });
    
    // 绑定删除按钮事件
    editPanel.querySelector('.delete-icon-btn').addEventListener('click', function() {
        deleteNodeIcon(node);
        hideIconEditPanel();
    });
    
    // 点击外部关闭编辑panel
    document.addEventListener('click', handleOutsideClick);
}

// 获取图标预览
function getIconPreview(iconValue) {
    if (!iconValue) return '无';
    
    const iconData = getIconData();
    const parts = iconValue.split('_');
    if (parts.length < 2) return iconValue;
    
    const type = parts[0];
    const name = parts.slice(1).join('_');
    
    // 查找对应的图标
    const category = iconData.find(cat => cat.type === type);
    if (!category) return iconValue;
    
    const icon = category.list.find(item => item.name === name);
    if (!icon) return iconValue;
    
    return icon.icon;
}

// 删除节点图标
function deleteNodeIcon(node) {
    if (!node) return;
    
    try {
        // 使用SimpleMindMap的API删除图标
        if (window.mindMap && typeof window.mindMap.execCommand === 'function') {
            window.mindMap.execCommand('SET_NODE_ICON', node, null);
            window.toast.success('图标已删除');
            
            // 刷新节点显示
            if (node.render) {
                node.render();
            } else {
                window.mindMap.render();
            }
        } else {
            // 备用方案：直接删除节点数据中的图标
            if (node.data) {
                delete node.data.icon;
                
                // 刷新节点显示
                if (node.render) {
                    node.render();
                } else {
                    window.mindMap.render();
                }
                
                window.toast.success('图标已删除（使用备用方法）');
            }
        }
    } catch (error) {
        console.error('删除图标失败:', error);
        window.toast.error('删除图标失败，请重试');
    }
}

// 隐藏图标编辑panel
function hideIconEditPanel() {
    const editPanel = document.getElementById('iconEditPanel');
    if (editPanel) {
        editPanel.remove();
    }
    
    // 移除外部点击事件监听器
    document.removeEventListener('click', handleOutsideClick);
}

// 处理外部点击事件
function handleOutsideClick(event) {
    const editPanel = document.getElementById('iconEditPanel');
    if (editPanel && !editPanel.contains(event.target)) {
        hideIconEditPanel();
    }
}

// 导出函数
window.topToolbar = {
    // 初始化函数
    initTopToolbar,
    
    // 核心功能函数（可能需要直接调用的）
    showIconPanel,
    hideIconPanel,
    showExportPanel,
    
    // 工具函数
    updateNodeOperationButtons,
    
    // 数据获取函数
    getIconData,
    getIconPreview
};

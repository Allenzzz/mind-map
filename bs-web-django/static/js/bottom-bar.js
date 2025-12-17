// 底部工具栏功能实现
// 依赖：mindMap, selectedNode 全局变量

let searchReplacePanelEl = null; // 用于缓存面板DOM

// 初始化底部工具栏
function initBottomToolbar() {
    if (!window.mindMap) {
        console.error('思维导图未初始化，无法初始化底部工具栏');
        return;
    }
    bindBottomToolbarEvents();
}

// 绑定底部工具栏事件
function bindBottomToolbarEvents() {
    document.getElementById('rootNodeBtn')?.addEventListener('click', handleRootNode);
    document.getElementById('zoomInBtn')?.addEventListener('click', handleZoomIn);
    document.getElementById('zoomOutBtn')?.addEventListener('click', handleZoomOut);
    document.getElementById('fitViewBtn')?.addEventListener('click', handleFitView);
    document.getElementById('resetViewBtn')?.addEventListener('click', handleResetView);
    document.getElementById('searchReplaceBtn')?.addEventListener('click', toggleSearchReplacePanel);
}

// ==================== 视图控制函数 ====================

function handleRootNode() {
    try {
        const root = window.mindMap.renderer.root;
        if (root) {
            window.mindMap.view.fit();
            root.active();
            window.selectedNode = root;
            updateZoomDisplay();
            window.toast.success('已回到根节点');
        } else {
            window.toast.warning('无法获取根节点');
        }
    } catch (error) {
        console.error('回到根节点失败:', error);
        window.toast.error('回到根节点失败');
    }
}

function handleZoomIn() {
    window.mindMap.view.enlarge();
    updateZoomDisplay();
}

function handleZoomOut() {
    window.mindMap.view.narrow();
    updateZoomDisplay();
}

function handleFitView() {
    window.mindMap.view.fit();
    window.toast.success('已适应视图');
}

function handleResetView() {
    window.mindMap.view.reset();
    updateZoomDisplay();
    window.toast.success('视图已重置');
}

function updateZoomDisplay() {
    const scale = window.mindMap.view.scale;
    const zoomPercent = Math.round(scale * 100);
    // console.log(`当前缩放: ${zoomPercent}%`);
}

// ==================== 搜索功能函数 (重构) ====================

function escapeRegExp(string) {
    return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function createSearchReplacePanel() {
    if (searchReplacePanelEl) return searchReplacePanelEl;
    const panel = document.createElement('div');
    panel.id = 'searchReplacePanel';
    panel.className = 'search-replace-panel';
    panel.innerHTML = `
        <div class="search-replace-header">
            <h6>查找替换</h6>
            <button class="search-replace-close">&times;</button>
        </div>
        <div class="search-replace-content">
            <div class="search-replace-group">
                <label class="search-replace-label">查找内容:</label>
                <input type="text" id="searchInput" class="search-replace-input" placeholder="输入要查找的文本...">
            </div>
            <div class="search-replace-group">
                <label class="search-replace-label">替换为:</label>
                <input type="text" id="replaceInput" class="search-replace-input" placeholder="输入替换文本...">
            </div>
            <div class="search-replace-options">
                <label class="search-replace-checkbox">
                    <input type="checkbox" id="matchCase"> 区分大小写
                </label>
                <label class="search-replace-checkbox">
                    <input type="checkbox" id="wholeWord"> 全词匹配
                </label>
            </div>
            <div class="search-replace-actions">
                <button id="findBtn" class="search-replace-btn search-replace-btn-primary">查找</button>
                <button id="replaceOneBtn" class="search-replace-btn search-replace-btn-secondary">替换当前</button>
                <button id="replaceAllBtn" class="search-replace-btn search-replace-btn-primary">全部替换</button>
            </div>
            <div id="searchResults" class="search-replace-results"></div>
            <div id="searchNavigator" class="search-replace-navigator" style="display: none;">
                <button id="prevResultBtn" class="search-replace-nav-btn">上一个</button>
                <span class="search-replace-count">
                    <span id="currentResultIndex">0</span> / <span id="totalResults">0</span>
                </span>
                <button id="nextResultBtn" class="search-replace-nav-btn">下一个</button>
            </div>
        </div>
    `;
    document.body.appendChild(panel);
    searchReplacePanelEl = panel;
    bindSearchReplaceEvents();
    return panel;
}

function bindSearchReplaceEvents() {
    if (!searchReplacePanelEl) return;
    searchReplacePanelEl.querySelector('.search-replace-close')?.addEventListener('click', hideSearchReplacePanel);
    searchReplacePanelEl.querySelector('#findBtn')?.addEventListener('click', performFind);
    searchReplacePanelEl.querySelector('#replaceOneBtn')?.addEventListener('click', replaceCurrent);
    searchReplacePanelEl.querySelector('#replaceAllBtn')?.addEventListener('click', replaceAll);
    searchReplacePanelEl.querySelector('#prevResultBtn')?.addEventListener('click', goToPrevResult);
    searchReplacePanelEl.querySelector('#nextResultBtn')?.addEventListener('click', goToNextResult);
    searchReplacePanelEl.querySelector('#searchInput')?.addEventListener('keyup', handleSearchInputKeyup);
    document.addEventListener('click', function(e) {
        if (searchReplacePanelEl && searchReplacePanelEl.style.display === 'block' &&
            !e.target.closest('.search-replace-panel') &&
            !e.target.closest('#searchReplaceBtn')) {
            hideSearchReplacePanel();
        }
    });
}

function toggleSearchReplacePanel() {
    const panel = searchReplacePanelEl || createSearchReplacePanel();
    if (panel && panel.style.display === 'block') {
        hideSearchReplacePanel();
    } else {
        showSearchReplacePanel();
    }
}

function showSearchReplacePanel() {
    const panel = createSearchReplacePanel();
    if (panel) {
        panel.style.display = 'block';
        panel.classList.add('show');
        setTimeout(() => {
            panel.querySelector('#searchInput')?.focus();
        }, 100);
    }
}

function hideSearchReplacePanel() {
    if (searchReplacePanelEl && searchReplacePanelEl.style.display === 'block') {
        clearSearchResults(); // 关闭时清除搜索结果和高亮
        searchReplacePanelEl.style.display = 'none';
        searchReplacePanelEl.classList.remove('show');
    }
}

function handleSearchInputKeyup(e) {
    if (e.key === 'Enter') {
        performFind();
    } else if (e.key === 'Escape') {
        hideSearchReplacePanel();
    }
}

function walk(node, callback) {
    callback(node);
    if (node.children && node.children.length > 0) {
        node.children.forEach(child => {
            walk(child, callback);
        });
    }
}

function performFind() {
    clearSearchResults();
    if (!searchReplacePanelEl) return;
    const searchText = searchReplacePanelEl.querySelector('#searchInput').value.trim();
    if (!searchText) {
        return;
    }
    const nodeList = [];
    walk(window.mindMap.renderer.root, node => {
        // 保存原始文本（如果尚未保存）
        if (node._originalText === undefined) {
            node._originalText = node.getData('text');
        }
        // 在原始文本（纯文本）上进行搜索
        const textToSearch = node.getData('richText') ? new DOMParser().parseFromString(node._originalText, 'text/html').body.textContent || '' : node._originalText;
        if (textToSearch.toLowerCase().includes(searchText.toLowerCase())) {
            nodeList.push(node);
        }
    });
    
    if (nodeList.length > 0) {
        const regex = new RegExp(`(${escapeRegExp(searchText)})`, 'gi');
        nodeList.forEach(node => {
            const originalText = node._originalText;
            const highlightedText = originalText.replace(regex, '<mark>$1</mark>');
            node.setText(highlightedText, true);
        });
    }

    showSearchResults(nodeList, searchText);
}

function showSearchResults(results, searchText) {
    if (!searchReplacePanelEl) return;
    const resultsDiv = searchReplacePanelEl.querySelector('#searchResults');
    const navigator = searchReplacePanelEl.querySelector('#searchNavigator');
    const totalResults = results.length;
    
    if (totalResults === 0) {
        resultsDiv.textContent = `未找到包含“${searchText}”的节点`;
        navigator.style.display = 'none';
    } else {
        resultsDiv.textContent = `找到 ${totalResults} 个匹配项`;
        navigator.style.display = 'flex';
        searchReplacePanelEl.querySelector('#currentResultIndex').textContent = '0';
        searchReplacePanelEl.querySelector('#totalResults').textContent = totalResults;
    }
    resultsDiv.classList.add('show');
    
    window.currentSearchResults = results;
    window.currentSearchIndex = -1; // 准备好跳转到第一个
    window.currentSearchText = searchText;
    
    updateNavigationButtons();

    if (results.length > 0) {
        goToSearchResult(0);
    }
}

function clearSearchResults() {
    if (window.currentSearchResults && window.currentSearchResults.length > 0) {
        window.currentSearchResults.forEach(node => {
            if (node && node._originalText !== undefined) {
                node.setText(node._originalText);
                delete node._originalText;
            }
        });
    }
    if (searchReplacePanelEl) {
        const resultsDiv = searchReplacePanelEl.querySelector('#searchResults');
        const navigator = searchReplacePanelEl.querySelector('#searchNavigator');
        if (resultsDiv) {
            resultsDiv.classList.remove('show');
            resultsDiv.textContent = '';
        }
        if (navigator) navigator.style.display = 'none';
    }
    window.currentSearchResults = null;
    window.currentSearchIndex = -1;
    window.currentSearchText = '';
    if (window.lastHighlightNode) {
        window.lastHighlightNode.closeHighlight();
        window.lastHighlightNode = null;
    }
}

function goToSearchResult(index) {
    if (!window.currentSearchResults || index < 0 || index >= window.currentSearchResults.length) return;
    
    if (window.lastHighlightNode) {
        window.lastHighlightNode.closeHighlight();
    }

    const node = window.currentSearchResults[index];
    if (node) {
        try {
            node.active();
            window.lastHighlightNode = node;
            window.selectedNode = node;
            window.mindMap.view.fit();
            
            window.currentSearchIndex = index;
            
            if (searchReplacePanelEl) {
                searchReplacePanelEl.querySelector('#currentResultIndex').textContent = index + 1;
            }
            updateNavigationButtons();
        } catch (error) {
            console.error('跳转搜索结果失败:', error);
        }
    }
}

function goToPrevResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) return;
    let newIndex = window.currentSearchIndex - 1;
    if (newIndex < 0) {
        newIndex = window.currentSearchResults.length - 1;
    }
    goToSearchResult(newIndex);
}

function goToNextResult() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0) return;
    let newIndex = window.currentSearchIndex + 1;
    if (newIndex >= window.currentSearchResults.length) {
        newIndex = 0;
    }
    goToSearchResult(newIndex);
}

function updateNavigationButtons() {
    if (!searchReplacePanelEl) return;
    const hasResults = window.currentSearchResults && window.currentSearchResults.length > 0;
    searchReplacePanelEl.querySelector('#prevResultBtn').disabled = !hasResults;
    searchReplacePanelEl.querySelector('#nextResultBtn').disabled = !hasResults;
    searchReplacePanelEl.querySelector('#replaceOneBtn').disabled = !hasResults;
    searchReplacePanelEl.querySelector('#replaceAllBtn').disabled = !hasResults;
}

function replaceCurrent() {
    if (!window.currentSearchResults || window.currentSearchIndex === -1 || !searchReplacePanelEl) return;
    
    const replaceText = searchReplacePanelEl.querySelector('#replaceInput').value;
    const currentNode = window.currentSearchResults[window.currentSearchIndex];
    const searchText = window.currentSearchText;
    
    if (currentNode && currentNode.data) {
        // 统一在纯文本上进行替换
        const originalText = currentNode._originalText !== undefined ? currentNode._originalText : currentNode.getData('text');
        const textToSearch = currentNode.getData('richText') ? new DOMParser().parseFromString(originalText, 'text/html').body.textContent || '' : originalText;
        const newText = textToSearch.replace(new RegExp(escapeRegExp(searchText), 'gi'), replaceText);

        // 使用 execCommand 来更新文本、触发重绘并记录历史
        window.mindMap.execCommand('SET_NODE_TEXT', currentNode, newText, false);
        window.toast.success('已替换当前节点');

        // 从结果中移除并准备跳转
        window.currentSearchResults.splice(window.currentSearchIndex, 1);
        
        if (window.currentSearchResults.length > 0) {
            // 如果当前索引超出了范围，则回到第一个
            if (window.currentSearchIndex >= window.currentSearchResults.length) {
                window.currentSearchIndex = 0;
            }
            // 更新UI并跳转到下一个节点
            showSearchResults(window.currentSearchResults, searchText);
            goToSearchResult(window.currentSearchIndex);
        } else {
            // 已全部替换完成
            hideSearchReplacePanel();
        }
    }
}

function replaceAll() {
    if (!window.currentSearchResults || window.currentSearchResults.length === 0 || !searchReplacePanelEl) return;
    
    const replaceText = searchReplacePanelEl.querySelector('#replaceInput').value;
    const resultsCount = window.currentSearchResults.length;
    const searchText = window.currentSearchText;

    // 将所有操作作为一个历史记录
    window.mindMap.command.addHistory();

    // 复制数组进行遍历，以防在循环中修改数组导致问题
    const nodesToReplace = [...window.currentSearchResults];

    nodesToReplace.forEach(node => {
        if (node && node.data) {
            const originalText = node._originalText !== undefined ? node._originalText : node.getData('text');
            const textToSearch = node.getData('richText') ? new DOMParser().parseFromString(originalText, 'text/html').body.textContent || '' : originalText;
            const newText = textToSearch.replace(new RegExp(escapeRegExp(searchText), 'gi'), replaceText);
            
            // 对每个节点都使用 execCommand
            window.mindMap.execCommand('SET_NODE_TEXT', node, newText, false);
        }
    });
    
    window.toast.success(`已全部替换 ${resultsCount} 个节点`);
    hideSearchReplacePanel(); // 完成后关闭面板
}

window.bottomToolbar = {
    initBottomToolbar
};

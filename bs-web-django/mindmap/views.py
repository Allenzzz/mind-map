from django.shortcuts import render, redirect
from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
import os
from django.conf import settings

def edit_view(request):
    """思维导图编辑页面"""
    return render(request, 'mindmap/edit.html')

@csrf_exempt
def save_mindmap(request):
    """保存思维导图数据"""
    if request.method == 'POST':
        try:
            # 获取POST数据
            if request.content_type == 'application/json':
                data = json.loads(request.body)
                mindmap_data = data.get('data', '{}')
                filename = data.get('filename', f"mindmap_{int(time.time())}.json")
            else:
                mindmap_data = request.POST.get('data', '{}')
                filename = request.POST.get('filename', f"mindmap_{int(time.time())}.json")
            
            # 解析数据
            data_dict = json.loads(mindmap_data)
            
            # 创建保存目录
            save_dir = os.path.join(settings.BASE_DIR, 'saved_mindmaps')
            os.makedirs(save_dir, exist_ok=True)
            
            # 确保文件名有.json扩展名
            if not filename.endswith('.json'):
                filename += '.json'
            
            filepath = os.path.join(save_dir, filename)
            
            # 保存到文件
            with open(filepath, 'w', encoding='utf-8') as f:
                json.dump(data_dict, f, ensure_ascii=False, indent=2)
            
            return JsonResponse({
                'status': 'success',
                'message': '保存成功',
                'filename': filename
            })
        except json.JSONDecodeError as e:
            return JsonResponse({
                'status': 'error',
                'message': f'JSON解析错误: {str(e)}'
            }, status=400)
        except Exception as e:
            return JsonResponse({
                'status': 'error',
                'message': f'保存失败: {str(e)}'
            }, status=500)
    
    return JsonResponse({'status': 'error', 'message': '无效的请求方法'}, status=400)

def list_mindmaps(request):
    """列出已保存的思维导图"""
    try:
        save_dir = os.path.join(settings.BASE_DIR, 'saved_mindmaps')
        mindmaps = []
        
        if os.path.exists(save_dir):
            for filename in os.listdir(save_dir):
                if filename.endswith('.json'):
                    filepath = os.path.join(save_dir, filename)
                    try:
                        file_stat = os.stat(filepath)
                        # 读取文件内容获取基本信息
                        with open(filepath, 'r', encoding='utf-8') as f:
                            data = json.load(f)
                            root_text = data.get('root', {}).get('data', {}).get('text', '未命名')
                        
                        mindmaps.append({
                            'name': filename,
                            'display_name': filename.replace('.json', ''),
                            'root_text': root_text,
                            'size': file_stat.st_size,
                            'modified': file_stat.st_mtime,
                            'modified_str': time.strftime('%Y-%m-%d %H:%M:%S', time.localtime(file_stat.st_mtime))
                        })
                    except:
                        # 如果文件读取失败，跳过
                        continue
        
        # 按修改时间排序（最新的在前）
        mindmaps.sort(key=lambda x: x['modified'], reverse=True)
        
        return JsonResponse({
            'status': 'success',
            'mindmaps': mindmaps,
            'count': len(mindmaps)
        })
    except Exception as e:
        return JsonResponse({
            'status': 'error',
            'message': f'获取文件列表失败: {str(e)}'
        }, status=500)

def load_mindmap(request, filename):
    """加载思维导图"""
    try:
        save_dir = os.path.join(settings.BASE_DIR, 'saved_mindmaps')
        filepath = os.path.join(save_dir, filename)
        
        if os.path.exists(filepath):
            with open(filepath, 'r', encoding='utf-8') as f:
                data = json.load(f)
            return JsonResponse({
                'status': 'success',
                'data': data,
                'filename': filename
            })
        else:
            return JsonResponse({
                'status': 'error',
                'message': '文件不存在'
            }, status=404)
    except json.JSONDecodeError as e:
        return JsonResponse({
            'status': 'error',
            'message': f'JSON解析错误: {str(e)}'
        }, status=400)
    except Exception as e:
        return JsonResponse({
            'status': 'error',
            'message': f'加载失败: {str(e)}'
        }, status=500)

@csrf_exempt
def delete_mindmap(request, filename):
    """删除思维导图"""
    if request.method == 'DELETE':
        try:
            save_dir = os.path.join(settings.BASE_DIR, 'saved_mindmaps')
            filepath = os.path.join(save_dir, filename)
            
            if os.path.exists(filepath):
                os.remove(filepath)
                return JsonResponse({
                    'status': 'success',
                    'message': '删除成功'
                })
            else:
                return JsonResponse({
                    'status': 'error',
                    'message': '文件不存在'
                }, status=404)
        except Exception as e:
            return JsonResponse({
                'status': 'error',
                'message': f'删除失败: {str(e)}'
            }, status=500)
    
    return JsonResponse({'status': 'error', 'message': '无效的请求方法'}, status=400)

def export_mindmap(request, format_type, filename=None):
    """导出思维导图（占位函数，后续可扩展）"""
    # 这里可以添加导出为PNG、PDF、SVG等格式的功能
    return JsonResponse({
        'status': 'info',
        'message': f'导出功能({format_type})将在后续版本实现'
    })

# 导入time模块
import time

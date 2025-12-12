from django.urls import path
from . import views

urlpatterns = [
    # 编辑页面
    path('', views.edit_view, name='edit'),
    
    # 文件操作API
    path('save/', views.save_mindmap, name='save'),
    path('list/', views.list_mindmaps, name='list'),
    path('load/<str:filename>/', views.load_mindmap, name='load'),
    path('delete/<str:filename>/', views.delete_mindmap, name='delete'),
    
    # 导出功能
    path('export/<str:format_type>/', views.export_mindmap, name='export'),
    path('export/<str:format_type>/<str:filename>/', views.export_mindmap, name='export_with_file'),
]

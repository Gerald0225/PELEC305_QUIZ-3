from django.urls import path
from .views import task_list_create, task_update

urlpatterns = [
    path('tasks/', task_list_create),
    path('tasks/<int:pk>/', task_update),
]
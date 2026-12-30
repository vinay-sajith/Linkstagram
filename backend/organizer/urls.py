from django.urls import path
from . import views

urlpatterns = [
    path("resources/", views.ResourceAPIView.as_view(), name="resources"),
    path("resources/<int:pk>/", views.ResourceAPIView.as_view(), name="resource-detail"),
    path("resources/ai/", views.AIResourceAPIView.as_view()),
    path("categories/", views.CategoryListAPIView.as_view(), name="categories"),
    
]
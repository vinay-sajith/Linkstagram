from django.urls import path
from . import views

urlpatterns = [
    path("register/",views.RegisterAPIView.as_view(),name="register"),
    path("login/",views.LoginAPIView.as_view(),name="login"),
    path("token/refresh/", views.TokenRefreshAPIView.as_view()),
    path("google/complete/",views.google_login_complete,name="google_login_complete"),
    path("csrf/", views.csrf, name="csrf"),
    
]
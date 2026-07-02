from django.contrib import admin
from django.urls import path, include
from rest_framework_simplejwt.views import TokenRefreshView
from core.views import AdminLoginView

urlpatterns = [
    path('admin/', admin.site.urls),                 # Django's built-in admin (staff-only)
    path('api/auth/login/', AdminLoginView.as_view()),      # JWT login used by admin-login.html
    path('api/auth/refresh/', TokenRefreshView.as_view()),
    path('api/', include('core.urls')),               # public + admin REST API
]

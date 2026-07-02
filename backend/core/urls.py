from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import (
    PackageViewSet, HotelImageViewSet, GalleryItemViewSet,
    ReviewViewSet, BookingViewSet, ContactMessageViewSet, SiteSettingsView,
)

router = DefaultRouter()
router.register('packages', PackageViewSet, basename='package')
router.register('hotel-images', HotelImageViewSet, basename='hotel-image')
router.register('gallery', GalleryItemViewSet, basename='gallery')
router.register('reviews', ReviewViewSet, basename='review')
router.register('bookings', BookingViewSet, basename='booking')
router.register('messages', ContactMessageViewSet, basename='message')

urlpatterns = [
    path('settings/', SiteSettingsView.as_view()),
    path('', include(router.urls)),
]

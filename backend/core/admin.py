from django.contrib import admin
from .models import (
    Package, ItineraryDay, HotelImage, GalleryItem,
    Review, Booking, ContactMessage, SiteSettings,
)


class ItineraryDayInline(admin.TabularInline):
    model = ItineraryDay
    extra = 1


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    list_display = ['name', 'type', 'price', 'duration', 'is_active', 'created_at']
    list_filter = ['type', 'is_active']
    search_fields = ['name']
    inlines = [ItineraryDayInline]


@admin.register(HotelImage)
class HotelImageAdmin(admin.ModelAdmin):
    list_display = ['caption', 'uploaded_at']


@admin.register(GalleryItem)
class GalleryItemAdmin(admin.ModelAdmin):
    list_display = ['caption', 'media_type', 'uploaded_by', 'created_at']
    list_filter = ['media_type']


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'rating', 'is_published', 'created_at']
    list_filter = ['rating', 'is_published']


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ['name', 'phone', 'package_name_snapshot', 'travel_date', 'status', 'created_at']
    list_filter = ['status']
    search_fields = ['name', 'phone', 'email']


@admin.register(ContactMessage)
class ContactMessageAdmin(admin.ModelAdmin):
    list_display = ['name', 'email', 'subject', 'is_read', 'created_at']
    list_filter = ['is_read']


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ['site_name', 'phone', 'email']

    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()

from rest_framework import serializers
from .models import (
    Package, ItineraryDay, HotelImage, GalleryItem,
    Review, Booking, ContactMessage, SiteSettings,
)


class ItineraryDaySerializer(serializers.ModelSerializer):
    class Meta:
        model = ItineraryDay
        fields = ['id', 'day_label', 'description', 'order']


class PackageSerializer(serializers.ModelSerializer):
    itinerary = ItineraryDaySerializer(many=True, required=False)

    class Meta:
        model = Package
        fields = [
            'id', 'type', 'name', 'price', 'duration', 'image',
            'hotel_makkah_name', 'hotel_makkah_rating', 'hotel_makkah_distance', 'hotel_makkah_image',
            'hotel_madinah_name', 'hotel_madinah_rating', 'hotel_madinah_distance', 'hotel_madinah_image',
            'flight_details', 'bus_details', 'meals', 'visa', 'guide', 'ziyarat',
            'includes', 'excludes', 'is_active', 'itinerary', 'created_at', 'updated_at',
        ]

    def create(self, validated_data):
        days = validated_data.pop('itinerary', [])
        package = Package.objects.create(**validated_data)
        for i, day in enumerate(days):
            ItineraryDay.objects.create(package=package, order=i, **day)
        return package

    def update(self, instance, validated_data):
        days = validated_data.pop('itinerary', None)
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.save()
        if days is not None:
            instance.itinerary.all().delete()
            for i, day in enumerate(days):
                ItineraryDay.objects.create(package=instance, order=i, **day)
        return instance


class HotelImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = HotelImage
        fields = ['id', 'image', 'caption', 'uploaded_at']


class GalleryItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryItem
        fields = ['id', 'media_type', 'file', 'caption', 'created_at']
        read_only_fields = ['uploaded_by']


class ReviewSerializer(serializers.ModelSerializer):
    class Meta:
        model = Review
        fields = ['id', 'name', 'city', 'rating', 'text', 'photo', 'video', 'is_published', 'created_at']


class BookingSerializer(serializers.ModelSerializer):
    package_name = serializers.CharField(source='package.name', read_only=True, default=None)

    class Meta:
        model = Booking
        fields = [
            'id', 'name', 'phone', 'whatsapp', 'email', 'city', 'package', 'package_name',
            'package_name_snapshot', 'travel_date', 'travelers', 'notes', 'status', 'created_at',
        ]
        read_only_fields = ['status']

    def create(self, validated_data):
        package = validated_data.get('package')
        if package and not validated_data.get('package_name_snapshot'):
            validated_data['package_name_snapshot'] = package.name
        return super().create(validated_data)


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = ['id', 'name', 'phone', 'email', 'subject', 'message', 'is_read', 'created_at']
        read_only_fields = ['is_read']


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = [
            'site_name', 'tagline', 'phone', 'whatsapp', 'email',
            'address', 'hours', 'instagram', 'facebook', 'youtube',
        ]

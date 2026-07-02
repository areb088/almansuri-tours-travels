from rest_framework import viewsets, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate

from .models import (
    Package, HotelImage, GalleryItem, Review,
    Booking, ContactMessage, SiteSettings,
)
from .serializers import (
    PackageSerializer, HotelImageSerializer, GalleryItemSerializer,
    ReviewSerializer, BookingSerializer, ContactMessageSerializer, SiteSettingsSerializer,
)


class IsStaffOrReadOnly(permissions.BasePermission):
    """Public users can read (GET/HEAD/OPTIONS). Only staff (admin panel) can write."""
    def has_permission(self, request, view):
        if request.method in permissions.SAFE_METHODS:
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


class StaffOnly(permissions.BasePermission):
    """Bookings & Messages lists are staff-only; creation (public form submit) is open."""
    def has_permission(self, request, view):
        if view.action == 'create':
            return True
        return bool(request.user and request.user.is_authenticated and request.user.is_staff)


# ---------- Public + Admin content (read public, write staff) ----------

class PackageViewSet(viewsets.ModelViewSet):
    queryset = Package.objects.filter(is_active=True).prefetch_related('itinerary')
    serializer_class = PackageSerializer
    permission_classes = [IsStaffOrReadOnly]
    filterset_fields = ['type']

    def get_queryset(self):
        qs = Package.objects.all().prefetch_related('itinerary')
        # staff can see inactive/draft packages too; public only sees active ones
        if not (self.request.user and self.request.user.is_staff):
            qs = qs.filter(is_active=True)
        pkg_type = self.request.query_params.get('type')
        if pkg_type:
            qs = qs.filter(type=pkg_type)
        return qs


class HotelImageViewSet(viewsets.ModelViewSet):
    queryset = HotelImage.objects.all()
    serializer_class = HotelImageSerializer
    permission_classes = [IsStaffOrReadOnly]


class GalleryItemViewSet(viewsets.ModelViewSet):
    queryset = GalleryItem.objects.all()
    serializer_class = GalleryItemSerializer
    permission_classes = [IsStaffOrReadOnly]

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)


class ReviewViewSet(viewsets.ModelViewSet):
    queryset = Review.objects.filter(is_published=True)
    serializer_class = ReviewSerializer
    permission_classes = [IsStaffOrReadOnly]

    def get_queryset(self):
        if self.request.user and self.request.user.is_staff:
            return Review.objects.all()
        return Review.objects.filter(is_published=True)


# ---------- Bookings & Messages (public create, staff manage) ----------

class BookingViewSet(viewsets.ModelViewSet):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    permission_classes = [StaffOnly]


class ContactMessageViewSet(viewsets.ModelViewSet):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [StaffOnly]


# ---------- Site settings (singleton) ----------

class SiteSettingsView(APIView):
    permission_classes = [IsStaffOrReadOnly]

    def get(self, request):
        obj, _ = SiteSettings.objects.get_or_create(pk=1)
        return Response(SiteSettingsSerializer(obj).data)

    def put(self, request):
        obj, _ = SiteSettings.objects.get_or_create(pk=1)
        serializer = SiteSettingsSerializer(obj, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


# ---------- Admin auth (used by admin-login.html) ----------

class AdminLoginView(APIView):
    """
    Issues a JWT pair only for staff users — mirrors AM.login() in data.js,
    but backed by Django's real auth system instead of a hardcoded check.
    """
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = authenticate(request, username=username, password=password)

        if user is None or not user.is_staff:
            return Response({'detail': 'Invalid credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)
        return Response({
            'access': str(refresh.access_token),
            'refresh': str(refresh),
            'user': {'username': user.username, 'is_staff': user.is_staff},
        })

from django.db import models


class Package(models.Model):
    TYPE_CHOICES = [('umrah', 'Umrah'), ('hajj', 'Hajj')]

    type = models.CharField(max_length=10, choices=TYPE_CHOICES)
    name = models.CharField(max_length=200)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    duration = models.CharField(max_length=100)
    image = models.ImageField(upload_to='packages/')  # stored on Cloudinary

    # Makkah hotel
    hotel_makkah_name = models.CharField(max_length=150)
    hotel_makkah_rating = models.PositiveSmallIntegerField(default=4)
    hotel_makkah_distance = models.CharField(max_length=120)
    hotel_makkah_image = models.ImageField(upload_to='hotels/', blank=True, null=True)

    # Madinah hotel
    hotel_madinah_name = models.CharField(max_length=150)
    hotel_madinah_rating = models.PositiveSmallIntegerField(default=4)
    hotel_madinah_distance = models.CharField(max_length=120)
    hotel_madinah_image = models.ImageField(upload_to='hotels/', blank=True, null=True)

    flight_details = models.CharField(max_length=255)
    bus_details = models.CharField(max_length=255)
    meals = models.CharField(max_length=255)
    visa = models.CharField(max_length=255)
    guide = models.CharField(max_length=255)
    ziyarat = models.CharField(max_length=255)

    includes = models.JSONField(default=list, help_text='List of included items')
    excludes = models.JSONField(default=list, help_text='List of excluded items')

    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} ({self.get_type_display()})'


class ItineraryDay(models.Model):
    package = models.ForeignKey(Package, related_name='itinerary', on_delete=models.CASCADE)
    day_label = models.CharField(max_length=40)   # e.g. "Day 1" or "Day 2-6"
    description = models.TextField()
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f'{self.package.name} — {self.day_label}'


class HotelImage(models.Model):
    """Reusable hotel photo library referenced by admin when building packages."""
    image = models.ImageField(upload_to='hotels/library/')
    caption = models.CharField(max_length=200, blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)


class GalleryItem(models.Model):
    MEDIA_CHOICES = [('image', 'Image'), ('video', 'Video')]

    media_type = models.CharField(max_length=5, choices=MEDIA_CHOICES)
    file = models.FileField(upload_to='gallery/')     # Cloudinary handles image + video
    caption = models.CharField(max_length=200, blank=True)
    uploaded_by = models.ForeignKey('auth.User', on_delete=models.SET_NULL, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']


class Review(models.Model):
    name = models.CharField(max_length=120)
    city = models.CharField(max_length=120)
    rating = models.PositiveSmallIntegerField(default=5)
    text = models.TextField()
    photo = models.ImageField(upload_to='reviews/photos/', blank=True, null=True)
    video = models.FileField(upload_to='reviews/videos/', blank=True, null=True)
    is_published = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} — {self.rating}★'


class Booking(models.Model):
    STATUS_CHOICES = [
        ('New', 'New'), ('Contacted', 'Contacted'),
        ('Confirmed', 'Confirmed'), ('Cancelled', 'Cancelled'),
    ]

    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20)
    whatsapp = models.CharField(max_length=20)
    email = models.EmailField()
    city = models.CharField(max_length=100)
    package = models.ForeignKey(Package, on_delete=models.SET_NULL, null=True, blank=True)
    package_name_snapshot = models.CharField(max_length=200, blank=True)  # keeps name even if package is edited/deleted
    travel_date = models.DateField(null=True, blank=True)
    travelers = models.PositiveSmallIntegerField(default=1)
    notes = models.TextField(blank=True)
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='New')
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} — {self.package_name_snapshot or "N/A"}'


class ContactMessage(models.Model):
    name = models.CharField(max_length=150)
    phone = models.CharField(max_length=20, blank=True)
    email = models.EmailField()
    subject = models.CharField(max_length=200, blank=True)
    message = models.TextField()
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f'{self.name} — {self.subject or "No subject"}'


class SiteSettings(models.Model):
    """Singleton row holding editable site-wide contact info & socials."""
    site_name = models.CharField(max_length=150, default='Al Mansuri Hind Tours and Travels')
    tagline = models.CharField(max_length=150, default='Official Hajj & Umrah Partner')
    phone = models.CharField(max_length=30, blank=True)
    whatsapp = models.CharField(max_length=30, blank=True)
    email = models.EmailField(blank=True)
    address = models.CharField(max_length=255, blank=True)
    hours = models.CharField(max_length=200, blank=True)
    instagram = models.URLField(blank=True)
    facebook = models.URLField(blank=True)
    youtube = models.URLField(blank=True)

    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)

    def __str__(self):
        return 'Site Settings'

from django.db import models

class Artwork(models.Model):
    CATEGORY_CHOICES = [
        ('paint', 'Живопись и графика'),
        ('handmade', 'Ручные работы'),
    ]

    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to='artworks/')
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)



class Message(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    text = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)


class Contacts(models.Model):
    phone = models.CharField(max_length=30)
    telegram = models.CharField(max_length=50)
    whatsapp = models.CharField(max_length=30)
    extra_phone = models.CharField(max_length=30)
    email = models.EmailField()
    city = models.CharField(max_length=100)

    def __str__(self):
        return "Контакты сайта"
    
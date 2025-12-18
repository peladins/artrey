from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from .models import Artwork
from .serializers import ArtworkSerializer
from django.shortcuts import render
from .models import Artwork

def home(request):
    artworks = Artwork.objects.all()
    return render(request, 'home.html', {'artworks': artworks})


def admin_page(request):
    return render(request, 'admin.html')


def admin_login(request):
    return render(request, 'admin-login.html')

class ArtworkViewSet(ModelViewSet):
    queryset = Artwork.objects.all()
    serializer_class = ArtworkSerializer
from django.shortcuts import render
from .models import Contacts, Artwork

def contacts_page(request):
    contacts = Contacts.objects.first()
    return render(request, 'contacts.html', {
        'contacts': contacts
    })


def works_page(request):
    paint = Artwork.objects.filter(category='paint')
    handmade = Artwork.objects.filter(category='handmade')
    return render(request, 'works.html', {
        'paint': paint,
        'handmade': handmade
    })


def about_page(request):
    last_works = Artwork.objects.all()[:6]
    contacts = Contacts.objects.first()
    return render(request, 'about.html', {
        'works': last_works,
        'contacts': contacts
    })

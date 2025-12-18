from rest_framework.routers import DefaultRouter
from django.urls import path
from .views import (
    ArtworkViewSet, home, admin_page, admin_login,
    contacts_page, works_page, about_page
)

router = DefaultRouter()
router.register('artworks', ArtworkViewSet)

# обычные шаблонные страницы
pages_patterns = [
    path('', home, name='home'),
    path('admin-panel/', admin_page, name='admin_page'),
    path('admin-login/', admin_login, name='admin_login'),
    path('contacts/', contacts_page, name='contacts'),
    path('works/', works_page, name='works'),
    path('about/', about_page, name='about'),
]

# объединяем
urlpatterns = pages_patterns + router.urls
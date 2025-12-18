from rest_framework import serializers
from .models import Artwork, Message

class ArtworkSerializer(serializers.ModelSerializer):
    class Meta:
        model = Artwork
        fields = '__all__'

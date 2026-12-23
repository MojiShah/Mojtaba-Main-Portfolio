from rest_framework import serializers

class PublicProjectSerializer(serializers.Serializer):
    slug = serializers.SlugField(read_only=True)
    language = serializers.CharField(read_only=True)
    title = serializers.CharField(read_only=True)
    summary = serializers.CharField(read_only=True)
    live_url = serializers.URLField(read_only=True,allow_blank=True,)

class NotFoundSerializer(serializers.Serializer):
    detail = serializers.CharField(read_only=True)
    
    
from django.db.models import F
from django.shortcuts import get_object_or_404
from django.utils.decorators import method_decorator
from django.views.decorators.cache import never_cache

from drf_spectacular.utils import extend_schema

from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    ProjectTranslation,
    PublicationStatus,
)

from .serializers import (
    PublicProjectSerializer,
    NotFoundSerializer,
)

# Create your views here.
@method_decorator(never_cache,name="dispatch")
class PublicProjectDetailView(APIView):
    authentication_classes=[]
    permission_classes=[AllowAny]

    @extend_schema(
        tags=["Portfolio"],
        responses={
            200: PublicProjectSerializer,
            404: NotFoundSerializer,
        }
    )
    
    def get (self,request,language,slug):
        enteries = ProjectTranslation.objects.filter(publication_status=PublicationStatus.APPROVED).values(
            "language",
            "title",
            "summary",
            slug=F("project__slug"),
            live_url=F("project__live_url")
        )
        
        entry = get_object_or_404(enteries,language=language,slug=slug)
        serializer = PublicProjectSerializer(entry)
        return Response(serializer.data)

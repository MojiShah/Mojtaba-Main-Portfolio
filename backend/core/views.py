from django.db import DatabaseError,connection

from drf_spectacular.utils import (
    OpenApiExample,
    extend_schema,
)

from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView

from .serializers import HealthSerializer

# Create your views here.

class HealthView(APIView):
    authentication_classes=[]
    permission_classes=[AllowAny]
    
    @extend_schema(
        tags=["System"],
        summary="Check database connectivity",
        responses={
            200: HealthSerializer,
            503: HealthSerializer,
        },
        examples=[
            OpenApiExample("Healthy",value={"status": "ok",},status_codes=["200"],),
            OpenApiExample("Unavailable",value={"status": "unavailable",},status_codes=["503"],),
        ],
    )

    def get(self,request):
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()

        except DatabaseError:
            return Response({"status":"unavailable"},status=status.HTTP_503_SERVICE_UNAVAILABLE)

        return Response({"status":"ok"},status=status.HTTP_200_OK)
    
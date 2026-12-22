from django.db import DatabaseError,connection

from rest_framework import status
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
# Create your views here.

class HealthView(APIView):
    authentication_classes=[]
    permission_classes=[AllowAny]

    def get(self,request):
        try:
            with connection.cursor() as cursor:
                cursor.execute("SELECT 1")
                cursor.fetchone()

        except DatabaseError:
            return Response({"status":"unavailable"},status=status.HTTP_503_SERVICE_UNAVAILABLE)

        return Response({"status":"ok"},status=status.HTTP_200_OK)
    
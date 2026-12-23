# from django.contrib import admin
from django.urls import path, include
from django.conf import settings

from drf_spectacular.views import (
    SpectacularJSONAPIView,
    SpectacularSwaggerView,
)

from core.views import HealthView

urlpatterns = [
    # path('admin/', admin.site.urls),
    path("api/v1/health/",HealthView.as_view(),name="health"),
    path("api/v1/public",include("projects.urls"))
]

if settings.DEBUG:
    urlpatterns += [
        path("api/schema/",SpectacularJSONAPIView.as_view(),name="schema",),
        path("api/docs/",SpectacularSwaggerView.as_view(url_name="schema"),name="swagger",),
    ]

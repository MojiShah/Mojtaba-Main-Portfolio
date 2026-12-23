from django.urls import path

from .views import PublicProjectDetailView

urlpatterns = [
    path("<str:language>/projects/<slug:slug>/",PublicProjectDetailView.as_view(),name="public-project-detail",)
]
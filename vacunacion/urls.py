from django.urls import path, include
from rest_framework import routers
from .views import *

router = routers.DefaultRouter()
router.register('vacunas', VacunaViewSet)
router.register('dosis', DosisViewSet)
router.register('ninos', NinoViewSet)
router.register('responsables', ResponsableViewSet)
router.register('centros', CentroSaludViewSet)
router.register('aplicaciones', AplicacionViewSet)

urlpatterns = [
    path('', include(router.urls)),
]

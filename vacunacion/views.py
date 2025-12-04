from rest_framework import viewsets
from .models import Responsable, Nino, Vacuna, Dosis, CentroSalud, Aplicacion
from .serializers import *

class ResponsableViewSet(viewsets.ModelViewSet):
    queryset = Responsable.objects.all()
    serializer_class = ResponsableSerializer

class NinoViewSet(viewsets.ModelViewSet):
    queryset = Nino.objects.all()
    serializer_class = NinoSerializer

class VacunaViewSet(viewsets.ModelViewSet):
    queryset = Vacuna.objects.all()
    serializer_class = VacunaSerializer

class DosisViewSet(viewsets.ModelViewSet):
    queryset = Dosis.objects.all()
    serializer_class = DosisSerializer

class CentroSaludViewSet(viewsets.ModelViewSet):
    queryset = CentroSalud.objects.all()
    serializer_class = CentroSaludSerializer

class AplicacionViewSet(viewsets.ModelViewSet):
    queryset = Aplicacion.objects.all()
    serializer_class = AplicacionSerializer

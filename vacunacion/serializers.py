from rest_framework import serializers
from .models import Responsable, Nino, Vacuna, Dosis, CentroSalud, Aplicacion

class ResponsableSerializer(serializers.ModelSerializer):
    class Meta:
        model = Responsable
        fields = '__all__'

class NinoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Nino
        fields = '__all__'

class VacunaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Vacuna
        fields = '__all__'

class DosisSerializer(serializers.ModelSerializer):
    vacuna_nombre = serializers.CharField(source='vacuna.nombre', read_only=True)

    class Meta:
        model = Dosis
        fields = '__all__'

class CentroSaludSerializer(serializers.ModelSerializer):
    class Meta:
        model = CentroSalud
        fields = '__all__'

class AplicacionSerializer(serializers.ModelSerializer):
    dosis_nombre = serializers.CharField(source='dosis.nombre', read_only=True)
    vacuna = serializers.CharField(source='dosis.vacuna.nombre', read_only=True)

    class Meta:
        model = Aplicacion
        fields = '__all__'

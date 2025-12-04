from django.db import models

class Responsable(models.Model):
    id_responsable = models.AutoField(primary_key=True)
    nombre = models.CharField(max_length=80)
    apellido = models.CharField(max_length=80)
    cedula = models.CharField(max_length=15, unique=True)
    telefono = models.CharField(max_length=20, blank=True, null=True)
    direccion = models.CharField(max_length=150, blank=True, null=True)

    def __str__(self):
        return f"{self.nombre} {self.apellido}"


class Nino(models.Model):
    id_nino = models.AutoField(primary_key=True)
    responsable = models.ForeignKey(Responsable, on_delete=models.CASCADE)
    nombre = models.CharField(max_length=80)
    apellido = models.CharField(max_length=80)
    fecha_nacimiento = models.DateField()
    nro_documento = models.CharField(max_length=15, unique=True, null=True, blank=True)
    genero = models.CharField(max_length=1, choices=[('M', 'Masculino'), ('F', 'Femenino')])

    def __str__(self):
        return f"{self.nombre} {self.apellido}"


class Vacuna(models.Model):
    id_vacuna = models.AutoField(primary_key=True)
    nombre = models.CharField(max_length=100, unique=True)
    descripcion = models.CharField(max_length=300, null=True, blank=True)
    enfermedad_previene = models.CharField(max_length=200, null=True, blank=True)

    def __str__(self):
        return self.nombre


class Dosis(models.Model):
    id_dosis = models.AutoField(primary_key=True)
    vacuna = models.ForeignKey(Vacuna, on_delete=models.CASCADE)
    orden_dosis = models.IntegerField()
    nombre = models.CharField(max_length=50)
    edad_recomendada_meses = models.IntegerField(null=True, blank=True)

    def __str__(self):
        return f"{self.vacuna.nombre} - {self.nombre}"


class CentroSalud(models.Model):
    id_centro = models.AutoField(primary_key=True)
    nombre = models.CharField(max_length=120)
    direccion = models.CharField(max_length=150, null=True, blank=True)
    telefono = models.CharField(max_length=20, null=True, blank=True)

    def __str__(self):
        return self.nombre


class Aplicacion(models.Model):
    id_aplicacion = models.AutoField(primary_key=True)
    nino = models.ForeignKey(Nino, on_delete=models.CASCADE)
    dosis = models.ForeignKey(Dosis, on_delete=models.CASCADE)
    centro = models.ForeignKey(CentroSalud, on_delete=models.CASCADE)
    fecha_aplicacion = models.DateField()
    profesional = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.nino} - {self.dosis}"

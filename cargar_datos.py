from datetime import date
from models import Responsable
from models import Nino
from models import Vacuna
from models import Dosis
from models import CentroSalud
from models import Aplicacion

print("Cargando datos iniciales...")

# ============================
# RESPONSABLES
# ============================
responsables_data = [
    {"nombre": "Ana", "apellido": "Gómez", "cedula": "1234567", "telefono": "0981123456", "direccion": "San Lorenzo"},
    {"nombre": "Carlos", "apellido": "Martínez", "cedula": "7654321", "telefono": "0982987654", "direccion": "Lambare"},
    {"nombre": "Lucía", "apellido": "Fernández", "cedula": "4023050", "telefono": "0994501234", "direccion": "Asunción"},
]

responsables = []
for r in responsables_data:
    obj, _ = Responsable.objects.get_or_create(**r)
    responsables.append(obj)

print("Responsables cargados:", len(responsables))

# ============================
# NIÑOS
# ============================
ninos_data = [
    {"nombre": "Marcos", "apellido": "Gómez", "fecha_nacimiento": "2018-05-10", "genero": "M", "responsable": responsables[0], "nro_documento": "9001001"},
    {"nombre": "Sofía", "apellido": "Martínez", "fecha_nacimiento": "2019-09-03", "genero": "F", "responsable": responsables[1], "nro_documento": "9001002"},
    {"nombre": "Valeria", "apellido": "Fernández", "fecha_nacimiento": "2020-02-20", "genero": "F", "responsable": responsables[2], "nro_documento": "9001003"},
]

ninos = []
for n in ninos_data:
    obj, _ = Nino.objects.get_or_create(**n)
    ninos.append(obj)

print("Niños cargados:", len(ninos))

# ============================
# VACUNAS
# ============================
vacunas_data = [
    {"nombre": "BCG", "descripcion": "Previene tuberculosis", "enfermedad_previene": "Tuberculosis"},
    {"nombre": "Pentavalente", "descripcion": "5 enfermedades", "enfermedad_previene": "Difteria, Tosferina, Tétanos, Hepatitis B, Hib"},
    {"nombre": "Triple Viral", "descripcion": "Previene 3 enfermedades", "enfermedad_previene": "Sarampión, Rubeola, Paperas"},
]

vacunas = []
for v in vacunas_data:
    obj, _ = Vacuna.objects.get_or_create(**v)
    vacunas.append(obj)

print("Vacunas cargadas:", len(vacunas))

# ============================
# DOSIS
# ============================
dosis_data = [
    {"vacuna": vacunas[0], "orden_dosis": 1, "nombre": "Única", "edad_recomendada_meses": 0},
    {"vacuna": vacunas[1], "orden_dosis": 1, "nombre": "1ra dosis", "edad_recomendada_meses": 2},
    {"vacuna": vacunas[1], "orden_dosis": 2, "nombre": "2da dosis", "edad_recomendada_meses": 4},
    {"vacuna": vacunas[2], "orden_dosis": 1, "nombre": "1ra dosis", "edad_recomendada_meses": 12},
]

dosis = []
for d in dosis_data:
    obj, _ = Dosis.objects.get_or_create(**d)
    dosis.append(obj)

print("Dosis cargadas:", len(dosis))

# ============================
# CENTROS DE SALUD
# ============================
centros_data = [
    {"nombre": "Centro de Salud Nº1 - San Lorenzo", "direccion": "Ruta 1 km 15", "telefono": "021500111"},
    {"nombre": "USF Villa Elisa", "direccion": "Av. Von Poleski", "telefono": "021700222"},
    {"nombre": "Hospital Barrio Obrero", "direccion": "12 Proyectada", "telefono": "021248001"},
]

centros = []
for c in centros_data:
    obj, _ = CentroSalud.objects.get_or_create(**c)
    centros.append(obj)

print("Centros cargados:", len(centros))

# ============================
# APLICACIONES
# ============================
aplicaciones_data = [
    {"nino": ninos[0], "dosis": dosis[1], "centro": centros[0], "fecha_aplicacion": "2023-01-10", "profesional": "Lic. Marta Ruiz"},
    {"nino": ninos[1], "dosis": dosis[0], "centro": centros[1], "fecha_aplicacion": "2023-02-15", "profesional": "Dr. Julio Gómez"},
    {"nino": ninos[2], "dosis": dosis[3], "centro": centros[2], "fecha_aplicacion": "2024-03-12", "profesional": "Lic. Andrea González"},
]

for a in aplicaciones_data:
    Aplicacion.objects.get_or_create(**a)

print("Aplicaciones cargadas:", len(aplicaciones_data))

print("\n🔥 CARGA COMPLETA EXITOSA 🔥")

INSERT ALL
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('BCG', 'Formas graves de tuberculosis', 'Tuberculosis')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('HEPB', 'Prevención perinatal y general de Hepatitis B', 'Hepatitis B')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('ROTAVIRUS', 'Previene diarrea severa por rotavirus', 'Rotavirus')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('HEXAVALENTE', 'Difteria, tétanos, tos ferina, hepatitis B, polio e Hib', 'DTaP-HepB-IPV-Hib')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('NEUMOCOCO 13V', 'Previene neumonía, meningitis y otitis', 'Streptococcus pneumoniae')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('INFLUENZA', 'Previene influenza grave estacional', 'Virus influenza')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('SPR', 'Sarampión, paperas, rubéola', 'Sarampión, Paperas, Rubéola')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('VARICELA', 'Previene varicela', 'Varicela Zóster')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('FIEBRE AMARILLA', 'Previene fiebre amarilla', 'Virus amarílico')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('IPV', 'Vacuna antipoliomielítica inactivada', 'Poliomielitis')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('DPT', 'Difteria, tétanos, tos convulsa', 'DTaP')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('VPH', 'Virus del papiloma humano', 'VPH')
INTO vacuna (nombre, descripcion, enfermedad_previene) VALUES ('TdaP', 'Difteria, tétanos, tos ferina en adolescentes', 'DTaP-adulto')
SELECT 1 FROM dual;







-- RECIÉN NACIDO
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 0 FROM vacuna WHERE nombre='BCG';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 0 FROM vacuna WHERE nombre='HEPB';

-- 2 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 2 FROM vacuna WHERE nombre='ROTAVIRUS';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 2 FROM vacuna WHERE nombre='HEXAVALENTE';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 2 FROM vacuna WHERE nombre='NEUMOCOCO 13V';

-- 4 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da dosis', 4 FROM vacuna WHERE nombre='ROTAVIRUS';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da dosis', 4 FROM vacuna WHERE nombre='HEXAVALENTE';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da dosis', 4 FROM vacuna WHERE nombre='NEUMOCOCO 13V';

-- 6 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 3, '3ra dosis', 6 FROM vacuna WHERE nombre='HEXAVALENTE';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Anual', 6 FROM vacuna WHERE nombre='INFLUENZA';

-- 12 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 3, '3ra dosis', 12 FROM vacuna WHERE nombre='NEUMOCOCO 13V';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 12 FROM vacuna WHERE nombre='SPR';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 12 FROM vacuna WHERE nombre='FIEBRE AMARILLA';

-- 15 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 15 FROM vacuna WHERE nombre='VARICELA';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 15 FROM vacuna WHERE nombre='HEPATITIS A';

-- 18 MESES
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 4, 'Refuerzo', 18 FROM vacuna WHERE nombre='HEXAVALENTE';

-- 2 AÑOS
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da anual', 24 FROM vacuna WHERE nombre='INFLUENZA';

-- 4 AÑOS
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 48 FROM vacuna WHERE nombre='IPV';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 48 FROM vacuna WHERE nombre='DPT';

-- 5 AÑOS
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da dosis', 60 FROM vacuna WHERE nombre='VARICELA';

-- 9 A 14 AÑOS (VPH)
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, '1ra dosis', 108 FROM vacuna WHERE nombre='VPH';

INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 2, '2da dosis', 114 FROM vacuna WHERE nombre='VPH';

-- 10 A 14 AÑOS (Tdap)
INSERT INTO dosis (id_vacuna, orden_dosis, nombre, edad_recomendada_meses)
SELECT id_vacuna, 1, 'Única', 120 FROM vacuna WHERE nombre='TdaP';








SELECT * FROM dosis;
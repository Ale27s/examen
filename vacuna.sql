CREATE TABLE responsable (
    id_responsable     NUMBER(10) PRIMARY KEY,
    nombre             VARCHAR2(80) NOT NULL,
    apellido           VARCHAR2(80) NOT NULL,
    cedula             VARCHAR2(15) UNIQUE NOT NULL,
    telefono           VARCHAR2(20),
    direccion          VARCHAR2(150)
);

CREATE SEQUENCE seq_responsable START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_responsable_pk
BEFORE INSERT ON responsable
FOR EACH ROW
BEGIN
  IF :NEW.id_responsable IS NULL THEN
    SELECT seq_responsable.NEXTVAL INTO :NEW.id_responsable FROM dual;
  END IF;
END;
/


CREATE TABLE nino (
    id_nino           NUMBER(10) PRIMARY KEY,
    id_responsable    NUMBER(10) NOT NULL,
    nombre            VARCHAR2(80) NOT NULL,
    apellido          VARCHAR2(80) NOT NULL,
    fecha_nacimiento  DATE NOT NULL,
    nro_documento     VARCHAR2(15) UNIQUE,
    genero            CHAR(1) CHECK (genero IN ('M','F')),

    CONSTRAINT fk_nino_responsable
        FOREIGN KEY (id_responsable) REFERENCES responsable(id_responsable)
);

CREATE SEQUENCE seq_nino START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_nino_pk
BEFORE INSERT ON nino
FOR EACH ROW
BEGIN
  IF :NEW.id_nino IS NULL THEN
    SELECT seq_nino.NEXTVAL INTO :NEW.id_nino FROM dual;
  END IF;
END;
/





CREATE TABLE vacuna (
    id_vacuna        NUMBER(10) PRIMARY KEY,
    nombre           VARCHAR2(100) UNIQUE NOT NULL,
    descripcion      VARCHAR2(300),
    enfermedad_previene VARCHAR2(200)
);

CREATE SEQUENCE seq_vacuna START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_vacuna_pk
BEFORE INSERT ON vacuna
FOR EACH ROW
BEGIN
  IF :NEW.id_vacuna IS NULL THEN
    SELECT seq_vacuna.NEXTVAL INTO :NEW.id_vacuna FROM dual;
  END IF;
END;
/





CREATE TABLE dosis (
    id_dosis             NUMBER(10) PRIMARY KEY,
    id_vacuna            NUMBER(10) NOT NULL,
    orden_dosis          NUMBER(2) NOT NULL,
    nombre               VARCHAR2(50) NOT NULL, -- Ej: 1ra dosis, Refuerzo
    edad_recomendada_meses NUMBER(4),

    CONSTRAINT fk_dosis_vacuna
        FOREIGN KEY (id_vacuna)
        REFERENCES vacuna(id_vacuna)
);

CREATE SEQUENCE seq_dosis START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_dosis_pk
BEFORE INSERT ON dosis
FOR EACH ROW
BEGIN
  IF :NEW.id_dosis IS NULL THEN
    SELECT seq_dosis.NEXTVAL INTO :NEW.id_dosis FROM dual;
  END IF;
END;
/




CREATE TABLE centro_salud (
    id_centro        NUMBER(10) PRIMARY KEY,
    nombre           VARCHAR2(120) NOT NULL,
    direccion        VARCHAR2(150),
    telefono         VARCHAR2(20)
);

CREATE SEQUENCE seq_centro START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_centro_pk
BEFORE INSERT ON centro_salud
FOR EACH ROW
BEGIN
  IF :NEW.id_centro IS NULL THEN
    SELECT seq_centro.NEXTVAL INTO :NEW.id_centro FROM dual;
  END IF;
END;
/




CREATE TABLE aplicacion (
    id_aplicacion    NUMBER(10) PRIMARY KEY,
    id_nino          NUMBER(10) NOT NULL,
    id_dosis         NUMBER(10) NOT NULL,
    id_centro        NUMBER(10) NOT NULL,
    fecha_aplicacion DATE NOT NULL,
    profesional      VARCHAR2(100),

    CONSTRAINT fk_aplicacion_nino
        FOREIGN KEY (id_nino) REFERENCES nino(id_nino),

    CONSTRAINT fk_aplicacion_dosis
        FOREIGN KEY (id_dosis) REFERENCES dosis(id_dosis),

    CONSTRAINT fk_aplicacion_centro
        FOREIGN KEY (id_centro) REFERENCES centro_salud(id_centro)
);

CREATE SEQUENCE seq_aplicacion START WITH 1 INCREMENT BY 1;

CREATE OR REPLACE TRIGGER trg_aplicacion_pk
BEFORE INSERT ON aplicacion
FOR EACH ROW
BEGIN
  IF :NEW.id_aplicacion IS NULL THEN
    SELECT seq_aplicacion.NEXTVAL INTO :NEW.id_aplicacion FROM dual;
  END IF;
END;
/









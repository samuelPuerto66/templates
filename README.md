# Servidor Colegio

Proyecto de ejemplo Django para gestionar aulas, cursos, profesores, y estudiantes.

Requisitos:
- Python 3.10+ (se recomienda 3.11+)

Pasos para ejecutar localmente:

1. Crear y activar un entorno virtual:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1   # PowerShell
# o
.\.venv\Scripts\activate      # CMD
```

2. Instalar dependencias:

```powershell
pip install -r requirements.txt
```

3. Aplicar migraciones:

```powershell
py manage.py migrate
```

4. Crear un superusuario (opcional):

```powershell
py manage.py createsuperuser
```

5. Ejecutar el servidor de desarrollo:

```powershell
py manage.py runserver
```

6. Abrir en el navegador:

```
http://127.0.0.1:8000/
```


Notas:
- La ruta raíz redirige a `/aulas/`.
- Si necesitas cambiar el puerto: `py manage.py runserver 0.0.0.0:8001`.

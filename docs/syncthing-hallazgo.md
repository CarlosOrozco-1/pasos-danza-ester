# Hallazgo: Syncthing puede borrar/renombrar archivos del repo

**Fecha:** 2026-12-20  
**Repo:** `Pasos_Danza_Ester` (rama `desa`)

## Síntoma observado

Aparecieron borrados en el working tree estos archivos versionados:

- `agents.md`
- `changelog.md`
- `phases_summary.md`
- `readme.md`

Al mismo tiempo apareció `comandos-rapidos.md` sin versionar, con **el mismo contenido y tamaño** que `phases_summary.md`.

Los cuatro archivos borrados tenían exactamente el mismo timestamp:

```text
2026-12-19 21:10:02 -0600
```

Eso descarta ediciones manuales secuenciales y apunta a una operación externa de sincronización.

## Configuración real de Syncthing

```text
config: /home/carlosorozco/.local/state/syncthing/config.xml

folder id: hqnzx-s4nwu
path:      /mnt/Data_CO/Proyectos/
type:      sendreceive
autoNormalize: true

devices:
  - p2pcentral
  - carlose
```

Marcador encontrado:

```text
/mnt/Data_CO/Proyectos/.stfolder
```

No existe `/mnt/Data_CO/Proyectos/.stignore`.

## Conclusión

Syncthing está sincronizando **todo** `/mnt/Data_CO/Proyectos/`, incluido este repositorio y su `.git`.

Como la carpeta es `sendreceive`, un borrado o renombrado que ocurra en `p2pcentral` o en `carlose` se replica en esta máquina. Eso explica:

- que desaparecieran archivos `.md` versionados;
- que apareciera `comandos-rapidos.md` como copia renombrada de `phases_summary.md`;
- que en otro momento también se vieran borrados `docs/architecture.md` y `docs/auth.md`.

No se aplicó la corrección porque `.stignore` vive fuera del repo y afecta a todos los proyectos dentro de `/mnt/Data_CO/Proyectos/`.

## Corrección inmediata si vuelve a pasar

1. No hacer `git add -A` todavía: primero revisar.

   ```bash
   git status --short
   ```

2. Restaurar solo archivos versionados borrados:

   ```bash
   git checkout -- <archivo>
   ```

3. Comparar posibles renombrados:

   ```bash
   diff -q <archivo original> <archivo nuevo>
   ```

4. Recién entonces agregar y commitear:

   ```bash
   git add <archivos>
   git commit -m "fix: restaurar archivos borrados por sincronización"
   ```

## Prevención recomendada

Crear `/mnt/Data_CO/Proyectos/.stignore` con:

```text
.git
**/.git
**/node_modules
**/dist
**/.angular
**/*.db
**/*-lock.json
.stfolder
```

También es recomendable pausar Syncthing en uno de los nodos mientras se trabaja con Git, para evitar que dos dispositivos modifiquen el índice al mismo tiempo.

## Confirmación en vivo (2026-12-20)

Después de commitear el módulo de bienvenida (`9f0763e`), el archivo
`frontend/angular/src/app/pages/welcome/welcome.component.html` fue modificado
nuevamente en el working tree sin intervención manual:

```diff
- <span class="etiqueta">BIENVENIDA</span>
+ <span class="etiqueta">BIENVENIDAS</span>

- Este es el espacio para compartir los pasos de danza. Aquí guardamos el
- repertorio que bailamos juntas y los videos que nos inspiran.
+ Un espacio para compartir los pasos de danza.
```

`git status` lo mostró como ` M` justo después del commit. Se restauró con:

```bash
git checkout -- frontend/angular/src/app/pages/welcome/welcome.component.html
```

Esto confirma que Syncthing está escribiendo cambios en el repo mientras se trabaja.
Por eso es importante hacer commits frecuentes y descriptivos: cada cambioquedó registrado en `desa` y se pudo recuperar desde Git.

## Estado actual

Los archivos fueron restaurados desde Git y commits posteriores dejaron el historial en `desa`. `comandos-rapidos.md` quedó sin versionar a la espera de decidir si se elimina o se integra.

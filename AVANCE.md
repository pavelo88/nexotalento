## [2026-11-19] - Nexo Talento - Codex
**Qué se hizo:** Auditoría de preparación para publicidad, analítica del admin y autenticación.
**Resultado:** El build pasa, GTM y GA4 están declarados en `index.html` y existe instrumentación de eventos; sin embargo, el admin no usa Firebase, los endpoints administrativos no exigen sesión válida y la pestaña de analítica solo muestra datos estáticos/contadores locales. Se identificó además una credencial sensible almacenada en `data/admin-users.json`; no se reproduce aquí ni se modifica automáticamente.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Migrar autenticación, usuarios, leads y contenido a Firebase con reglas y verificación server-side; conectar GA4 Data API o una fuente equivalente al dashboard; retirar secretos del repositorio; validar producción, consentimiento, eventos y entrega real de leads antes de activar campañas.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó el contraste del navbar en modo oscuro, se convirtió `/jobhunting` en un teaser visual independiente, se adelantaron las animaciones de scroll aproximadamente un 10%, se eliminó el solapamiento del buscador con los filtros de vacantes en escritorio y se renombró la ruta pública a `/seleccion-de-personal`, conservando `/proceso` como alias.
**Resultado:** La revisión visual local confirmó letras blancas legibles en el navbar oscuro, teaser diferenciado, filtros completos en escritorio, filtros visibles en móvil, footer de selección sin la franja repetida y CTAs de WhatsApp sin mostrar el número. Lint, build y pre-render de 12 rutas pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, computer-use.
**Próximos pasos:** Publicar estos cambios cuando Pablo lo confirme; después actualizar el remoto a `https://github.com/pavelo88/nexotalento.git` y revisar las vulnerabilidades transitivas de dependencias con una actualización controlada.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/Footer.tsx; C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/src/hooks/useScrollReveal.ts; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/types.ts; C:/dev/proyectos/nexotalentos/src/components/MethodologySection.tsx; C:/dev/proyectos/nexotalentos/src/pages/ProcesoPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/PorQueElegirnosPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/TestimoniosPage.tsx; C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/src/components/FAQSection.tsx; C:/dev/proyectos/nexotalentos/src/components/NexoFloatingMenu.tsx; C:/dev/proyectos/nexotalentos/src/components/AIAgentsSuite.tsx; C:/dev/proyectos/nexotalentos/index.html; C:/dev/proyectos/nexotalentos/scripts/prerender.ts; C:/dev/proyectos/nexotalentos/public/sitemap.xml; C:/dev/proyectos/nexotalentos/public/llms.txt; C:/dev/proyectos/nexotalentos/public/llms-full.txt; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se añadió una redirección permanente de hosting desde `/proceso` hacia `/seleccion-de-personal` y se actualizó la fecha de modificación de la ruta canónica en el sitemap.
**Resultado:** La ruta antigua conserva compatibilidad para usuarios y enlaces existentes, mientras los buscadores reciben la URL descriptiva y canónica.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Después del despliegue, solicitar rastreo de `/seleccion-de-personal` en Google Search Console y Bing Webmaster Tools.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/vercel.json; C:/dev/proyectos/nexotalentos/public/sitemap.xml; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se rediseñó la portada con un sistema visual premium responsive, se mejoraron los CTA B2B/B2C y el menú móvil, se corrigieron metadatos/JSON-LD públicos y se limpiaron los archivos llms.txt/llms-full.txt para evitar afirmaciones no verificadas. Se separó HomePage en un chunk lazy para reducir el bundle inicial.
**Resultado:** La portada local se verificó visualmente en escritorio y móvil; los CTA llegan a `/contacto` y `/vacantes`, el menú móvil ofrece “Necesito contratar talento” y “Crear mi perfil”, lint/build y JSON-LD pasan. El build aún conserva una advertencia de bundles grandes (~1.0 MB inicial y CreateProfile ~428 KB), pendiente de una fase posterior de code splitting más profundo.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, computer-use.
**Próximos pasos:** Revisar y refactorizar los archivos existentes que superan 500 líneas; completar auditoría real de leads/persistencia, admin, seguridad y pruebas end-to-end; no desplegar sin autorización explícita.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/MetricStatsSection.tsx; C:/dev/proyectos/nexotalentos/src/components/BragBar.tsx; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/Footer.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/index.html; C:/dev/proyectos/nexotalentos/public/llms.txt; C:/dev/proyectos/nexotalentos/public/llms-full.txt; C:/dev/proyectos/nexotalentos/public/sitemap.xml; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se ejecutaron las comprobaciones finales antes de publicar: lint, build, pre-render de rutas, diff check y escaneo de patrones de secretos.
**Resultado:** Lint, build y pre-render pasan correctamente; se generaron 12 rutas estáticas y no se detectaron secretos en los archivos modificados. `npm audit` mantiene vulnerabilidades transitivas heredadas en Firebase/Google Cloud, qs y uuid; las correcciones automáticas mayores no se aplicaron para no romper compatibilidad.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Planificar actualización controlada de Firebase Admin y dependencias transitivas, con pruebas de API y autenticación antes de aplicar cambios mayores.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se separó la medición operativa propia de las etiquetas analíticas y publicitarias de terceros. El panel de Admin ahora presenta visitas anónimas, consentimiento, clics de contacto, formularios, postulaciones y actividad reciente.
**Resultado:** Las visitas y acciones comerciales se registran en Firebase sin cookies ni datos personales, incluso cuando se rechaza la medición ampliada. Google Analytics/GTM y futuros píxeles continúan sujetos a aceptación explícita. Lint y build pasaron.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar el evento operativo tras el despliegue de producción; habilitar Google Analytics Data API si se requieren informes de sesiones, campañas y adquisición de GA4 dentro de Admin.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/lib/tracking.ts; C:/dev/proyectos/nexotalentos/src/components/analytics/AnalyticsConsent.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminAnalyticsOverview.tsx; C:/dev/proyectos/nexotalentos/src/server/firestore-repository.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-events.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el contraste del navbar claro, se ocultó ROI en las navegaciones, se fijó el panel de filtros de vacantes y se rehízo el bloque de etapas de Impulso laboral como lista izquierda y detalle derecho sin animaciones de entrada ni Fase 0. Se preservó y ocultó el banner de WhatsApp directo de contacto.
**Resultado:** Formularios públicos quedan clasificados en Firestore por origen y tipo de lead; los clics de WhatsApp y envíos se registran sin PII en `analytics_events` y el admin los muestra como métricas. Se comprobó visualmente en localhost el navbar, los filtros sticky y las fases. `npm run lint`, `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar Firebase Admin en Vercel, desplegar, y hacer una prueba real de formulario, postulación y clic de WhatsApp para confirmar las colecciones desde Admin.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/src/components/TalentAssessmentWizard.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingForm.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboard.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardPrimaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardSecondaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/lib/tracking.ts; C:/dev/proyectos/nexotalentos/src/server/firestore-repository.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-contact.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-events.ts; C:/dev/proyectos/nexotalentos/api/events.ts; C:/dev/proyectos/nexotalentos/api/admin/events.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se sustituyeron las transiciones CSS que ocultaban secciones por animaciones reales con `motion/react`, replicando el patrón de entrada por viewport de Baterías: título primero y tarjetas escalonadas después.
**Resultado:** No se reserva espacio vacío mientras se hace scroll; la portada local mantiene todo su contenido, las tarjetas de servicios y vacantes aparecen de forma progresiva, y `npm run build` finalizó correctamente. Se comprobó la portada en `http://127.0.0.1:3001`.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Validar las transiciones en el despliegue de Vercel tras la publicación y completar la configuración privada de Firebase Admin para habilitar persistencia productiva.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/pages/ServiciosPage.tsx; C:/dev/proyectos/nexotalentos/src/components/services/CompactServicesGrid.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPainPoints.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se restauró la estructura de navegación que no debía haberse simplificado: el desplegable de Servicios y la Calculadora ROI en escritorio y móvil.
**Resultado:** Se mantiene la cabecera navy opaca solicitada y el único ajuste de nomenclatura en navegación es `Tu próximo empleo` para la ruta de Jobhunting. `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Validar visualmente el navbar desplegado tras la publicación.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó el disparador de las animaciones de scroll al centro visual del viewport mediante un margen inferior negativo del 45%.
**Resultado:** Las secciones ya no inician su entrada apenas asoman por la parte inferior; comienzan cuando alcanzan la mitad de la pantalla. `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el comportamiento de scroll en el despliegue una vez Vercel termine la publicación.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-12-01] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó el margen de activación de las animaciones a `-17.5%`, como punto intermedio entre la aparición demasiado tardía de `-50%` y la demasiado temprana de `15%`.
**Resultado:** `npm run lint` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar en localhost y hacer push cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se reemplazó la animación de secciones completas por entradas por nivel: encabezado primero y tarjetas escalonadas después. Un agente independiente restauró el navbar transparente al inicio y su superficie legible al desplazarse o abrir menús.
**Resultado:** La portada ya no revela título y tarjetas en un solo bloque. El navbar conserva todos sus ítems, desplegable de Servicios, Calculadora ROI y `Tu próximo empleo`. `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Confirmar visualmente la cadencia de cada sección durante scroll en el despliegue publicado.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/MetricStatsSection.tsx; C:/dev/proyectos/nexotalentos/src/components/JobhuntingTeaserSection.tsx; C:/dev/proyectos/nexotalentos/src/components/FeaturedVacanciesSummary.tsx; C:/dev/proyectos/nexotalentos/src/components/NexoCommunitySection.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se añadió un sistema nativo de entradas al hacer scroll, escalonado de tarjetas y avance automático pausado por interacción en el carrusel restaurado de Áreas de Especialización.
**Resultado:** La portada, Vacantes y las secciones de Jobhunting dejan de sentirse estáticas sin introducir una librería pesada ni alterar la paleta clara. Se respetan las preferencias de reducción de movimiento del dispositivo. `npm run lint`, `npm run build` y `git diff --check` pasan; se revisó la instancia local en `http://127.0.0.1:3001`.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el movimiento en escritorio y móvil con el usuario antes de desplegar los cambios acumulados.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/hooks/useScrollReveal.ts; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/components/AreasEspecializacionSection.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPainPoints.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingDifferentiators.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingForm.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingFaq.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se retiró el efecto de entrada que ocultaba secciones; se recuperaron navegación a Tu próximo empleo, barra móvil de firma oscura, filtros avanzados y fichas completas de Vacantes. Se añadió acceso/registro antes de postular, inicio de sesión para cuentas existentes y prevención de duplicados por vacante.
**Resultado:** La portada vuelve a renderizar sin el bloque vacío después de las marcas. Las cuatro vacantes recuperan el contenido de Quito y Guayaquil solicitado, con requisitos, ubicación y bandas salariales. `npm run build` pasó y la portada local fue revisada.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Probar el registro y la postulación real contra Firebase una vez confirmada la configuración publicada de Auth, Firestore y Storage.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/navigation/MobileActionBar.tsx; C:/dev/proyectos/nexotalentos/src/components/services/CompactServicesGrid.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/JobApplicationModal.tsx; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/src/features/candidates/application.ts; C:/dev/proyectos/nexotalentos/src/data/jobsData.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el modo claro global de tarjetas, se restauró el carrusel original con imágenes de Áreas de Especialización y se simplificó la navegación pública.
**Resultado:** El navy de `.glass-card` queda limitado al hero de portada; Jobhunting ya no aparece en desktop ni móvil, Servicios es un enlace simple sin menú de tarjetas y Vacantes conserva únicamente la búsqueda textual, sin filtros laterales. Se comprobó visualmente en localhost Contacto y Vacantes, además de compilar correctamente.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Mantener la revisión visual en modo claro antes de desplegar; no extender el tratamiento oscuro fuera de bloques visuales intencionales.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/AreasEspecializacionSection.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se reparó un intento fallido de división de componentes que había dejado `BlogPage.tsx` truncado. Se restauró el archivo completo desde HEAD y se conservó únicamente la división compilable de `AdminDashboard` en layout y paneles.
**Resultado:** `npm run lint` y `npm run build` pasan; el prerender vuelve a generar 12 rutas, incluyendo `/crear-perfil` y `/admin`. `AdminDashboard.tsx` quedó en 441 líneas y sus archivos extraídos están por debajo de 500; `BlogPage.tsx` quedó íntegro en 863 líneas para evitar otra ruptura.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** No dividir `BlogPage.tsx` hasta hacerlo en una rama o copia verificable; configurar en Vercel las variables `VITE_FIREBASE_*` del `.env` para que la creación de trabajadores funcione en producción.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboard.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardLayout.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardPrimaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardSecondaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/pages/BlogPage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-19] - Nexo Talento - Codex
**Qué se hizo:** Auditoría paralela de ciberseguridad, arquitectura y preservación visual; inicio de migración de autenticación y candidaturas a Firebase.
**Resultado:** Se retiró del servidor el login local y el token Base64, se protegieron las rutas administrativas con verificación de Firebase Admin, se sustituyó el login frontend por Firebase Auth, se añadieron reglas iniciales de Firestore/Storage y se retiraron del JSON versionado los datos de autenticación expuestos. El flujo de CV dejó de simular importaciones y ahora valida consentimiento, cuenta y carga privada; queda pendiente validar dependencias y entorno Firebase real.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, find-security-vulnerabilities-in-code, application-security-testing.
**Próximos pasos:** Instalar/validar `firebase-admin` y actualizar lockfile; configurar variables server-side y claims admin en Firebase; probar reglas con Emulator; validar subida de CV, sesión expirada y roles; migrar leads/CMS a Firestore; revisar historial Git y rotar la credencial comprometida; ejecutar pruebas visuales desktop/móvil y auditoría final antes de publicidad.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/package.json; C:/dev/proyectos/nexotalentos/src/server/firebase-admin.ts; C:/dev/proyectos/nexotalentos/src/lib/firebase.ts; C:/dev/proyectos/nexotalentos/src/auth/adminAuth.ts; C:/dev/proyectos/nexotalentos/src/pages/AdminPage.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminLoginPage.tsx; C:/dev/proyectos/nexotalentos/src/components/JobApplicationModal.tsx; C:/dev/proyectos/nexotalentos/src/features/candidates/application.ts; C:/dev/proyectos/nexotalentos/firestore.rules; C:/dev/proyectos/nexotalentos/storage.rules; C:/dev/proyectos/nexotalentos/data/admin-users.json

## [2026-11-23] - Nexo Talento - Antigravity (Hermes Web A+)
**Qué se hizo:** Creación e integración completa de la landing `/jobhunting` para el programa ProProfile, generación de activos visuales de alta resolución responsive para desktop y móvil con la paleta oficial (#0E243A Navy y #00A896 Cyan), teaser en la Home, banners contextuales en Vacantes y Footer, actualización de SEO/GEO (`sitemap.xml`, `robots.txt`, `llms.txt`, pre-render SSG de 11 rutas) y verificación de métricas del panel Admin.
**Resultado:** La ruta `/jobhunting` quedó completamente operativa con las 5 fases (0 a 4), las dos modalidades oficiales (Modelo a Éxito 300€ + 25% e Inversión Cerrada 450€), formulario de postulación conectado con respaldo local, Google Sheets y confirmación por correo, acordeón de preguntas frecuentes del cliente y garantía de reactivación. La compilación `npm run build` completó con éxito (código de salida 0) pre-renderizando las 11 rutas estáticas para indexación instantánea de Google y bots de IA.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Validar despliegue en servidor tras confirmación de Pablo (git push retenido según regla de oro).
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/types.ts; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/pages/JobhuntingPage.tsx; C:/dev/proyectos/nexotalentos/src/components/JobhuntingTeaserSection.tsx; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/Footer.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/pages/VacantesPage.tsx; C:/dev/proyectos/nexotalentos/public/sitemap.xml; C:/dev/proyectos/nexotalentos/public/llms.txt; C:/dev/proyectos/nexotalentos/scripts/prerender.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se creó la primera pantalla de Nexo Talento Studio en `/crear-perfil`, con dos caminos: llenar datos manualmente o cargar un CV en PDF, Word o imagen. Se añadió carga independiente de fotografía profesional, vista previa y acceso desde los menús de escritorio y móvil.
**Resultado:** La nueva ruta compila y está preparada para conectar el extractor de documentos, el guardado en Firebase, la generación final del PDF y la publicación por slug. El flujo manual ya puede enviar la información al analizador de CV existente y mostrar un borrador revisable. No se hizo push ni se tocó la configuración de dominios.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Conectar extracción real de PDF/Word/imagen, persistencia del perfil y generación del PDF; después resolver el subdominio dinámico `*.nexotalento.com` en Vercel.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/types.ts; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/scripts/prerender.ts; C:/dev/proyectos/nexotalentos/public/sitemap.xml; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se integró en la vista previa de `/crear-perfil` el contrato del generador genérico de PDF y un botón claro para generar y descargar el documento.
**Resultado:** El objeto enviado al generador se construye con los datos actuales del formulario y la foto cargada. Como todavía no existe un motor PDF cliente en el repositorio, el botón queda deshabilitado con un mensaje explícito hasta implementar esa utilidad; no se copiaron datos personales de Pablo ni se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Implementar el motor PDF genérico detrás de `ProfilePdfGenerator` y habilitar el botón cuando exista esa utilidad.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/utils/profilePdfGenerator.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se convirtió el cascarón visual del PDF del portafolio en un generador genérico para perfiles de Nexotalento, sin copiar datos personales ni microtexto oculto. Se añadió `jsPDF`, se normalizaron los datos del formulario y se corrigió el botón para descargar el PDF generado.
**Resultado:** El generador admite nombre, titular, resumen, contacto, foto, especialidades, formación, experiencia, referencias y enlaces. La compilación pasa y el botón de `/crear-perfil` ejecuta una descarga real del PDF.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Conectar extracción real de PDF/Word/imagen, persistencia del perfil en Firebase y publicación automática por subdominio.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/utils/profilePdfGenerator.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/package.json; C:/dev/proyectos/nexotalentos/package-lock.json; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se añadió la base de publicación por subdominio: detección de `usuario.nexotalento.com`, consulta del documento `profiles/{slug}` en Firebase y página pública con foto, titular, resumen, experiencia, formación, enlaces y estados de perfil no publicado. Se agregaron reglas para permitir lectura únicamente cuando `published == true`.
**Resultado:** El código ya reconoce `pablo-garcia.nexotalento.com` y busca su perfil en Firebase; la compilación pasa. La URL aún no puede mostrar datos hasta que exista un documento publicado y se configure `*.nexotalento.com` en Vercel/DNS.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Guardar desde `/crear-perfil` el perfil, subir la foto a Storage, generar el slug y publicar el documento; después verificar el comodín DNS en Vercel.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/features/profiles/profileHost.ts; C:/dev/proyectos/nexotalentos/src/features/profiles/publicProfile.ts; C:/dev/proyectos/nexotalentos/src/pages/PublicProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/firestore.rules; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se añadió el primer paso obligatorio de `/crear-perfil`: creación de cuenta con Firebase Auth y registro del usuario candidato en Firestore antes de acceder a la carga del CV o al formulario manual. Se añadió verificación de correo y se asoció el espacio inicial con el nombre y correo del usuario.
**Resultado:** El flujo ya empieza por crear el usuario y luego permite continuar hacia carga de PDF/Word/imagen o llenado manual. La compilación pasa. El guardado completo del perfil público y la publicación del slug siguen como siguiente paso.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Añadir inicio de sesión para usuarios existentes, guardar el perfil, subir foto/CV a Storage, reservar el slug y marcar el perfil como publicado.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se completó la primera versión del flujo de publicación: autenticación persistente, foto de perfil independiente, carga privada del CV fuente, generación/descarga del PDF, creación automática del slug y publicación del documento `profiles/{slug}`.
**Resultado:** La interfaz ya permite pasar de cuenta a datos, foto, borrador, PDF y publicación desde `/crear-perfil`. También se añadieron reglas de Storage para fotos y documentos del perfil. La compilación de producción pasa.
**Pendientes reales:** El extractor automático de PDF/Word/imagen todavía debe conectarse a un servicio de IA/OCR; por ahora la carga se conserva y el perfil se completa con el formulario. Falta configurar y verificar el DNS comodín `*.nexotalento.com` y desplegar las reglas de Firebase.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/storage.rules; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-23] - Nexo Talento - Codex
**Qué se hizo:** Se realizó una auditoría de código, compilación, endpoints locales, reglas Firebase, SEO, dependencias y configuración de despliegue, sin modificar la aplicación.
**Resultado:** El build y el prerender de 12 rutas pasan; el endpoint administrativo devuelve 401 sin token. Se identificaron riesgos prioritarios en lectura pública de archivos de perfil en Storage, persistencia local de leads, exposición de PII en logs/correos, dependencias vulnerables, CSP permisiva y archivos monolíticos.
**Skills usadas/modificadas:** reglas-seguridad, aplicación-seguridad, find-security-vulnerabilities-in-code, modularidad-archivos, registrar-avance.
**Próximos pasos:** Corregir primero la privacidad de Storage y persistencia de leads; después validar autenticación Firebase en staging, actualizar dependencias de forma controlada y realizar pruebas visuales/funcionales completas.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md


## [2026-11-23] - Nexo Talento - Antigravity (Hermes Web A+)
**Qué se hizo:** Implementación de validación de correo real en tiempo real (sintaxis estricta RFC, lista negra de correos temporales/desechables y resolución DNS de registros MX activos en Node.js vía resolvers públicos 8.8.8.8 / 1.1.1.1), endpoint `/api/validate-email`, modularización del formulario de alta en `AccountSetupCard.tsx`, robustecimiento del esquema de usuario en Firestore (`users/{uid}`) con auditoría inmutable (`role: 'afiliate'`, `status: 'pending_verification'`, `emailVerified: false`, `termsAccepted: true`), y refactorización de `CreateProfilePage.tsx` de 499 a 346 líneas.
**Resultado:** Cero errores de TypeScript (`npx tsc --noEmit`), compilación de producción y pre-renderizado de 12 rutas estáticas exitoso (`npm run build` exit code 0). Se impide el registro de cuentas fraudulentas o correos inexistentes. Git push retenido según la regla de oro a la espera de aprobación de Pablo.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Obtener autorización de Pablo para `git push`, desplegar reglas de Firestore/Storage actualizadas y avanzar con el módulo de inscripciones y cursos de B1 Academy.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/server/emailValidator.ts; C:/dev/proyectos/nexotalentos/src/lib/emailValidator.ts; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/features/candidates/application.ts; C:/dev/proyectos/nexotalentos/firestore.rules; C:/dev/proyectos/nexotalentos/storage.rules; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó la experiencia móvil de Jobhunting para mostrar fases y bloqueos en dos columnas, con numeración integrada y copy más orientado a conversión. Se añadieron captura de atribución UTM/click IDs, manejo real de errores en formularios y eventos de generación de lead.
**Resultado:** Lint, build de Vite, prerender y bundle del servidor completan correctamente; se eliminó el aviso de optimización de SVG instalando `svgo`. La auditoría de publicidad detectó que Meta/TikTok aún tienen IDs de marcador y que la persistencia/variables de producción deben verificarse antes de invertir presupuesto.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar IDs reales y variables en Vercel, probar un lead real en producción y corregir los riesgos pendientes de Storage, persistencia y dependencias antes de activar campañas.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPainPoints.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingForm.tsx; C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/components/TalentAssessmentWizard.tsx; C:/dev/proyectos/nexotalentos/src/lib/attribution.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/package.json; C:/dev/proyectos/nexotalentos/package-lock.json; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió la proporción de la imagen del hero móvil de Jobhunting: el recurso vertical `768x1376` dejó de estar limitado a una altura fija que recortaba la escena y ahora conserva una proporción vertical adecuada para mostrar la candidata y el contexto visual.
**Resultado:** La revisión visual local confirma un hero más alto, con el mismo ancho y sin el recorte superior que ocultaba la imagen. Lint, build, prerender de 12 rutas y bundle del servidor pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el comportamiento final en el dominio desplegado después del deploy automático.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el glassmorphism visible del inicio: se eliminaron fondos sólidos `bg-white` que anulaban el desenfoque y se creó una superficie glass compartida con transparencia, saturación, blur, borde luminoso y sombra interna para tarjetas del hero, métricas y logos.
**Resultado:** La página `/` ahora deja ver el fondo fotográfico a través de las tarjetas en modo claro; la comprobación visual local confirma el efecto sobre el hero y el strip de confianza. Lint y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar las secciones internas que aún usan tarjetas intencionalmente sólidas, como tablas y formularios, sin convertir controles de entrada en superficies transparentes ilegibles.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/BragBar.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se completó la carga real de CV: arrastre y soltado, validación de formato/tamaño, lectura Base64 desde el formulario y extracción de texto PDF/DOCX en el backend. Se eliminó la película de “Garantía de Reactivación” superpuesta en el hero de Jobhunting y se reforzó el glassmorphism visible de las tarjetas de creación de perfil.
**Resultado:** Un PDF local real fue procesado por `/api/analyze-cv` con HTTP 200 y devolvió un borrador estructurado. Lint, build y `git diff --check` pasan; se verificó visualmente la tarjeta glassmorphism en `http://localhost:4174/crear-perfil`.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Probar en navegador con el CV definitivo y revisar en producción que Firebase Storage mantenga permisos de subida para el usuario autenticado.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/package.json; C:/dev/proyectos/nexotalentos/package-lock.json; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó Jobhunting para usar la marca oscura al inicio del navbar transparente, aumentar el hero móvil un 10 %, cambiar la navegación móvil de fases a un único selector y renombrar el CTA a “Crear tu perfil”. También se añadió el proxy local `/api` hacia el backend en `3001`.
**Resultado:** El formulario de creación vuelve a alcanzar `/api/validate-email` desde `localhost:4174`; la prueba devolvió `400` controlado para una petición sin correo, confirmando que ya no cae en `404`. Lint, build y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar visualmente en el navegador el alta con un correo real y el selector de fases en móvil.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/vite.config.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se rehízo la interacción móvil de Jobhunting: el navbar inicia con la estética oscura de marca y cambia al modo claro al hacer scroll; las fases se convierten en un carrusel automático exclusivo para celular, sin botones de navegación; y se compactó la sección de diferenciadores alineando cada check con su texto.
**Resultado:** La revisión visual en `http://localhost:4174/jobhunting` confirma mejor jerarquía móvil, fases automáticas y una sección de beneficios menos alta. Lint, build, prerender de 12 rutas y bundle del servidor pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Continuar la auditoría visual ruta por ruta antes de activar publicidad; la fotografía actual funciona como apoyo visual ejecutivo, pero debe complementarse con prueba social real.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingDifferentiators.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se aplicó una pasada de diseño móvil a Contacto, FAQ, Comunidad Nexo, Áreas de Especialización, Servicios y Testimonios: títulos con mejor control de salto de línea, frases clave agrupadas, tarjetas glassmorphism y controles de carrusel rediseñados como botones circulares translúcidos.
**Resultado:** Lint, build, prerender de 12 rutas y bundle del servidor pasan sin errores. Se redujo el riesgo de palabras huérfanas en móvil y se unificó la estética de tarjetas y carruseles.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Continuar la auditoría visual de las rutas restantes con el mismo sistema antes de activar campañas publicitarias.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/FAQSection.tsx; C:/dev/proyectos/nexotalentos/src/components/NexoCommunitySection.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/components/AreasEspecializacionSection.tsx; C:/dev/proyectos/nexotalentos/src/components/ServicesSection.tsx; C:/dev/proyectos/nexotalentos/src/components/SuccessStories.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se hizo visible el glassmorphism real en la página principal: tarjetas con transparencia, blur, saturación, bordes luminosos y sombras internas, junto con fondos degradados que permiten percibir el efecto.
**Resultado:** El ajuste queda aplicado a las tarjetas de sectores, áreas, comunidad, FAQ y servicios del inicio. Lint, build, prerender de 12 rutas y bundle del servidor pasan; `git diff --check` queda limpio.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente el inicio completo en el navegador móvil y ajustar intensidades si alguna tarjeta compite demasiado con el contenido.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/AreasEspecializacionSection.tsx; C:/dev/proyectos/nexotalentos/src/components/FAQSection.tsx; C:/dev/proyectos/nexotalentos/src/components/NexoCommunitySection.tsx; C:/dev/proyectos/nexotalentos/src/components/ServicesSection.tsx; C:/dev/proyectos/nexotalentos/src/components/SpecializationSectorsSection.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el navbar para que vuelva a ser transparente al inicio en todas las rutas y se extendió el tratamiento glassmorphism mediante `card-spring-hover` a tarjetas compartidas de sectores, testimonios, calculadoras, agentes, creación de perfil y otras secciones internas.
**Resultado:** La transparencia inicial del navbar ya no depende de la ruta; al hacer scroll conserva la transición configurada. Lint y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar visualmente las rutas internas en móvil y ajustar solo las tarjetas que necesiten más o menos contraste.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/SpecializationSectorsSection.tsx; C:/dev/proyectos/nexotalentos/src/components/SuccessStories.tsx; C:/dev/proyectos/nexotalentos/src/components/CostCalculatorSection.tsx; C:/dev/proyectos/nexotalentos/src/components/CostCalculatorTeaser.tsx; C:/dev/proyectos/nexotalentos/src/components/AIAgentsTeaser.tsx; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/pages/AgentesIAPage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el exceso de altura del hero móvil de Jobhunting y se devolvió la imagen a una altura contenida, dejando los CTA inmediatamente debajo de la imagen y la garantía al pie del recurso visual.
**Resultado:** El hero móvil deja de ocupar casi toda la pantalla; la candidata sigue visible y la revisión en localhost con Vite/HMR confirma la composición solicitada. Lint pasa sin errores.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Mantener la imagen actual como recurso provisional; para publicidad conviene sustituirla más adelante por fotografía real, testimonio o evidencia de resultados del servicio.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se extendió el sistema glassmorphism con prioridad sobre fondos sólidos a las tarjetas compartidas del inicio, vacantes, metodología y Jobhunting. Se retiraron los cuadros de la banda de marcas, se ampliaron los logos, se rediseñó el selector Empresa/Candidato y se controló el título móvil de Proceso en tres líneas.
**Resultado:** Las tarjetas dejan ver los fondos ambientales, los textos recuperan contraste en modo claro y la banda de marcas queda abierta, sin contenedores individuales. Lint, build, prerender de 12 rutas y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar en el dispositivo móvil real la velocidad del carrusel de marcas y ajustar únicamente si algún logo de origen incluye demasiado espacio transparente.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/BragBar.tsx; C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/FeaturedVacanciesSummary.tsx; C:/dev/proyectos/nexotalentos/src/components/MethodologySection.tsx; C:/dev/proyectos/nexotalentos/src/components/MetricStatsSection.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPainPoints.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPhases.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPricing.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingForm.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingFaq.tsx; C:/dev/proyectos/nexotalentos/src/pages/JobhuntingPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/ProcesoPage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Auditoría de las quejas del cliente y de las decisiones de la reunión del 24 de noviembre de 2026, con tres agentes en paralelo.
**Resultado:** Se confirmó que el problema es real: el perfil genera subdominios `slug.nexotalento.com`, no el formato `pablo-garcia-nexotalento.com`; no existe portal de postulaciones ni recuperación/edición del perfil; los PDF escaneados no tienen OCR; el CV fuente puede quedar públicamente legible por reglas Storage; y siguen contradicciones de sede, dirección, Ecuador/Barcelona, correos, Jobhunting, precios, ROI y filtros. También se detectó una discrepancia crítica entre identificadores Firebase reportados en el código/entornos y falta de verificación de Vercel/Firebase en producción.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Corregir primero privacidad del CV y modelo de dominio; luego crear portal Mi Nexo, recuperación de perfiles y postulaciones; unificar contenido según la reunión; implementar OCR PDF; y validar Firebase/Vercel/DNS en producción antes de publicidad.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el flujo de perfil y CV manteniendo el formato `slug.nexotalento.com`: separación de CV fuente privado y fotos públicas, eliminación del modo local engañoso, publicación condicionada a correo verificado, perfil público sin datos de contacto y recuperación básica del perfil guardado. Se añadió el módulo Mi Nexo para consultar postulaciones del usuario.
**Resultado:** Las reglas Storage bloquean la lectura pública del CV fuente; Firestore valida que los perfiles públicos nuevos no incluyan email ni teléfono; Firebase queda anclado al proyecto `studio-2340725787-ed6b5`; `npm run lint` pasa.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Desplegar las reglas en Firebase, probar con un usuario real y confirmar que los documentos antiguos que contienen contacto o CV público se migren/revoquen.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/storage.rules; C:/dev/proyectos/nexotalentos/firestore.rules; C:/dev/proyectos/nexotalentos/src/lib/firebase.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/features/profiles/publicProfile.ts; C:/dev/proyectos/nexotalentos/src/pages/PublicProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/src/components/profile/MiNexoPortal.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md
## [2026-11-24] - nexotalentos - Codex
**Qué se hizo:** Se ocultaron de la experiencia pública la calculadora ROI, los precios explícitos de Jobhunting y la barra superior de filtros rápidos de vacantes, conservando sus rutas, lógica y archivos para uso futuro.
**Resultado:** La navegación y el render visible ya no muestran esos elementos; se mantuvo el diseño existente, el formato `slug.nexotalento.com` y la configuración Firebase sin cambios.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Resolver los tres errores de lint preexistentes de referencias a la sede Barcelona y hacer verificación visual en navegador.
**Archivos modificados:** C:\dev\proyectos\nexotalentos\src\App.tsx, C:\dev\proyectos\nexotalentos\src\components\Navbar.tsx, C:\dev\proyectos\nexotalentos\src\components\Footer.tsx, C:\dev\proyectos\nexotalentos\src\components\jobhunting\JobhuntingPricing.tsx, C:\dev\proyectos\nexotalentos\src\components\JobsPortal.tsx.
## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se actualizó únicamente el contenido visible acordado en la reunión: sede única en Madrid, correo corporativo, foco España y Latam, nomenclatura de servicios y vacantes.
**Resultado:** Se conservaron las secciones y la estructura visual; las referencias secundarias de sede quedaron fuera de la interfaz activa. Firebase, autenticación y perfiles no fueron modificados.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance, modularidad-archivos.
**Próximos pasos:** Revisar visualmente la interfaz publicada y confirmar textos finales con el cliente.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/config/company.ts; C:/dev/proyectos/nexotalentos/data/site-content.json; C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/components/Footer.tsx; C:/dev/proyectos/nexotalentos/src/pages/ServiciosPage.tsx; C:/dev/proyectos/nexotalentos/src/data/jobsData.ts.

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se alinearon textos visibles de portada, vacantes, contacto y datos estructurados con España/Latam, sede única en Calle Cabestrero 5 y correo info@nexotalento.com, conservando las secciones ocultas y el formato de perfil `slug.nexotalento.com`.
**Resultado:** `npm run lint`, `npm run build` y `git diff --check` pasan. La configuración cliente de Firebase queda fijada al proyecto real `studio-2340725787-ed6b5`; no se modificó el formato de URLs de perfil. Persisten como tareas externas el despliegue de reglas Firebase y la verificación de Vercel/DNS.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Desplegar reglas, revisar datos antiguos en Storage, probar usuario real, validar OCR/PDF y hacer verificación visual final en producción.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/FeaturedVacanciesSummary.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/index.html; C:/dev/proyectos/nexotalentos/public/llms-full.txt; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se rehizo la presentación pública de vacantes y servicios: campaña antes del listado, una sola búsqueda textual, cinco tarjetas compactas de servicios y cinco áreas/sectores unificados. Se preservó el contenido retirado en módulos legacy sin renderizar; se ocultaron ROI y precios públicos, y se unificó la cabecera oscura en ambos temas.
**Resultado:** La portada sigue la secuencia métricas → impulso laboral → vacantes; `/vacantes` abre con una campaña y `/servicios#executive-search` no expone metodologías, SLAs ni listados de perfiles. Se comprobó visualmente en localhost y `npm run lint`, `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, documents.
**Próximos pasos:** Desplegar únicamente tras revisión del usuario; antes de publicidad, aplicar las reglas Firebase en producción y hacer una prueba de alta, CV y postulación con una cuenta real.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/pages/VacantesPage.tsx; C:/dev/proyectos/nexotalentos/src/pages/ServiciosPage.tsx; C:/dev/proyectos/nexotalentos/src/components/JobsPortal.tsx; C:/dev/proyectos/nexotalentos/src/components/Navbar.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/src/components/services/CompactServicesGrid.tsx; C:/dev/proyectos/nexotalentos/src/components/services/legacySpecializationContent.ts; C:/dev/proyectos/nexotalentos/src/components/vacancies/VacancyCampaignHero.tsx; C:/dev/proyectos/nexotalentos/src/components/vacancies/LegacyVacancyFilters.tsx; C:/dev/proyectos/nexotalentos/src/components/JobhuntingTeaserSection.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingHero.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingForm.tsx; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingFaq.tsx; C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/public/llms.txt; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se conectaron los endpoints de leads y bandejas administrativas a Firebase Admin mediante repositorios modulares; se añadió la bandeja de postulaciones y un aprovisionador manual de claims administrativos para cuentas existentes.
**Resultado:** Sin las tres variables privadas de Firebase Admin, la API falla cerrada y no usa JSON en producción. Los roles admitidos por login y servidor quedaron alineados con las reglas: admin, super, superadmin y recruiter. No se crearon usuarios, no se cambiaron reglas, ni se desplegó configuración externa.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar las tres variables privadas en Vercel, desplegar, crear o recuperar la cuenta corporativa y ejecutar el aprovisionador manual; después probar envío de lead y postulación en producción con datos de prueba.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/server/firebase-admin.ts; C:/dev/proyectos/nexotalentos/src/server/firestore-repository.ts; C:/dev/proyectos/nexotalentos/src/server/legacy-leads.ts; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboard.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardSecondaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminApplicationsInbox.tsx; C:/dev/proyectos/nexotalentos/src/auth/adminAuth.ts; C:/dev/proyectos/nexotalentos/scripts/provision-admin.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se migraron las funciones serverless publicadas en Vercel para que `/api/contact` y `/api/leads` guarden en Firestore con Firebase Admin; se añadieron rutas privadas para las bandejas de leads y postulaciones.
**Resultado:** Las rutas publicadas ya no registran IP ni PII en logs, ni usan Google Sheets como persistencia. Sin Firebase Admin devuelven `503` y las bandejas sin token devuelven `401`. `npm run lint`, `npm run build` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Cargar las credenciales privadas de Firebase Admin en Vercel, desplegar y probar un lead y una postulación de extremo a extremo; crear/verificar la cuenta corporativa y asignar su claim administrativo.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/contact.ts; C:/dev/proyectos/nexotalentos/api/leads.ts; C:/dev/proyectos/nexotalentos/api/admin/leads.ts; C:/dev/proyectos/nexotalentos/api/admin/applications.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-contact.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-admin.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-types.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-24] - Nexo Talento - Codex
**Qué se hizo:** Se verificó la vista local solicitada sin modificar código ni servicios externos.
**Resultado:** El servidor del repositorio quedó disponible en http://127.0.0.1:3001 y respondió HTTP 200 en inicio, vacantes, servicios y Jobhunting.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente los cambios locales y, cuando estén aprobados, configurar Firebase Admin en Vercel para activar las bandejas persistentes.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se amplió el mensaje comercial y el formulario de contacto para procesos operativos, comerciales, técnicos, mandos medios y especializados; se mejoró el acceso de candidatos con entradas separadas para crear cuenta o iniciar sesión. Se alinearon el servidor local y las funciones publicadas para clasificar leads y guardar eventos de conversión sin PII en Firebase.
**Resultado:** Las 13 rutas públicas se validaron en localhost sin errores de aplicación y la compilación pasó. La producción sigue bloqueada para inversión: los endpoints públicos de contacto, leads y eventos responden 500, y faltan las variables privadas de Firebase Admin en el entorno local. La auditoría de dependencias redujo 52 hallazgos a 13; las correcciones restantes requieren una migración mayor de Firebase que no se forzó.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, application-security-testing.
**Próximos pasos:** Configurar Firebase Admin en Vercel, desplegar las reglas de Firebase y el commit actual, asignar el rol administrativo a la cuenta corporativa y ejecutar pruebas reales de alta, perfil, postulación, lead, WhatsApp y panel Admin antes de invertir en campañas.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/pages/ContactoPage.tsx; C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/JobApplicationModal.tsx; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-contact.ts; C:/dev/proyectos/nexotalentos/package-lock.json; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se centralizó la política de roles administrativos en Firebase Admin y se subió un commit nuevo a `main` para disparar el despliegue automático de GitHub.
**Resultado:** `npm run lint`, `npm run build` y la comprobación de formato pasaron. Las tres variables privadas de Firebase Admin ya están registradas como secretos de producción en Vercel; queda verificar el despliegue y los flujos reales en producción.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Confirmar que el nuevo despliegue de Vercel quede listo y probar contacto, evento de WhatsApp, acceso Admin y persistencia de leads.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/server/firebase-admin.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se verificó en producción la función de análisis de CV y se revisaron las rutas, límites y permisos que respaldan la carga de hojas de vida y perfiles candidatos. Se aplicó el estándar de modularidad a los nuevos componentes de analítica y a la función serverless.
**Resultado:** `POST /api/analyze-cv` respondió 200 desde producción. La carga de CV está implementada para cuentas autenticadas con PDF/DOC/DOCX de hasta 10 MB y almacenamiento privado; falta una prueba controlada con una cuenta candidata real para certificar el flujo completo en Firebase. Los enlaces de perfil se generan, pero `*.nexotalento.com` no está configurado todavía en DNS/Vercel, por lo que un subdominio como `pablo-garcia.nexotalento.com` no resuelve.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar y verificar el dominio comodín para perfiles públicos; realizar una carga autenticada controlada y, si se requieren informes de tráfico GA4 en Admin, autorizar Google Analytics Data API para una cuenta de servicio específica.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se convirtió la medición comercial en un flujo con consentimiento explícito, se añadieron eventos de visita, WhatsApp y llamadas, y se renovó el resumen de métricas del Admin con datos persistidos. Se creó la función publicada para analizar CV y preparar perfiles.
**Resultado:** GA4 y GTM solo se cargan después de la aceptación; el Admin muestra el embudo propio de Firebase sin presentar como reales las métricas de GA4 que aún no se consultan por API. Lint y build pasaron. Los enlaces de subdominio siguen requiriendo el DNS comodín de producción.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar en producción el endpoint de análisis de CV y configurar `*.nexotalento.com` en Vercel/DNS; para informes de GA4 en Admin, autorizar la API de Google Analytics para la cuenta de servicio correspondiente.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/index.html; C:/dev/proyectos/nexotalentos/src/App.tsx; C:/dev/proyectos/nexotalentos/src/lib/tracking.ts; C:/dev/proyectos/nexotalentos/src/components/analytics/AnalyticsConsent.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminAnalyticsOverview.tsx; C:/dev/proyectos/nexotalentos/src/components/admin/AdminDashboardPrimaryTabs.tsx; C:/dev/proyectos/nexotalentos/src/components/SpecializationSectorsSection.tsx; C:/dev/proyectos/nexotalentos/api/analyze-cv.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se corrigieron los imports internos de las funciones serverless para que el runtime ESM de Vercel resuelva los módulos compilados correctamente.
**Resultado:** El despliegue `4812dd1` quedó publicado. La comprobación remota confirmó que `/api/contact` y `/api/events` devuelven 405 ante GET (solo admiten POST) y `/api/admin/leads` devuelve 401 sin sesión; se eliminó el fallo de arranque 500. Lint y build pasaron.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Iniciar sesión con la cuenta con rol `super`, comprobar `/admin` y realizar una postulación/formulario real controlado para validar la persistencia en Firestore.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/contact.ts; C:/dev/proyectos/nexotalentos/api/events.ts; C:/dev/proyectos/nexotalentos/api/leads.ts; C:/dev/proyectos/nexotalentos/api/admin/applications.ts; C:/dev/proyectos/nexotalentos/api/admin/events.ts; C:/dev/proyectos/nexotalentos/api/admin/leads.ts; C:/dev/proyectos/nexotalentos/src/server/firestore-repository.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-admin.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-contact.ts; C:/dev/proyectos/nexotalentos/src/server/serverless-events.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se sincronizó la configuración privada de Firebase Admin con el entorno local ignorado por Git.
**Resultado:** El proyecto local dispone de las tres variables requeridas por el servidor sin exponerlas en el repositorio ni en este registro.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Mantener las credenciales fuera de Git y, al migrar de cuenta de Vercel, importar la configuración segura en el nuevo proyecto antes de desplegar.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/.env; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-25] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió la normalización de saltos de línea de la clave privada de Firebase Admin para aceptar el formato importado desde un archivo de entorno.
**Resultado:** La corrección pasó lint y build y se publicó en `main`. Falta esperar y verificar que el siguiente despliegue de Vercel reemplace las respuestas 500 por los códigos esperados de cada ruta.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Verificar producción tras el despliegue automático y realizar pruebas funcionales autenticadas de Admin y formularios.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/server/firebase-admin.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se analizó el prompt de auditoría, optimización y preparación comercial definitiva, contrastándolo con la estructura actual del repositorio y las reglas de trabajo compartidas.
**Resultado:** Se identificó como un brief maestro sólido, pero demasiado amplio para ejecutarlo en una sola fase; requiere separar diagnóstico, correcciones críticas, crecimiento y preparación publicitaria, además de definir evidencias, aprobaciones y criterios de salida.
**Skills usadas/modificadas:** reglas-seguridad, registrar-avance.
**Próximos pasos:** Si se autoriza su ejecución, convertirlo en un plan por fases con prioridades P0/P1/P2, matriz de accesos externos y checklist de aceptación.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se compactó el hero de la portada para que el texto y los dos CTA queden visibles en el primer pantallazo, se sustituyó la imagen de la tarjeta Nexo Talent Desk por una imagen ejecutiva distinta al fondo y se adelantaron aproximadamente un 10% las entradas de las animaciones de scroll. También se redujo el stagger de las tarjetas de Jobhunting para que aparezcan con más continuidad.
**Resultado:** La revisión visual local confirmó los botones completos y la separación visual entre el fondo y la tarjeta; lint y build pasaron, con el aviso no bloqueante de chunks grandes de Vite. No se hizo push.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance, computer-use.
**Próximos pasos:** Publicar cuando Pablo lo confirme y repetir la verificación visual en producción en escritorio y móvil.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/src/hooks/useScrollReveal.ts; C:/dev/proyectos/nexotalentos/src/components/jobhunting/JobhuntingPainPoints.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el hero de la portada para reducir el dominante azul mediante una capa gráfica más neutra, subir el texto final 3 px y adelantar la entrada visual de la tarjeta y de las dos tarjetas de selección.
**Resultado:** Las tarjetas ahora tienen una entrada escalonada anterior al texto principal y se mantiene una alternativa estática para quienes usan movimiento reducido. Lint, build y `git diff --check` pasaron; no se hizo push ni despliegue.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente en `http://localhost:3001` y ajustar la altura del texto según la preferencia final de Pablo.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se compactó el footer en escritorio, se unificaron sus cinco acciones en una sola línea sin modificar el layout móvil y se actualizó la titularidad visible a SinergIA app. También se neutralizó la capa de fondo que mantenía demasiado azul el hero.
**Resultado:** Lint y build pasan; el build conserva únicamente el aviso no bloqueante de chunks grandes de Vite. No se hizo push ni despliegue.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar `http://localhost:3001` con caché limpia y confirmar visualmente footer, hero y versión móvil.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Footer.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se reordenó el hero para dejar la frase principal en la columna izquierda y los dos CTA en la columna derecha, encima de la tarjeta visual. Se reemplazó el dominante azul del fondo por una atmósfera carbón neutra, conservando el turquesa como acento de marca.
**Resultado:** El nuevo balance desktop quedó implementado y pasó lint, build y `git diff --check`. No se hizo push ni despliegue.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente en `http://localhost:3001` con `Ctrl + F5`; si Pablo quiere, ajustar la proporción entre texto, CTA y tarjeta después de ver esta versión.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/src/index.css; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** En móvil se reorganizaron los indicadores de la tarjeta del hero: ES · LATAM ocupa la fila superior completa y 18 días junto a 3–6 meses quedan debajo en dos columnas.
**Resultado:** El cambio está limitado al breakpoint móvil; en escritorio se conserva la distribución de tres columnas. Lint, build y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar en `http://localhost:3001` en viewport móvil y confirmar el espaciado final.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se compactaron las dos métricas inferiores del hero móvil colocando icono, valor y descripción en una fila más baja; la tarjeta ES · LATAM quedó centrada en la fila superior.
**Resultado:** El ajuste aplica solo en móvil y conserva la distribución de escritorio. Lint, build y `git diff --check` pasan; el build mantiene únicamente el aviso no bloqueante de chunks grandes de Vite.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar `http://localhost:3001` en móvil con `Ctrl + F5` y validar el alto final de las tarjetas.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se alineó el bloque de métricas del hero con la maqueta aprobada: en escritorio las tres métricas muestran icono y valor en la misma línea; en móvil ES · LATAM ocupa la fila superior y las otras dos quedan debajo, compactas.
**Resultado:** Se modificó únicamente el bloque responsive de indicadores. Lint, build y `git diff --check` pasan; no se hizo push ni despliegue.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar ambos breakpoints en `http://localhost:3001` con `Ctrl + F5`.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se redujo el tamaño de `ES · LATAM` para evitar que el texto aumente la altura de la métrica y se centró en móvil el conjunto de icono y valor de las dos métricas inferiores.
**Resultado:** Ajuste puntual de alineación y densidad visual; lint y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar `http://localhost:3001` con `Ctrl + F5` y confirmar el acabado visual.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se redujo `ES · LATAM` en escritorio y se fijó en una sola línea para evitar que la tercera métrica aumente su altura. El layout móvil quedó sin cambios.
**Resultado:** Ajuste puntual de tipografía y wrapping; lint y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar `http://localhost:3001` con `Ctrl + F5` y comprobar la tercera métrica en escritorio.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se sustituyó el marco azul grueso de la tarjeta fotográfica del hero por un borde fino blanco/turquesa con la imagen más al ras, siguiendo la referencia visual enviada.
**Resultado:** El ajuste conserva la foto, el texto y las métricas; lint y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Recargar `http://localhost:3001` con `Ctrl + F5` y confirmar el borde luminoso en escritorio y móvil.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/Hero.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se completó el flujo de creación de perfiles para recibir PDF, DOCX, texto pegado e imágenes JPG, PNG o WEBP; las imágenes ahora se envían al análisis multimodal de Gemini en los endpoints serverless y local. También se separaron los campos de formación y habilidades y se añadió soporte de host para subdominios `nexotalentos.com`.
**Resultado:** El flujo ya no depende de `TextDetector`, desarrollo y despliegue comparten el mismo comportamiento y el perfil publicado muestra el enlace con formato `slug.nexotalentos.com`. `npm run lint`, `npm run build`, `git diff --check` y pruebas HTTP locales pasaron; el análisis de imagen devuelve un mensaje 503 claro cuando falta la clave de Gemini.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Configurar/verificar la clave de Gemini y el DNS wildcard de `*.nexotalentos.com` en el entorno de despliegue; validar una imagen real y publicar el cambio cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/analyze-cv.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/features/profiles/profileFileUtils.ts; C:/dev/proyectos/nexotalentos/src/features/profiles/profileHost.ts; C:/dev/proyectos/nexotalentos/src/pages/PublicProfilePage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se hizo más visible el acceso a perfiles existentes y se reforzó el flujo de lectura de CV: el analizador ahora extrae del PDF nombre, titular, resumen, experiencia, formación, habilidades y contacto aun cuando Gemini no esté disponible. El borrador usa esos datos y prioriza la identidad encontrada en el archivo. También se normalizó la conversión de la fotografía para evitar que aparezca vacía en el PDF generado.
**Resultado:** La prueba local con un CV real devolvió HTTP 200 con los campos estructurados; `npm run lint`, `npm run build` y `git diff --check` pasan. El build solo conserva el aviso no bloqueante de chunks grandes de Vite. El inicio de sesión vuelve a intentar enviar la verificación cuando la cuenta existe y aún no está verificada.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, pdf-profesional-verificado, registrar-avance.
**Próximos pasos:** Confirmar desde la cuenta real la entrega del correo de Firebase y, después de estabilizar la ingestión, diseñar las plantillas PDF adicionales.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/analyze-cv.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/src/features/profiles/cvTextParser.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/utils/profilePdfGenerator.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se optimizó el análisis de CV para usar extracción local primero. El parser ahora recompone titulares partidos por saltos de línea, detecta correctamente el perfil ejecutivo y separa formación, experiencia y habilidades antes de consultar una IA.
**Resultado:** Un PDF real respondió HTTP 200 con `provider: local`, sin consumir Gemini, y devolvió los campos estructurados del perfil. Gemini queda reservado para imágenes, PDFs escaneados o CV con información insuficiente. `npm run lint`, `npm run build` y `git diff --check` pasan; el build solo mantiene el aviso no bloqueante de chunks grandes.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, pdf-profesional-verificado, registrar-avance.
**Próximos pasos:** Probar manualmente la carga desde Chrome y añadir OCR local para PDFs escaneados o imágenes.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/analyze-cv.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/features/profiles/cvTextParser.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-11-27] - Nexo Talento - Codex
**Qué se hizo:** Se añadió extracción local de imágenes embebidas en PDFs, se conserva esa foto en el borrador y al generar/publicar el perfil, y se corrigió el generador para renderizar la experiencia como descripción en vez de tratarla como un título. La revisión del borrador se separó en un componente y ahora muestra acciones claras para reenviar el correo de verificación o actualizar su estado. El acceso de cuenta también conserva el nombre guardado en Firestore/Auth para evitar usar el alias del correo cuando existe una identidad real.
**Resultado:** El CV original `CV_Pablo_Garcia_Flores.pdf` respondió HTTP 200 con `provider: local`, nombre completo, titular recompuesto, campos estructurados y `photoDataUrl` PNG. El PDF generado `pablofgarciaf-perfil-profesional (2).pdf` no contiene imágenes embebidas, por lo que no es posible recuperar una foto desde ese archivo. `npm run lint`, `npm run build` y `git diff --check` pasan; el build solo mantiene el aviso no bloqueante de chunks grandes.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, pdf-profesional-verificado, registrar-avance.
**Próximos pasos:** Confirmar manualmente en la cuenta real la entrega del correo de Firebase; el servidor local queda disponible en `http://localhost:3011/crear-perfil`. No se hizo push.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/api/analyze-cv.ts; C:/dev/proyectos/nexotalentos/server.ts; C:/dev/proyectos/nexotalentos/src/components/profile/AccountSetupCard.tsx; C:/dev/proyectos/nexotalentos/src/components/profile/ProfileDraftReview.tsx; C:/dev/proyectos/nexotalentos/src/features/profiles/cvExtraction.ts; C:/dev/proyectos/nexotalentos/src/features/profiles/cvTextParser.ts; C:/dev/proyectos/nexotalentos/src/pages/CreateProfilePage.tsx; C:/dev/proyectos/nexotalentos/src/utils/profilePdfGenerator.ts; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-12-01] - Nexo Talento - Codex
**Qué se hizo:** Se reorganizó el bloque de contacto para que las garantías de RGPD queden en una tercera franja debajo de las dos tarjetas principales; se alinearon visualmente las tarjetas y se redujo la repetición de “Sede” usando “Contacto en Madrid” y “Oficina Madrid”.
**Resultado:** `npm run lint` y `git diff --check` pasan. La vista local quedó verificada en `http://localhost:3001/#contacto` y muestra la tercera franja debajo de ambas tarjetas.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar el cambio en móvil y publicar solo cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/ContactSection.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-12-01] - Nexo Talento - Codex
**Qué se hizo:** Se ajustó el sistema `Reveal` para que las tarjetas entren aproximadamente un 15% antes y vuelvan a ocultarse al salir del viewport. Se comentó la sección “Comunidad Nexo” del landing, conservando su componente para una posible restauración.
**Resultado:** `npm run lint` y `git diff --check` pasan. En `http://localhost:3001/` no aparecen “Comunidad Nexo” ni “Talento embajador”, y la sección de contacto continúa visible.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar visualmente en móvil y hacer push cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/src/pages/HomePage.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-12-01] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió la animación de los CTA de “Impulso laboral”: ahora entran con `delay` reducido y no se vuelven a ocultar después de haber aparecido, mientras las tarjetas mantienen el comportamiento de salida al abandonar el viewport.
**Resultado:** Los botones “Conocer Impulso laboral” y “Solicitar información” se ven correctamente en la tarjeta local. `npm run lint` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Hacer push cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/src/components/JobhuntingTeaserSection.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

## [2026-12-01] - Nexo Talento - Codex
**Qué se hizo:** Se corrigió el sentido del margen de `IntersectionObserver`: el valor negativo estaba retrasando la aparición de los botones. Se cambió a margen positivo del 15% y umbral mínimo para activar las animaciones antes.
**Resultado:** Los CTA del bloque “Impulso laboral” se activan antes de que el usuario llegue a ellos. `npm run lint` y `git diff --check` pasan.
**Skills usadas/modificadas:** reglas-seguridad, modularidad-archivos, registrar-avance.
**Próximos pasos:** Revisar y hacer push cuando Pablo lo solicite.
**Archivos modificados:** C:/dev/proyectos/nexotalentos/src/components/motion/Reveal.tsx; C:/dev/proyectos/nexotalentos/AVANCE.md

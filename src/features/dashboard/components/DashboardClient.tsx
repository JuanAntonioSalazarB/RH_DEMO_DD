"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import * as d3 from "d3";
import {
  LayoutDashboard, Users, History, ClipboardCheck,
  Archive, FileText, Key, Calendar, Bell, User, Settings, LogOut,
  Timer, CheckCircle, Unlock, DollarSign, FolderGit, Briefcase, CreditCard,
  CalendarDays, Camera, Upload, Sliders, ChevronDown, BellOff, X, ArrowUp, Minus, Clock,
  Palette, Plus, Search, Trash2, Check, AlertCircle, FileSpreadsheet, Sparkles, List, Eye, EyeOff, Menu, Copy, Edit,
  Server, Activity
} from "lucide-react";
import Heading from "@/src/shared/components/typography/Heading";
import Text from "@/src/shared/components/typography/Text";
import { Button } from "@/src/shared/components/ui/Button";
import { UserDto, TenantDto, RoleDto, MemberDto } from "@/lib/auth/user-context.dto";

interface DashboardClientProps {
  user: UserDto;
  tenant: TenantDto;
  role: RoleDto;
  member: MemberDto;
}


const translations = {
  es: {
    // Menu items
    "Dashboard": "Dashboard",
    "Administrar usuarios": "Administrar usuarios",
    "Administrar catálogos": "Administrar catálogos",
    "Personalizar de la marca": "Personalizar de la marca",
    "Registro de actividades": "Registro de actividades",
    "Aprobación de actividades": "Aprobación de actividades",
    "Histórico": "Histórico",
    "Facturación": "Facturación",
    "Estado del sistema": "Estado del sistema",

    // Sub-options
    "Empresa": "Empresa",
    "Area": "Area",
    "Puesto": "Puesto",
    "Actividades": "Actividades",
    "Generar factura": "Generar factura",
    "Listado de facturas": "Listado de facturas",

    // Header Titles
    "h_admin_users": "Administrar Usuarios",
    "d_admin_users": "Carga individual, masiva y visualización de colaboradores.",
    "h_empresa": "Catálogo de Empresas",
    "d_empresa": "Administra las razones sociales y marcas del grupo.",
    "h_area": "Catálogo de Áreas",
    "d_area": "Estructura organizativa y departamentos operativos.",
    "h_puesto": "Catálogo de Puestos",
    "d_puesto": "Definición de roles de trabajo y niveles de cargo.",
    "h_act": "Catálogo de Actividades",
    "d_act": "Definición y administración de las actividades permitidas para el registro de horas.",
    "h_brand": "Personalizar Marca",
    "d_brand": "Configura logotipos corporativos y previsualizaciones gráficas.",
    "h_reg": "Registrar Nueva Actividad",
    "d_reg": "Ingresa tus horas trabajadas y sube evidencia justificativa.",
    "h_appr": "Aprobación de Actividades",
    "d_appr": "Selecciona una empresa y colaborador para liberar y aprobar horas.",
    "h_hist": "Histórico de Actividades",
    "d_hist": "Historial completo de actividades aprobadas, rechazadas o liberadas.",
    "h_gen": "Generar Factura",
    "d_gen": "Genera una nueva factura para tus consumos y servicios.",
    "h_list": "Listado de Facturas",
    "d_list": "Consulta e imprime el historial de facturas emitidas.",
    "h_sys": "Estado del Sistema y Diagnósticos",
    "d_sys": "Monitoreo de servidores, base de datos, políticas CORS y logs del sistema en tiempo real.",

    // Header
    "searchMenu": "Buscar menú...",

    // Settings Profile
    "profileSettings": "Configuración de Perfil",
    "defaultLanguage": "Idioma Predeterminado",
    "spanish": "Español",
    "english": "Inglés",
    "receiveEmails": "Recibir notificaciones por correo electrónico al aprobar registros",
    "pushNotifications": "Notificaciones push en tiempo real en la plataforma",

    // Added Bulk Translations
    "15Mayo20241030": "15 Mayo 2024, 10:30 AM",
    "4ActividadesRegistradas": "4 Actividades registradas:",
    "abril": "Abril",
    "abrirMen": "Abrir menú",
    "acciones": "Acciones",
    "accin": "Acción",
    "actividad": "Actividad",
    "actividadDeLosLtimos": "Actividad de los últimos 7 días",
    "activo": "Activo",
    "actualizadoPor": "Actualizado por:",
    "administraLosLogotiposDe": "Administra los logotipos de la plataforma y de tu empresa.",
    "administraTusFacturasEmitidas": "Administra tus facturas emitidas",
    "administradorGeneral": "Administrador General",
    "administradores": "Administradores",
    "agosto": "Agosto",
    "agregarActividad": "Agregar Actividad",
    "agregarActividadAlCatlogo": "Agregar Actividad al Catálogo",
    "agregarColaborador": "Agregar Colaborador",
    "agregarEmpresa": "Agregar Empresa",
    "agregarEmpresaAlCatlogo": "Agregar Empresa al Catálogo",
    "agregarPuesto": "Agregar Puesto",
    "agregarPuestoAlCatlogo": "Agregar Puesto al Catálogo",
    "agregarUsuario": "Agregar Usuario",
    "agregarRea": "Agregar Área",
    "agregarReaAlCatlogo": "Agregar Área al Catálogo",
    "ajustarImagen": "Ajustar imagen:",
    "allowedLocalhostWildcard": "Allowed: Localhost & Wildcard",
    "almacenamientoEnDisco": "Almacenamiento en Disco",
    "analizandoCabecerasPreflight": "Analizando cabeceras preflight...",
    "analizar": "Analizar",
    "apellidoMaterno": "Apellido Materno",
    "apellidoPaterno": "Apellido Paterno",
    "apellidoPaterno1": "Apellido Paterno *",
    "aplicarRango": "Aplicar rango",
    "aprob": "Aprob.",
    "aprobada": "Aprobada",
    "aprobadas": "Aprobadas:",
    "aprobados": "Aprobados",
    "aprobar": "Aprobar",
    "aprobarTodo": "Aprobar Todo",
    "area": "Area",
    "arrastraArchivosAquO": "Arrastra archivos aquí o haz clic para buscar",
    "arrastraLaFotoEn": "Arrastra la foto en la previsualización para acomodarla.",
    "arrastreSuArchivoExcel": "Arrastre su archivo Excel aquí o haga clic para buscar",
    "asSeVerTu": "Así se verá tu marca en la plataforma.",
    "ao": "Año",
    "anNoHasRegistrado": "Aún no has registrado ninguna actividad.",
    "baseDeDatos": "Base de Datos",
    "buscarActividadPorNombre": "Buscar actividad por nombre o código...",
    "buscarEmpresaPorNombre": "Buscar empresa por nombre...",
    "buscarPuestoPorNombre": "Buscar puesto por nombre o código...",
    "buscarUsuariosPorNombre": "Buscar usuarios por nombre o correo...",
    "buscarReaPorNombre": "Buscar área por nombre o código...",
    "buscar": "Buscar...",
    "calendarioDeRegistros": "Calendario de Registros",
    "calleDeLaTecnologa": "Calle de la Tecnología 450, Col. Innovación, CDMX",
    "cambiarFoto": "Cambiar Foto",
    "cambiarFotoDePerfil": "Cambiar Foto de Perfil",
    "cambiarLogo": "Cambiar Logo",
    "cancelar": "Cancelar",
    "cargarLogo": "Cargar Logo",
    "cargarDocumento": "Cargar documento",
    "carlosRuiz": "Carlos Ruiz",
    "cerrar": "Cerrar",
    "cerrarSesin": "Cerrar sesión",
    "cierreDeRegistrosDe": "Cierre de registros de Diciembre",
    "clave": "Clave",
    "clickParaIrAl": "Click para ir al histórico",
    "clienteReceptor": "Cliente / Receptor",
    "colaborador": "Colaborador",
    "colorPrimario": "Color primario",
    "colorSecundario": "Color secundario",
    "coloresPrincipales": "Colores Principales",
    "coloresNeutros": "Colores neutros",
    "configuracinDeMarca": "Configuración de Marca",
    "configurado": "Configurado",
    "contrasea": "Contraseña",
    "copiarContrasea": "Copiar contraseña",
    "correoElectrnico": "Correo Electrónico",
    "corteDeHojasDe": "Corte de Hojas de Tiempo",
    "costoTotal": "Costo Total",
    "creadaPor": "Creada por",
    "creadoPor": "Creado Por",
    "cdigo": "Código",
    "datosDePerfil": "Datos de Perfil",
    "defineElAlcanceY": "Define el alcance y el tipo de tareas de esta actividad...",
    "defineLaPaletaDe": "Define la paleta de colores de tu marca.",
    "descargarPdf": "Descargar PDF",
    "descargarXml": "Descargar XML",
    "descargarPlantillaParaCarga": "Descargar plantilla para carga masiva",
    "descripcin": "Descripción",
    "descripcinObservaciones": "Descripción / Observaciones",
    "descripcinDeActividades": "Descripción de Actividades",
    "descripcinDeFunciones": "Descripción de Funciones",
    "descripcinDeLaActividad": "Descripción de la Actividad",
    "desgloseDeActividades": "Desglose de actividades",
    "diciembre": "Diciembre",
    "distribucinDeHorasPor": "Distribución de horas por proyecto",
    "dom": "Dom",
    "editarActividadDelCatlogo": "Editar Actividad del Catálogo",
    "editarEmpresa": "Editar Empresa",
    "editarImagenDelLogo": "Editar Imagen del Logo",
    "editarPuesto": "Editar Puesto",
    "editarActividad": "Editar actividad",
    "editarEmpresa1": "Editar empresa",
    "editarPuesto1": "Editar puesto",
    "editarRea": "Editar Área",
    "editarRea1": "Editar área",
    "editarUsuario": "Editar usuario",
    "editarUsuario1": "Editar Colaborador",
    "ejDev": "Ej. DEV",
    "ejDevsr": "Ej. DEV-SR",
    "ejGmez": "Ej. Gómez",
    "ejJuan": "Ej. Juan",
    "ejNov": "Ej. NOV",
    "ejPrez": "Ej. Pérez",
    "ejRediseoDelMdulo": "Ej. Rediseño del Módulo",
    "ejRediseoDelDashboard": "Ej. Rediseño del dashboard o Migración de BD",
    "ejHttplocalhost3000OHttpsmiappcom": "Ej. http://localhost:3000 o https://mi-app.com",
    "eliminar": "Eliminar",
    "eliminarActividad": "Eliminar actividad",
    "eliminarEmpresa": "Eliminar empresa",
    "eliminarPuesto": "Eliminar puesto",
    "eliminarUsuario": "Eliminar usuario",
    "eliminarRea": "Eliminar área",
    "empresa": "Empresa",
    "empresaProyecto": "Empresa / Proyecto",
    "empresas": "Empresas",
    "enero": "Enero",
    "error": "Error",
    "erroresDelSistema": "Errores del Sistema",
    "estable": "Estable",
    "estado": "Estado",
    "estadoDeRecursosEn": "Estado de recursos en tiempo real.",
    "estadoDeRegistros": "Estado de registros",
    "estadoMensualDeTus": "Estado mensual de tus jornadas registradas.",
    "estadoPtimoDeOperacin": "Estado óptimo de operación",
    "eventosDeServidorEn": "Eventos de servidor en tiempo real.",
    "evidencia": "Evidencia",
    "facturacin": "Facturación",
    "facturar": "Facturar",
    "facturarYTimbrar": "Facturar y Timbrar",
    "facturasEncontradas": "Facturas encontradas:",
    "febrero": "Febrero",
    "fecha": "Fecha",
    "fechaDeCreacin": "Fecha de Creación",
    "fechaDeFacturacin": "Fecha de Facturación",
    "fechaDeRealizacin": "Fecha de Realización",
    "fechaDeRegistro": "Fecha de Registro",
    "fecha1": "Fecha:",
    "filtraTusConsumosMensuales": "Filtra tus consumos mensuales",
    "fin": "Fin",
    "folio": "Folio",
    "formatosPermitidosJpgPng": "Formatos permitidos: JPG, PNG. Tamaño máximo: 2MB.",
    "formatosSoportadosXlsxXls": "Formatos soportados: .xlsx, .xls",
    "fuentePrincipal": "Fuente principal",
    "generarFactura": "Generar Factura",
    "gerente": "Gerente",
    "gerentes": "Gerentes",
    "gerentesDebenValidarReportes": "Gerentes deben validar reportes",
    "guardar": "Guardar",
    "guardarCambios": "Guardar Cambios",
    "guardarFoto": "Guardar Foto",
    "guardarLogo": "Guardar Logo",
    "hace10Min": "Hace 10 min",
    "hace25Min": "Hace 25 min",
    "hace40Min": "Hace 40 min",
    "historialRecienteDeHoras": "Historial reciente de horas registradas por ti.",
    "horas": "Horas",
    "horasAprobadas": "Horas Aprobadas",
    "horasInvertidas": "Horas Invertidas",
    "horasLiberadas": "Horas Liberadas",
    "horasRegistradas": "Horas Registradas",
    "horasPorRea": "Horas por área",
    "horasRegistradasPorMes": "Horas registradas por mes",
    "horasda": "Horas/Día",
    "horas1": "Horas:",
    "importe": "Importe",
    "inactivo": "Inactivo",
    "incidentesReportadosPorLos": "Incidentes reportados por los clientes.",
    "inicio": "Inicio",
    "introduceLosDetallesDel": "Introduce los detalles del tiempo trabajado.",
    "jue": "Jue",
    "julio": "Julio",
    "junio": "Junio",
    "lib": "Lib.",
    "liberada": "Liberada",
    "liberadas": "Liberadas:",
    "liberados": "Liberados",
    "liberar": "Liberar",
    "liberarTodo": "Liberar Todo",
    "limpiar": "Limpiar",
    "limpiarBsqueda": "Limpiar búsqueda",
    "listadoDeFacturas": "Listado de Facturas",
    "logotipos": "Logotipos",
    "lun": "Lun",
    "lmiteDeAprobaciones": "Límite de Aprobaciones",
    "mar": "Mar",
    "marcaActual": "Marca Actual",
    "marcarTodoLedo": "Marcar todo leído",
    "marzo": "Marzo",
    "maraLpez": "María López",
    "mayo": "Mayo",
    "mes": "Mes",
    "misLtimosRegistros": "Mis Últimos Registros",
    "mi": "Mié",
    "motivoRechazo": "Motivo rechazo:",
    "mtricasDelServidor": "Métricas del Servidor",
    "noHayActividadesAprobadas": "No hay actividades aprobadas pendientes de liberar.",
    "noHayActividadesPendientes": "No hay actividades pendientes de aprobación.",
    "noHayActividadesProcesadas": "No hay actividades procesadas en el histórico para este colaborador.",
    "noHayColaboradoresRegistrados": "No hay colaboradores registrados en esta empresa.",
    "noSeEncontraronActividades": "No se encontraron actividades registradas en el catálogo.",
    "noSeEncontraronEmpresas": "No se encontraron empresas.",
    "noSeEncontraronFacturas": "No se encontraron facturas registradas para los filtros seleccionados.",
    "noSeEncontraronPuestos": "No se encontraron puestos.",
    "noSeEncontraronReas": "No se encontraron áreas.",
    "noTienesNotificaciones": "No tienes notificaciones",
    "nombre": "Nombre",
    "nombre1": "Nombre *",
    "nombreCompleto": "Nombre Completo",
    "nombreDeElRea": "Nombre de el Área",
    "nombreDeLaActividad": "Nombre de la Actividad",
    "nombreDeLaEmpresa": "Nombre de la Empresa",
    "nombreDelPuesto": "Nombre del Puesto",
    "notificaciones": "Notificaciones",
    "noviembre": "Noviembre",
    "octubre": "Octubre",
    "online": "Online",
    "paraCargarUsuariosDe": "Para cargar usuarios de manera masiva, descarga nuestra plantilla formateada en Excel y completa los campos obligatorios.",
    "paso1De2": "Paso 1 de 2: Selecciona el Área",
    "paso2De2": "Paso 2 de 2: Detalles de la Actividad",
    "pend": "Pend.",
    "pendiente": "Pendiente",
    "pendientes": "Pendientes",
    "pendientes1": "Pendientes:",
    "perfil": "Perfil",
    "polticasCors": "Políticas CORS",
    "previsualizacin": "Previsualización",
    "probadorDeOrigenCors": "Probador de Origen CORS",
    "prximosVencimientos": "Próximos vencimientos",
    "puesto": "Puesto",
    "puestoRol": "Puesto / Rol",
    "quitarDocumento": "Quitar documento",
    "rangoDeFechas": "Rango de fechas",
    "rech": "Rech.",
    "rechazada": "Rechazada",
    "rechazadas": "Rechazadas:",
    "rechazados": "Rechazados",
    "rechazar": "Rechazar",
    "recomendadoImagenCuadradaPng": "Recomendado: Imagen cuadrada, PNG o JPG menor a 2MB.",
    "registrado": "Registrado",
    "registrarActividad": "Registrar Actividad",
    "regresar": "Regresar",
    "resultado": "Resultado:",
    "resumenRpido": "Resumen rápido",
    "rolpuesto": "Rol/Puesto",
    "sisregaSaDeCv": "SISREGA S.A. de C.V.",
    "seAutogenera": "Se autogenera...",
    "seleccionaLaTipografaPrincipal": "Selecciona la tipografía principal.",
    "seleccionaUnaEmpresaY": "Selecciona una empresa y un colaborador en los filtros de arriba para administrar sus actividades.",
    "seleccionarColaborador": "Seleccionar Colaborador...",
    "seleccionarEmpresa": "Seleccionar Empresa...",
    "seleccionarFoto": "Seleccionar Foto",
    "seleccionarImagenDeLogo": "Seleccionar Imagen de Logo",
    "selloDigitalDelSat": "Sello Digital del SAT",
    "septiembre": "Septiembre",
    "servidorApi": "Servidor API",
    "sinAsignar": "Sin asignar",
    "sinEventosQueMostrar": "Sin eventos que mostrar en este filtro.",
    "sinLogotipo": "Sin logotipo",
    "sinRegistrosCargados": "Sin registros cargados",
    "soportaPngJpgDe": "Soporta PNG, JPG de hasta 2MB de tamaño.",
    "subtotal": "Subtotal:",
    "subttuloSecundario": "Subtítulo secundario",
    "supervisor": "Supervisor",
    "sb": "Sáb",
    "tamaoMximoDeArchivo": "Tamaño máximo de archivo: 5MB",
    "tarifaBo": "Tarifa BO",
    "tarifaPorHora": "Tarifa por hora",
    "tasaDeErrores": "Tasa de Errores",
    "tendenciaSemanal": "Tendencia semanal",
    "textoDeEjemploPara": "Texto de ejemplo para la tipografía seleccionada.",
    "tipo": "Tipo",
    "tipoDeUsuario": "Tipo de Usuario",
    "tipoDeUsuario1": "Tipo de usuario",
    "tipografa": "Tipografía",
    "todasLasEmpresas": "Todas las empresas",
    "todasLasReas": "Todas las áreas",
    "todos": "Todos",
    "todosLosPuestos": "Todos los puestos",
    "total": "Total",
    "totalGeneral": "Total General:",
    "totalUsuarios": "Total Usuarios",
    "totalDeResultados": "Total de resultados:",
    "totalDelMes": "Total del mes",
    "ttuloDeActividadTarea": "Título de Actividad / Tarea",
    "ttuloPrincipal": "Título principal",
    "usoDeCpu": "Uso de CPU",
    "usoDeMemoriaRam": "Uso de Memoria RAM",
    "usuario": "Usuario",
    "usuarios": "Usuarios",
    "usuariosColab": "Usuarios / Colab.",
    "verColaboradores": "Ver Colaboradores",
    "verFactura": "Ver Factura",
    "verHistorial": "Ver Historial",
    "verEnCuadrcula": "Ver en cuadrícula",
    "verEnLista": "Ver en lista",
    "verificaLaCompatibilidadDe": "Verifica la compatibilidad de orígenes de peticiones HTTP con tu configuración.",
    "vie": "Vie",
    "vistaPreviaDeAplicaciones": "Vista Previa de Aplicaciones",
    "vistaPrevia": "Vista previa",
    "vistaPreviaDeDatos": "Vista previa de datos cargados:",
    "volver": "Volver",
    "zonaHoraria": "Zona Horaria",
    "aprob12Registros": "aprobó 12 registros",
    "esteMes": "este mes",
    "liberHoras": "liberó horas",
    "proyectado": "proyectado",
    "registr8Horas": "registró 8 horas",
  },
  en: {
    // Menu items
    "Dashboard": "Dashboard",
    "Administrar usuarios": "Manage Users",
    "Administrar catálogos": "Manage Catalogs",
    "Personalizar de la marca": "Brand Customization",
    "Registro de actividades": "Activity Log",
    "Aprobación de actividades": "Activity Approval",
    "Histórico": "History",
    "Facturación": "Billing",
    "Estado del sistema": "System Status",

    // Sub-options
    "Empresa": "Company",
    "Area": "Area",
    "Puesto": "Position",
    "Actividades": "Activities",
    "Generar factura": "Generate Invoice",
    "Listado de facturas": "Invoice List",

    // Header Titles
    "h_admin_users": "Manage Users",
    "d_admin_users": "Individual, bulk upload and collaborator visualization.",
    "h_empresa": "Company Catalog",
    "d_empresa": "Manage legal entities and group brands.",
    "h_area": "Area Catalog",
    "d_area": "Organizational structure and operational departments.",
    "h_puesto": "Position Catalog",
    "d_puesto": "Definition of work roles and position levels.",
    "h_act": "Activity Catalog",
    "d_act": "Definition and administration of allowed activities for time tracking.",
    "h_brand": "Brand Customization",
    "d_brand": "Configure corporate logos and graphical previews.",
    "h_reg": "Register New Activity",
    "d_reg": "Enter your worked hours and upload justification evidence.",
    "h_appr": "Activity Approval",
    "d_appr": "Select a company and collaborator to release and approve hours.",
    "h_hist": "Activity History",
    "d_hist": "Complete history of approved, rejected, or released activities.",
    "h_gen": "Generate Invoice",
    "d_gen": "Generate a new invoice for your consumptions and services.",
    "h_list": "Invoice List",
    "d_list": "Query and print the history of issued invoices.",
    "h_sys": "System Status & Diagnostics",
    "d_sys": "Real-time monitoring of servers, databases, CORS policies, and system logs.",

    // Header
    "searchMenu": "Search menu...",

    // Settings Profile
    "profileSettings": "Profile Settings",
    "defaultLanguage": "Default Language",
    "spanish": "Spanish",
    "english": "English",
    "receiveEmails": "Receive email notifications upon record approval",
    "pushNotifications": "Real-time push notifications on the platform",

    // Added Bulk Translations
    "15Mayo20241030": "May 15, 2024, 10:30 AM",
    "4ActividadesRegistradas": "4 Registered Activities:",
    "abril": "April",
    "abrirMen": "Open Menu",
    "acciones": "Actions",
    "accin": "Action",
    "actividad": "Activity",
    "actividadDeLosLtimos": "Last 7 days activity",
    "activo": "Active",
    "actualizadoPor": "Updated by:",
    "administraLosLogotiposDe": "Manage the platform and company logos.",
    "administraTusFacturasEmitidas": "Manage your issued invoices",
    "administradorGeneral": "General Administrator",
    "administradores": "Administrators",
    "agosto": "August",
    "agregarActividad": "Add Activity",
    "agregarActividadAlCatlogo": "Add Activity to Catalog",
    "agregarColaborador": "Add Collaborator",
    "agregarEmpresa": "Add Company",
    "agregarEmpresaAlCatlogo": "Add Company to Catalog",
    "agregarPuesto": "Add Position",
    "agregarPuestoAlCatlogo": "Add Position to Catalog",
    "agregarUsuario": "Add User",
    "agregarRea": "Add Area",
    "agregarReaAlCatlogo": "Add Area to Catalog",
    "ajustarImagen": "Adjust image:",
    "allowedLocalhostWildcard": "Allowed: Localhost & Wildcard",
    "almacenamientoEnDisco": "Disk Storage",
    "analizandoCabecerasPreflight": "Analyzing preflight headers...",
    "analizar": "Analyze",
    "apellidoMaterno": "Mother's Last Name",
    "apellidoPaterno": "Father's Last Name",
    "apellidoPaterno1": "Father's Last Name *",
    "aplicarRango": "Apply range",
    "aprob": "Appr.",
    "aprobada": "Approved",
    "aprobadas": "Approved:",
    "aprobados": "Approved",
    "aprobar": "Approve",
    "aprobarTodo": "Approve All",
    "area": "Area",
    "arrastraArchivosAquO": "Drag files here or click to browse",
    "arrastraLaFotoEn": "Drag the photo in the preview to adjust it.",
    "arrastreSuArchivoExcel": "Drag your Excel file here or click to browse",
    "asSeVerTu": "This is how your brand will look on the platform.",
    "ao": "Year",
    "anNoHasRegistrado": "You haven't registered any activities yet.",
    "baseDeDatos": "Database",
    "buscarActividadPorNombre": "Search activity by name or code...",
    "buscarEmpresaPorNombre": "Search company by name...",
    "buscarPuestoPorNombre": "Search position by name or code...",
    "buscarUsuariosPorNombre": "Search users by name or email...",
    "buscarReaPorNombre": "Search area by name or code...",
    "buscar": "Search...",
    "calendarioDeRegistros": "Records Calendar",
    "calleDeLaTecnologa": "Technology St 450, Innovation Dist, CDMX",
    "cambiarFoto": "Change Photo",
    "cambiarFotoDePerfil": "Change Profile Photo",
    "cambiarLogo": "Change Logo",
    "cancelar": "Cancel",
    "cargarLogo": "Upload Logo",
    "cargarDocumento": "Upload document",
    "carlosRuiz": "Carlos Ruiz",
    "cerrar": "Close",
    "cerrarSesin": "Log Out",
    "cierreDeRegistrosDe": "December records closure",
    "clave": "Key",
    "clickParaIrAl": "Click to go to history",
    "clienteReceptor": "Client / Receiver",
    "colaborador": "Collaborator",
    "colorPrimario": "Primary color",
    "colorSecundario": "Secondary color",
    "coloresPrincipales": "Main Colors",
    "coloresNeutros": "Neutral colors",
    "configuracinDeMarca": "Brand Configuration",
    "configurado": "Configured",
    "contrasea": "Password",
    "copiarContrasea": "Copy password",
    "correoElectrnico": "Email Address",
    "corteDeHojasDe": "Timesheet Cutoff",
    "costoTotal": "Total Cost",
    "creadaPor": "Created by",
    "creadoPor": "Created By",
    "cdigo": "Code",
    "datosDePerfil": "Profile Data",
    "defineElAlcanceY": "Define the scope and type of tasks for this activity...",
    "defineLaPaletaDe": "Define your brand's color palette.",
    "descargarPdf": "Download PDF",
    "descargarXml": "Download XML",
    "descargarPlantillaParaCarga": "Download bulk upload template",
    "descripcin": "Description",
    "descripcinObservaciones": "Description / Observations",
    "descripcinDeActividades": "Activity Description",
    "descripcinDeFunciones": "Role Description",
    "descripcinDeLaActividad": "Activity Description",
    "desgloseDeActividades": "Activity Breakdown",
    "diciembre": "December",
    "distribucinDeHorasPor": "Hours distribution by project",
    "dom": "Sun",
    "editarActividadDelCatlogo": "Edit Catalog Activity",
    "editarEmpresa": "Edit Company",
    "editarImagenDelLogo": "Edit Logo Image",
    "editarPuesto": "Edit Position",
    "editarActividad": "Edit activity",
    "editarEmpresa1": "Edit company",
    "editarPuesto1": "Edit position",
    "editarRea": "Edit Area",
    "editarRea1": "Edit area",
    "editarUsuario": "Edit user",
    "editarUsuario1": "Edit Collaborator",
    "ejDev": "Ex. DEV",
    "ejDevsr": "Ex. DEV-SR",
    "ejGmez": "Ex. Gomez",
    "ejJuan": "Ex. John",
    "ejNov": "Ex. NOV",
    "ejPrez": "Ex. Perez",
    "ejRediseoDelMdulo": "Ex. Module Redesign",
    "ejRediseoDelDashboard": "Ex. Dashboard Redesign or DB Migration",
    "ejHttplocalhost3000OHttpsmiappcom": "Ex. http://localhost:3000 or https://mi-app.com",
    "eliminar": "Delete",
    "eliminarActividad": "Delete activity",
    "eliminarEmpresa": "Delete company",
    "eliminarPuesto": "Delete position",
    "eliminarUsuario": "Delete user",
    "eliminarRea": "Delete area",
    "empresa": "Company",
    "empresaProyecto": "Company / Project",
    "empresas": "Companies",
    "enero": "January",
    "error": "Error",
    "erroresDelSistema": "System Errors",
    "estable": "Stable",
    "estado": "Status",
    "estadoDeRecursosEn": "Real-time resource status.",
    "estadoDeRegistros": "Records status",
    "estadoMensualDeTus": "Monthly status of your registered workdays.",
    "estadoPtimoDeOperacin": "Optimal operating status",
    "eventosDeServidorEn": "Real-time server events.",
    "evidencia": "Evidence",
    "facturacin": "Billing",
    "facturar": "Invoice",
    "facturarYTimbrar": "Invoice and Stamp",
    "facturasEncontradas": "Invoices found:",
    "febrero": "February",
    "fecha": "Date",
    "fechaDeCreacin": "Creation Date",
    "fechaDeFacturacin": "Billing Date",
    "fechaDeRealizacin": "Execution Date",
    "fechaDeRegistro": "Registration Date",
    "fecha1": "Date:",
    "filtraTusConsumosMensuales": "Filter your monthly consumptions",
    "fin": "End",
    "folio": "Folio",
    "formatosPermitidosJpgPng": "Allowed formats: JPG, PNG. Max size: 2MB.",
    "formatosSoportadosXlsxXls": "Supported formats: .xlsx, .xls",
    "fuentePrincipal": "Main font",
    "generarFactura": "Generate Invoice",
    "gerente": "Manager",
    "gerentes": "Managers",
    "gerentesDebenValidarReportes": "Managers must validate reports",
    "guardar": "Save",
    "guardarCambios": "Save Changes",
    "guardarFoto": "Save Photo",
    "guardarLogo": "Save Logo",
    "hace10Min": "10 mins ago",
    "hace25Min": "25 mins ago",
    "hace40Min": "40 mins ago",
    "historialRecienteDeHoras": "Recent history of hours registered by you.",
    "horas": "Hours",
    "horasAprobadas": "Approved Hours",
    "horasInvertidas": "Invested Hours",
    "horasLiberadas": "Released Hours",
    "horasRegistradas": "Registered Hours",
    "horasPorRea": "Hours by area",
    "horasRegistradasPorMes": "Hours registered per month",
    "horasda": "Hours/Day",
    "horas1": "Hours:",
    "importe": "Amount",
    "inactivo": "Inactive",
    "incidentesReportadosPorLos": "Incidents reported by clients.",
    "inicio": "Start",
    "introduceLosDetallesDel": "Enter the details of the time worked.",
    "jue": "Thu",
    "julio": "July",
    "junio": "June",
    "lib": "Rel.",
    "liberada": "Released",
    "liberadas": "Released:",
    "liberados": "Released",
    "liberar": "Release",
    "liberarTodo": "Release All",
    "limpiar": "Clear",
    "limpiarBsqueda": "Clear search",
    "listadoDeFacturas": "Invoice List",
    "logotipos": "Logos",
    "lun": "Mon",
    "lmiteDeAprobaciones": "Approval Limit",
    "mar": "Tue",
    "marcaActual": "Current Brand",
    "marcarTodoLedo": "Mark all as read",
    "marzo": "March",
    "maraLpez": "Maria Lopez",
    "mayo": "May",
    "mes": "Month",
    "misLtimosRegistros": "My Latest Records",
    "mi": "Wed",
    "motivoRechazo": "Rejection reason:",
    "mtricasDelServidor": "Server Metrics",
    "noHayActividadesAprobadas": "No approved activities pending release.",
    "noHayActividadesPendientes": "No activities pending approval.",
    "noHayActividadesProcesadas": "No processed activities in history for this collaborator.",
    "noHayColaboradoresRegistrados": "No collaborators registered in this company.",
    "noSeEncontraronActividades": "No activities found in the catalog.",
    "noSeEncontraronEmpresas": "No companies found.",
    "noSeEncontraronFacturas": "No invoices found for the selected filters.",
    "noSeEncontraronPuestos": "No positions found.",
    "noSeEncontraronReas": "No areas found.",
    "noTienesNotificaciones": "You have no notifications",
    "nombre": "Name",
    "nombre1": "Name *",
    "nombreCompleto": "Full Name",
    "nombreDeElRea": "Area Name",
    "nombreDeLaActividad": "Activity Name",
    "nombreDeLaEmpresa": "Company Name",
    "nombreDelPuesto": "Position Name",
    "notificaciones": "Notifications",
    "noviembre": "November",
    "octubre": "October",
    "online": "Online",
    "paraCargarUsuariosDe": "To mass upload users, download our formatted Excel template and complete the required fields.",
    "paso1De2": "Step 1 of 2: Select Area",
    "paso2De2": "Step 2 of 2: Activity Details",
    "pend": "Pend.",
    "pendiente": "Pending",
    "pendientes": "Pending",
    "pendientes1": "Pending:",
    "perfil": "Profile",
    "polticasCors": "CORS Policies",
    "previsualizacin": "Preview",
    "probadorDeOrigenCors": "CORS Origin Tester",
    "prximosVencimientos": "Upcoming Expirations",
    "puesto": "Position",
    "puestoRol": "Position / Role",
    "quitarDocumento": "Remove document",
    "rangoDeFechas": "Date Range",
    "rech": "Rej.",
    "rechazada": "Rejected",
    "rechazadas": "Rejected:",
    "rechazados": "Rejected",
    "rechazar": "Reject",
    "recomendadoImagenCuadradaPng": "Recommended: Square image, PNG or JPG under 2MB.",
    "registrado": "Registered",
    "registrarActividad": "Register Activity",
    "regresar": "Go Back",
    "resultado": "Result:",
    "resumenRpido": "Quick Summary",
    "rolpuesto": "Role/Position",
    "sisregaSaDeCv": "SISREGA S.A. de C.V.",
    "seAutogenera": "Auto-generates...",
    "seleccionaLaTipografaPrincipal": "Select the main typography.",
    "seleccionaUnaEmpresaY": "Select a company and a collaborator in the filters above to manage their activities.",
    "seleccionarColaborador": "Select Collaborator...",
    "seleccionarEmpresa": "Select Company...",
    "seleccionarFoto": "Select Photo",
    "seleccionarImagenDeLogo": "Select Logo Image",
    "selloDigitalDelSat": "SAT Digital Seal",
    "septiembre": "September",
    "servidorApi": "API Server",
    "sinAsignar": "Unassigned",
    "sinEventosQueMostrar": "No events to show in this filter.",
    "sinLogotipo": "No logo",
    "sinRegistrosCargados": "No records loaded",
    "soportaPngJpgDe": "Supports PNG, JPG up to 2MB in size.",
    "subtotal": "Subtotal:",
    "subttuloSecundario": "Secondary subtitle",
    "supervisor": "Supervisor",
    "sb": "Sat",
    "tamaoMximoDeArchivo": "Max file size: 5MB",
    "tarifaBo": "BO Rate",
    "tarifaPorHora": "Hourly rate",
    "tasaDeErrores": "Error Rate",
    "tendenciaSemanal": "Weekly trend",
    "textoDeEjemploPara": "Example text for the selected typography.",
    "tipo": "Type",
    "tipoDeUsuario": "User Type",
    "tipoDeUsuario1": "User Type",
    "tipografa": "Typography",
    "todasLasEmpresas": "All companies",
    "todasLasReas": "All areas",
    "todos": "All",
    "todosLosPuestos": "All positions",
    "total": "Total",
    "totalGeneral": "Grand Total:",
    "totalUsuarios": "Total Users",
    "totalDeResultados": "Total results:",
    "totalDelMes": "Month's total",
    "ttuloDeActividadTarea": "Activity / Task Title",
    "ttuloPrincipal": "Main title",
    "usoDeCpu": "CPU Usage",
    "usoDeMemoriaRam": "RAM Usage",
    "usuario": "User",
    "usuarios": "Users",
    "usuariosColab": "Users / Collabs",
    "verColaboradores": "View Collaborators",
    "verFactura": "View Invoice",
    "verHistorial": "View History",
    "verEnCuadrcula": "View in grid",
    "verEnLista": "View in list",
    "verificaLaCompatibilidadDe": "Verify HTTP origin compatibility with your configuration.",
    "vie": "Fri",
    "vistaPreviaDeAplicaciones": "App Previews",
    "vistaPrevia": "Preview",
    "vistaPreviaDeDatos": "Preview of loaded data:",
    "volver": "Return",
    "zonaHoraria": "Time Zone",
    "aprob12Registros": "approved 12 records",
    "esteMes": "this month",
    "liberHoras": "released hours",
    "proyectado": "projected",
    "registr8Horas": "registered 8 hours",
  }
};

interface UserListItem {
  id: number;
  name: string;
  email: string;
  creator: string;
  role: string;
  empresa: string;
  usuario?: string;
  tarifaHora?: number;
  nombre?: string;
  apellidoPaterno?: string;
  apellidoMaterno?: string;
  area?: string;
  puesto?: string;
  estado?: string;
  password?: string;
  tipoUsuario?: string;
}

interface ActivityItem {
  id: number;
  user: string;
  empresa: string;
  area: string;
  activity: string;
  hours: number;
  date: string;
  status: string;
  evidence: string | null;
  reason?: string;
  description?: string;
}

interface EmpresaItem {
  id: string;
  code: string;
  name: string;
  description: string;
  logoUrl: string | null;
  tipo?: string;
  createdAt?: string;
  createdBy?: string;
  isActive?: boolean;
  updatedAt?: string;
}

interface BulkUser {
  id: number;
  nombre: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  usuario: string;
  tipoUsuario: string;
  empresa?: string;
  area?: string;
  puesto?: string;
  tarifaHora?: number | string;
  estado?: string;
  password?: string;
}

interface FacturaItem {
  id: string;
  folio: string;
  empresa: string;
  hours: number;
  amount: number;
  dateRegistro: string;
  dateFacturacion: string;
}

interface PwdRequest {
  id: number;
  userName: string;
  userEmail: string;
  requestedPassword: string;
  status: "Pendiente" | "Aprobada";
  date: string;
}

interface CorsResult {
  status: string;
  origin: string;
  headers: Record<string, string>;
  body?: string;
}

const generateRandomUser = (nombre: string, apellidoPaterno: string) => {
  const cleanNombre = nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const cleanApellido = apellidoPaterno.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const randomNum = Math.floor(100 + Math.random() * 900);
  return `${cleanNombre}.${cleanApellido}${randomNum}@randomMail.co`;
};

const generateRandomPassword = () => {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$";
  let password = "";
  for (let i = 0; i < 10; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};

const generateFormattedEmail = (nombre: string, apPaterno: string, apMaterno: string, empresaName: string) => {
  const cleanNombre = nombre.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
  const cleanPaterno = apPaterno.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").substring(0, 3);
  const cleanMaterno = apMaterno.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "").substring(0, 3);
  const cleanEmpresa = (empresaName || "empresa").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "");
  return `${cleanNombre}.${cleanPaterno}${cleanMaterno}@${cleanEmpresa}.com.mx`;
};

export default function DashboardClient({ user: initialUser, tenant, role }: DashboardClientProps) {
  const router = useRouter();

  // Simulated Role State and filter state moved to top to dynamically define user name
  const [simulatedRole, setSimulatedRole] = useState(role.name);
  const [selectedFilterUser, setSelectedFilterUser] = useState("");

  const user = {
    ...initialUser,
    name: ((simulatedRole === "Colaborador" || simulatedRole === "Usuario") && selectedFilterUser) ? selectedFilterUser : initialUser.name
  };

  // Navigation states
  const [language, setLanguage] = useState<"es" | "en">("es");
  const t = (key: keyof typeof translations.es) => (translations[language] as typeof translations.es)[key] || key;
  const [submenuOpen, setSubmenuOpen] = useState(false);
  const [billingSubmenuOpen, setBillingSubmenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [hoveredSlice, setHoveredSlice] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Simulated Role State is now defined at the top of the component

  // Tabs for user history
  const [userHistoryTab, setUserHistoryTab] = useState<"pending" | "approved" | "released">("pending");

  // Searchable select state for Gerente approval screen
  const [colaboradorSearchQuery, setColaboradorSearchQuery] = useState("");
  const [gerenteHistorySearch, setGerenteHistorySearch] = useState("");
  const [showColaboradorDropdown, setShowColaboradorDropdown] = useState(false);



  // Floating Button State for free dragging
  const [floatingPos, setFloatingPos] = useState({ x: 20, y: 150 });
  const [isDraggingFloating, setIsDraggingFloating] = useState(false);
  const [dragStartFloating, setDragStartFloating] = useState({ x: 0, y: 0 });
  const [showFloatingMenu, setShowFloatingMenu] = useState(false);
  const [dragged, setDragged] = useState(false);
  const floatingRef = useRef<HTMLDivElement>(null);

  const handleFloatingMouseDown = (e: React.MouseEvent) => {
    setIsDraggingFloating(true);
    setDragged(false);
    setDragStartFloating({
      x: e.clientX - floatingPos.x,
      y: e.clientY - floatingPos.y
    });
    e.stopPropagation();
  };

  const handleFloatingMouseMove = React.useCallback((e: MouseEvent) => {
    if (!isDraggingFloating) return;
    setDragged(true);
    const nextX = Math.max(0, Math.min(window.innerWidth - 60, e.clientX - dragStartFloating.x));
    const nextY = Math.max(0, Math.min(window.innerHeight - 60, e.clientY - dragStartFloating.y));
    setFloatingPos({ x: nextX, y: nextY });
  }, [isDraggingFloating, dragStartFloating]);

  const handleFloatingMouseUp = React.useCallback(() => {
    setIsDraggingFloating(false);
  }, []);

  useEffect(() => {
    if (isDraggingFloating) {
      window.addEventListener("mousemove", handleFloatingMouseMove);
      window.addEventListener("mouseup", handleFloatingMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleFloatingMouseMove);
      window.removeEventListener("mouseup", handleFloatingMouseUp);
    };
  }, [isDraggingFloating, handleFloatingMouseMove, handleFloatingMouseUp]);

  // Touch Support for mobile
  const handleFloatingTouchStart = (e: React.TouchEvent) => {
    setIsDraggingFloating(true);
    setDragged(false);
    setDragStartFloating({
      x: e.touches[0].clientX - floatingPos.x,
      y: e.touches[0].clientY - floatingPos.y
    });
    e.stopPropagation();
  };

  const handleFloatingTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingFloating) return;
    setDragged(true);
    const nextX = Math.max(0, Math.min(window.innerWidth - 60, e.touches[0].clientX - dragStartFloating.x));
    const nextY = Math.max(0, Math.min(window.innerHeight - 60, e.touches[0].clientY - dragStartFloating.y));
    setFloatingPos({ x: nextX, y: nextY });
  };

  const handleFloatingTouchEnd = () => {
    setIsDraggingFloating(false);
  };

  // Close custom collaborator select dropdown when clicking outside
  useEffect(() => {
    const handleGlobalClick = () => {
      setShowColaboradorDropdown(false);
    };
    window.addEventListener("click", handleGlobalClick);
    return () => {
      window.removeEventListener("click", handleGlobalClick);
    };
  }, []);



  const getAllowedMenuItems = () => {
    const roleLower = simulatedRole.toLowerCase();

    // 1. Super Admin sees everything
    if (roleLower.includes("super admin") || roleLower.includes("supervisor") || roleLower.includes("global") || roleLower.includes("superadmin")) {
      return [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "Administrar usuarios", icon: Users },
        { label: "Administrar catálogos", icon: List, isGroup: true, subOptions: ["Empresa", "Area", "Puesto", "Actividades"] },
        { label: "Personalizar de la marca", icon: Palette },
        { label: "Registro de actividades", icon: History },
        { label: "Aprobación de actividades", icon: ClipboardCheck },
        { label: "Histórico", icon: Archive },
        { label: "Facturación", icon: CreditCard, isGroup: true, subOptions: ["Generar factura", "Listado de facturas"] },
        { label: "Estado del sistema", icon: Server }
      ];
    }

    // 2. Admin
    if (roleLower.includes("admin")) {
      return [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "Administrar usuarios", icon: Users },
        { label: "Administrar catálogos", icon: List, isGroup: true, subOptions: ["Empresa", "Area", "Puesto", "Actividades"] },
        { label: "Registro de actividades", icon: History },
        { label: "Aprobación de actividades", icon: ClipboardCheck },
        { label: "Histórico", icon: Archive },
        { label: "Facturación", icon: CreditCard, isGroup: true, subOptions: ["Generar factura", "Listado de facturas"] }
      ];
    }

    // 3. Gerente
    if (roleLower.includes("gerente")) {
      return [
        { label: "Dashboard", icon: LayoutDashboard },
        { label: "Aprobación de actividades", icon: ClipboardCheck },
        { label: "Histórico", icon: Archive }
      ];
    }

    // 4. Usuario (Colaborador)
    return [
      { label: "Dashboard", icon: LayoutDashboard },
      { label: "Registro de actividades", icon: History },
      { label: "Histórico", icon: Archive }
    ];
  };

  const handleSetSimulatedRole = (newRole: string) => {
    setSimulatedRole(newRole);
    // Check if the current activeMenu is allowed under the new role
    const roleLower = newRole.toLowerCase();
    let allowed: { label: string; isGroup?: boolean; subOptions?: string[] }[] = [];
    if (roleLower.includes("super admin") || roleLower.includes("supervisor") || roleLower.includes("global") || roleLower.includes("superadmin")) {
      allowed = [
        { label: "Dashboard" },
        { label: "Administrar usuarios" },
        { label: "Administrar catálogos", isGroup: true, subOptions: ["Empresa", "Area", "Puesto", "Actividades"] },
        { label: "Personalizar de la marca" },
        { label: "Registro de actividades" },
        { label: "Aprobación de actividades" },
        { label: "Histórico" },
        { label: "Facturación", isGroup: true, subOptions: ["Generar factura", "Listado de facturas"] },
        { label: "Estado del sistema" }
      ];
    } else if (roleLower.includes("admin")) {
      allowed = [
        { label: "Dashboard" },
        { label: "Administrar usuarios" },
        { label: "Administrar catálogos", isGroup: true, subOptions: ["Empresa", "Area", "Puesto", "Actividades"] },
        { label: "Registro de actividades" },
        { label: "Aprobación de actividades" },
        { label: "Histórico" },
        { label: "Facturación", isGroup: true, subOptions: ["Generar factura", "Listado de facturas"] }
      ];
    } else if (roleLower.includes("gerente")) {
      allowed = [
        { label: "Dashboard" },
        { label: "Aprobación de actividades" },
        { label: "Histórico" }
      ];
    } else {
      allowed = [
        { label: "Dashboard" },
        { label: "Registro de actividades" },
        { label: "Histórico" }
      ];
    }

    const isAllowed = allowed.some(item => {
      if (item.label === activeMenu) return true;
      if (item.isGroup && item.subOptions && item.subOptions.includes(activeMenu)) return true;
      return false;
    });
    if (!isAllowed) {
      setActiveMenu("Dashboard");
    }
  };

  // Mock database states for simulation
  const [usersList, setUsersList] = useState<UserListItem[]>([
    { id: 1, name: "Antonio Salazar", email: "antonio.salazar@novaire.com", creator: "Admin Global", role: "Gerente", empresa: "Novaire" },
    { id: 2, name: "Carlos Ruiz", email: "carlos.ruiz@novaire.com", creator: "Antonio Salazar", role: "Colaborador", empresa: "Novaire" },
    { id: 3, name: "Ana Torres", email: "ana.torres@novaire.com", creator: "Carlos Ruiz", role: "Colaborador", empresa: "Empresa Secundaria" },
    { id: 4, name: "Juan Pérez", email: "juan.perez@novaire.com", creator: "Antonio Salazar", role: "Supervisor", empresa: "Novaire" },
    { id: 5, name: "María López", email: "maria.lopez@novaire.com", creator: "Admin Global", role: "Supervisor", empresa: "FabriS Labs" }
  ]);

  const [empresas, setEmpresas] = useState<EmpresaItem[]>([
    {
      id: "1",
      code: "NOV",
      name: "Novaire",
      description: "Empresa principal de servicios tecnológicos",
      logoUrl: "/EMPRESA1.png",
      tipo: "Empresa Principal",
      createdAt: "12 Ene 2024",
      createdBy: "Administrador General",
      isActive: true,
      updatedAt: "15 Mayo 2024, 10:30 AM"
    },
    {
      id: "2",
      code: "SEC",
      name: "Empresa Secundaria",
      description: "Servicios de soporte técnico",
      logoUrl: null,
      tipo: "Empresa Secundaria",
      createdAt: "28 Feb 2024",
      createdBy: "Administrador General",
      isActive: true,
      updatedAt: "10 Mayo 2024, 03:15 PM"
    },
    {
      id: "3",
      code: "FAB",
      name: "FabriS Labs",
      description: "Investigación y desarrollo de software",
      logoUrl: null,
      tipo: "Empresa Asociada",
      createdAt: "05 Mar 2024",
      createdBy: "Administrador General",
      isActive: true,
      updatedAt: "08 Mayo 2024, 09:45 AM"
    }
  ]);

  const [areas, setAreas] = useState([
    { id: "1", code: "DEV", name: "Desarrollo", description: "Área de programación y desarrollo de sistemas" },
    { id: "2", code: "ADM", name: "Administración", description: "Área administrativa y contable" },
    { id: "3", code: "VTA", name: "Ventas", description: "Área comercial y de ventas" },
    { id: "4", code: "OPE", name: "Operaciones", description: "Área de operaciones y logística" }
  ]);

  const [puestos, setPuestos] = useState([
    { id: "1", code: "DEV-JR", name: "Desarrollador Junior", description: "Desarrollador de software junior" },
    { id: "2", code: "DEV-SR", name: "Desarrollador Senior", description: "Líder técnico y programador senior" },
    { id: "3", code: "SUP", name: "Supervisor de Proyecto", description: "Supervisión y control de tiempos" },
    { id: "4", code: "GER", name: "Gerente Ejecutivo", description: "Dirección de proyectos y facturación" }
  ]);

  const [catalogActividades, setCatalogActividades] = useState([
    { id: "1", code: "DES", name: "Desarrollo de Software", description: "Codificación y construcción de sistemas", area: "Desarrollo" },
    { id: "2", code: "QA", name: "Control de Calidad (QA)", description: "Pruebas funcionales, unitarias y de integración", area: "Desarrollo" },
    { id: "3", code: "SOP", name: "Soporte Técnico", description: "Atención a incidentes y mantenimiento", area: "Operaciones" },
    { id: "4", code: "DIS", name: "Diseño UI/UX", description: "Creación de interfaces y experiencias de usuario", area: "Desarrollo" },
    { id: "5", code: "REU", name: "Reuniones de Sincronización", description: "Planificación, dailies y retrospectivas", area: "Administración" }
  ]);


  const [actividades, setActividades] = useState<ActivityItem[]>([
    { id: 1, user: "Juan Pérez", empresa: "Novaire", area: "Operaciones", activity: "Mantenimiento de Servidores", hours: 8, date: "2026-06-23", status: "Pendiente", evidence: "reporte_mantenimiento.pdf" },
    { id: 2, user: "Carlos Ruiz", empresa: "Novaire", area: "Desarrollo", activity: "Desarrollo de API REST", hours: 4, date: "2026-06-23", status: "Aprobada", evidence: "commits_github.txt" },
    { id: 3, user: "Ana Torres", empresa: "Empresa Secundaria", area: "Administración", activity: "Revisión de Facturas", hours: 6, date: "2026-06-22", status: "Aprobada", evidence: "facturas_junio.zip" },
    { id: 4, user: "Carlos Ruiz", empresa: "Novaire", area: "Desarrollo", activity: "Corrección de Bug de Sesión", hours: 2, date: "2026-06-21", status: "Liberada", evidence: "screenshot_fix.png" },
    { id: 5, user: "Juan Pérez", empresa: "Novaire", area: "Operaciones", activity: "Configuración de Firewall", hours: 5, date: "2026-06-20", status: "Rechazada", evidence: "config_firewall.conf", reason: "Evidencia incompleta o errónea" },
    { id: 6, user: user.name, empresa: "Novaire", area: "Desarrollo", activity: "Diseño y Maquetación del Dashboard", hours: 8, date: "2026-06-25", status: "Aprobada", evidence: "dashboard_layout.png" },
    { id: 7, user: user.name, empresa: "Novaire", area: "Desarrollo", activity: "Implementación de Tooltips Calendario", hours: 4, date: "2026-06-15", status: "Liberada", evidence: "git_changes.txt" },
    { id: 8, user: user.name, empresa: "Novaire", area: "Desarrollo", activity: "Reunión Técnica y Planificación", hours: 2, date: "2026-06-24", status: "Pendiente", evidence: "minuta.pdf" }
  ]);

  // User specific calculations for dynamic dashboard adaptation
  const myActs = actividades.filter(a => a.user === user.name);
  const userTotalHours = myActs.reduce((acc, a) => acc + a.hours, 0);
  const userApprovedHours = myActs.filter(a => a.status === "Aprobada").reduce((acc, a) => acc + a.hours, 0);
  const userReleasedHours = myActs.filter(a => a.status === "Liberada").reduce((acc, a) => acc + a.hours, 0);
  const userPendingHours = myActs.filter(a => a.status === "Pendiente").reduce((acc, a) => acc + a.hours, 0);

  // Gerente specific calculations for dynamic dashboard adaptation
  const gerenteTotalHours = actividades.filter(a => a.empresa === tenant.name).reduce((acc, a) => acc + a.hours, 0);
  const gerenteApprovedHours = actividades.filter(a => a.empresa === tenant.name && a.status === "Aprobada").reduce((acc, a) => acc + a.hours, 0);
  const gerenteReleasedHours = actividades.filter(a => a.empresa === tenant.name && a.status === "Liberada").reduce((acc, a) => acc + a.hours, 0);

  const handleAddPuesto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPuesto.name || !newPuesto.code) return;
    setPuestos(prev => [
      ...prev,
      {
        id: String(prev.length + 1),
        code: newPuesto.code.toUpperCase(),
        name: newPuesto.name,
        description: newPuesto.description
      }
    ]);
    setNewPuesto({ name: "", description: "", code: "" });
    setShowAddPuestoModal(false);
  };

  const handleAddCatalogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatalogActivity.name || !newCatalogActivity.code) return;
    setCatalogActividades(prev => [
      ...prev,
      {
        id: String(Date.now()),
        code: newCatalogActivity.code.toUpperCase(),
        name: newCatalogActivity.name,
        description: newCatalogActivity.description,
        area: selectedCatalogActivityArea // Guardamos también el área asociada
      }
    ]);
    setNewCatalogActivity({ name: "", description: "", code: "" });
    setShowAddCatalogActivityModal(false);
    showToastMessage("¡Actividad de catálogo agregada con éxito!", "success");
  };

  const handleEditCatalogActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCatalogActivity || !editingCatalogActivity.name || !editingCatalogActivity.code) return;
    setCatalogActividades(prev => prev.map(act =>
      act.id === editingCatalogActivity.id ? editingCatalogActivity : act
    ));
    setShowEditCatalogActivityModal(false);
    showToastMessage("¡Actividad de catálogo actualizada con éxito!", "success");
    // Volver a abrir el modal de listado por área
    setShowAreaActivitiesModal(true);
  };


  // Form states for modals
  const [newUser, setNewUser] = useState({
    nombre: "",
    apellidoPaterno: "",
    apellidoMaterno: "",
    area: "Desarrollo",
    puesto: "Desarrollador Junior",
    tarifaHora: "100",
    tipoUsuario: "Colaborador",
    estado: "Activo",
    empresa: tenant.name,
    usuario: "",
    password: ""
  });
  const [showAddUserModal, setShowAddUserModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showBulkUserModal, setShowBulkUserModal] = useState(false);
  const [bulkCsvFile, setBulkCsvFile] = useState<File | null>(null);
  const [bulkUsersPreview, setBulkUsersPreview] = useState<BulkUser[]>([]);
  const [visiblePasswords, setVisiblePasswords] = useState<Record<number, boolean>>({});
  const [userSearch, setUserSearch] = useState("");

  const [newEmpresa, setNewEmpresa] = useState({ name: "", description: "", code: "" });
  const [showAddEmpresaModal, setShowAddEmpresaModal] = useState(false);
  const [empresaSearch, setEmpresaSearch] = useState("");
  const [empresaViewMode, setEmpresaViewMode] = useState<"grid" | "list">("grid");
  const [areaSearch, setAreaSearch] = useState("");
  const [puestoSearch, setPuestoSearch] = useState("");

  const [newArea, setNewArea] = useState({ name: "", description: "", code: "" });
  const [showAddAreaModal, setShowAddAreaModal] = useState(false);

  const [newPuesto, setNewPuesto] = useState({ name: "", description: "", code: "" });
  const [showAddPuestoModal, setShowAddPuestoModal] = useState(false);

  const [activityCatalogSearch, setActivityCatalogSearch] = useState("");
  const [newCatalogActivity, setNewCatalogActivity] = useState({ name: "", description: "", code: "" });
  const [showAddCatalogActivityModal, setShowAddCatalogActivityModal] = useState(false);
  const [addCatalogActivityStep, setAddCatalogActivityStep] = useState(1); // 1 = Seleccionar área, 2 = Datos de la actividad
  const [selectedCatalogActivityArea, setSelectedCatalogActivityArea] = useState("");
  const [showAreaDropdown, setShowAreaDropdown] = useState(false);
  const [showAreaActivitiesModal, setShowAreaActivitiesModal] = useState(false);
  const [selectedAreaForActivities, setSelectedAreaForActivities] = useState<string | null>(null);
  const [showEditCatalogActivityModal, setShowEditCatalogActivityModal] = useState(false);
  const [editingCatalogActivity, setEditingCatalogActivity] = useState<{ id: string; name: string; description: string; code: string; area: string } | null>(null);
  const [showEditAreaDropdown, setShowEditAreaDropdown] = useState(false);

  const [editingEmpresa, setEditingEmpresa] = useState<EmpresaItem | null>(null);
  const [showEditEmpresaModal, setShowEditEmpresaModal] = useState(false);

  const [logoFabric, setLogoFabric] = useState("/sisrega-logo.png");
  const [logoFabric2, setLogoFabric2] = useState("/sisrega-mini.png");
  const [brandLogo, setBrandLogo] = useState<string | null>("/EMPRESA1.png");
  const [brandPrimaryColor, setBrandPrimaryColor] = useState("#1E3A8A");
  const [brandSecondaryColor, setBrandSecondaryColor] = useState("#3B82F6");
  const [brandTypography, setBrandTypography] = useState("Inter");

  const [tempLogoFabric, setTempLogoFabric] = useState(logoFabric);
  const [tempLogoFabric2, setTempLogoFabric2] = useState(logoFabric2);
  const [tempBrandLogo, setTempBrandLogo] = useState<string | null>(brandLogo);
  const [tempBrandPrimaryColor, setTempBrandPrimaryColor] = useState(brandPrimaryColor);
  const [tempBrandSecondaryColor, setTempBrandSecondaryColor] = useState(brandSecondaryColor);
  const [tempBrandTypography, setTempBrandTypography] = useState(brandTypography);

  const [editingArea, setEditingArea] = useState<{ id: string; name: string; description: string; code: string } | null>(null);
  const [showEditAreaModal, setShowEditAreaModal] = useState(false);
  const [editingUser, setEditingUser] = useState<UserListItem | null>(null);
  const [showEditUserModal, setShowEditUserModal] = useState(false);
  const [editingActivity, setEditingActivity] = useState<ActivityItem | null>(null);
  const [showEditActivityModal, setShowEditActivityModal] = useState(false);
  const [rejectingActivity, setRejectingActivity] = useState<ActivityItem | null>(null);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [viewingActivityDetails, setViewingActivityDetails] = useState<ActivityItem | null>(null);
  const [showActivityDetailsModal, setShowActivityDetailsModal] = useState(false);
  const [selectedFilterEmpresa, setSelectedFilterEmpresa] = useState("");
  const [calendarYear, setCalendarYear] = useState(new Date().getFullYear());
  const [calendarMonth, setCalendarMonth] = useState(new Date().getMonth());
  const [isEnablingPastDateMode, setIsEnablingPastDateMode] = useState(false);
  const [enabledDatesByUser, setEnabledDatesByUser] = useState<Record<string, string[]>>({});



  const [editingPuesto, setEditingPuesto] = useState<{ id: string; name: string; description: string; code: string } | null>(null);
  const [showEditPuestoModal, setShowEditPuestoModal] = useState(false);

  const [selectedCompanyForHistory, setSelectedCompanyForHistory] = useState<string | null>(null);
  const [showHistoryUsersModal, setShowHistoryUsersModal] = useState(false);
  const [selectedUserForHistory, setSelectedUserForHistory] = useState<string | null>(null);
  const [showHistoryActivitiesModal, setShowHistoryActivitiesModal] = useState(false);

  // Facturacion states
  const [facturacionYear, setFacturacionYear] = useState("2026");
  const [facturacionMonth, setFacturacionMonth] = useState("06");
  const [showFacturarModal, setShowFacturarModal] = useState(false);
  const [selectedFacturacionCompany, setSelectedFacturacionCompany] = useState<string | null>(null);

  // Listado Facturas states
  const [facturas, setFacturas] = useState([
    { id: "F-2026-06-NOV", folio: "F-2026-06-NOV", empresa: "Novaire", hours: 14, amount: 1680.00, dateRegistro: "2026-06-25", dateFacturacion: "2026-06-26" },
    { id: "F-2026-06-SEC", folio: "F-2026-06-SEC", empresa: "Empresa Secundaria", hours: 6, amount: 720.00, dateRegistro: "2026-06-22", dateFacturacion: "2026-06-26" }
  ]);
  const [listadoFacturasYear, setListadoFacturasYear] = useState("Todos");
  const [listadoFacturasMonth, setListadoFacturasMonth] = useState("Todos");
  const [listadoFacturasEmpresa, setListadoFacturasEmpresa] = useState("Todos");
  const [showVerFacturaModal, setShowVerFacturaModal] = useState(false);
  const [selectedVerFactura, setSelectedVerFactura] = useState<FacturaItem | null>(null);

  const [showEditBrandModal, setShowEditBrandModal] = useState(false);
  const [selectedBrandId, setSelectedBrandId] = useState<string | null>(null);
  const [tempBrandLogoUrl, setTempBrandLogoUrl] = useState<string | null>(null);

  const [newActivity, setNewActivity] = useState({ activity: "", description: "", hours: "8", date: new Date().toISOString().split('T')[0], empresa: "Novaire", area: "Desarrollo" });
  const [activityEvidence, setActivityEvidence] = useState<string | null>(null);

  // Toast notifications state matching modern style
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToastMessage = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Aprobación section selected states
  const [selectedAprobacionEmpresa, setSelectedAprobacionEmpresa] = useState<string | null>("Novaire");
  const [selectedAprobacionUser, setSelectedAprobacionUser] = useState<string | null>("Juan Pérez");

  // System Status / Diagnostics States
  const [systemLogs, setSystemLogs] = useState([
    { time: "10:54:10", level: "INFO" as const, category: "System", message: "SISREGA Engine v2.0 initialized successfully." },
    { time: "10:54:12", level: "INFO" as const, category: "Database", message: "Connected to PostgreSQL database at 127.0.0.1:5432." },
    { time: "10:54:15", level: "INFO" as const, category: "Network", message: "CORS policy loaded. Allowed origins: *" },
    { time: "10:54:20", level: "WARN" as const, category: "Auth", message: "Session expired for user carlos.ruiz@novaire.com." },
    { time: "10:54:25", level: "INFO" as const, category: "API", message: "GET /api/v1/actividades - 200 OK - 42ms" },
    { time: "10:54:30", level: "ERROR" as const, category: "CORS", message: "Blocked request from unauthorized origin: http://evil-attacker.com (CORS Missing Allow Origin)" },
    { time: "10:54:35", level: "INFO" as const, category: "API", message: "POST /api/v1/auth/session - 201 Created - 110ms" },
    { time: "10:54:40", level: "WARN" as const, category: "Database", message: "Database connection pool reaching 80% capacity (8/10 active connections)." }
  ]);
  const [logFilter, setLogFilter] = useState<"ALL" | "INFO" | "WARN" | "ERROR">("ALL");
  const [isStreamingLogs, setIsStreamingLogs] = useState(true);
  const [corsTestOrigin, setCorsTestOrigin] = useState("http://localhost:3000");
  const [corsTestResult, setCorsTestResult] = useState<CorsResult | "LOADING" | null>(null);

  const [cpuUsage, setCpuUsage] = useState(12);
  const [ramUsage, setRamUsage] = useState(4.2);
  const [diskUsage] = useState(64.5);

  useEffect(() => {
    if (!isStreamingLogs) return;

    const logInterval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toTimeString().split(" ")[0];

      const logTemplates = [
        { level: "INFO" as const, category: "API", message: `GET /api/v1/facturas - 200 OK - ${Math.floor(Math.random() * 80) + 15}ms` },
        { level: "INFO" as const, category: "API", message: `GET /api/v1/empresas - 200 OK - ${Math.floor(Math.random() * 40) + 10}ms` },
        { level: "WARN" as const, category: "System", message: `Slow response detected on server CPU: response time ${Math.floor(Math.random() * 200) + 200}ms` },
        { level: "INFO" as const, category: "Database", message: "Vacuuming database tables... completed in 150ms." },
        { level: "ERROR" as const, category: "Auth", message: `Unauthorized access attempt at /api/v1/admin/config (IP: 192.168.1.${Math.floor(Math.random() * 254)})` },
        { level: "INFO" as const, category: "Network", message: "Preflight OPTIONS request from http://localhost:3000 - 200 OK" }
      ];

      const randomTemplate = logTemplates[Math.floor(Math.random() * logTemplates.length)];
      setSystemLogs(prev => [...prev.slice(-49), { time: timeStr, ...randomTemplate }]);
    }, 4000);

    const metricsInterval = setInterval(() => {
      setCpuUsage(prev => {
        const diff = Math.floor(Math.random() * 9) - 4;
        return Math.max(5, Math.min(95, prev + diff));
      });
      setRamUsage(prev => {
        const diff = (Math.random() * 0.4) - 0.2;
        return Math.max(2.5, Math.min(12.0, parseFloat((prev + diff).toFixed(2))));
      });
    }, 3000);

    return () => {
      clearInterval(logInterval);
      clearInterval(metricsInterval);
    };
  }, [isStreamingLogs]);

  // Notification simulation
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: "Nuevo registro de actividad",
      desc: "Carlos Ruiz registró 4 horas en el proyecto 'Data Flow'.",
      time: "Hace 5 minutos",
      unread: true,
      icon: Timer
    },
    {
      id: 2,
      title: "Límite de meta alcanzado",
      desc: "Se ha alcanzado el 65% de la meta mensual establecida.",
      time: "Hace 1 hora",
      unread: true,
      icon: CheckCircle
    },
    {
      id: 3,
      title: "Nuevo usuario registrado",
      desc: "Ana Torres se ha unido como colaboradora.",
      time: "Hace 3 horas",
      unread: true,
      icon: User
    }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [startDate, setStartDate] = useState("2026-03-24");
  const [endDate, setEndDate] = useState("2026-06-24");
  const [showDatePicker, setShowDatePicker] = useState(false);

  // Dropdown states
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // Modal states
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showForgotPwdModal, setShowForgotPwdModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"perfil" | "config">("perfil");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [passwordRequests, setPasswordRequests] = useState<PwdRequest[]>([
    { id: 1, userName: "Carlos Ruiz", userEmail: "carlos.ruiz@novaire.com", requestedPassword: "Password123!", status: "Pendiente", date: "2026-06-30" },
    { id: 2, userName: "Ana Torres", userEmail: "ana.torres@novaire.com", requestedPassword: "NewSecret123*", status: "Pendiente", date: "2026-06-30" },
    { id: 3, userName: "Mauricio López", userEmail: "mauricio.lopez@novaire.com", requestedPassword: "MauriPass2026!", status: "Aprobada", date: "2026-06-29" },
    { id: 4, userName: "Sofía Medina", userEmail: "sofia.medina@novaire.com", requestedPassword: "SofiaSecurePassword%", status: "Pendiente", date: "2026-06-28" },
    { id: 5, userName: "Gabriel Silva", userEmail: "gabriel.silva@novaire.com", requestedPassword: "GabrielG123$", status: "Aprobada", date: "2026-06-27" }
  ]);
  const [searchPwdRequest, setSearchPwdRequest] = useState("");
  const [filterPwdStatus, setFilterPwdStatus] = useState<"TODAS" | "Pendiente" | "Aprobada">("TODAS");
  const [showApprovalModal, setShowApprovalModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<PwdRequest | null>(null);
  const [finalAdminPassword, setFinalAdminPassword] = useState("");
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // Avatar Upload States
  const [avatarImg, setAvatarImg] = useState<string | null>(null);
  const [tempAvatarImg, setTempAvatarImg] = useState<string | null>(null);
  const [bgColor] = useState("#1E3A8A");
  const [zoom, setZoom] = useState(100);
  const [posX, setPosX] = useState(50);
  const [posY, setPosY] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const bulkExcelInputRef = useRef<HTMLInputElement>(null);
  const previewBoxRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef({ x: 0, y: 0, posX: 50, posY: 50 });

  const unreadCount = notifications.filter(n => n.unread).length;

  // Close menus on click outside
  useEffect(() => {
    const handleOutsideClick = () => {
      setShowNotifications(false);
      setShowProfileMenu(false);
    };
    window.addEventListener("click", handleOutsideClick);
    return () => window.removeEventListener("click", handleOutsideClick);
  }, []);

  const handleMarkAllRead = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
  };

  const handleNotificationClick = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
  };

  const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setTempAvatarImg(event.target.result as string);
          setZoom(100);
          setPosX(50);
          setPosY(50);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!tempAvatarImg) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      posX,
      posY
    };
    e.preventDefault();
  };

  const handleMouseUp = React.useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = React.useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartRef.current.x;
    const deltaY = e.clientY - dragStartRef.current.y;
    const sensitivity = 0.2 * (100 / zoom);
    setPosX(Math.max(0, Math.min(100, dragStartRef.current.posX - (deltaX * sensitivity))));
    setPosY(Math.max(0, Math.min(100, dragStartRef.current.posY - (deltaY * sensitivity))));
  }, [isDragging, zoom]);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging, handleMouseMove, handleMouseUp]);

  // Touch Support
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!tempAvatarImg) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
      posX,
      posY
    };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const deltaX = e.touches[0].clientX - dragStartRef.current.x;
    const deltaY = e.touches[0].clientY - dragStartRef.current.y;
    const sensitivity = 0.2 * (100 / zoom);
    setPosX(Math.max(0, Math.min(100, dragStartRef.current.posX - (deltaX * sensitivity))));
    setPosY(Math.max(0, Math.min(100, dragStartRef.current.posY - (deltaY * sensitivity))));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.nombre || !newUser.apellidoPaterno || !newUser.usuario) {
      showToastMessage("Por favor rellene los campos obligatorios (*)", "error");
      return;
    }
    setUsersList(prev => [
      ...prev,
      {
        id: Date.now(),
        name: `${newUser.nombre} ${newUser.apellidoPaterno} ${newUser.apellidoMaterno}`.trim(),
        email: newUser.usuario,
        creator: user.name,
        role: newUser.tipoUsuario,
        nombre: newUser.nombre,
        apellidoPaterno: newUser.apellidoPaterno,
        apellidoMaterno: newUser.apellidoMaterno,
        area: newUser.area,
        puesto: newUser.puesto,
        tarifaHora: Number(newUser.tarifaHora) || 0,
        tipoUsuario: newUser.tipoUsuario,
        estado: newUser.estado,
        empresa: newUser.empresa,
        usuario: newUser.usuario,
        password: newUser.password
      }
    ]);
    setNewUser({
      nombre: "",
      apellidoPaterno: "",
      apellidoMaterno: "",
      area: areas[0]?.name || "Desarrollo",
      puesto: puestos[0]?.name || "Desarrollador Junior",
      tarifaHora: "100",
      tipoUsuario: "Colaborador",
      estado: "Activo",
      empresa: tenant.name,
      usuario: "",
      password: ""
    });
    setShowAddUserModal(false);
  };

  const handleBulkUserUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (bulkUsersPreview.length === 0) {
      showToastMessage("Por favor, cargue un archivo Excel válido para visualizar los datos.", "error");
      return;
    }
    const newMappedUsers = bulkUsersPreview.map(u => ({
      id: u.id,
      name: `${u.nombre} ${u.apellidoPaterno} ${u.apellidoMaterno}`.trim(),
      email: u.usuario,
      creator: user.name,
      role: u.tipoUsuario,
      empresa: u.empresa || tenant.name
    }));
    setUsersList(prev => [...prev, ...newMappedUsers]);
    setBulkUsersPreview([]);
    setVisiblePasswords({});
    setBulkCsvFile(null);
    setShowBulkUserModal(false);
    showToastMessage("¡Usuarios importados y guardados correctamente en la lista!", "success");
  };

  const handleDownloadTemplate = () => {
    showToastMessage("Plantilla descargada correctamente", "success");
  };

  const handleExcelFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    processExcelFile(file);
  };



  const getMaskedPassword = (password: string, isVisible: boolean) => {
    if (!password) return "";
    if (isVisible) return password;
    const halfLen = Math.floor(password.length / 2);
    const visiblePart = password.substring(0, halfLen);
    const maskedPart = "*".repeat(password.length - halfLen);
    return `${visiblePart}${maskedPart}`;
  };

  const openAddUserModal = () => {
    setNewUser({
      nombre: "",
      apellidoPaterno: "",
      apellidoMaterno: "",
      area: areas[0]?.name || "Desarrollo",
      puesto: puestos[0]?.name || "Desarrollador Junior",
      tarifaHora: "100",
      tipoUsuario: "Colaborador",
      estado: "Activo",
      empresa: tenant.name,
      usuario: "",
      password: generateRandomPassword()
    });
    setShowPassword(false);
    setShowAddUserModal(true);
  };

  const updateGeneratedEmail = (updatedFields: Partial<typeof newUser>) => {
    setNewUser(prev => {
      const current = { ...prev, ...updatedFields };
      const generatedEmail = generateFormattedEmail(
        current.nombre,
        current.apellidoPaterno,
        current.apellidoMaterno,
        current.empresa
      );
      return { ...current, usuario: generatedEmail };
    });
  };

  const processExcelFile = (file: File) => {
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith(".xlsx") && !fileName.endsWith(".xls")) {
      showToastMessage("Solo se admiten archivos de formato Excel (.xlsx, .xls)", "error");
      return;
    }
    setBulkCsvFile(file);

    const rawMockData = [
      { nombre: "Pedro", apellidoPaterno: "Lobo", apellidoMaterno: "Prieto", area: "Desarrollo", puesto: "Desarrollador Senior", tarifaHora: 150, tipoUsuario: "Supervisor" },
      { nombre: "María", apellidoPaterno: "Castillo", apellidoMaterno: "Sánchez", area: "Administración", puesto: "Desarrollador Junior", tarifaHora: 80, tipoUsuario: "Colaborador" },
      { nombre: "Sofía", apellidoPaterno: "Mendoza", apellidoMaterno: "Gómez", area: "Desarrollo", puesto: "Diseñador UI", tarifaHora: 100, tipoUsuario: "Colaborador" },
      { nombre: "Lucas", apellidoPaterno: "Vargas", apellidoMaterno: "Marín", area: "Ventas", puesto: "Gerente Ejecutivo", tarifaHora: 200, tipoUsuario: "Gerente" }
    ];

    const processed = rawMockData.map((item, idx) => ({
      id: Date.now() + idx,
      nombre: item.nombre,
      apellidoPaterno: item.apellidoPaterno,
      apellidoMaterno: item.apellidoMaterno,
      area: item.area,
      puesto: item.puesto,
      tarifaHora: item.tarifaHora,
      tipoUsuario: item.tipoUsuario,
      estado: "Activo",
      empresa: tenant.name,
      usuario: generateRandomUser(item.nombre, item.apellidoPaterno),
      password: generateRandomPassword()
    }));

    setBulkUsersPreview(processed);
  };

  const handleAddEmpresa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmpresa.name || !newEmpresa.code) return;
    setEmpresas(prev => [
      ...prev,
      {
        id: String(prev.length + 1),
        code: newEmpresa.code.toUpperCase(),
        name: newEmpresa.name,
        description: newEmpresa.description,
        logoUrl: null,
        tipo: "Empresa Secundaria",
        createdAt: "26 Jun 2026",
        createdBy: user.name || "Administrador General",
        isActive: true,
        updatedAt: "26 Jun 2026, 12:43 PM"
      }
    ]);
    setNewEmpresa({ name: "", description: "", code: "" });
    setShowAddEmpresaModal(false);
  };

  const handleAddArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newArea.name || !newArea.code) return;
    setAreas(prev => [
      ...prev,
      {
        id: String(prev.length + 1),
        code: newArea.code.toUpperCase(),
        name: newArea.name,
        description: newArea.description
      }
    ]);
    setNewArea({ name: "", description: "", code: "" });
    setShowAddAreaModal(false);
  };

  const handleEditEmpresa = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEmpresa || !editingEmpresa.name || !editingEmpresa.code) return;
    setEmpresas(prev => prev.map(emp =>
      emp.id === editingEmpresa.id ? { ...emp, ...editingEmpresa, code: editingEmpresa.code.toUpperCase() } : emp
    ));
    setShowEditEmpresaModal(false);
    showToastMessage("¡Empresa actualizada con éxito!", "success");
  };

  const handleEditArea = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArea || !editingArea.name || !editingArea.code) return;
    setAreas(prev => prev.map(a =>
      a.id === editingArea.id ? { ...a, ...editingArea, code: editingArea.code.toUpperCase() } : a
    ));
    setShowEditAreaModal(false);
    showToastMessage("¡Área actualizada con éxito!", "success");
  };

  const handleEditPuesto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPuesto || !editingPuesto.name || !editingPuesto.code) return;
    setPuestos(prev => prev.map(p =>
      p.id === editingPuesto.id ? { ...p, ...editingPuesto, code: editingPuesto.code.toUpperCase() } : p
    ));
    setShowEditPuestoModal(false);
    showToastMessage("¡Puesto actualizado con éxito!", "success");
  };

  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser || !editingUser.nombre || !editingUser.apellidoPaterno || !editingUser.usuario) {
      showToastMessage("Por favor rellene los campos obligatorios (*)", "error");
      return;
    }
    setUsersList(prev => prev.map(u =>
      u.id === editingUser.id ? {
        ...u,
        ...editingUser,
        name: `${editingUser.nombre} ${editingUser.apellidoPaterno} ${editingUser.apellidoMaterno || ""}`.trim(),
        email: editingUser.usuario || u.email,
        role: editingUser.tipoUsuario || u.role
      } : u
    ));
    setShowEditUserModal(false);
    showToastMessage("¡Usuario actualizado con éxito!", "success");
  };

  const handleEditActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingActivity || !editingActivity.activity || !editingActivity.hours || !editingActivity.date) {
      showToastMessage("Por favor rellene los campos obligatorios (*)", "error");
      return;
    }
    setActividades(prev => prev.map(a =>
      a.id === editingActivity.id ? editingActivity : a
    ));
    setShowEditActivityModal(false);
    showToastMessage("¡Registro de actividad actualizado con éxito!", "success");
  };

  const handleConfirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingActivity) return;
    setActividades(prev => prev.map(a =>
      a.id === rejectingActivity.id ? { ...a, status: "Rechazada", reason: rejectReason } : a
    ));
    setShowRejectModal(false);
    setRejectingActivity(null);
    setRejectReason("");
    showToastMessage("Actividad rechazada con observaciones", "info");
  };


  const handleBrandLogoFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setTempBrandLogoUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveBrandLogo = () => {
    if (selectedBrandId && tempBrandLogoUrl) {
      setEmpresas(prev => prev.map(emp => emp.id === selectedBrandId ? { ...emp, logoUrl: tempBrandLogoUrl } : emp));
    }
    setTempBrandLogoUrl(null);
    setSelectedBrandId(null);
    setShowEditBrandModal(false);
  };

  const handleAddActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newActivity.activity) return;
    const hoursNum = Number(newActivity.hours);
    if (hoursNum > 8) {
      showToastMessage("El registro de actividad no puede ser mayor a 8 horas.", "error");
      return;
    }
    
    const targetUser = (simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global")) && selectedFilterUser
      ? selectedFilterUser
      : user.name;

    // Date validation for collaborators
    const isUserAdmin = simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global");
    if (!isUserAdmin) {
      const selectedDate = newActivity.date;
      const todayDate = new Date();
      const currentYear = todayDate.getFullYear();
      const currentMonth = todayDate.getMonth();

      const [selYear, selMonth] = selectedDate.split("-").map(Number);
      const isCurrentMonth = selYear === currentYear && (selMonth - 1) === currentMonth;

      const isEnabledPastDate = (enabledDatesByUser[targetUser] || []).includes(selectedDate);

      if (!isCurrentMonth && !isEnabledPastDate) {
        showToastMessage("No puedes registrar actividades en meses pasados a menos que el administrador te habilite el día específico.", "error");
        return;
      }
    }

    setActividades(prev => [
      {
        id: prev.length + 1,
        user: targetUser,
        empresa: newActivity.empresa,
        area: newActivity.area,
        activity: newActivity.activity,
        hours: hoursNum,
        date: newActivity.date,
        status: "Pendiente",
        evidence: activityEvidence || "evidencia_cargada.pdf"
      },
      ...prev
    ]);
    setNewActivity({ activity: "", description: "", hours: "8", date: new Date().toISOString().split('T')[0], empresa: "Novaire", area: "Desarrollo" });
    setActivityEvidence(null);
    showToastMessage("¡Actividad registrada con éxito!", "success");
  };

  const handleApproveAll = (userName: string, empresaName: string) => {
    setActividades(prev => prev.map(act =>
      act.user === userName && act.empresa === empresaName && act.status === "Pendiente"
        ? { ...act, status: "Aprobada" }
        : act
    ));
    showToastMessage(`¡Todas las actividades de ${userName} aprobadas con éxito!`, "success");
  };

  const getHeaderContent = (menu: string) => {
    switch (menu) {
      case "Dashboard":
        return null;
      case "Administrar usuarios":
        return {
          title: "Administrar Usuarios",
          description: "Carga individual, masiva y visualización de colaboradores."
        };
      case "Empresa":
        return {
          title: "Catálogo de Empresas",
          description: "Administra las razones sociales y marcas del grupo."
        };
      case "Area":
        return {
          title: "Catálogo de Áreas",
          description: "Estructura organizativa y departamentos operativos."
        };
      case "Puesto":
        return {
          title: "Catálogo de Puestos",
          description: "Definición de roles de trabajo y niveles de cargo."
        };
      case "Actividades":
        return {
          title: "Catálogo de Actividades",
          description: "Definición y administración de las actividades permitidas para el registro de horas."
        };
      case "Personalizar de la marca":
        return {
          title: "Personalizar Marca",
          description: "Configura logotipos corporativos y previsualizaciones gráficas."
        };
      case "Registro de actividades":
        return {
          title: "Registrar Nueva Actividad",
          description: "Ingresa tus horas trabajadas y sube evidencia justificativa."
        };
      case "Aprobación de actividades":
        return {
          title: "Aprobación de Actividades",
          description: "Selecciona una empresa y colaborador para liberar y aprobar horas."
        };
      case "Histórico":
        return {
          title: "Histórico de Actividades",
          description: "Historial completo de actividades aprobadas, rechazadas o liberadas."
        };
      case "Generar factura":
        return {
          title: "Generar Factura",
          description: "Genera una nueva factura para tus consumos y servicios."
        };
      case "Listado de facturas":
        return {
          title: "Listado de Facturas",
          description: "Consulta e imprime el historial de facturas emitidas."
        };
      case "Estado del sistema":
        return {
          title: "Estado del Sistema y Diagnósticos",
          description: "Monitoreo de servidores, base de datos, políticas CORS y logs del sistema en tiempo real."
        };
      default:
        return {
          title: menu,
          description: ""
        };
    }
  };

  const handleReleaseAll = (userName: string, empresaName: string) => {
    setActividades(prev => prev.map(act =>
      act.user === userName && act.empresa === empresaName && act.status === "Aprobada"
        ? { ...act, status: "Liberada" }
        : act
    ));
    showToastMessage(`¡Todas las actividades aprobadas de ${userName} liberadas con éxito!`, "success");
  };

  return (

    <div className="dashboard-container-custom flex-col lg:flex-row">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;700&display=swap');
        
        :root {
          --color-primary: ${brandPrimaryColor};
          --color-primary-hover: ${brandPrimaryColor}e6;
          --color-secondary: ${brandSecondaryColor};
          --font-sans: '${brandTypography}', sans-serif;
        }
        html, body, .dashboard-container-custom, .sidebar-custom, header.lg\\:hidden {
          background-color: ${brandPrimaryColor} !important;
        }
        body, button, input, select, textarea, div, span, p, h1, h2, h3, h4, h5, h6 {
          font-family: '${brandTypography}', sans-serif !important;
        }
      `}</style>
      {/* BARRA SUPERIOR MÓVIL */}
      <header className="lg:hidden bg-primary text-white flex items-center justify-between px-5 py-3 shrink-0 z-40 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-all cursor-pointer"
            title={t("abrirMen")}
          >
            <Menu className="w-6 h-6 text-white" />
          </button>
          <img src={logoFabric} alt="Sisrega Logo" className="h-6 w-auto object-contain" style={{ filter: logoFabric === "/sisrega-logo.png" ? "brightness(0) invert(1)" : "none" }} />
        </div>
        {/* Profile Avatar inside Mobile Top Bar */}
        <div className="relative" onClick={(e) => e.stopPropagation()}>
          <div
            className="w-[34px] h-[34px] rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-xs cursor-pointer hover:scale-105 transition-all shadow-sm border border-white/15 select-none overflow-hidden bg-cover bg-center"
            style={{
              backgroundImage: avatarImg ? `url(${avatarImg})` : "none",
              backgroundColor: avatarImg ? bgColor : "rgba(255, 255, 255, 0.2)",
              backgroundSize: avatarImg ? `${zoom}%` : "auto",
              backgroundPosition: avatarImg ? `${posX}% ${posY}%` : "center"
            }}
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
            }}
          >
            {!avatarImg && user.name.substring(0, 2).toUpperCase()}
          </div>

          {showProfileMenu && (
            <div className="absolute top-[calc(100%+8px)] right-0 w-[190px] bg-white rounded-[16px] shadow-xl border border-slate-100 z-50 flex flex-col py-1.5 overflow-hidden animate-fade-in text-slate-800">
              <button
                type="button"
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium hover:bg-slate-50 hover:text-primary transition-colors text-left"
                onClick={() => {
                  setActiveTab("perfil");
                  setShowSettingsModal(true);
                  setShowProfileMenu(false);
                }}
              >
                <User className="w-4 h-4 text-slate-400" />{t("perfil")}</button>
              <button
                type="button"
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium hover:bg-slate-50 hover:text-primary transition-colors text-left"
                onClick={() => {
                  setActiveTab("config");
                  setShowSettingsModal(true);
                  setShowProfileMenu(false);
                }}
              >
                <Settings className="w-4 h-4 text-slate-400" /> Preferencias
              </button>
              <div className="h-[1px] bg-slate-100 my-1" />
              <button
                type="button"
                className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors text-left"
                onClick={() => router.push("/auth/logout")}
              >
                <LogOut className="w-4 h-4" />{t("cerrarSesin")}</button>
            </div>
          )}
        </div>
      </header>

      {/* DRAWER MÓVIL */}
      {mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex animate-fade-in"
          onClick={() => {
            setMobileMenuOpen(false);
            setSubmenuOpen(false);
            setBillingSubmenuOpen(false);
          }}
        >
          <nav
            className="w-72 max-w-[85vw] h-full bg-primary text-white p-5 flex flex-col gap-1 shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 mb-4 border-b border-white/10">
              <img src={logoFabric} alt="Sisrega Logo" className="h-7 w-auto object-contain" style={{ filter: logoFabric === "/sisrega-logo.png" ? "brightness(0) invert(1)" : "none" }} />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSubmenuOpen(false);
                  setBillingSubmenuOpen(false);
                }}
                className="p-1 rounded-lg text-white hover:bg-white/10 transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col gap-1">
              {getAllowedMenuItems().map((item) => {
                const Icon = item.icon;
                const isActive = activeMenu === item.label || (item.isGroup && item.subOptions.includes(activeMenu));
                const isSubmenuOpen = item.label === "Administrar catálogos" ? submenuOpen : billingSubmenuOpen;

                if (item.isGroup) {
                  return (
                    <div key={item.label} className="flex flex-col gap-0.5">
                      <div
                        className={`nav-item-custom ${isActive ? "active" : ""}`}
                        onClick={() => {
                          if (item.label === "Administrar catálogos") {
                            setSubmenuOpen(!submenuOpen);
                            setBillingSubmenuOpen(false);
                          } else if (item.label === "Facturación") {
                            setBillingSubmenuOpen(!billingSubmenuOpen);
                            setSubmenuOpen(false);
                          }
                        }}
                      >
                        <div className="flex items-center gap-3">
                          <Icon className="w-[18px] h-[18px]" />
                          <span>{item.label}</span>
                        </div>
                        <ChevronDown className={`submenu-arrow w-3.5 h-3.5 transition-transform duration-200 ${isSubmenuOpen ? "rotate-180" : ""}`} />
                      </div>
                      {isSubmenuOpen && (
                        <div className="flex flex-col pl-7 border-l border-white/10 ml-5 mt-1 gap-1 animate-fade-in">
                          {item.subOptions.map((subOpt) => (
                            <div
                              key={subOpt}
                              onClick={() => {
                                setActiveMenu(subOpt);
                                setMobileMenuOpen(false);
                                setSubmenuOpen(false);
                                setBillingSubmenuOpen(false);
                              }}
                              className={`submenu-item-custom cursor-pointer ${activeMenu === subOpt ? "active" : ""}`}
                            >
                              {subOpt}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div
                    key={item.label}
                    className={`nav-item-custom ${isActive ? "active" : ""}`}
                    onClick={() => {
                      setActiveMenu(item.label);
                      setMobileMenuOpen(false);
                      setSubmenuOpen(false);
                      setBillingSubmenuOpen(false);
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="w-[18px] h-[18px]" />
                      <span>{item.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </nav>
        </div>
      )}

      {/* MENÚ LATERAL (ESCRITORIO) */}
      <aside className="sidebar-custom">
        <div className="flex flex-col h-full w-full overflow-hidden">
          <div className="sidebar-header flex items-center justify-center min-h-[60px] border-b border-white/10 pb-1 mb-1">
            <img src={logoFabric} alt="Sisrega Logo" className="sidebar-logo max-h-[30px] object-contain transition-opacity duration-200" style={{ filter: logoFabric === "/sisrega-logo.png" ? "brightness(0) invert(1)" : "none" }} />
            <img src={logoFabric2} alt="Sisrega Mini" className="sidebar-mini-logo max-h-[35px] object-contain" style={{ filter: logoFabric2 === "/sisrega-mini.png" ? "brightness(0) invert(1)" : "none" }} />
          </div>

          <nav className="mt-4 flex flex-col gap-1 flex-1 overflow-y-auto no-scrollbar">
            {getAllowedMenuItems().map((item) => {
              const Icon = item.icon;
              const isActive = activeMenu === item.label || (item.isGroup && item.subOptions.includes(activeMenu));
              const isSubmenuOpen = item.label === "Administrar catálogos" ? submenuOpen : billingSubmenuOpen;

              if (item.isGroup) {
                return (
                  <div key={item.label} className="flex flex-col gap-0.5">
                    <div
                      className={`nav-item-custom ${isActive ? "active" : ""}`}
                      onClick={() => {
                        if (item.label === "Administrar catálogos") {
                          setSubmenuOpen(!submenuOpen);
                          setBillingSubmenuOpen(false);
                        } else if (item.label === "Facturación") {
                          setBillingSubmenuOpen(!billingSubmenuOpen);
                          setSubmenuOpen(false);
                        }
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-[18px] h-[18px]" />
                        <span>{item.label}</span>
                      </div>
                      <ChevronDown className={`submenu-arrow w-3.5 h-3.5 transition-transform duration-200 ${isSubmenuOpen ? "rotate-180" : ""}`} />
                    </div>
                    {isSubmenuOpen && (
                      <div className="submenu-custom">
                        {item.subOptions.map((subOpt) => (
                          <div
                            key={subOpt}
                            onClick={() => {
                              setActiveMenu(subOpt);
                              setSubmenuOpen(false);
                              setBillingSubmenuOpen(false);
                            }}
                            className={`submenu-item-custom cursor-pointer ${activeMenu === subOpt ? "active" : ""}`}
                          >
                            {subOpt}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <div
                  key={item.label}
                  className={`nav-item-custom ${isActive ? "active" : ""}`}
                  onClick={() => {
                    setActiveMenu(item.label);
                    setSubmenuOpen(false);
                    setBillingSubmenuOpen(false);
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px]" />
                    <span>{item.label}</span>
                  </div>
                </div>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="main-content-custom rounded-none lg:rounded-l-[30px] p-4 md:p-8 lg:p-10">
        {/* BARRA SUPERIOR */}
        <div className="flex justify-between items-center flex-wrap md:flex-nowrap gap-3 shrink-0">
          {activeMenu === "Dashboard" ? (
            <div className="flex items-start md:items-center gap-3 pl-3 md:pl-0">
              <img src={brandLogo || "/EMPRESA1.png"} alt="LogosEmpresa" className="welcome-logo-custom" />
              <Heading level={5} weight="semibold" uppercase={false} className="text-slate-800 font-bold">
                Bienvenido de nuevo, {user.name}
              </Heading>
            </div>
          ) : (() => {
            const content = getHeaderContent(activeMenu);
            if (!content) return null;
            return (
              <div className="flex flex-col gap-0.5">
                <Heading level={4} weight="bold" className="text-slate-800 text-[18px]">
                  {content.title}
                </Heading>
                <Text variant="muted" className="text-[11px] text-slate-500 font-medium">
                  {content.description}
                </Text>
              </div>
            );
          })()}
          <div className="flex items-center justify-end w-full md:w-auto gap-2 mt-2 md:mt-0">
            {activeMenu === "Dashboard" && (
              <div className="relative">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowDatePicker(!showDatePicker)}
                  className="rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-1.5 hover:bg-slate-100 transition-all"
                >
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  {startDate && endDate ? `${startDate} al ${endDate}` : "Seleccionar fechas"}
                </Button>

                {showDatePicker && (
                  <div className="absolute right-0 top-full mt-2 bg-white border border-slate-100 rounded-xl p-4 shadow-lg z-50 flex flex-col gap-3 min-w-[280px] max-w-[85vw]">
                    <div className="flex justify-between items-center pb-1.5 border-b border-slate-50">
                      <span className="text-xs font-bold text-slate-700">{t("rangoDeFechas")}</span>
                      <button type="button" onClick={() => setShowDatePicker(false)} className="text-slate-400 hover:text-slate-600 text-sm font-bold">&times;</button>
                    </div>
                    <div className="flex gap-2">
                      <div className="flex flex-col gap-1 flex-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">{t("inicio")}</label>
                        <input
                          type="date"
                          value={startDate}
                          onChange={(e) => setStartDate(e.target.value)}
                          className="border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 outline-none focus:border-primary"
                        />
                      </div>
                      <div className="flex flex-col gap-1 flex-1">
                        <label className="text-[10px] font-bold text-slate-500 uppercase">{t("fin")}</label>
                        <input
                          type="date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                          className="border border-slate-200 rounded-lg p-1.5 text-xs text-slate-800 outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => setShowDatePicker(false)}
                      className="w-full bg-primary hover:bg-primary/95 text-white text-[11px] py-1.5 rounded-lg font-bold mt-1"
                    >{t("aplicarRango")}</Button>
                  </div>
                )}
              </div>
            )}

            {/* Notification bell */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <Button
                variant="outline"
                size="icon"
                className="rounded-full bg-slate-50 border border-slate-200 w-[38px] h-[38px] relative"
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  setShowProfileMenu(false);
                }}
              >
                <Bell className="w-4 h-4 text-slate-700" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white font-bold text-[10px] w-[18px] h-[18px] rounded-full flex items-center justify-center border-2 border-slate-50 animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Button>

              {showNotifications && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-[320px] max-w-[85vw] md:max-w-none bg-white rounded-[18px] shadow-2xl border border-slate-100 z-50 flex flex-col overflow-hidden animate-fade-in">
                  <div className="flex justify-between items-center p-3.5 border-b border-slate-100 text-xs font-semibold text-slate-800">
                    <span>{t("notificaciones")}</span>
                    <button className="text-primary hover:underline text-[11px]" onClick={handleMarkAllRead}>{t("marcarTodoLedo")}</button>
                  </div>
                  <div className="max-h-[280px] overflow-y-auto no-scrollbar">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs flex flex-col items-center gap-2">
                        <BellOff className="w-5 h-5 text-slate-300" />
                        <span>{t("noTienesNotificaciones")}</span>
                      </div>
                    ) : (
                      notifications.map(n => {
                        const Icon = n.icon;
                        return (
                          <div
                            key={n.id}
                            className={`flex gap-3 p-3 border-b border-slate-50 cursor-pointer hover:bg-slate-50 transition-colors ${n.unread ? "bg-blue-50/40" : ""}`}
                            onClick={(e) => handleNotificationClick(n.id, e)}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs shrink-0 ${n.unread ? "bg-blue-100 text-primary" : "bg-slate-100 text-slate-400"}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div className="flex flex-col gap-0.5">
                              <span className={`text-[12px] text-slate-800 ${n.unread ? "font-bold" : "font-semibold"}`}>{n.title}</span>
                              <span className="text-[11px] text-slate-500 leading-normal">{n.desc}</span>
                              <span className="text-[10px] text-slate-400 mt-1">{n.time}</span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <div className="relative hidden lg:block" onClick={(e) => e.stopPropagation()}>
              <div
                className="w-[38px] h-[38px] rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm cursor-pointer hover:scale-105 transition-all shadow-sm border border-slate-100 select-none overflow-hidden bg-cover bg-center"
                style={{
                  backgroundImage: avatarImg ? `url(${avatarImg})` : "none",
                  backgroundColor: avatarImg ? bgColor : brandPrimaryColor,
                  backgroundSize: avatarImg ? `${zoom}%` : "auto",
                  backgroundPosition: avatarImg ? `${posX}% ${posY}%` : "center"
                }}
                onClick={() => {
                  setShowProfileMenu(!showProfileMenu);
                  setShowNotifications(false);
                }}
              >
                {!avatarImg && user.name.substring(0, 2).toUpperCase()}
              </div>

              {showProfileMenu && (
                <div className="absolute top-[calc(100%+8px)] right-0 w-[190px] bg-white rounded-[16px] shadow-xl border border-slate-100 z-50 flex flex-col py-1.5 overflow-hidden animate-fade-in">
                  <button
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors text-left"
                    onClick={() => {
                      setActiveTab("perfil");
                      setShowSettingsModal(true);
                      setShowProfileMenu(false);
                    }}
                  >
                    <User className="w-4 h-4 text-slate-400" />{t("perfil")}</button>
                  <button
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-primary transition-colors text-left"
                    onClick={() => {
                      setActiveTab("config");
                      setShowSettingsModal(true);
                      setShowProfileMenu(false);
                    }}
                  >
                    <Settings className="w-4 h-4 text-slate-400" /> Preferencias
                  </button>
                  <div className="h-[1px] bg-slate-100 my-1" />
                  <button
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs font-medium text-red-500 hover:bg-red-50 transition-colors text-left"
                    onClick={() => router.push("/auth/logout")}
                  >
                    <LogOut className="w-4 h-4" />{t("cerrarSesin")}</button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* CONTENIDOS DINÁMICOS POR PANTALLA */}

        {activeMenu === "Dashboard" && (
          <div className="flex flex-col gap-6 animate-fade-in">
            {/* FILA 1: Tarjetas de KPI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-100 rounded-[16px] p-5 flex flex-col gap-3 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center text-[16px] bg-blue-50 text-primary">
                    <Timer className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-bold text-slate-500">{t("horasRegistradas")}</span>
                </div>
                <div className="text-[26px] font-bold text-slate-800">
                  {simulatedRole === "Colaborador" ? userTotalHours : (simulatedRole === "Gerente" ? gerenteTotalHours : "14,582")}{" "}
                  <span className="text-base font-normal text-slate-500">h</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <span className="text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded"><ArrowUp className="w-3 h-3 inline mr-0.5" /> +8.2%</span>{" "}{t("esteMes")}</div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[16px] p-5 flex flex-col gap-3 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center text-[16px] bg-green-50 text-green-500">
                    <CheckCircle className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-bold text-slate-500">{t("horasAprobadas")}</span>
                </div>
                <div className="text-[26px] font-bold text-slate-800">
                  {simulatedRole === "Colaborador" ? userApprovedHours : (simulatedRole === "Gerente" ? gerenteApprovedHours : "12,984")}{" "}
                  <span className="text-base font-normal text-slate-500">h</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <span className="text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded"><ArrowUp className="w-3 h-3 inline mr-0.5" /> +12%</span> vs Nov
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[16px] p-5 flex flex-col gap-3 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center text-[16px] bg-blue-50 text-primary">
                    <Unlock className="w-4 h-4" />
                  </span>
                  <span className="text-[13px] font-bold text-slate-500">{t("horasLiberadas")}</span>
                </div>
                <div className="text-[26px] font-bold text-slate-800">
                  {simulatedRole === "Colaborador" ? userReleasedHours : (simulatedRole === "Gerente" ? gerenteReleasedHours : "11,400")}{" "}
                  <span className="text-base font-normal text-slate-500">h</span>
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  <span className="text-slate-600 font-semibold bg-slate-100 px-1.5 py-0.5 rounded"><Minus className="w-3 h-3 inline mr-0.5" />{t("estable")}</span>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[16px] p-5 flex flex-col gap-3 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                <div className="flex items-center gap-2.5">
                  <span className="w-9 h-9 rounded-lg flex items-center justify-center text-[16px] bg-amber-50 text-amber-500">
                    {simulatedRole === "Colaborador" ? <Clock className="w-4 h-4" /> : <DollarSign className="w-4 h-4" />}
                  </span>
                  <span className="text-[13px] font-bold text-slate-500">
                    {simulatedRole === "Colaborador" ? "Horas Pendientes" : t("facturacin")}
                  </span>
                </div>
                <div className="text-[26px] font-bold text-slate-800">
                  {simulatedRole === "Colaborador" ? `${userPendingHours} h` : (simulatedRole === "Gerente" ? "$245,000" : "$845,000")}
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
                  {simulatedRole === "Colaborador" ? (
                    <span className="text-amber-600 font-semibold bg-amber-50 px-1.5 py-0.5 rounded">Falta revisión</span>
                  ) : (
                    <span className="text-green-600 font-semibold bg-green-50 px-1.5 py-0.5 rounded"><ArrowUp className="w-3 h-3 inline mr-0.5" /> +15.4%</span>
                  )}{simulatedRole === "Colaborador" ? "" : t("proyectado")}
                </div>
              </div>
            </div>

            {/* SECCIÓN PRINCIPAL DE INFORMACIÓN Y MÁSCARAS DE GRÁFICOS D3 */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              {/* Columna Izquierda: Grid de 4 Gráficos D3.js (2x2) */}
              <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* 1. Horas registradas por mes (D3 Bar Chart) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px]">{t("horasRegistradasPorMes")}</Heading>
                      <Text variant="muted" className="text-slate-500 text-[11px]">Últimos 3 meses</Text>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded bg-primary inline-block"></span>
                      <span className="text-[10px] text-slate-500 font-medium">{t("registrado")}</span>
                    </div>
                  </div>

                  <div className="w-full flex justify-center items-center h-[200px]">
                    <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                      {/* Gridlines */}
                      {[400, 800, 1200, 1600].map((val) => {
                        const yVal = 170 - (val / 1600) * 140;
                        return (
                          <g key={val}>
                            <line x1={40} y1={yVal} x2={480} y2={yVal} stroke="#F1F5F9" strokeWidth="1" />
                            <text x={30} y={yVal + 3} fill="#94A3B8" fontSize="10" textAnchor="end" className="font-medium">
                              {val}
                            </text>
                          </g>
                        );
                      })}
                      <line x1={40} y1={170} x2={480} y2={170} stroke="#E2E8F0" strokeWidth="2" />

                      {[
                        { month: "Oct", hours: 1250, pct: "+10% vs Sep", isPos: true, color: "#60A5FA", x: 80 },
                        { month: "Nov", hours: 980, pct: "-21% vs Oct", isPos: false, color: "#93C5FD", x: 220 },
                        { month: "Dic", hours: 1430, pct: "+12% vs Nov", isPos: true, color: "#1E3A8A", x: 360 }
                      ].map((d) => {
                        const barY = 170 - (d.hours / 1600) * 140;
                        const barH = 170 - barY;
                        const barW = 60;

                        return (
                          <g key={d.month} className="group cursor-pointer">
                            <defs>
                              <linearGradient id={`grad-${d.month}`} x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor={d.color} stopOpacity="1" />
                                <stop offset="100%" stopColor={d.color} stopOpacity="0.75" />
                              </linearGradient>
                            </defs>
                            <rect
                              x={d.x}
                              y={barY}
                              width={barW}
                              height={barH}
                              fill={`url(#grad-${d.month})`}
                              rx="6"
                              ry="6"
                              className="transition-all duration-300 hover:brightness-105"
                            />
                            <rect
                              x={d.x - 4}
                              y={barY - 4}
                              width={barW + 8}
                              height={barH + 4}
                              fill="transparent"
                              stroke={d.color}
                              strokeWidth="1.5"
                              strokeDasharray="4 2"
                              rx="8"
                              ry="8"
                              className="opacity-0 group-hover:opacity-40 transition-opacity duration-200"
                            />
                            <text x={d.x + barW / 2} y={barY - 8} fill="#334155" fontSize="11" fontWeight="bold" textAnchor="middle">
                              {d.hours} h
                            </text>
                            <text x={d.x + barW / 2} y={188} fill="#64748B" fontSize="11" fontWeight="600" textAnchor="middle">
                              {d.month}
                            </text>
                            <foreignObject x={d.x - 50} y={barY - 80} width="160" height="72" className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 overflow-visible">
                              <div className="bg-slate-900 text-white p-2.5 rounded-xl text-[10px] shadow-lg border border-slate-800 relative">
                                <div className="font-bold">{t("horasRegistradas")}</div>
                                <div className="text-[12px] font-bold text-slate-100">{d.hours} h</div>
                                <div className={`mt-0.5 font-medium ${d.isPos ? 'text-green-400' : 'text-red-400'}`}>{d.pct}</div>
                                <div className="absolute top-[100%] left-[50%] translate-x-[-50%] border-t-[5px] border-t-slate-900 border-x-[5px] border-x-transparent w-0 h-0"></div>
                              </div>
                            </foreignObject>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>

                {/* 2. Tendencia de registros semanal (D3 Line/Area Chart) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-5">
                  <div className="flex justify-between items-center">
                    <div>
                      <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px]">{t("tendenciaSemanal")}</Heading>
                      <Text variant="muted" className="text-slate-500 text-[11px]">{t("actividadDeLosLtimos")}</Text>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
                      <span className="text-[10px] text-slate-500 font-medium">{t("horasda")}</span>
                    </div>
                  </div>

                  <div className="w-full flex justify-center items-center h-[200px]">
                    <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                      {(() => {
                        const weeklyData = [
                          { day: "Lun", hours: 180 },
                          { day: "Mar", hours: 240 },
                          { day: "Mié", hours: 310 },
                          { day: "Jue", hours: 280 },
                          { day: "Vie", hours: 350 },
                          { day: "Sáb", hours: 90 },
                          { day: "Dom", hours: 40 }
                        ];

                        const getX = (index: number) => 40 + (index / 6) * 420;
                        const getY = (hours: number) => 160 - (hours / 400) * 140;

                        let linePathPoints = "";
                        let areaPathPoints = `M ${getX(0)} 160`;

                        weeklyData.forEach((d, i) => {
                          const px = getX(i);
                          const py = getY(d.hours);
                          if (i === 0) {
                            linePathPoints += `M ${px} ${py}`;
                          } else {
                            const prevX = getX(i - 1);
                            const prevY = getY(weeklyData[i - 1].hours);
                            const cpX1 = prevX + 35;
                            const cpY1 = prevY;
                            const cpX2 = px - 35;
                            const cpY2 = py;
                            linePathPoints += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${px} ${py}`;
                          }
                          areaPathPoints += ` L ${px} ${py}`;
                        });
                        areaPathPoints += ` L ${getX(weeklyData.length - 1)} 160 Z`;

                        return (
                          <>
                            {/* Gridlines */}
                            {[100, 200, 300, 400].map((val) => {
                              const yVal = getY(val);
                              return (
                                <g key={val}>
                                  <line x1={40} y1={yVal} x2={480} y2={yVal} stroke="#F8FAFC" strokeWidth="1" />
                                  <text x={30} y={yVal + 3} fill="#94A3B8" fontSize="9" textAnchor="end" className="font-medium">
                                    {val} h
                                  </text>
                                </g>
                              );
                            })}
                            <line x1={40} y1={160} x2={480} y2={160} stroke="#E2E8F0" strokeWidth="1.5" />

                            <defs>
                              <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.25" />
                                <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.0" />
                              </linearGradient>
                            </defs>
                            <path d={areaPathPoints} fill="url(#areaGrad)" />
                            <path d={linePathPoints} fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />

                            {/* Coordinate handles */}
                            {weeklyData.map((d, i) => {
                              const px = getX(i);
                              const py = getY(d.hours);
                              return (
                                <g key={d.day} className="group/dot cursor-pointer">
                                  <circle cx={px} cy={py} r="4.5" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="2.5" className="transition-all duration-200 group-hover/dot:r-6" />
                                  <circle cx={px} cy={py} r="12" fill="transparent" />
                                  <text x={px} y={180} fill="#64748B" fontSize="10" fontWeight="600" textAnchor="middle">{d.day}</text>
                                  <foreignObject x={px - 60} y={py - 54} width="120" height="50" className="pointer-events-none opacity-0 group-hover/dot:opacity-100 transition-opacity duration-200 z-50 overflow-visible">
                                    <div className="bg-slate-900 text-white p-2 rounded-xl text-[9px] shadow-lg border border-slate-800 text-center relative">
                                      <div className="font-bold">{d.day} (Horas)</div>
                                      <div className="font-bold text-blue-400 text-[11px]">{d.hours} h</div>
                                      <div className="absolute top-[100%] left-[50%] translate-x-[-50%] border-t-[4px] border-t-slate-900 border-x-[4px] border-x-transparent w-0 h-0"></div>
                                    </div>
                                  </foreignObject>
                                </g>
                              );
                            })}
                          </>
                        );
                      })()}
                    </svg>
                  </div>
                </div>

                {/* 3. Distribución de horas por proyecto (D3 Donut Chart) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-4">
                  <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px] flex items-center gap-2">
                    <FolderGit className="w-4 h-4 text-primary" />{t("distribucinDeHorasPor")}</Heading>

                  <div className="flex flex-col sm:flex-row items-center justify-around gap-6 h-full min-h-[160px]">
                    <div className="relative w-[140px] h-[140px] flex-shrink-0">
                      <svg width="140" height="140" viewBox="0 0 140 140" className="overflow-visible">
                        <g transform="translate(70, 70)">
                          {(() => {
                            const donutData = [
                              { label: "Proyecto A", value: 45, color: "#1E3A8A" },
                              { label: "Proyecto B", value: 30, color: "#3B82F6" },
                              { label: "Proyecto C", value: 15, color: "#60A5FA" },
                              { label: "Otros", value: 10, color: "#E2E8F0" }
                            ];
                            const pieGen = d3.pie<{ label: string, value: number, color: string }>().value(d => d.value).sort(null);
                            const arcs = pieGen(donutData);
                            const arcGen = d3.arc<d3.PieArcDatum<{ label: string, value: number, color: string }>>()
                              .innerRadius(40)
                              .outerRadius(58)
                              .cornerRadius(3)
                              .padAngle(0.03);

                            const arcHoverGen = d3.arc<d3.PieArcDatum<{ label: string, value: number, color: string }>>()
                              .innerRadius(36)
                              .outerRadius(63)
                              .cornerRadius(3)
                              .padAngle(0.03);

                            return arcs.map((arc, index) => {
                              const isHovered = hoveredSlice === index;
                              const pathData = isHovered ? arcHoverGen(arc) : arcGen(arc);

                              return (
                                <path
                                  key={index}
                                  d={pathData || ""}
                                  fill={arc.data.color}
                                  className="transition-all duration-200 cursor-pointer hover:brightness-105"
                                  onMouseEnter={() => setHoveredSlice(index)}
                                  onMouseLeave={() => setHoveredSlice(null)}
                                />
                              );
                            });
                          })()}
                        </g>
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                        {hoveredSlice !== null ? (
                          <>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase">
                              {[
                                { label: "Proyecto A", value: 45 },
                                { label: "Proyecto B", value: 30 },
                                { label: "Proyecto C", value: 15 },
                                { label: "Otros", value: 10 }
                              ][hoveredSlice].label}
                            </span>
                            <span className="text-base font-extrabold text-slate-800">
                              {[
                                { label: "Proyecto A", value: 45 },
                                { label: "Proyecto B", value: 30 },
                                { label: "Proyecto C", value: 15 },
                                { label: "Otros", value: 10 }
                              ][hoveredSlice].value}%
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="text-[9px] text-slate-400 font-semibold uppercase tracking-wider">{t("total")}</span>
                            <span className="text-base font-extrabold text-slate-800">100%</span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5 w-full max-w-[150px]">
                      {[
                        { label: "Proyecto A", value: 45, color: "#1E3A8A" },
                        { label: "Proyecto B", value: 30, color: "#3B82F6" },
                        { label: "Proyecto C", value: 15, color: "#60A5FA" },
                        { label: "Otros", value: 10, color: "#CBD5E1" }
                      ].map((item, idx) => (
                        <div
                          key={item.label}
                          className={`flex items-center justify-between p-1.5 rounded-lg transition-all duration-200 cursor-pointer ${hoveredSlice === idx ? 'bg-slate-50 scale-[1.02]' : 'opacity-90'}`}
                          onMouseEnter={() => setHoveredSlice(idx)}
                          onMouseLeave={() => setHoveredSlice(null)}
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }}></span>
                            <span className="text-[10px] font-semibold text-slate-600">{item.label}</span>
                          </div>
                          <span className="text-[10px] font-bold text-slate-800">{item.value}%</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. Horas por área (D3-Scaled Horizontal Progress Bars) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-4">
                  <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-primary" />{t("horasPorRea")}</Heading>

                  <div className="flex flex-col gap-4 justify-center h-full">
                    {(() => {
                      const areaData = [
                        { name: "Desarrollo", hours: 6200, color: "#10B981" },
                        { name: "Administración", hours: 2400, color: "#F59E0B" },
                        { name: "Ventas", hours: 1800, color: "#1E3A8A" }
                      ];
                      const maxHours = d3.max(areaData, d => d.hours) || 10000;
                      const scaleLinear = d3.scaleLinear().domain([0, maxHours]).range([0, 100]);

                      return areaData.map((d) => {
                        const percentage = scaleLinear(d.hours);
                        return (
                          <div key={d.name} className="group cursor-pointer">
                            <div className="flex justify-between items-center text-xs font-semibold text-slate-700 mb-1">
                              <span className="text-slate-600 group-hover:text-slate-900 transition-colors text-[11px]">{d.name}</span>
                              <span className="text-slate-800 font-bold bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100 group-hover:bg-slate-100 transition-colors text-[11px]">
                                {d.hours} h
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden relative">
                              <div
                                className="h-full rounded-full transition-all duration-500 ease-out"
                                style={{
                                  width: `${percentage}%`,
                                  backgroundColor: d.color,
                                  boxShadow: `0 1px 2px ${d.color}33`
                                }}
                              ></div>
                            </div>
                          </div>
                        );
                      });
                    })()}
                  </div>
                </div>
              </div>

              {/* Columna Derecha: Panel Ejecutivo (Resumen rápido + Estado de registros) */}
              <div className="bg-white border border-slate-100 rounded-[20px] p-5 flex flex-col gap-5 self-start xl:sticky xl:top-6 shadow-sm">
                <div className="flex flex-col gap-2">
                  <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px]">{t("resumenRpido")}</Heading>
                  <div className="grid grid-cols-3 gap-2 text-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                    {simulatedRole === "Colaborador" ? (
                      <>
                        <div className="overflow-hidden">
                          <span className="block text-[11px] font-bold text-slate-800 truncate">Novaire</span>
                          <span className="text-[10px] text-slate-400">{t("empresa")}</span>
                        </div>
                        <div className="overflow-hidden">
                          <span className="block text-[11px] font-bold text-slate-800 truncate">Colaborador</span>
                          <span className="text-[10px] text-slate-400">Puesto</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-800">{userTotalHours}h</span>
                          <span className="text-[10px] text-slate-400">Registrado</span>
                        </div>
                      </>
                    ) : simulatedRole === "Gerente" ? (
                      <>
                        <div className="overflow-hidden">
                          <span className="block text-[11px] font-bold text-slate-800 truncate">{tenant.name}</span>
                          <span className="text-[10px] text-slate-400">{t("empresa")}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-800">1</span>
                          <span className="text-[10px] text-slate-400">{t("gerentes")}</span>
                        </div>
                        <div>
                          <span className="block text-[11px] font-bold text-slate-800">{usersList.filter(u => u.empresa === tenant.name).length}</span>
                          <span className="text-[10px] text-slate-400">{t("usuarios")}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div>
                          <span className="block text-lg font-bold text-slate-800">{empresas.length}</span>
                          <span className="text-[10px] text-slate-400">{t("empresas")}</span>
                        </div>
                        <div>
                          <span className="block text-lg font-bold text-slate-800">34</span>
                          <span className="text-[10px] text-slate-400">{t("gerentes")}</span>
                        </div>
                        <div>
                          <span className="block text-lg font-bold text-slate-800">{usersList.length}</span>
                          <span className="text-[10px] text-slate-400">{t("usuarios")}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="h-[1px] bg-slate-100" />

                <div className="flex flex-col gap-2">
                  <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px]">{t("estadoDeRegistros")}</Heading>
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between items-center bg-slate-50 p-2 px-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span>
                        <span className="text-xs font-semibold text-slate-700">{t("pendientes")}</span>
                      </div>
                      <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full">
                        {actividades.filter(a => (simulatedRole === "Colaborador" ? a.user === user.name : (simulatedRole === "Gerente" ? a.empresa === tenant.name : true)) && a.status === "Pendiente").length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 px-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                        <span className="text-xs font-semibold text-slate-700">{t("aprobados")}</span>
                      </div>
                      <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        {actividades.filter(a => (simulatedRole === "Colaborador" ? a.user === user.name : (simulatedRole === "Gerente" ? a.empresa === tenant.name : true)) && a.status === "Aprobada").length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 px-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-primary"></span>
                        <span className="text-xs font-semibold text-slate-700">{t("liberados")}</span>
                      </div>
                      <span className="text-xs font-bold text-primary bg-blue-50 px-2 py-0.5 rounded-full">
                        {actividades.filter(a => (simulatedRole === "Colaborador" ? a.user === user.name : (simulatedRole === "Gerente" ? a.empresa === tenant.name : true)) && a.status === "Liberada").length}
                      </span>
                    </div>
                    <div className="flex justify-between items-center bg-slate-50 p-2 px-3 rounded-lg border border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                        <span className="text-xs font-semibold text-slate-700">{t("rechazados")}</span>
                      </div>
                      <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-full">
                        {actividades.filter(a => (simulatedRole === "Colaborador" ? a.user === user.name : (simulatedRole === "Gerente" ? a.empresa === tenant.name : true)) && a.status === "Rechazada").length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FILA 4: Actividad reciente + Próximos vencimientos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-4">
                <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px] flex items-center gap-2">
                  <History className="w-4 h-4 text-primary" /> Últimos movimientos
                </Heading>
                <div className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-xs">JP</div>
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-700"><strong>Juan Pérez</strong>{t("registr8Horas")}</span>
                      <span className="text-[10px] text-slate-400">{t("hace10Min")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold text-xs">ML</div>
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-700"><strong>{t("maraLpez")}</strong>{t("aprob12Registros")}</span>
                      <span className="text-[10px] text-slate-400">{t("hace25Min")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">CR</div>
                    <div className="flex flex-col">
                      <span className="text-xs text-slate-700"><strong>{t("carlosRuiz")}</strong>{t("liberHoras")}</span>
                      <span className="text-[10px] text-slate-400">{t("hace40Min")}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[20px] p-6 flex flex-col gap-4">
                <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[14px] flex items-center gap-2 text-red-500">
                  <CalendarDays className="w-4 h-4 text-red-500" />{t("prximosVencimientos")}</Heading>
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-3 border border-slate-100 p-2 px-3 rounded-xl bg-slate-50/50">
                    <div className="flex flex-col items-center bg-white border border-slate-200 rounded-lg p-1.5 w-10 shrink-0 shadow-sm">
                      <span className="text-[8px] font-bold text-slate-400">DIC</span>
                      <span className="text-xs font-bold text-slate-800">25</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{t("corteDeHojasDe")}</span>
                      <span className="text-[10px] text-slate-400">{t("cierreDeRegistrosDe")}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 border border-slate-100 p-2 px-3 rounded-xl bg-slate-50/50">
                    <div className="flex flex-col items-center bg-white border border-amber-200 rounded-lg p-1.5 w-10 shrink-0 shadow-sm">
                      <span className="text-[8px] font-bold text-amber-500">DIC</span>
                      <span className="text-xs font-bold text-amber-500">28</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{t("lmiteDeAprobaciones")}</span>
                      <span className="text-[10px] text-slate-400">{t("gerentesDebenValidarReportes")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* PANTALLA: Administrar usuarios */}
        {activeMenu === "Administrar usuarios" && (() => {
          const totalUsers = usersList.length;
          const adminCount = usersList.filter(u => u.role.toLowerCase() === "administrador" || u.role.toLowerCase() === "admin").length;
          const gerenteCount = usersList.filter(u => u.role.toLowerCase() === "gerente").length;
          const colaboradorCount = usersList.filter(u => u.role.toLowerCase() === "colaborador" || u.role.toLowerCase() === "supervisor").length;

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 border-b border-slate-100 pb-4">
                {/* Search Bar */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder={t("buscarUsuariosPorNombre")}
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-primary bg-slate-50/50 focus:bg-white transition-all"
                  />
                </div>
                {/* Action Buttons */}
                <div className="flex gap-2 justify-end">
                  <Button variant="outline" size="sm" onClick={() => setShowBulkUserModal(true)} className="rounded-xl flex items-center gap-1.5">
                    <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Carga Masiva (CSV)
                  </Button>
                  <Button variant="default" size="sm" onClick={openAddUserModal} className="rounded-xl bg-primary hover:bg-primary/95 flex items-center gap-1.5">
                    <Plus className="w-4 h-4" />{t("agregarUsuario")}</Button>
                </div>
              </div>

              {/* KPI Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Total Users */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-blue-50 text-primary">
                      <Users className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{t("totalUsuarios")}</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{totalUsers}</div>
                </div>

                {/* Admins */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-red-50 text-red-600">
                      <Sliders className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{t("administradores")}</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{adminCount}</div>
                </div>

                {/* Managers */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-amber-50 text-amber-500">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{t("gerentes")}</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{gerenteCount}</div>
                </div>

                {/* Users / Collaborators */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-green-50 text-green-600">
                      <User className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">{t("usuariosColab")}</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{colaboradorCount}</div>
                </div>
              </div>

              {/* List of Users */}
              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("correoElectrnico")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("rolpuesto")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("creadoPor")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {usersList
                      .filter((usr) =>
                        usr.name.toLowerCase().includes(userSearch.toLowerCase()) ||
                        usr.email.toLowerCase().includes(userSearch.toLowerCase()) ||
                        usr.role.toLowerCase().includes(userSearch.toLowerCase())
                      )
                      .map((usr) => (
                        <tr key={usr.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                          <td className="p-4.5 font-semibold text-slate-800 flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-100 to-blue-200/60 text-primary font-bold flex items-center justify-center text-[10px] shadow-2xs group-hover:from-primary group-hover:to-primary/90 group-hover:text-white transition-all duration-300">
                              {usr.name.substring(0, 2).toUpperCase()}
                            </div>
                            {usr.name}
                          </td>
                          <td className="p-4.5 text-slate-600 font-medium">{usr.email}</td>
                          <td className="p-4.5">
                            <span className="px-3 py-1 rounded-full text-[10.5px] font-bold bg-gradient-to-r from-blue-50 to-blue-100/60 text-primary border border-blue-100/60 shadow-2xs">
                              {usr.role}
                            </span>
                          </td>
                          <td className="p-4.5 text-slate-500 font-medium">{usr.creator}</td>
                          <td className="p-4.5 text-right flex justify-end gap-1.5 items-center">
                            <button
                              onClick={() => {
                                setEditingUser({
                                  ...usr,
                                  nombre: usr.nombre || usr.name.split(" ")[0] || "",
                                  apellidoPaterno: usr.apellidoPaterno || usr.name.split(" ")[1] || "",
                                  apellidoMaterno: usr.apellidoMaterno || usr.name.split(" ")[2] || "",
                                  usuario: usr.email,
                                  tipoUsuario: usr.role,
                                  tarifaHora: usr.tarifaHora || 100,
                                  estado: usr.estado || "Activo",
                                  area: usr.area || areas[0]?.name || "Desarrollo",
                                  puesto: usr.puesto || puestos[0]?.name || "Desarrollador Junior",
                                  password: usr.password || "123456"
                                });
                                setShowEditUserModal(true);
                              }}
                              className="text-slate-400 hover:text-primary hover:scale-110 transition-all p-1"
                              title={t("editarUsuario")}
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setUsersList(prev => prev.filter(u => u.id !== usr.id))}
                              className="text-slate-400 hover:text-red-500 hover:scale-110 transition-all p-1"
                              title={t("eliminarUsuario")}
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Empresa */}
        {activeMenu === "Empresa" && (() => {
          const filteredEmpresas = empresas.filter(emp =>
            emp.name.toLowerCase().includes(empresaSearch.toLowerCase()) ||
            emp.code.toLowerCase().includes(empresaSearch.toLowerCase())
          );
          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-slate-100 pb-4 gap-3">
                <Button variant="default" size="sm" onClick={() => setShowAddEmpresaModal(true)} className="rounded-xl bg-primary hover:bg-primary/95 flex items-center gap-1.5 shrink-0">
                  <Plus className="w-4 h-4" />{t("agregarEmpresa")}</Button>

                <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
                  {/* Search Input */}
                  <div className="relative w-full sm:w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder={t("buscarEmpresaPorNombre")}
                      value={empresaSearch}
                      onChange={(e) => setEmpresaSearch(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-primary bg-slate-50/50 focus:bg-white transition-all"
                    />
                  </div>

                  {/* View Mode Toggle Buttons */}
                  <div className="flex items-center border border-slate-200 rounded-xl p-0.5 bg-slate-100/50 shrink-0">
                    <button
                      type="button"
                      onClick={() => setEmpresaViewMode("grid")}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${empresaViewMode === "grid" ? "bg-white shadow-sm text-primary font-semibold" : "text-slate-500 hover:text-slate-800"}`}
                      title={t("verEnCuadrcula")}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setEmpresaViewMode("list")}
                      className={`p-1.5 rounded-lg transition-all cursor-pointer ${empresaViewMode === "list" ? "bg-white shadow-sm text-primary font-semibold" : "text-slate-500 hover:text-slate-800"}`}
                      title={t("verEnLista")}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {empresaViewMode === "list" ? (
                <div className="flex flex-col gap-4">
                  {filteredEmpresas.length === 0 ? (
                    <div className="bg-white border border-slate-100 rounded-[20px] p-10 text-center text-slate-400 font-medium">{t("noSeEncontraronEmpresas")}</div>
                  ) : (
                    filteredEmpresas.map((emp) => {
                      const companyType = emp.tipo || "Empresa Secundaria";
                      const companyCreatedAt = emp.createdAt || "26 Jun 2026";
                      const companyCreatedBy = emp.createdBy || "Administrador General";
                      const companyIsActive = emp.isActive !== undefined ? emp.isActive : true;
                      const companyUpdatedAt = emp.updatedAt || "26 Jun 2026, 12:43 PM";

                      return (
                        <div key={emp.id} className="bg-white border border-slate-100 rounded-[20px] p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-6 shadow-sm hover:shadow-md hover:translate-y-[-2px] transition-all duration-200 group">
                          {/* Column 1: Logo and Main Info */}
                          <div className="flex items-center gap-5 flex-1 min-w-0">
                            {/* Logo */}
                            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 shrink-0 overflow-hidden shadow-inner bg-white">
                              {emp.logoUrl ? (
                                <img src={emp.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl text-primary font-bold text-2xl flex items-center justify-center">
                                  {emp.name.substring(0, 2).toUpperCase()}
                                </div>
                              )}
                            </div>

                            {/* Details: Code, Name, Description, Type Pill */}
                            <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                              <span className="text-[9px] font-bold uppercase tracking-wider text-primary bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10 w-fit">
                                CÓDIGO: {emp.code}
                              </span>
                              <Heading level={4} weight="bold" className="text-slate-800 text-base leading-tight truncate">{emp.name}</Heading>
                              <Text variant="muted" className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{emp.description || "Sin descripción registrada."}</Text>
                              <span className="text-[9.5px] font-bold text-primary bg-primary/5 px-2 py-0.5 rounded-md border border-primary/10 w-fit flex items-center gap-1.5 mt-0.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary" /> {companyType}
                              </span>
                            </div>
                          </div>

                          {/* Column 2: Audit Logs (Tipo, Fecha de creación, Creada por) */}
                          <div className="flex flex-col gap-2.5 min-w-[210px] justify-center pl-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 shrink-0">
                            <div className="flex items-center gap-3">
                              <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                                <FileSpreadsheet className="w-3.5 h-3.5" />
                              </span>
                              <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{t("tipo")}</span>
                                <span className="text-[11.5px] font-semibold text-slate-700">{companyType}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                                <Calendar className="w-3.5 h-3.5" />
                              </span>
                              <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{t("fechaDeCreacin")}</span>
                                <span className="text-[11.5px] font-semibold text-slate-700">{companyCreatedAt}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400">
                                <User className="w-3.5 h-3.5" />
                              </span>
                              <div className="flex flex-col">
                                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">{t("creadaPor")}</span>
                                <span className="text-[11.5px] font-semibold text-slate-700">{companyCreatedBy}</span>
                              </div>
                            </div>
                          </div>

                          {/* Column 3: Status & Last Update */}
                          <div className="flex flex-col gap-2 min-w-[190px] justify-center pl-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 shrink-0">
                            <div className="flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${companyIsActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                              <span className={`text-[10px] font-bold uppercase tracking-wider ${companyIsActive ? "text-emerald-600" : "text-slate-500"}`}>
                                {companyIsActive ? "• Activa" : "• Inactiva"}
                              </span>
                            </div>
                            <div className="flex flex-col mt-0.5">
                              <span className="text-[9.5px] font-medium text-slate-400">Última actualización</span>
                              <span className="text-xs font-semibold text-slate-700">{companyUpdatedAt}</span>
                            </div>
                          </div>

                          {/* Column 4: Action Buttons */}
                          <div className="flex items-center gap-2.5 justify-end pl-0 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100 pt-4 lg:pt-0 shrink-0">
                            <button
                              onClick={() => {
                                setEditingEmpresa({
                                  id: emp.id,
                                  name: emp.name,
                                  code: emp.code,
                                  description: emp.description || "",
                                  logoUrl: emp.logoUrl,
                                  tipo: companyType,
                                  createdAt: companyCreatedAt,
                                  createdBy: companyCreatedBy,
                                  isActive: companyIsActive,
                                  updatedAt: companyUpdatedAt
                                });
                                setShowEditEmpresaModal(true);
                              }}
                              className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/80 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-3xs cursor-pointer"
                              title={t("editarEmpresa1")}
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setEmpresas(prev => prev.filter(e => e.id !== emp.id))}
                              className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50/80 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all shadow-3xs cursor-pointer"
                              title={t("eliminarEmpresa")}
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {filteredEmpresas.length === 0 ? (
                    <div className="col-span-full bg-slate-50 border border-dashed border-slate-200 rounded-[20px] p-10 text-center text-slate-400 font-medium">{t("noSeEncontraronEmpresas")}</div>
                  ) : (
                    filteredEmpresas.map((emp) => {
                      const companyType = emp.tipo || "Empresa Secundaria";
                      const companyCreatedAt = emp.createdAt || "26 Jun 2026";
                      const companyCreatedBy = emp.createdBy || "Administrador General";
                      const companyIsActive = emp.isActive !== undefined ? emp.isActive : true;
                      const companyUpdatedAt = emp.updatedAt || "26 Jun 2026, 12:43 PM";

                      return (
                        <div key={emp.id} className="bg-white border border-slate-100 rounded-[24px] p-5 flex flex-row gap-5 items-stretch shadow-sm hover:shadow-md hover:translate-y-[-2px] transition-all group">
                          {/* Large Logo on the left */}
                          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 shrink-0 shadow-inner bg-white">
                            {emp.logoUrl ? (
                              <img src={emp.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl text-primary font-bold text-2xl flex items-center justify-center">
                                {emp.name.substring(0, 2).toUpperCase()}
                              </div>
                            )}
                          </div>

                          {/* Details and data on the right */}
                          <div className="flex flex-col justify-between flex-1 min-w-0">
                            <div className="flex flex-col gap-2">
                              {/* Top metadata: Code and Status */}
                              <div className="flex justify-between items-center gap-2">
                                <span className="text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200/50">
                                  CÓDIGO: {emp.code}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <span className={`w-1.5 h-1.5 rounded-full ${companyIsActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"}`} />
                                  <span className={`text-[8.5px] font-bold uppercase tracking-wider ${companyIsActive ? "text-emerald-600" : "text-slate-500"}`}>
                                    {companyIsActive ? "Activa" : "Inactiva"}
                                  </span>
                                </div>
                              </div>

                              {/* Name and Description */}
                              <div>
                                <Heading level={5} weight="bold" className="text-slate-800 text-sm sm:text-base truncate leading-tight">{emp.name}</Heading>
                                <Text variant="muted" className="text-[11px] sm:text-xs text-slate-500 leading-relaxed line-clamp-2 mt-0.5">{emp.description || "Sin descripción registrada."}</Text>
                              </div>

                              {/* Additional Metadata Grid */}
                              <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2 pt-2 border-t border-slate-50 bg-slate-50/50 p-2 rounded-xl text-[10px]">
                                <div className="flex items-center gap-1.5 text-slate-600 truncate">
                                  <FileSpreadsheet className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span className="truncate" title={companyType}>{companyType}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-slate-600 truncate">
                                  <Calendar className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span>{companyCreatedAt}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-slate-600 col-span-2 truncate">
                                  <User className="w-3 h-3 text-slate-400 shrink-0" />
                                  <span className="truncate">Por: {companyCreatedBy}</span>
                                </div>
                              </div>

                              {/* Update stamp */}
                              <div className="text-[9px] text-slate-400 font-medium mt-1">
                                Act: {companyUpdatedAt}
                              </div>
                            </div>

                            <div className="flex justify-end gap-1.5 items-center border-t border-slate-50 mt-3 pt-2">
                              <button
                                onClick={() => {
                                  setEditingEmpresa({
                                    id: emp.id,
                                    name: emp.name,
                                    code: emp.code,
                                    description: emp.description || "",
                                    logoUrl: emp.logoUrl,
                                    tipo: companyType,
                                    createdAt: companyCreatedAt,
                                    createdBy: companyCreatedBy,
                                    isActive: companyIsActive,
                                    updatedAt: companyUpdatedAt
                                  });
                                  setShowEditEmpresaModal(true);
                                }}
                                className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-primary transition-all shadow-3xs cursor-pointer"
                                title={t("editarEmpresa1")}
                              >
                                <Edit className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => setEmpresas(prev => prev.filter(e => e.id !== emp.id))}
                                className="w-8 h-8 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center text-slate-400 hover:text-red-500 transition-all shadow-3xs cursor-pointer"
                                title={t("eliminarEmpresa")}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>
          );
        })()}

        {/* PANTALLA: Area */}
        {activeMenu === "Area" && (() => {
          const filteredAreas = areas.filter(a => {
            const query = areaSearch.toLowerCase();
            return a.name.toLowerCase().includes(query) || a.code.toLowerCase().includes(query);
          });

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <Button variant="default" size="sm" onClick={() => setShowAddAreaModal(true)} className="rounded-xl bg-primary hover:bg-primary/95 flex items-center gap-1.5 shrink-0">
                  <Plus className="w-4 h-4" />{t("agregarRea")}</Button>
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={t("buscarReaPorNombre")}
                    value={areaSearch}
                    onChange={(e) => setAreaSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-white outline-none focus:border-primary transition-all shadow-xs"
                  />
                  {areaSearch && (
                    <button
                      onClick={() => setAreaSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      title={t("limpiarBsqueda")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("cdigo")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("descripcin")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredAreas.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-10 text-center text-slate-400 font-medium bg-slate-50/20">{t("noSeEncontraronReas")}</td>
                      </tr>
                    ) : (
                      filteredAreas.map((a) => (
                        <tr key={a.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                          <td className="p-4.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-slate-100 to-slate-200/60 text-slate-700 px-3 py-1 rounded-lg border border-slate-200/40 shadow-2xs group-hover:from-primary/5 group-hover:to-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                              {a.code}
                            </span>
                          </td>
                          <td className="p-4.5 font-semibold text-slate-800">{a.name}</td>
                          <td className="p-4.5 text-slate-500 max-w-xs truncate font-medium group-hover:text-slate-900 transition-colors">{a.description || "Sin descripción registrada."}</td>
                          <td className="p-4.5 text-right flex justify-end gap-1 items-center">
                            <button
                              onClick={() => {
                                setEditingArea({
                                  id: a.id,
                                  name: a.name,
                                  code: a.code,
                                  description: a.description || ""
                                });
                                setShowEditAreaModal(true);
                              }}
                              className="text-slate-400 hover:text-primary hover:scale-110 transition-all p-1"
                              title={t("editarRea1")}
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setAreas(prev => prev.filter(ar => ar.id !== a.id))}
                              className="text-slate-400 hover:text-red-500 hover:scale-110 transition-all p-1"
                              title={t("eliminarRea")}
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Puesto */}
        {activeMenu === "Puesto" && (() => {
          const filteredPuestos = puestos.filter(p => {
            const query = puestoSearch.toLowerCase();
            return p.name.toLowerCase().includes(query) || p.code.toLowerCase().includes(query);
          });

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <Button variant="default" size="sm" onClick={() => setShowAddPuestoModal(true)} className="rounded-xl bg-primary hover:bg-primary/95 flex items-center gap-1.5 shrink-0">
                  <Plus className="w-4 h-4" />{t("agregarPuesto")}</Button>
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={t("buscarPuestoPorNombre")}
                    value={puestoSearch}
                    onChange={(e) => setPuestoSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-white outline-none focus:border-primary transition-all shadow-xs"
                  />
                  {puestoSearch && (
                    <button
                      onClick={() => setPuestoSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      title={t("limpiarBsqueda")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("cdigo")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("descripcin")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredPuestos.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="p-10 text-center text-slate-400 font-medium bg-slate-50/20">{t("noSeEncontraronPuestos")}</td>
                      </tr>
                    ) : (
                      filteredPuestos.map((p) => (
                        <tr key={p.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                          <td className="p-4.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-slate-100 to-slate-200/60 text-slate-700 px-3 py-1 rounded-lg border border-slate-200/40 shadow-2xs group-hover:from-primary/5 group-hover:to-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                              {p.code}
                            </span>
                          </td>
                          <td className="p-4.5 font-semibold text-slate-800">{p.name}</td>
                          <td className="p-4.5 text-slate-500 max-w-xs truncate font-medium group-hover:text-slate-900 transition-colors">{p.description || "Sin descripción de puesto."}</td>
                          <td className="p-4.5 text-right flex justify-end gap-1 items-center">
                            <button
                              onClick={() => {
                                setEditingPuesto({
                                  id: p.id,
                                  name: p.name,
                                  code: p.code,
                                  description: p.description || ""
                                });
                                setShowEditPuestoModal(true);
                              }}
                              className="text-slate-400 hover:text-primary hover:scale-110 transition-all p-1"
                              title={t("editarPuesto1")}
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => setPuestos(prev => prev.filter(ps => ps.id !== p.id))}
                              className="text-slate-400 hover:text-red-500 hover:scale-110 transition-all p-1"
                              title={t("eliminarPuesto")}
                            >
                              <Trash2 className="w-4.5 h-4.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Actividades (Catálogo de actividades) */}
        {activeMenu === "Actividades" && (() => {
          const filteredCatalogActivities = catalogActividades.filter(act => {
            const query = activityCatalogSearch.toLowerCase();
            return act.name.toLowerCase().includes(query) || act.code.toLowerCase().includes(query);
          });

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-slate-100 pb-4">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => {
                    setAddCatalogActivityStep(1);
                    setSelectedCatalogActivityArea("");
                    setShowAreaDropdown(false);
                    // Generar código autoincremental AC-0001, AC-0002, etc.
                    const nextNum = catalogActividades.length + 1;
                    const paddedNum = String(nextNum).padStart(4, "0");
                    setNewCatalogActivity({
                      name: "",
                      description: "",
                      code: `AC-${paddedNum}`
                    });
                    setShowAddCatalogActivityModal(true);
                  }}
                  className="rounded-xl bg-primary hover:bg-primary/95 flex items-center gap-1.5 shrink-0"
                >
                  <Plus className="w-4 h-4" />{t("agregarActividad")}</Button>
                <div className="relative w-full md:w-72">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder={t("buscarActividadPorNombre")}
                    value={activityCatalogSearch}
                    onChange={(e) => setActivityCatalogSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-white outline-none focus:border-primary transition-all shadow-xs"
                  />
                  {activityCatalogSearch && (
                    <button
                      onClick={() => setActivityCatalogSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      title={t("limpiarBsqueda")}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("cdigo")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Área de Control</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("descripcinDeActividades")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredCatalogActivities.length === 0 ? (
                      <tr>
                        <td colSpan={3} className="p-10 text-center text-slate-400 font-medium bg-slate-50/20">
                          <div className="flex flex-col items-center justify-center gap-2">
                            <List className="w-8 h-8 text-slate-300 animate-pulse" />
                            <span>{t("noSeEncontraronActividades")}</span>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      filteredCatalogActivities.map((act) => (
                        <tr key={act.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                          <td className="p-4.5">
                            <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-slate-100 to-slate-200/60 text-slate-700 px-3 py-1 rounded-lg border border-slate-200/40 shadow-2xs group-hover:from-primary/5 group-hover:to-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                              {act.code}
                            </span>
                          </td>
                          <td className="p-4.5">
                            {act.area ? (
                              <button
                                onClick={() => {
                                  setSelectedAreaForActivities(act.area);
                                  setShowAreaActivitiesModal(true);
                                }}
                                className="inline-flex items-center gap-1.5 text-[10.5px] font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-primary/10"
                                title={`Ver todas las actividades de ${act.area}`}
                              >
                                <Sparkles className="w-3 h-3 text-primary group-hover:text-white transition-colors" />
                                {act.area}
                              </button>
                            ) : (
                              <span className="text-slate-400 font-medium italic">{t("sinAsignar")}</span>
                            )}
                          </td>
                          <td className="p-4.5 text-slate-600 max-w-sm truncate group-hover:text-slate-900 transition-colors font-medium">
                            {act.description || "Sin descripción registrada."}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Personalizar de la marca */}
        {activeMenu === "Personalizar de la marca" && (() => {
          const activeCompany = empresas.find(e => e.id === "1") || empresas[0];

          return (
            <div className="flex flex-col gap-6 animate-fade-in pb-10">



              {/* Card 1: MARCA ACTUAL */}
              <div className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm flex flex-col gap-4">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("marcaActual")}</span>

                <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
                  <div className="flex items-center gap-5 flex-1 min-w-0">
                    {/* Logo container */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center p-3 shrink-0 overflow-hidden shadow-inner bg-white">
                      {logoFabric ? (
                        <img src={logoFabric} alt="Logo" className="max-w-full max-h-full object-contain" />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 rounded-xl text-primary font-bold text-2xl flex items-center justify-center">
                          {activeCompany.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Brand Details */}
                    <div className="flex flex-col gap-1.5 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <Heading level={3} weight="bold" className="text-slate-800 text-lg sm:text-xl truncate leading-none">SISREGA</Heading>
                      </div>
                      <Text variant="muted" className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl truncate">{activeCompany.description || "Empresa principal de servicios tecnológicos"}</Text>

                      <div className="flex flex-wrap items-center gap-y-2 gap-x-5 mt-2 pt-2 border-t border-slate-50 text-[10.5px]">
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <Calendar className="w-3.5 h-3.5 text-slate-400" />
                          <span>Última actualización: <strong>{t("15Mayo20241030")}</strong></span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                          <User className="w-3.5 h-3.5 text-slate-400" />
                          <span>{t("actualizadoPor")}<strong>{t("administradorGeneral")}</strong></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CONFIGURACIÓN DE MARCA Header */}
              <div className="flex flex-col gap-0.5 mt-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("configuracinDeMarca")}</span>
              </div>

              {/* Grid 3 Columns */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Column 1: LOGOTIPOS */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("logotipos")}</span>
                    <span className="text-[10px] text-slate-400 leading-normal">{t("administraLosLogotiposDe")}</span>
                  </div>

                  {/* 1. logoFabric (Principal) */}
                  <div className="flex flex-col gap-2 p-3 bg-slate-50/50 border border-slate-100 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">logoFabric</span>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg border border-slate-200 bg-white flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-2xs">
                        {tempLogoFabric ? (
                          <img src={tempLogoFabric} alt="logoFabric" className="max-w-full max-h-full object-contain" />
                        ) : (
                          <span className="text-[9px] text-slate-400 font-bold">N/A</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 flex-1">
                        <label className="bg-primary/10 hover:bg-primary/20 text-primary px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-center cursor-pointer flex items-center justify-center gap-1 transition-all w-fit shadow-2xs">
                          <Upload className="w-3.5 h-3.5" />{t("cargarLogo")}<input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  if (event.target?.result) {
                                    setTempLogoFabric(event.target.result as string);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>

                  {/* 2. LogoFabric2 (Colapsado) */}
                  <div className="flex flex-col gap-2 p-3 bg-slate-50/50 border border-slate-100 rounded-xl">
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">LogoFabric2</span>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg border border-slate-200 bg-white flex items-center justify-center p-1.5 shrink-0 overflow-hidden shadow-2xs">
                        {tempLogoFabric2 ? (
                          <img src={tempLogoFabric2} alt="LogoFabric2" className="max-w-full max-h-full object-contain" />
                        ) : (
                          <span className="text-[9px] text-slate-400 font-bold">N/A</span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 flex-1">
                        <label className="bg-primary/10 hover:bg-primary/20 text-primary px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-center cursor-pointer flex items-center justify-center gap-1 transition-all w-fit shadow-2xs">
                          <Upload className="w-3.5 h-3.5" />{t("cargarLogo")}<input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onload = (event) => {
                                  if (event.target?.result) {
                                    setTempLogoFabric2(event.target.result as string);
                                  }
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 2: COLORES PRINCIPALES */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("coloresPrincipales")}</span>
                    <span className="text-[10px] text-slate-400 leading-normal">{t("defineLaPaletaDe")}</span>
                  </div>

                  {/* Colors inputs */}
                  <div className="flex flex-col gap-3">
                    {/* Primary Color */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-semibold text-slate-500">{t("colorPrimario")}</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-2 bg-white">
                        <input
                          type="color"
                          value={tempBrandPrimaryColor}
                          onChange={(e) => setTempBrandPrimaryColor(e.target.value)}
                          className="w-8 h-8 rounded-lg border-0 cursor-pointer overflow-hidden p-0"
                        />
                        <input
                          type="text"
                          value={tempBrandPrimaryColor.toUpperCase()}
                          onChange={(e) => setTempBrandPrimaryColor(e.target.value)}
                          className="flex-1 text-xs text-slate-700 outline-none uppercase font-semibold"
                        />
                      </div>
                    </div>

                    {/* Secondary Color */}
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-semibold text-slate-500">{t("colorSecundario")}</label>
                      <div className="flex items-center gap-2 border border-slate-200 rounded-xl p-2 bg-white">
                        <input
                          type="color"
                          value={tempBrandSecondaryColor}
                          onChange={(e) => setTempBrandSecondaryColor(e.target.value)}
                          className="w-8 h-8 rounded-lg border-0 cursor-pointer overflow-hidden p-0"
                        />
                        <input
                          type="text"
                          value={tempBrandSecondaryColor.toUpperCase()}
                          onChange={(e) => setTempBrandSecondaryColor(e.target.value)}
                          className="flex-1 text-xs text-slate-700 outline-none uppercase font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Neutral Colors */}
                  <div className="flex flex-col gap-2 border-t border-slate-50 pt-3">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{t("coloresNeutros")}</label>
                    <div className="grid grid-cols-4 gap-2 text-center text-[9px] font-semibold text-slate-500">
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-lg bg-[#0F172A] border border-slate-100 shadow-2xs" />
                        <span>#0F172A</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-lg bg-[#64748B] border border-slate-100 shadow-2xs" />
                        <span>#64748B</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-lg bg-[#E2E8F0] border border-slate-100 shadow-2xs" />
                        <span>#E2E8F0</span>
                      </div>
                      <div className="flex flex-col items-center gap-1">
                        <div className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-slate-200 shadow-2xs" />
                        <span>#FFFFFF</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Column 3: TIPOGRAFÍA */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("tipografa")}</span>
                    <span className="text-[10px] text-slate-400 leading-normal">{t("seleccionaLaTipografaPrincipal")}</span>
                  </div>

                  {/* Font Select */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-semibold text-slate-500">{t("fuentePrincipal")}</label>
                    <div className="relative">
                      <select
                        value={tempBrandTypography}
                        onChange={(e) => setTempBrandTypography(e.target.value)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary appearance-none font-semibold"
                      >
                        <option value="Inter">Inter</option>
                        <option value="Roboto">Roboto</option>
                        <option value="Outfit">Outfit</option>
                        <option value="Poppins">Poppins</option>
                        <option value="Montserrat">Montserrat</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Typography Preview box */}
                  <div className="flex flex-col gap-1.5 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("vistaPrevia")}</span>
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 flex flex-col gap-1.5 shadow-inner bg-white min-h-[90px]">
                      <span className="text-base font-bold text-slate-800 leading-none" style={{ fontFamily: tempBrandTypography }}>{t("ttuloPrincipal")}</span>
                      <span className="text-xs font-medium text-slate-500 leading-none" style={{ fontFamily: tempBrandTypography }}>{t("subttuloSecundario")}</span>
                      <span className="text-[10.5px] text-slate-400 leading-normal mt-0.5" style={{ fontFamily: tempBrandTypography }}>{t("textoDeEjemploPara")}</span>
                    </div>
                  </div>
                </div>

              </div>

              {/* Bottom Card: VISTA PREVIA DE APLICACIONES */}
              <div className="bg-white border border-slate-100 rounded-[24px] p-6 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-6">
                <div className="flex flex-col gap-1 max-w-sm shrink-0">
                  <span className="text-xs font-bold text-primary uppercase tracking-wider">{t("vistaPreviaDeAplicaciones")}</span>
                  <span className="text-[11px] text-slate-400 leading-relaxed font-medium">{t("asSeVerTu")}</span>
                </div>

                {/* Navbar/Header Simulator */}
                <div className="flex-1 bg-slate-50 border border-slate-200/60 rounded-xl overflow-hidden shadow-2xs flex flex-row items-center min-h-[56px] select-none">
                  {/* Simulated sidebar header block */}
                  <div
                    className="h-full px-5 py-4 flex items-center justify-center border-r border-white/10 shrink-0 text-white font-bold text-xs select-none"
                    style={{ backgroundColor: tempBrandPrimaryColor }}
                  >
                    {tempLogoFabric ? (
                      <img src={tempLogoFabric} alt="Logo Simulator" className="h-6 w-auto object-contain" style={{ filter: tempLogoFabric === "/sisrega-logo.png" ? "brightness(0) invert(1)" : "none" }} />
                    ) : (
                      <span>SISREGA</span>
                    )}
                  </div>
                  {/* Simulated main header block */}
                  <div className="flex-1 bg-white px-4 py-3 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Menu className="w-4.5 h-4.5 text-slate-400 cursor-default" />
                      <span className="text-xs font-bold text-slate-700">Dashboard</span>
                    </div>

                    <div className="flex items-center gap-4">
                      {/* Search Bar Simulator */}
                      <div className="relative w-44 hidden sm:block">
                        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                        <div className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-[10px] text-slate-400 bg-slate-50">{t("buscar")}</div>
                      </div>
                      {/* Notification Bell Simulator */}
                      <div className="relative text-slate-400">
                        <Bell className="w-4 h-4" />
                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full text-[6px] font-bold text-white flex items-center justify-center">
                          3
                        </span>
                      </div>
                      {/* User initials block */}
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                        style={{ backgroundColor: tempBrandPrimaryColor }}
                      >
                        AG
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Action Bar: Guardar Cambios */}
              <div className="flex justify-end gap-3 bg-white border border-slate-100 rounded-[24px] p-4 shadow-sm">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setTempLogoFabric(logoFabric);
                    setTempLogoFabric2(logoFabric2);
                    setTempBrandLogo(brandLogo);
                    setTempBrandPrimaryColor(brandPrimaryColor);
                    setTempBrandSecondaryColor(brandSecondaryColor);
                    setTempBrandTypography(brandTypography);
                    showToastMessage("Configuración revertida", "success");
                  }}
                  className="rounded-xl px-5 cursor-pointer text-xs font-bold"
                >{t("cancelar")}</Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => {
                    // Apply changes globally
                    setLogoFabric(tempLogoFabric);
                    setLogoFabric2(tempLogoFabric2);
                    setBrandLogo(tempBrandLogo);
                    setBrandPrimaryColor(tempBrandPrimaryColor);
                    setBrandSecondaryColor(tempBrandSecondaryColor);
                    setBrandTypography(tempBrandTypography);

                    // Also update LogosEmpresa in the empresas list for the active company
                    setEmpresas(prev => prev.map(emp =>
                      emp.id === "1" ? { ...emp, logoUrl: tempBrandLogo } : emp
                    ));

                    showToastMessage("¡Configuración de marca guardada con éxito!", "success");
                  }}
                  className="rounded-xl bg-primary hover:bg-primary/95 text-white px-6 cursor-pointer text-xs font-bold shadow-md"
                >{t("guardarCambios")}</Button>
              </div>

            </div>
          );
        })()}

        {/* PANTALLA: Registro de actividades */}
        {activeMenu === "Registro de actividades" && (() => {
          const targetUser = (simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global")) && selectedFilterUser
            ? selectedFilterUser
            : user.name;

          return (
            <div className="flex flex-col gap-6 animate-fade-in pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-7 gap-6 items-start">
                {/* Formulario (4 columnas de ancho en LG) */}
                <div className="lg:col-span-4 lg:sticky lg:top-4 z-10 flex flex-col gap-4">
                  {/* Filtro de Colaborador para Super Admin y Admin */}
                  {(simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global")) && (
                    <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[24px] p-6 shadow-md flex flex-col gap-3">
                      <div className="border-b border-slate-100 pb-3">
                        <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-1.5">
                          <Sliders className="w-4 h-4 text-primary" />Filtro de Visualización
                        </Heading>
                        <span className="text-[10px] text-slate-400 mt-1 block">Selecciona una empresa y persona para ver su calendario e historial</span>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Empresa</label>
                          <select
                            value={selectedFilterEmpresa}
                            onChange={(e) => {
                              setSelectedFilterEmpresa(e.target.value);
                              if (!e.target.value) {
                                setSelectedFilterUser("");
                                setIsEnablingPastDateMode(false);
                              } else {
                                // Auto select first user of this company
                                const companyUsers = usersList.filter(u => u.empresa === e.target.value);
                                setSelectedFilterUser(companyUsers[0]?.name || "");
                              }
                            }}
                            className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary"
                          >
                            <option value="">Todas las empresas</option>
                            {empresas.map(emp => (
                              <option key={emp.id} value={emp.name}>{emp.name}</option>
                            ))}
                          </select>
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Colaborador</label>
                          <select
                            value={selectedFilterUser}
                            disabled={!selectedFilterEmpresa}
                            onChange={(e) => {
                              setSelectedFilterUser(e.target.value);
                              if (!e.target.value) {
                                setIsEnablingPastDateMode(false);
                              }
                            }}
                            className={`border border-slate-200 rounded-lg p-2.5 text-xs outline-none focus:border-primary transition-all ${
                              !selectedFilterEmpresa
                                ? "bg-slate-50 text-slate-400 cursor-not-allowed"
                                : "bg-white text-slate-800 cursor-pointer"
                            }`}
                          >
                            <option value="">Seleccionar colaborador</option>
                            {usersList
                              .filter(u => !selectedFilterEmpresa || u.empresa === selectedFilterEmpresa)
                              .map(u => (
                                <option key={u.id} value={u.name}>{u.name}</option>
                              ))}
                          </select>
                        </div>
                      </div>
                      <div className="flex justify-between items-center border-t border-slate-100 pt-3 mt-1">
                        <span className="text-[10px] text-slate-400 font-medium">Habilitar fecha vencida:</span>
                        <button
                          type="button"
                          disabled={!selectedFilterUser}
                          onClick={() => {
                            const newMode = !isEnablingPastDateMode;
                            setIsEnablingPastDateMode(newMode);
                            if (newMode) {
                              showToastMessage("Modo habilitar fecha vencida activo. Haz clic en un día del calendario para habilitarlo.", "info");
                            } else {
                              showToastMessage("Modo habilitar fecha vencida desactivado.", "info");
                            }
                          }}
                          className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 border ${
                            !selectedFilterUser
                              ? "bg-slate-50 border-slate-200 text-slate-400 cursor-not-allowed"
                              : isEnablingPastDateMode
                                ? "bg-amber-500 hover:bg-amber-600 border-amber-500 text-white shadow-sm font-extrabold cursor-pointer"
                                : "bg-white border-slate-200 text-slate-700 hover:bg-slate-50 font-bold cursor-pointer"
                          }`}
                        >
                          <Unlock className="w-3.5 h-3.5" />
                          {isEnablingPastDateMode ? "Desactivar" : "Habilitar"}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[24px] p-6 shadow-md flex flex-col gap-4">
                  <div className="border-b border-slate-100 pb-3">
                    <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-1.5">
                      <span className="p-1.5 bg-primary/10 rounded-lg text-primary">
                        <Timer className="w-4 h-4" />
                      </span>{t("registrarActividad")}</Heading>
                    <span className="text-[10px] text-slate-400 mt-1 block">{t("introduceLosDetallesDel")}</span>
                  </div>

                  <form onSubmit={handleAddActivity} className="flex flex-col gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">{t("ttuloDeActividadTarea")}</label>
                      <input
                        type="text"
                        required
                        placeholder={t("ejRediseoDelDashboard")}
                        value={newActivity.activity}
                        onChange={(e) => setNewActivity(prev => ({ ...prev, activity: e.target.value }))}
                        className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">{t("horasInvertidas")}</label>
                        <input
                          type="number"
                          required
                          min="1"
                          max="8"
                          value={newActivity.hours}
                          onChange={(e) => setNewActivity(prev => ({ ...prev, hours: e.target.value }))}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">{t("fechaDeRealizacin")}</label>
                        <input
                          type="date"
                          required
                          value={newActivity.date}
                          onChange={(e) => setNewActivity(prev => ({ ...prev, date: e.target.value }))}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">{t("empresaProyecto")}</label>
                        <select
                          value={newActivity.empresa}
                          onChange={(e) => setNewActivity(prev => ({ ...prev, empresa: e.target.value }))}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
                        >
                          {empresas.map(emp => (
                            <option key={emp.id} value={emp.name}>{emp.name}</option>
                          ))}
                        </select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">Área Organizacional</label>
                        <select
                          value={newActivity.area}
                          onChange={(e) => setNewActivity(prev => ({ ...prev, area: e.target.value }))}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary transition-colors focus:ring-1 focus:ring-primary/20"
                        >
                          {areas.map(a => (
                            <option key={a.id} value={a.name}>{a.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">Subir Evidencia (PDF, Imagen, ZIP)</label>
                      {!activityEvidence ? (
                        <div className="border-2 border-dashed border-slate-200 hover:border-primary/40 rounded-xl p-5 flex flex-col items-center justify-center gap-2 hover:bg-primary/5 transition-all cursor-pointer relative bg-slate-50/50">
                          <Upload className="w-6 h-6 text-slate-400" />
                          <span className="text-[11px] font-semibold text-slate-700">{t("arrastraArchivosAquO")}</span>
                          <span className="text-[9px] text-slate-400">{t("tamaoMximoDeArchivo")}</span>
                          <input
                            type="file"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) setActivityEvidence(f.name);
                            }}
                            className="absolute inset-0 opacity-0 cursor-pointer"
                          />
                        </div>
                      ) : (
                        <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 p-2 py-1.5 rounded-lg text-emerald-800 text-[11px] font-medium mt-1">
                          <span className="flex items-center gap-1.5 truncate">
                            <Check className="w-3.5 h-3.5 text-emerald-600" /> {activityEvidence}
                          </span>
                          <button type="button" onClick={() => setActivityEvidence(null)} className="text-emerald-700 hover:text-emerald-900 font-bold">&times;</button>
                        </div>
                      )}
                    </div>

                    <Button type="submit" variant="default" className="w-full bg-primary hover:bg-primary/95 text-xs font-bold p-3 rounded-xl mt-2 flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg transition-all">
                      <Plus className="w-4.5 h-4.5" />{t("registrarActividad")}</Button>
                  </form>
                </div>
              </div>

              {/* Historial / Últimos registros (3 columnas de ancho en LG) */}
              <div className="lg:col-span-3 flex flex-col gap-6">
                {/* Calendario Mensual de Registros */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[24px] p-6 shadow-md max-w-md mx-auto w-full relative z-20 overflow-visible">
                  <div className="border-b border-slate-100 pb-3 mb-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div>
                      <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-1.5">
                        <span className="p-1.5 bg-primary/10 rounded-lg text-primary">
                          <Calendar className="w-4 h-4" />
                        </span>{t("calendarioDeRegistros")}</Heading>
                      <span className="text-[10px] text-slate-400 mt-1 block">{t("estadoMensualDeTus")}</span>
                    </div>
                    {/* Legend */}
                    <div className="flex gap-2 text-[9px] font-bold shrink-0">
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>{t("pend")}</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>{t("aprob")}</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>{t("lib")}</span>
                      <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>{t("rech")}</span>
                    </div>
                  </div>

                  {(() => {
                    const today = new Date();
                    const currentYear = calendarYear;
                    const currentMonth = calendarMonth; // 0-indexed
                    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

                    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
                    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // 0 (Sun) - 6 (Sat)

                    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
                    const blanks = Array.from({ length: firstDayIndex }, (_, i) => i);

                    // Filter current user's activities
                    const userActivities = actividades.filter(act => act.user === targetUser);

                    const handlePrevMonth = (e: React.MouseEvent) => {
                      e.preventDefault();
                      let nextMonth = calendarMonth - 1;
                      let nextYear = calendarYear;
                      if (nextMonth < 0) {
                        nextMonth = 11;
                        nextYear -= 1;
                      }

                      // Check permission for collaborators
                      const isUserAdmin = simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global");
                      if (isUserAdmin) {
                        setCalendarMonth(nextMonth);
                        setCalendarYear(nextYear);
                        return;
                      }

                      // Collaborator: can only visit current month OR month with enabled date
                      const allowedDates = enabledDatesByUser[targetUser] || [];
                      const isNextMonthCurrent = nextYear === today.getFullYear() && nextMonth === today.getMonth();
                      const hasEnabledDateInNextMonth = allowedDates.some(d => {
                        const [dy, dm] = d.split("-").map(Number);
                        return dy === nextYear && (dm - 1) === nextMonth;
                      });

                      if (isNextMonthCurrent || hasEnabledDateInNextMonth) {
                        setCalendarMonth(nextMonth);
                        setCalendarYear(nextYear);
                      } else {
                        showToastMessage("No tienes fechas vencidas habilitadas en ese mes.", "error");
                      }
                    };

                    const handleNextMonth = (e: React.MouseEvent) => {
                      e.preventDefault();
                      let nextMonth = calendarMonth + 1;
                      let nextYear = calendarYear;
                      if (nextMonth > 11) {
                        nextMonth = 0;
                        nextYear += 1;
                      }

                      const isUserAdmin = simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global");
                      if (isUserAdmin) {
                        setCalendarMonth(nextMonth);
                        setCalendarYear(nextYear);
                        return;
                      }

                      const allowedDates = enabledDatesByUser[targetUser] || [];
                      const isNextMonthCurrent = nextYear === today.getFullYear() && nextMonth === today.getMonth();
                      const hasEnabledDateInNextMonth = allowedDates.some(d => {
                        const [dy, dm] = d.split("-").map(Number);
                        return dy === nextYear && (dm - 1) === nextMonth;
                      });

                      if (isNextMonthCurrent || hasEnabledDateInNextMonth) {
                        setCalendarMonth(nextMonth);
                        setCalendarYear(nextYear);
                      } else {
                        showToastMessage("No tienes fechas vencidas habilitadas en ese mes.", "error");
                      }
                    };

                    const isUserAdmin = simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global");
                    const userHasEnabledDates = (enabledDatesByUser[targetUser] || []).length > 0;
                    const showNavigationArrows = isUserAdmin || userHasEnabledDates;

                    return (
                      <div className="flex flex-col gap-3.5 max-w-md mx-auto relative z-20">
                        <div className={`flex items-center ${showNavigationArrows ? "justify-between" : "justify-center"} bg-slate-100/60 py-1 px-3 rounded-lg`}>
                          {showNavigationArrows && (
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              className="text-slate-600 hover:text-primary cursor-pointer p-0.5"
                            >
                              <ChevronDown className="w-4 h-4 rotate-90" />
                            </button>
                          )}
                          <span className="text-[12px] font-extrabold text-slate-800 uppercase tracking-wider">
                            {monthNames[currentMonth]} {currentYear}
                          </span>
                          {showNavigationArrows && (
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              className="text-slate-600 hover:text-primary cursor-pointer p-0.5"
                            >
                              <ChevronDown className="w-4 h-4 -rotate-90" />
                            </button>
                          )}
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                          <span>{t("dom")}</span><span>{t("lun")}</span><span>{t("mar")}</span><span>{t("mi")}</span><span>{t("jue")}</span><span>{t("vie")}</span><span>{t("sb")}</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1.5 text-xs relative z-20 overflow-visible">
                          {blanks.map(b => <div key={`blank-${b}`} className="aspect-video"></div>)}
                          {days.map(day => {
                            // Find activity registered on this date
                            const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                            const dayActivities = userActivities.filter(act => act.date === dateStr);
                            const dayActivity = dayActivities[0]; // main indicator
                            const isPastDateEnabled = (enabledDatesByUser[targetUser] || []).includes(dateStr);

                            let bgClass = "bg-slate-50/20 text-slate-400 border-slate-100 hover:bg-slate-50/50";

                            if (dayActivity) {
                              bgClass = "bg-white hover:bg-blue-50/15 text-slate-700 border-blue-500/60 hover:border-blue-500 shadow-2xs hover:shadow-xs";
                            }
                            if (isPastDateEnabled) {
                              bgClass = "bg-amber-50/40 text-amber-900 border-amber-400 hover:border-amber-500 shadow-sm border-dashed";
                            }

                            // Calculate number of dots (max 4). If day is 15, force exactly 4 dots for demo.
                            const dotCount = day === 15 ? 4 : Math.min(dayActivities.length, 4);

                            // Calculate row index to determine vertical direction (top vs bottom) and specific alignment rules
                            // Row 0 and Row 1 render downwards, subsequent rows render upwards
                            const cellIndex = day - 1 + firstDayIndex;
                            const rowIndex = Math.floor(cellIndex / 7);
                            const isFirstTwoRows = rowIndex < 2;

                            // Determine dynamic alignment for the tooltip based on column index and row index
                            const colIndex = (day - 1 + firstDayIndex) % 7;
                            let tooltipAlignClass = "left-1/2 -translate-x-1/2";
                            let arrowAlignClass = "left-[50%] translate-x-[-50%]";

                            if (rowIndex >= 2) {
                              // Third row and onwards specific alignment rules: first 3 columns to the right, remaining to the left
                              if (colIndex <= 2) { // Column index 0, 1, 2
                                tooltipAlignClass = "left-1";
                                arrowAlignClass = "left-3";
                              } else { // Column index 3, 4, 5, 6
                                tooltipAlignClass = "right-1 left-auto translate-x-0";
                                arrowAlignClass = "right-3 left-auto";
                              }
                            } else {
                              // Default alignment rules for other rows
                              if (colIndex === 0 || colIndex === 1) { // Sunday, Monday
                                tooltipAlignClass = "left-1";
                                arrowAlignClass = "left-3";
                              } else if (colIndex === 5 || colIndex === 6) { // Friday, Saturday
                                tooltipAlignClass = "right-1 left-auto translate-x-0";
                                arrowAlignClass = "right-3 left-auto";
                              }
                            }

                            const tooltipVerticalClass = isFirstTwoRows ? "top-[105%]" : "bottom-[115%]";
                            const arrowVerticalClass = isFirstTwoRows
                              ? "bottom-[100%] border-b-[4px] border-b-slate-900 border-x-[4px] border-x-transparent"
                              : "top-[100%] border-t-[4px] border-t-slate-900 border-x-[4px] border-x-transparent";

                            return (
                              <div
                                key={day}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const isUserAdmin = simulatedRole === "Super Admin" || simulatedRole === "Admin" || simulatedRole.toLowerCase().includes("global");
                                  if (isUserAdmin && isEnablingPastDateMode) {
                                    if (!targetUser) {
                                      showToastMessage("Selecciona un colaborador para habilitarle la fecha vencida.", "error");
                                      return;
                                    }
                                    const userEnabled = enabledDatesByUser[targetUser] || [];
                                    if (userEnabled.includes(dateStr)) {
                                      setEnabledDatesByUser(prev => ({
                                        ...prev,
                                        [targetUser]: userEnabled.filter(d => d !== dateStr)
                                      }));
                                      showToastMessage(`Día deshabilitado para registro: ${dateStr}`, "info");
                                    } else {
                                      setEnabledDatesByUser(prev => ({
                                        ...prev,
                                        [targetUser]: [...userEnabled, dateStr]
                                      }));
                                      showToastMessage(`Día habilitado para registro: ${dateStr}`, "success");
                                    }
                                  } else {
                                    const isAllowed = dateStr === `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, '0')}-${String(new Date().getDate()).padStart(2, '0')}` ||
                                      (enabledDatesByUser[targetUser] || []).includes(dateStr) ||
                                      (new Date(dateStr).getMonth() === new Date().getMonth() && new Date(dateStr).getFullYear() === new Date().getFullYear());
                                    
                                    if (isAllowed) {
                                      setNewActivity(prev => ({ ...prev, date: dateStr }));
                                      showToastMessage(`Fecha seleccionada: ${dateStr}`, "success");
                                    } else {
                                      showToastMessage("Esta fecha está vencida y no tienes permiso para registrar horas en ella.", "error");
                                    }
                                  }
                                }}
                                className={`aspect-video rounded-xl border flex flex-col items-center justify-between py-1 cursor-pointer transition-all relative group/day hover:z-[9999] ${bgClass}`}
                                title=""
                              >
                                <div className="flex flex-col items-center justify-center flex-1">
                                  <span className={`text-[10px] leading-none ${dayActivity ? "font-bold text-slate-700" : "font-medium text-slate-400"}`}>{day}</span>
                                  {dayActivity && (
                                    <span className="text-[7.5px] font-bold leading-none mt-0.5 bg-slate-100 text-slate-500 border border-slate-200/50 px-1 py-0.5 rounded-sm">{dayActivity.hours}h</span>
                                  )}
                                  {isPastDateEnabled && (
                                    <Unlock className="w-2.5 h-2.5 text-amber-500 absolute top-1 right-1" />
                                  )}
                                </div>

                                {/* Activity indicators dots */}
                                {dotCount > 0 && (
                                  <div className="flex gap-0.5 justify-center mt-auto pb-0.5">
                                    {day === 15 ? (
                                      // Demo of 4 different status color dots
                                      <>
                                        <span className="w-1 h-1 rounded-full bg-green-400" title={t("aprobada")} />
                                        <span className="w-1 h-1 rounded-full bg-blue-400" title={t("liberada")} />
                                        <span className="w-1 h-1 rounded-full bg-amber-400" title={t("pendiente")} />
                                        <span className="w-1 h-1 rounded-full bg-red-400" title={t("rechazada")} />
                                      </>
                                    ) : (
                                      dayActivities.slice(0, 4).map((act, i) => {
                                        let dotColor = "bg-amber-400"; // default pending
                                        if (act.status === "Aprobada") dotColor = "bg-green-400";
                                        else if (act.status === "Liberada") dotColor = "bg-blue-400";
                                        else if (act.status === "Rechazada") dotColor = "bg-red-400";

                                        return (
                                          <span
                                            key={i}
                                            className={`w-1 h-1 rounded-full ${dotColor} border border-white/10`}
                                            title={act.status}
                                          />
                                        );
                                      })
                                    )}
                                  </div>
                                )}

                                {/* Hover Tooltip (Wider and listing all activity status counts, rendering below day, dynamically aligned) */}
                                <div className={`absolute ${tooltipVerticalClass} ${tooltipAlignClass} bg-slate-900 text-white p-3 rounded-xl text-[9px] leading-normal w-44 shadow-2xl border border-slate-800 text-left pointer-events-none opacity-0 group-hover/day:opacity-100 transition-opacity z-50 overflow-visible`}>
                                  <div className="font-extrabold text-center border-b border-slate-800 pb-1 mb-1.5">{dateStr}</div>
                                  {day === 15 ? (
                                    <div className="flex flex-col gap-1">
                                      <div className="font-bold text-center text-amber-400 mb-1">{t("4ActividadesRegistradas")}</div>
                                      <div className="flex justify-between"><span>{t("aprobadas")}</span><span className="font-bold text-green-400">1</span></div>
                                      <div className="flex justify-between"><span>{t("liberadas")}</span><span className="font-bold text-blue-400">1</span></div>
                                      <div className="flex justify-between"><span>{t("pendientes1")}</span><span className="font-bold text-amber-400">1</span></div>
                                      <div className="flex justify-between"><span>{t("rechazadas")}</span><span className="font-bold text-red-400">1</span></div>
                                    </div>
                                  ) : dayActivities.length > 0 ? (
                                    <div className="flex flex-col gap-1">
                                      <div className="font-bold text-center text-blue-400 mb-1">{dayActivities.length} Actividad(es) registrada(s):</div>
                                      <div className="flex justify-between"><span>{t("aprobadas")}</span><span className="font-bold text-green-400">{dayActivities.filter(a => a.status === "Aprobada").length}</span></div>
                                      <div className="flex justify-between"><span>{t("liberadas")}</span><span className="font-bold text-blue-400">{dayActivities.filter(a => a.status === "Liberada").length}</span></div>
                                      <div className="flex justify-between"><span>{t("pendientes1")}</span><span className="font-bold text-amber-400">{dayActivities.filter(a => a.status === "Pendiente").length}</span></div>
                                      <div className="flex justify-between"><span>{t("rechazadas")}</span><span className="font-bold text-red-400">{dayActivities.filter(a => a.status === "Rechazada").length}</span></div>
                                    </div>
                                  ) : (
                                    <div className="text-slate-400 text-center py-1">{t("sinRegistrosCargados")}</div>
                                  )}
                                  <div className="text-[7.5px] text-slate-400 text-center border-t border-slate-800 pt-1 mt-1.5 font-medium">{t("clickParaIrAl")}</div>
                                  <div className={`absolute ${arrowVerticalClass} ${arrowAlignClass} w-0 h-0`}></div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Mis Últimos Registros list */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[24px] p-6 shadow-md max-w-md mx-auto w-full">
                  <div className="border-b border-slate-100 pb-3 mb-4 flex justify-between items-center">
                    <div>
                      <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-1.5">
                        <span className="p-1.5 bg-primary/10 rounded-lg text-primary">
                          <History className="w-4 h-4" />
                        </span>{t("misLtimosRegistros")}</Heading>
                      <span className="text-[10px] text-slate-400 mt-1 block">{t("historialRecienteDeHoras")}</span>
                    </div>
                    <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-bold">
                      {actividades.filter(act => act.user === targetUser).length} Registro(s)
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-1 no-scrollbar">
                    {actividades.filter(act => act.user === targetUser).length === 0 ? (
                      <div className="text-center py-10 text-slate-400 text-xs">{t("anNoHasRegistrado")}</div>
                    ) : (
                      actividades.filter(act => act.user === targetUser).map((act) => (
                        <div key={act.id} className="border border-slate-100/70 p-4 rounded-2xl flex flex-col gap-2.5 bg-white shadow-sm hover:shadow-md transition-all">
                          <div className="flex justify-between items-start">
                            <div className="flex flex-col gap-0.5">
                              <span className="text-xs font-bold text-slate-800">{act.activity}</span>
                              <span className="text-[10px] text-slate-500 font-medium">
                                {act.empresa} • {act.area}
                              </span>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border shrink-0 ${act.status === "Liberada" ? "bg-blue-50 border-blue-100 text-primary animate-pulse" :
                              act.status === "Aprobada" ? "bg-green-50 border-green-100 text-green-700" :
                                act.status === "Rechazada" ? "bg-red-50 border-red-100 text-red-600" :
                                  "bg-amber-50 border-amber-100 text-amber-700"
                              }`}>
                              {act.status}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-50">
                            <div className="flex items-center gap-3">
                              <span>{t("horas1")}<strong className="text-slate-800 font-bold">{act.hours}h</strong></span>
                              <span>{t("fecha1")}<strong className="text-slate-800 font-semibold">{act.date}</strong></span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {act.evidence && (
                                <div className="flex items-center gap-1 text-primary hover:underline cursor-pointer font-medium max-w-[100px] truncate mr-1" title={act.evidence || undefined}>
                                  <FileText className="w-3 h-3 shrink-0" />
                                  <span>{act.evidence}</span>
                                </div>
                              )}
                              {act.status === "Pendiente" && (
                                <>
                                  <button
                                    onClick={() => {
                                      setEditingActivity(act);
                                      setShowEditActivityModal(true);
                                    }}
                                    className="text-slate-400 hover:text-primary hover:scale-110 transition-all p-1 cursor-pointer"
                                    title="Editar registro"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => {
                                      if (confirm("¿Estás seguro de que deseas eliminar este registro de horas?")) {
                                        setActividades(prev => prev.filter(a => a.id !== act.id));
                                        showToastMessage("Registro de horas eliminado correctamente", "success");
                                      }
                                    }}
                                    className="text-slate-400 hover:text-red-500 hover:scale-110 transition-all p-1 cursor-pointer"
                                    title="Eliminar registro"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          {act.status === "Rechazada" && act.reason && (
                            <div className="bg-red-50/50 border border-red-100/50 rounded-lg p-2 text-[10px] text-red-600 mt-1">
                              <strong>{t("motivoRechazo")}</strong> {act.reason}
                            </div>
                          )}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

        {/* PANTALLA: Aprobación de actividades */}
        {activeMenu === "Aprobación de actividades" && (
          <div className="flex flex-col gap-6 animate-fade-in pt-4">

            {/* Filtros Superiores */}
            <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm flex flex-col sm:flex-row items-center gap-4 relative">
              {simulatedRole === "Gerente" ? (
                <div className="flex flex-col gap-1.5 flex-1 w-full relative" onClick={(e) => e.stopPropagation()}>
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Colaborador</label>
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowColaboradorDropdown(!showColaboradorDropdown)}
                      className="w-full text-left border border-slate-200 rounded-xl p-2.5 pr-8 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary font-semibold flex items-center justify-between"
                    >
                      <span>{selectedAprobacionUser || "Seleccionar Colaborador"}</span>
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    </button>

                    {showColaboradorDropdown && (
                      <div className="absolute top-[calc(100%+4px)] left-0 w-full bg-white rounded-xl shadow-lg border border-slate-100 p-2 z-50 flex flex-col gap-2 animate-fade-in max-h-[250px] overflow-y-auto">
                        <div className="relative">
                          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            placeholder="Buscar colaborador..."
                            value={colaboradorSearchQuery}
                            onChange={(e) => setColaboradorSearchQuery(e.target.value)}
                            className="w-full border border-slate-100 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-800 bg-slate-50 outline-none focus:border-primary"
                            onClick={(e) => e.stopPropagation()}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          {usersList
                            .filter(u => u.name.toLowerCase().includes(colaboradorSearchQuery.toLowerCase()))
                            .map(u => (
                              <button
                                key={u.id}
                                type="button"
                                onClick={() => {
                                  setSelectedAprobacionUser(u.name);
                                  setSelectedAprobacionEmpresa(u.empresa);
                                  setShowColaboradorDropdown(false);
                                  setColaboradorSearchQuery("");
                                }}
                                className={`text-left text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors hover:bg-slate-50 flex items-center justify-between ${selectedAprobacionUser === u.name ? "text-primary bg-blue-50/50" : "text-slate-700"
                                  }`}
                              >
                                <span>{u.name}</span>
                                <span className="text-[9px] text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">{u.empresa}</span>
                              </button>
                            ))}
                          {usersList.filter(u => u.name.toLowerCase().includes(colaboradorSearchQuery.toLowerCase())).length === 0 && (
                            <span className="text-[10px] text-slate-400 text-center py-2">No se encontraron colaboradores</span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex flex-col gap-1.5 flex-1 w-full">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("empresa")}</label>
                    <div className="relative">
                      <select
                        value={selectedAprobacionEmpresa || ""}
                        onChange={(e) => {
                          const empName = e.target.value;
                          setSelectedAprobacionEmpresa(empName);
                          // Auto-select first collaborator of the selected company
                          const companyUsers = usersList.filter(u => u.empresa === empName);
                          setSelectedAprobacionUser(companyUsers[0]?.name || null);
                        }}
                        className="w-full border border-slate-200 rounded-xl p-2.5 pr-8 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary appearance-none font-semibold"
                      >
                        <option value="">{t("seleccionarEmpresa")}</option>
                        {empresas.map(emp => (
                          <option key={emp.id} value={emp.name}>{emp.name}</option>
                        ))}
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5 flex-1 w-full">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("colaborador")}</label>
                    <div className="relative">
                      <select
                        value={selectedAprobacionUser || ""}
                        onChange={(e) => setSelectedAprobacionUser(e.target.value || null)}
                        className="w-full border border-slate-200 rounded-xl p-2.5 pr-8 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary appearance-none font-semibold"
                      >
                        <option value="">{t("seleccionarColaborador")}</option>
                        {usersList
                          .filter(usr => !selectedAprobacionEmpresa || usr.empresa === selectedAprobacionEmpresa)
                          .map(usr => (
                            <option key={usr.id} value={usr.name}>{usr.name}</option>
                          ))
                        }
                      </select>
                      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>
                </>
              )}
            </div>

            {selectedAprobacionUser && selectedAprobacionEmpresa ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">

                {/* Faltan por Aprobar (Pendientes) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-3 mb-4">
                    <div>
                      <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> Faltan por Aprobar (Pendientes)
                      </Heading>
                      <span className="text-[10px] text-slate-400">Total horas pendientes: {
                        actividades
                          .filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Pendiente")
                          .reduce((acc, a) => acc + a.hours, 0)
                      } h</span>
                    </div>
                    {actividades.some(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Pendiente") && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleApproveAll(selectedAprobacionUser!, selectedAprobacionEmpresa!)}
                        className="rounded-xl border-amber-200 text-amber-700 hover:bg-amber-50 text-xs font-bold"
                      >{t("aprobarTodo")}</Button>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {actividades.filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Pendiente").length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">{t("noHayActividadesPendientes")}</div>
                    ) : (
                      actividades.filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Pendiente").map(act => (
                        <div key={act.id} className="border border-slate-100 p-3 rounded-xl flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold text-slate-800">{act.activity}</span>
                            <span className="text-[10px] text-slate-400">{t("horas1")}<strong>{act.hours}h</strong> | Fecha: {act.date} | Área: {act.area}</span>
                          </div>
                           <div className="flex gap-2 text-right shrink-0">
                            <button
                              onClick={() => {
                                setViewingActivityDetails(act);
                                setShowActivityDetailsModal(true);
                              }}
                              className="px-2 py-1 text-[10px] font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center gap-1"
                              title="Ver detalles"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-400" />Ver</button>
                            <button
                              onClick={() => {
                                setRejectingActivity(act);
                                setRejectReason("");
                                setShowRejectModal(true);
                              }}
                              className="px-2.5 py-1 text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100/60 cursor-pointer"
                            >{t("rechazar")}</button>
                            <button
                              onClick={() => {
                                setActividades(prev => prev.map(a => a.id === act.id ? { ...a, status: "Aprobada" } : a));
                                showToastMessage("Actividad aprobada", "success");
                              }}
                              className="px-2.5 py-1 text-[10px] font-bold text-white bg-green-600 hover:bg-green-700 rounded-lg cursor-pointer"
                            >{t("aprobar")}</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Faltan por Liberar (Aprobadas) */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm">
                  <div className="flex justify-between items-center border-b border-slate-50 pb-3 mb-4">
                    <div>
                      <Heading level={4} weight="bold" className="text-slate-800 text-sm flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> Faltan por Liberar (Aprobadas)
                      </Heading>
                      <span className="text-[10px] text-slate-400">Total horas aprobadas: {
                        actividades
                          .filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Aprobada")
                          .reduce((acc, a) => acc + a.hours, 0)
                      } h</span>
                    </div>
                    {actividades.some(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Aprobada") && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleReleaseAll(selectedAprobacionUser!, selectedAprobacionEmpresa!)}
                        className="rounded-xl border-blue-200 text-primary hover:bg-blue-50 text-xs font-bold"
                      >{t("liberarTodo")}</Button>
                    )}
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {actividades.filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Aprobada").length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">{t("noHayActividadesAprobadas")}</div>
                    ) : (
                      actividades.filter(a => a.user === selectedAprobacionUser && a.empresa === selectedAprobacionEmpresa && a.status === "Aprobada").map(act => (
                        <div key={act.id} className="border border-slate-100 p-3 rounded-xl flex justify-between items-center bg-slate-50/50 hover:bg-slate-50 transition-colors">
                          <div className="flex flex-col gap-0.5">
                            <span className="text-xs font-bold text-slate-800">{act.activity}</span>
                            <span className="text-[10px] text-slate-400">{t("horas1")}<strong>{act.hours}h</strong> | Fecha: {act.date} | Área: {act.area}</span>
                          </div>
                          <div className="flex gap-2 text-right shrink-0">
                            <button
                              onClick={() => {
                                setViewingActivityDetails(act);
                                setShowActivityDetailsModal(true);
                              }}
                              className="px-2 py-1 text-[10px] font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer flex items-center gap-1"
                              title="Ver detalles"
                            >
                              <Eye className="w-3.5 h-3.5 text-slate-400" />Ver</button>
                            <button
                              onClick={() => {
                                setRejectingActivity(act);
                                setRejectReason("");
                                setShowRejectModal(true);
                              }}
                              className="px-2.5 py-1 text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100/60 cursor-pointer"
                            >{t("rechazar")}</button>
                            <button
                              onClick={() => {
                                setActividades(prev => prev.map(a => a.id === act.id ? { ...a, status: "Liberada" } : a));
                                showToastMessage("Actividad liberada", "success");
                              }}
                              className="px-2.5 py-1 text-[10px] font-bold text-white bg-primary hover:bg-primary/95 rounded-lg flex items-center gap-1 cursor-pointer"
                            >
                              <Unlock className="w-3.5 h-3.5" />{t("liberar")}</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-100 rounded-[20px] p-8 text-center text-slate-400 text-xs">{t("seleccionaUnaEmpresaY")}</div>
            )}
          </div>
        )}

        {/* PANTALLA: Histórico */}
        {activeMenu === "Histórico" && (
          <div className="flex flex-col gap-6 animate-fade-in pt-4">
            {simulatedRole === "Colaborador" ? (() => {
              const myActs = actividades.filter((act) => act.user === user.name);
              const pendingActs = myActs.filter((act) => act.status === "Pendiente" || act.status === "Rechazada");
              const approvedActs = myActs.filter((act) => act.status === "Aprobada");
              const releasedActs = myActs.filter((act) => act.status === "Liberada");

              let currentList = pendingActs;
              if (userHistoryTab === "approved") currentList = approvedActs;
              if (userHistoryTab === "released") currentList = releasedActs;

              return (
                <div className="flex flex-col gap-4">
                  {/* Sub-tabs menu */}
                  <div className="flex gap-2 border-b border-slate-100 pb-px">
                    <button
                      type="button"
                      onClick={() => setUserHistoryTab("pending")}
                      className={`text-xs font-bold pb-2.5 px-1 border-b-2 transition-all relative ${userHistoryTab === "pending"
                        ? "border-primary text-primary"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                        }`}
                    >
                      Falta por aprobar
                      <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${userHistoryTab === "pending" ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                        }`}>{pendingActs.length}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserHistoryTab("approved")}
                      className={`text-xs font-bold pb-2.5 px-1 border-b-2 transition-all relative ${userHistoryTab === "approved"
                        ? "border-primary text-primary"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                        }`}
                    >
                      Aprobadas
                      <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${userHistoryTab === "approved" ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                        }`}>{approvedActs.length}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setUserHistoryTab("released")}
                      className={`text-xs font-bold pb-2.5 px-1 border-b-2 transition-all relative ${userHistoryTab === "released"
                        ? "border-primary text-primary"
                        : "border-transparent text-slate-400 hover:text-slate-600"
                        }`}
                    >
                      Liberadas
                      <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] font-extrabold ${userHistoryTab === "released" ? "bg-primary/10 text-primary" : "bg-slate-100 text-slate-500"
                        }`}>{releasedActs.length}</span>
                    </button>
                  </div>

                  <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                          <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("fecha")}</th>
                          <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("actividad")}</th>
                          <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("horas")}</th>
                          <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("estado")}</th>
                          <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("evidencia")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {currentList.map((act) => (
                          <tr key={act.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                            <td className="p-4.5 font-semibold text-slate-800">{act.date}</td>
                            <td className="p-4.5 text-slate-700 font-medium">{act.activity}</td>
                            <td className="p-4.5 text-slate-900 font-bold">{act.hours} hrs</td>
                            <td className="p-4.5">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-bold ${act.status === "Aprobada"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-100"
                                : act.status === "Liberada"
                                  ? "bg-blue-50 text-primary border border-blue-100"
                                  : act.status === "Rechazada"
                                    ? "bg-red-50 text-red-700 border border-red-100"
                                    : "bg-amber-50 text-amber-700 border border-amber-100"
                                }`}>
                                {act.status}
                              </span>
                              {act.status === "Rechazada" && act.reason && (
                                <span className="block text-[9px] text-red-500 mt-1 font-semibold">Motivo: {act.reason}</span>
                              )}
                            </td>
                            <td className="p-4.5 text-slate-500">
                              {act.evidence ? (
                                <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-primary hover:underline cursor-pointer">
                                  <FileText className="w-3.5 h-3.5" />
                                  {act.evidence}
                                </span>
                              ) : (
                                <span className="text-[10px] text-slate-400">Sin evidencia</span>
                              )}
                            </td>
                          </tr>
                        ))}
                        {currentList.length === 0 && (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-slate-400 font-medium">
                              No hay actividades en esta categoría.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })() : simulatedRole === "Gerente" ? (
              <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-md flex flex-col gap-4">
                <div className="flex justify-between items-center flex-wrap gap-3">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Histórico de Colaboradores</span>
                  <div className="relative w-full max-w-[280px]">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder="Buscar colaborador..."
                      value={gerenteHistorySearch}
                      onChange={(e) => setGerenteHistorySearch(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-800 bg-slate-50/50 outline-none focus:bg-white focus:border-primary transition-all font-semibold"
                    />
                  </div>
                </div>
                <div className="overflow-hidden border border-slate-100 rounded-xl">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("empresa")}</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("rolpuesto")}</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {usersList
                        .filter(usr => usr.name.toLowerCase().includes(gerenteHistorySearch.toLowerCase()) || usr.empresa.toLowerCase().includes(gerenteHistorySearch.toLowerCase()))
                        .map((usr) => (
                          <tr key={usr.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                            <td className="p-4.5 font-semibold text-slate-800 flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-100 to-blue-200/60 text-primary font-bold flex items-center justify-center text-[9px] shadow-2xs group-hover:from-primary group-hover:to-primary/90 group-hover:text-white transition-all duration-300">
                                {usr.name.substring(0, 2).toUpperCase()}
                              </div>
                              {usr.name}
                            </td>
                            <td className="p-4.5 text-slate-500 font-medium">{usr.empresa}</td>
                            <td className="p-4.5 text-slate-500 font-medium">{usr.role}</td>
                            <td className="p-4.5 text-right">
                              <button
                                onClick={() => {
                                  setSelectedUserForHistory(usr.name);
                                  setTimeout(() => {
                                    setShowHistoryActivitiesModal(true);
                                  }, 150);
                                }}
                                className="inline-flex items-center gap-1.5 text-[10.5px] font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-primary/10"
                              >{t("verHistorial")}</button>
                            </td>
                          </tr>
                        ))}
                      {usersList.filter(usr => usr.name.toLowerCase().includes(gerenteHistorySearch.toLowerCase()) || usr.empresa.toLowerCase().includes(gerenteHistorySearch.toLowerCase())).length === 0 && (
                        <tr>
                          <td colSpan={4} className="p-8 text-center text-slate-400 font-medium">
                            No se encontraron colaboradores.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("cdigo")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("empresa")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("descripcin")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {empresas.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                        <td className="p-4.5">
                          <span className="text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-slate-100 to-slate-200/60 text-slate-700 px-3 py-1 rounded-lg border border-slate-200/40 shadow-2xs group-hover:from-primary/5 group-hover:to-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                            {emp.code}
                          </span>
                        </td>
                        <td className="p-4.5 font-semibold text-slate-800">{emp.name}</td>
                        <td className="p-4.5 text-slate-500 max-w-xs truncate font-medium group-hover:text-slate-900 transition-colors">{emp.description || "Sin descripción registrada."}</td>
                        <td className="p-4.5 text-right">
                          <button
                            onClick={() => {
                              setSelectedCompanyForHistory(emp.name);
                              setTimeout(() => {
                                setShowHistoryUsersModal(true);
                              }, 150);
                            }}
                            className="inline-flex items-center gap-1.5 text-[10.5px] font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5 border border-primary/10"
                          >{t("verColaboradores")}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* PANTALLA: Generar factura */}
        {activeMenu === "Generar factura" && (() => {
          // Helper to get hourly rate of a user
          const getUserRate = (userName: string) => {
            const found = usersList.find(u => u.name === userName || u.usuario === userName);
            return found && found.tarifaHora ? found.tarifaHora : 120;
          };

          // Filter activities by the selected year and month
          const filtered = actividades.filter(act => {
            if (!act.date) return false;
            const [year, month] = act.date.split("-");
            return year === facturacionYear && month === facturacionMonth;
          });

          // Map each company and compute totals
          const summaryList = empresas.map(emp => {
            const companyActs = filtered.filter(act => act.empresa === emp.name);
            const liberadasHours = companyActs.filter(act => act.status === "Liberada").reduce((sum, act) => sum + act.hours, 0);
            const faltaLiberarHours = companyActs.filter(act => act.status === "Aprobada" || act.status === "Pendiente").reduce((sum, act) => sum + act.hours, 0);
            const totalHours = liberadasHours + faltaLiberarHours;

            const totalCost = companyActs.reduce((sum, act) => {
              const rate = getUserRate(act.user);
              return sum + (act.hours * rate);
            }, 0);

            return {
              ...emp,
              liberadas: liberadasHours,
              faltaLiberar: faltaLiberarHours,
              totalHours,
              totalCost
            };
          });

          const totalResults = summaryList.length;

          return (
            <div className="flex flex-col gap-6 animate-fade-in pt-4 pb-10">
              {/* Filtros por año y mes */}
              <div className="bg-white border border-slate-100 p-5 rounded-[24px] shadow-md flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Search className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("generarFactura")}</span>
                    <h3 className="text-slate-800 font-bold text-xs">{t("filtraTusConsumosMensuales")}</h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 items-center">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{t("ao")}</label>
                    <select
                      value={facturacionYear}
                      onChange={(e) => setFacturacionYear(e.target.value)}
                      className="border border-slate-200 rounded-lg py-1.5 px-3 text-xs bg-white text-slate-700 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer min-w-[90px]"
                    >
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{t("mes")}</label>
                    <select
                      value={facturacionMonth}
                      onChange={(e) => setFacturacionMonth(e.target.value)}
                      className="border border-slate-200 rounded-lg py-1.5 px-3 text-xs bg-white text-slate-700 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer min-w-[120px]"
                    >
                      <option value="01">{t("enero")}</option>
                      <option value="02">{t("febrero")}</option>
                      <option value="03">{t("marzo")}</option>
                      <option value="04">{t("abril")}</option>
                      <option value="05">{t("mayo")}</option>
                      <option value="06">{t("junio")}</option>
                      <option value="07">{t("julio")}</option>
                      <option value="08">{t("agosto")}</option>
                      <option value="09">{t("septiembre")}</option>
                      <option value="10">{t("octubre")}</option>
                      <option value="11">{t("noviembre")}</option>
                      <option value="12">{t("diciembre")}</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Conteo de Resultados */}
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("totalDeResultados")}<span className="text-slate-700 font-extrabold">{totalResults} empresas</span>
                </span>
              </div>

              {/* Tabla de Resultados */}
              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("empresa")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Total de horas (Liberadas + Falta liberar)</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("costoTotal")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("accin")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {summaryList.map((emp) => (
                      <tr key={emp.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                        <td className="p-4.5 font-semibold text-slate-800 flex items-center gap-3">
                          {emp.logoUrl ? (
                            <img src={emp.logoUrl} alt="Logo" className="w-8 h-8 rounded-lg object-contain bg-slate-50 border border-slate-100 p-1" />
                          ) : (
                            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center font-bold text-primary text-xs uppercase p-1">
                              {emp.name.substring(0, 2)}
                            </div>
                          )}
                          <div>
                            <span className="block text-slate-800 text-xs font-bold">{emp.name}</span>
                            <span className="block text-[9px] text-slate-400 uppercase tracking-wider font-semibold">{emp.code}</span>
                          </div>
                        </td>
                        <td className="p-4.5 text-slate-600 font-medium">
                          <span className="text-slate-800 font-bold">{emp.totalHours} hrs </span>
                          <span className="text-[10px] text-slate-400 font-normal">
                            ({emp.liberadas} lib / {emp.faltaLiberar} por lib)
                          </span>
                        </td>
                        <td className="p-4.5 font-bold text-slate-800">${emp.totalCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USD</td>
                        <td className="p-4.5 text-right">
                          <button
                            disabled={emp.totalHours === 0}
                            onClick={() => {
                              setSelectedFacturacionCompany(emp.name);
                              setTimeout(() => {
                                setShowFacturarModal(true);
                              }, 150);
                            }}
                            className={`inline-flex items-center gap-1.5 text-[10.5px] font-bold px-4 py-1.5 rounded-full transition-all duration-300 shadow-xs border ${emp.totalHours === 0
                              ? "bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed"
                              : "bg-primary text-white hover:bg-primary/90 hover:shadow-md hover:-translate-y-0.5 border-primary/10 cursor-pointer"
                              }`}
                          >
                            <CreditCard className="w-3.5 h-3.5" />{t("facturar")}</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Listado de facturas */}
        {activeMenu === "Listado de facturas" && (() => {
          // Filter facturas based on selected filters
          const filteredFacturas = facturas.filter(f => {
            const matchesYear = listadoFacturasYear === "Todos" || f.folio.includes(`F-${listadoFacturasYear}`);

            // Extract month from folio: F-YYYY-MM-...
            const folioParts = f.folio.split("-");
            const matchesMonth = listadoFacturasMonth === "Todos" || (folioParts.length > 2 && folioParts[2] === listadoFacturasMonth);

            const matchesEmpresa = listadoFacturasEmpresa === "Todos" || f.empresa === listadoFacturasEmpresa;

            return matchesYear && matchesMonth && matchesEmpresa;
          });

          const handleEliminarFactura = (id: string) => {
            if (confirm("¿Estás seguro de que deseas eliminar esta factura?")) {
              setFacturas(prev => prev.filter(f => f.id !== id));
              showToastMessage("Factura eliminada con éxito.", "success");
            }
          };

          return (
            <div className="flex flex-col gap-6 animate-fade-in pt-4 pb-10">
              {/* Filtros por año, mes y empresa */}
              <div className="bg-white border border-slate-100 p-5 rounded-[24px] shadow-md flex flex-wrap gap-4 items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <List className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("listadoDeFacturas")}</span>
                    <h3 className="text-slate-800 font-bold text-xs">{t("administraTusFacturasEmitidas")}</h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 items-center">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{t("ao")}</label>
                    <select
                      value={listadoFacturasYear}
                      onChange={(e) => setListadoFacturasYear(e.target.value)}
                      className="border border-slate-200 rounded-lg py-1.5 px-3 text-xs bg-white text-slate-700 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer min-w-[90px]"
                    >
                      <option value="Todos">{t("todos")}</option>
                      <option value="2024">2024</option>
                      <option value="2025">2025</option>
                      <option value="2026">2026</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{t("mes")}</label>
                    <select
                      value={listadoFacturasMonth}
                      onChange={(e) => setListadoFacturasMonth(e.target.value)}
                      className="border border-slate-200 rounded-lg py-1.5 px-3 text-xs bg-white text-slate-700 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer min-w-[100px]"
                    >
                      <option value="Todos">{t("todos")}</option>
                      <option value="01">{t("enero")}</option>
                      <option value="02">{t("febrero")}</option>
                      <option value="03">{t("marzo")}</option>
                      <option value="04">{t("abril")}</option>
                      <option value="05">{t("mayo")}</option>
                      <option value="06">{t("junio")}</option>
                      <option value="07">{t("julio")}</option>
                      <option value="08">{t("agosto")}</option>
                      <option value="09">{t("septiembre")}</option>
                      <option value="10">{t("octubre")}</option>
                      <option value="11">{t("noviembre")}</option>
                      <option value="12">{t("diciembre")}</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-wider">{t("empresa")}</label>
                    <select
                      value={listadoFacturasEmpresa}
                      onChange={(e) => setListadoFacturasEmpresa(e.target.value)}
                      className="border border-slate-200 rounded-lg py-1.5 px-3 text-xs bg-white text-slate-700 font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary/20 cursor-pointer min-w-[150px]"
                    >
                      <option value="Todos">{t("todasLasEmpresas")}</option>
                      {empresas.map(emp => (
                        <option key={emp.id} value={emp.name}>{emp.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Conteo de Resultados */}
              <div className="flex justify-between items-center px-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{t("facturasEncontradas")}<span className="text-slate-700 font-extrabold">{filteredFacturas.length}</span>
                </span>
              </div>

              {/* Tabla de Facturas */}
              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("folio")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("empresa")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("horas")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("importe")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("fechaDeRegistro")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("fechaDeFacturacin")}</th>
                      <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {filteredFacturas.map((factura) => (
                      <tr key={factura.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                        <td className="p-4.5">
                          <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md border border-slate-200/50">
                            {factura.folio}
                          </span>
                        </td>
                        <td className="p-4.5 font-semibold text-slate-800">{factura.empresa}</td>
                        <td className="p-4.5 text-slate-650 font-bold">{factura.hours} hrs</td>
                        <td className="p-4.5 font-bold text-slate-800">${factura.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</td>
                        <td className="p-4.5 text-slate-500">{factura.dateRegistro}</td>
                        <td className="p-4.5 text-slate-500">{factura.dateFacturacion}</td>
                        <td className="p-4.5 text-right flex justify-end gap-2">
                          <button
                            onClick={() => {
                              setSelectedVerFactura(factura);
                              setTimeout(() => {
                                setShowVerFacturaModal(true);
                              }, 150);
                            }}
                            className="inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white cursor-pointer transition-all duration-200 border border-primary/10"
                          >
                            <Eye className="w-3.5 h-3.5" />{t("verFactura")}</button>
                          <button
                            onClick={() => handleEliminarFactura(factura.id)}
                            className="inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1.5 rounded-full bg-red-50 text-red-600 hover:bg-red-500 hover:text-white cursor-pointer transition-all duration-200 border border-red-100"
                          >
                            <Trash2 className="w-3.5 h-3.5" />{t("eliminar")}</button>
                        </td>
                      </tr>
                    ))}
                    {filteredFacturas.length === 0 && (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-slate-400 font-medium">{t("noSeEncontraronFacturas")}</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          );
        })()}

        {/* PANTALLA: Estado del sistema */}
        {activeMenu === "Estado del sistema" && (() => {
          const filteredLogs = systemLogs.filter(log => logFilter === "ALL" || log.level === logFilter);

          const handleCorsTest = () => {
            if (!corsTestOrigin) return;
            setCorsTestResult("LOADING");
            setTimeout(() => {
              const isAllowed = corsTestOrigin.includes("localhost") || corsTestOrigin.includes("sisrega") || corsTestOrigin.includes("novaire");
              setCorsTestResult({
                status: isAllowed ? "ALLOWED" : "BLOCKED",
                origin: corsTestOrigin,
                headers: {
                  "Access-Control-Allow-Origin": isAllowed ? corsTestOrigin : "https://sisrega.com (No match)",
                  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
                  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With",
                  "Access-Control-Max-Age": "86400",
                  "Vary": "Origin"
                }
              });
            }, 800);
          };

          return (
            <div className="flex flex-col gap-6 animate-fade-in">

              {/* KPIs de Salud */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Servidor */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("servidorApi")}</span>
                    <span className="text-lg font-bold text-slate-800">{t("online")}</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Uptime: 100% | Latencia: 38ms
                    </span>
                  </div>
                  <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>

                {/* Base de Datos */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("baseDeDatos")}</span>
                    <span className="text-lg font-bold text-slate-800">PostgreSQL</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Conectada (8/10 active pools)
                    </span>
                  </div>
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <Server className="w-5 h-5" />
                  </div>
                </div>

                {/* CORS Status */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("polticasCors")}</span>
                    <span className="text-lg font-bold text-slate-800">{t("configurado")}</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>{t("allowedLocalhostWildcard")}</span>
                  </div>
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                    <Key className="w-5 h-5" />
                  </div>
                </div>

                {/* Tasa de Errores */}
                <div className="bg-white border border-slate-100 rounded-[20px] p-5 shadow-sm flex items-center justify-between">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{t("tasaDeErrores")}</span>
                    <span className="text-lg font-bold text-slate-800">0.02%</span>
                    <span className="text-[10px] text-slate-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>{t("estadoPtimoDeOperacin")}</span>
                  </div>
                  <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Hardware y Analizador CORS */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Métricas de Hardware */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("mtricasDelServidor")}</span>
                    <span className="text-[10px] text-slate-400">{t("estadoDeRecursosEn")}</span>
                  </div>

                  <div className="flex flex-col gap-4">
                    {/* CPU */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                        <span>{t("usoDeCpu")}</span>
                        <span>{cpuUsage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-all duration-500" style={{ width: `${cpuUsage}%` }}></div>
                      </div>
                    </div>

                    {/* RAM */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                        <span>{t("usoDeMemoriaRam")}</span>
                        <span>{ramUsage} GB / 8.0 GB</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(ramUsage / 8) * 100}%` }}></div>
                      </div>
                    </div>

                    {/* Disco */}
                    <div className="flex flex-col gap-1">
                      <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                        <span>{t("almacenamientoEnDisco")}</span>
                        <span>{diskUsage}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 transition-all duration-500" style={{ width: `${diskUsage}%` }}></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Probador / Analizador de CORS */}
                <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("probadorDeOrigenCors")}</span>
                    <span className="text-[10px] text-slate-400">{t("verificaLaCompatibilidadDe")}</span>
                  </div>

                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={corsTestOrigin}
                      onChange={(e) => setCorsTestOrigin(e.target.value)}
                      placeholder={t("ejHttplocalhost3000OHttpsmiappcom")}
                      className="flex-1 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary font-medium"
                    />
                    <Button
                      onClick={handleCorsTest}
                      className="rounded-xl bg-primary hover:bg-primary/95 text-white text-xs font-bold px-5 py-2.5 cursor-pointer"
                    >{t("analizar")}</Button>
                  </div>

                  {corsTestResult && (
                    <div className="border border-slate-100 rounded-xl p-3 bg-slate-50/50 flex flex-col gap-2.5">
                      {corsTestResult === "LOADING" ? (
                        <div className="text-center py-4 text-xs text-slate-400 font-medium animate-pulse">{t("analizandoCabecerasPreflight")}</div>
                      ) : (
                        <>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold text-slate-400 uppercase">{t("resultado")}</span>
                            {corsTestResult.status === "ALLOWED" ? (
                              <span className="text-[9px] font-bold uppercase bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded border border-emerald-100">Permitido (200 OK)</span>
                            ) : (
                              <span className="text-[9px] font-bold uppercase bg-red-50 text-red-600 px-2 py-0.5 rounded border border-red-100">Bloqueado por CORS (403 Forbidden)</span>
                            )}
                          </div>
                          <div className="font-mono text-[10px] bg-slate-900 text-slate-300 p-3 rounded-lg overflow-x-auto flex flex-col gap-1 shadow-inner">
                            <span className="text-slate-500"># Cabeceras de Respuesta HTTP Simuladas:</span>
                            <span>HTTP/1.1 {corsTestResult.status === "ALLOWED" ? "204 No Content" : "403 Forbidden"}</span>
                            <span>Access-Control-Allow-Origin: {corsTestResult.headers["Access-Control-Allow-Origin"]}</span>
                            <span>Access-Control-Allow-Methods: {corsTestResult.headers["Access-Control-Allow-Methods"]}</span>
                            <span>Access-Control-Allow-Headers: {corsTestResult.headers["Access-Control-Allow-Headers"]}</span>
                            <span>Access-Control-Max-Age: {corsTestResult.headers["Access-Control-Max-Age"]}</span>
                            <span>Vary: {corsTestResult.headers["Vary"]}</span>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Consola de Logs e Historial de Errores */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Consola de Logs */}
                <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-2 border-b border-slate-50">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">Consola de Eventos (Servidor)</span>
                      <span className="text-[10px] text-slate-400">{t("eventosDeServidorEn")}</span>
                    </div>

                    <div className="flex items-center gap-2 flex-wrap">
                      {/* Filtros */}
                      <select
                        value={logFilter}
                        onChange={(e) => setLogFilter(e.target.value as "ALL" | "INFO" | "WARN" | "ERROR")}
                        className="border border-slate-200 rounded-lg p-1 px-2 text-[10px] text-slate-600 bg-white outline-none cursor-pointer"
                      >
                        <option value="ALL">{t("todos")}</option>
                        <option value="INFO">Info</option>
                        <option value="WARN">Warning</option>
                        <option value="ERROR">{t("error")}</option>
                      </select>

                      <button
                        onClick={() => setIsStreamingLogs(!isStreamingLogs)}
                        className={`p-1 px-2.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all border ${isStreamingLogs ? "bg-amber-50 text-amber-600 border-amber-100" : "bg-slate-50 text-slate-600 border-slate-200"}`}
                      >
                        {isStreamingLogs ? "Pausar" : "Reanudar"}
                      </button>

                      <button
                        onClick={() => setSystemLogs([])}
                        className="p-1 px-2.5 rounded-lg text-[10px] font-bold border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
                      >{t("limpiar")}</button>
                    </div>
                  </div>

                  <div className="font-mono text-[10px] bg-slate-950 text-slate-200 p-4 rounded-2xl overflow-y-auto max-h-[300px] flex flex-col gap-2 shadow-inner border border-slate-900 select-all leading-normal no-scrollbar">
                    {systemLogs.length === 0 ? (
                      <div className="text-center py-10 text-slate-500 italic select-none">No hay logs registrados en esta sesión.</div>
                    ) : (
                      filteredLogs.map((log, index) => (
                        <div key={index} className="flex gap-2 items-start leading-relaxed select-text">
                          <span className="text-slate-500 shrink-0 select-none">[{log.time}]</span>
                          <span className={`shrink-0 select-none font-bold ${log.level === "ERROR" ? "text-red-500" : log.level === "WARN" ? "text-amber-500" : "text-emerald-500"}`}>
                            {log.level}
                          </span>
                          <span className="text-blue-400 shrink-0 select-none">[{log.category}]</span>
                          <span className="text-slate-300 break-all">{log.message}</span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                {/* Registro de Errores Críticos */}
                <div className="bg-white border border-slate-100 rounded-[24px] p-5 shadow-sm flex flex-col gap-4">
                  <div className="flex flex-col gap-1 pb-2 border-b border-slate-50">
                    <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">{t("erroresDelSistema")}</span>
                    <span className="text-[10px] text-slate-400">{t("incidentesReportadosPorLos")}</span>
                  </div>

                  <div className="flex flex-col gap-3 max-h-64 overflow-y-auto no-scrollbar">
                    {[
                      { code: "TS1381", desc: "Unexpected token. Did you mean `{'}'}` or `&rbrace;`?", file: "DashboardClient.tsx:L2963", count: 1 },
                      { code: "CORS_403", desc: "Blocked request from unauthorized origin", file: "auth-server.ts:L34", count: 4 },
                      { code: "DB_POOL_TIMEOUT", desc: "Authentication timed out at postgresql", file: "auth-server.ts:L5", count: 1 }
                    ].map((err, i) => (
                      <div key={i} className="border border-slate-100 rounded-xl p-3 bg-slate-50/50 flex flex-col gap-1 hover:bg-slate-50 transition-colors">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-red-600 bg-red-50 border border-red-100 px-2 py-0.5 rounded">{err.code}</span>
                          <span className="text-[9px] text-slate-400 font-bold">Ocurrencias: {err.count}</span>
                        </div>
                        <span className="text-[11px] font-bold text-slate-700 mt-1">{err.desc}</span>
                        <span className="text-[9.5px] text-slate-400 font-mono mt-0.5">{err.file}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          );
        })()}

        {activeMenu === "Solicitudes de contraseña" && (() => {
          const filteredRequests = passwordRequests.filter(req => {
            const matchesSearch = req.userName.toLowerCase().includes(searchPwdRequest.toLowerCase()) || 
                                  req.userEmail.toLowerCase().includes(searchPwdRequest.toLowerCase());
            const matchesStatus = filterPwdStatus === "TODAS" || req.status === filterPwdStatus;
            return matchesSearch && matchesStatus;
          });

          // KPI calculations
          const totalReqs = passwordRequests.length;
          const pendingReqs = passwordRequests.filter(r => r.status === "Pendiente").length;
          const approvedReqs = passwordRequests.filter(r => r.status === "Aprobada").length;
          const uniqueColabs = new Set(passwordRequests.map(r => r.userEmail)).size;

          return (
            <div className="flex flex-col gap-6 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 border-b border-slate-100 pb-4">
                {/* Search Bar */}
                <div className="relative w-full sm:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchPwdRequest}
                    onChange={(e) => setSearchPwdRequest(e.target.value)}
                    placeholder="Buscar solicitudes..."
                    className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 outline-none focus:border-primary bg-slate-50/50 focus:bg-white transition-all"
                  />
                </div>
                {/* Status Filter */}
                <div className="flex items-center gap-2 justify-end">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Estado:</span>
                  <select
                    value={filterPwdStatus}
                    onChange={(e) => setFilterPwdStatus(e.target.value as "TODAS" | "Pendiente" | "Aprobada")}
                    className="border border-slate-200 rounded-xl p-2 px-3 text-xs text-slate-700 bg-white outline-none cursor-pointer focus:border-primary font-bold"
                  >
                    <option value="TODAS">Todos los estados</option>
                    <option value="Pendiente">Pendiente</option>
                    <option value="Aprobada">Aprobada</option>
                  </select>
                </div>
              </div>

              {/* KPI Cards Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {/* Total Reqs */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-blue-50 text-primary">
                      <Key className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">Total Solicitudes</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{totalReqs}</div>
                </div>

                {/* Pendientes */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-amber-50 text-amber-600">
                      <Clock className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">Pendientes</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{pendingReqs}</div>
                </div>

                {/* Aprobadas */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-green-50 text-green-600">
                      <CheckCircle className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">Aprobadas</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{approvedReqs}</div>
                </div>

                {/* Unique Colabs */}
                <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-100 rounded-[16px] p-4 flex flex-col gap-2 shadow-sm hover:translate-y-[-2px] hover:shadow-md transition-all">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 rounded-lg flex items-center justify-center text-xs bg-indigo-50 text-indigo-600">
                      <User className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] font-bold text-slate-500">Colaboradores</span>
                  </div>
                  <div className="text-xl font-bold text-slate-800">{uniqueColabs}</div>
                </div>
              </div>

              {/* List of Requests */}
              <div className="bg-white border border-slate-100 rounded-[24px] overflow-hidden shadow-md">
                <div className="overflow-x-auto w-full">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="bg-gradient-to-r from-slate-50 to-slate-100/50 border-b border-slate-100 whitespace-nowrap">
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Colaborador</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Fecha de Solicitud</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Estado</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Contraseña Propuesta</th>
                        <th className="p-4.5 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {filteredRequests.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="p-10 text-center text-slate-400 font-medium bg-white">
                            No se encontraron solicitudes.
                          </td>
                        </tr>
                      ) : (
                        filteredRequests.map((req) => (
                          <tr key={req.id} className="hover:bg-slate-50/60 transition-all duration-200 group">
                            <td className="p-4.5 font-semibold text-slate-800 flex items-center gap-2.5">
                              <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-100 to-blue-200/60 text-primary font-bold flex items-center justify-center text-[10px] shadow-2xs group-hover:from-primary group-hover:to-primary/90 group-hover:text-white transition-all duration-300">
                                {req.userName.substring(0, 2).toUpperCase()}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-800">{req.userName}</span>
                                <span className="text-[10px] text-slate-400 font-mono mt-0.5">{req.userEmail}</span>
                              </div>
                            </td>
                            <td className="p-4.5 text-slate-500 font-medium">{req.date}</td>
                            <td className="p-4.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase border ${
                                req.status === "Aprobada" 
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-100" 
                                  : "bg-amber-50 text-amber-700 border-amber-100 animate-pulse"
                              }`}>
                                {req.status}
                              </span>
                            </td>
                            <td className="p-4.5 font-mono text-slate-600 select-all font-semibold">
                              {req.requestedPassword}
                            </td>
                            <td className="p-4.5 pr-6 text-right">
                              {req.status === "Pendiente" ? (
                                <Button
                                  type="button"
                                  variant="default"
                                  size="sm"
                                  onClick={() => {
                                    setSelectedRequest(req);
                                    setFinalAdminPassword(req.requestedPassword);
                                    setShowApprovalModal(true);
                                  }}
                                  className="bg-primary hover:bg-primary/95 text-white font-bold rounded-xl cursor-pointer transition-all shadow-sm"
                                >
                                  Aprobar
                                </Button>
                              ) : (
                                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50/50 border border-emerald-100 px-2 py-0.5 rounded-lg inline-block">Aprobada</span>
                              )}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          );
        })()}

      </main>

      {/* MODALES DE FORMULARIO - ADMINISTRAR USUARIOS */}

      {showAddUserModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAddUserModal(false)}>
          <form onSubmit={handleAddUser} className="modal-card-custom max-w-[850px] w-[95%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />{t("agregarColaborador")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowAddUserModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Nombre */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("nombre1")}</label>
                  <input
                    type="text"
                    required
                    placeholder={t("ejJuan")}
                    value={newUser.nombre}
                    onChange={(e) => updateGeneratedEmail({ nombre: e.target.value })}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Apellido Paterno */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("apellidoPaterno1")}</label>
                  <input
                    type="text"
                    required
                    placeholder={t("ejPrez")}
                    value={newUser.apellidoPaterno}
                    onChange={(e) => updateGeneratedEmail({ apellidoPaterno: e.target.value })}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Apellido Materno */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("apellidoMaterno")}</label>
                  <input
                    type="text"
                    placeholder={t("ejGmez")}
                    value={newUser.apellidoMaterno}
                    onChange={(e) => updateGeneratedEmail({ apellidoMaterno: e.target.value })}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Área */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Área</label>
                  <select
                    value={newUser.area}
                    onChange={(e) => setNewUser(prev => ({ ...prev, area: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {areas.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                  </select>
                </div>

                {/* Puesto */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("puesto")}</label>
                  <select
                    value={newUser.puesto}
                    onChange={(e) => setNewUser(prev => ({ ...prev, puesto: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {puestos.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                </div>

                {/* Tarifa por hora */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Tarifa por Hora ($)</label>
                  <input
                    type="number"
                    value={newUser.tarifaHora}
                    onChange={(e) => setNewUser(prev => ({ ...prev, tarifaHora: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Tipo de usuario */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("tipoDeUsuario")}</label>
                  <select
                    value={newUser.tipoUsuario}
                    onChange={(e) => setNewUser(prev => ({ ...prev, tipoUsuario: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    <option value="Colaborador">{t("colaborador")}</option>
                    <option value="Supervisor">{t("supervisor")}</option>
                    <option value="Gerente">{t("gerente")}</option>
                  </select>
                </div>

                {/* Estado */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("estado")}</label>
                  <select
                    value={newUser.estado}
                    onChange={(e) => setNewUser(prev => ({ ...prev, estado: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    <option value="Activo">{t("activo")}</option>
                    <option value="Inactivo">{t("inactivo")}</option>
                  </select>
                </div>

                {/* Empresa */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("empresa")}</label>
                  <select
                    value={newUser.empresa}
                    onChange={(e) => updateGeneratedEmail({ empresa: e.target.value })}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {empresas.map(emp => <option key={emp.id} value={emp.name}>{emp.name}</option>)}
                  </select>
                </div>

                {/* Usuario (Email) */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Usuario (Email)</label>
                  <input
                    type="email"
                    readOnly
                    placeholder={t("seAutogenera")}
                    value={newUser.usuario}
                    className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 text-xs text-slate-500 outline-none cursor-not-allowed"
                  />
                </div>

                {/* Contraseña */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("contrasea")}</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      readOnly
                      value={getMaskedPassword(newUser.password, showPassword)}
                      className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 pr-20 text-xs text-slate-500 outline-none w-full cursor-not-allowed"
                    />
                    <div className="absolute right-2 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(newUser.password);
                          showToastMessage("¡Contraseña copiada al portapapeles!", "success");
                        }}
                        className="p-1.5 rounded-md text-slate-400 hover:text-primary hover:bg-slate-100 transition-all cursor-pointer"
                        title={t("copiarContrasea")}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                        title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAddUserModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
            </div>
          </form>
        </div>
      )}

      {showBulkUserModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => {
          setShowBulkUserModal(false);
          setBulkUsersPreview([]);
          setBulkCsvFile(null);
        }}>
          <form onSubmit={handleBulkUserUpload} className="modal-card-custom max-w-[650px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <FileSpreadsheet className="w-4 h-4 text-emerald-600" /> Carga Masiva de Usuarios (.xlsx / .xls)
              </Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => {
                setShowBulkUserModal(false);
                setBulkUsersPreview([]);
                setBulkCsvFile(null);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto no-scrollbar">
              {/* Plantilla Section */}
              <div className="flex flex-col gap-1.5 bg-slate-50 p-4 rounded-xl border border-slate-100">
                <span className="text-[11px] font-bold text-slate-700">Plantilla de Carga Masiva (Excel)</span>
                <span className="text-[10px] text-slate-500 leading-normal">{t("paraCargarUsuariosDe")}</span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleDownloadTemplate}
                  className="self-start mt-1 rounded-lg border-emerald-600/30 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-50 text-[10px] py-1 px-3"
                >
                  <Upload className="w-3 h-3 mr-1" />{t("descargarPlantillaParaCarga")}</Button>
              </div>

              {/* Drag and Drop Zone or Loaded File view */}
              {!bulkCsvFile ? (
                <div
                  className="border-2 border-dashed border-slate-200 hover:border-primary/50 transition-all rounded-xl p-6 flex flex-col items-center justify-center gap-3 cursor-pointer bg-slate-50/30 group"
                  onClick={() => bulkExcelInputRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) processExcelFile(file);
                  }}
                >
                  <input
                    type="file"
                    ref={bulkExcelInputRef}
                    onChange={handleExcelFileChange}
                    accept=".xlsx, .xls"
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors duration-200" />
                  <div className="text-center flex flex-col gap-1">
                    <span className="text-[11px] font-semibold text-slate-600">{t("arrastreSuArchivoExcel")}</span>
                    <span className="text-[9px] text-slate-400 font-medium">{t("formatosSoportadosXlsxXls")}</span>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="rounded-lg bg-white border border-slate-200 text-[10px] py-1 px-3 mt-1 pointer-events-none"
                  >{t("cargarDocumento")}</Button>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-lg">
                      <FileSpreadsheet className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-800">{bulkCsvFile.name}</span>
                      <span className="text-[10px] text-slate-400">{(bulkCsvFile.size / 1024).toFixed(1)} KB</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBulkCsvFile(null);
                      setBulkUsersPreview([]);
                      setVisiblePasswords({});
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-slate-100 transition-all cursor-pointer"
                    title={t("quitarDocumento")}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Preview Table */}
              {bulkUsersPreview.length > 0 && (
                <div className="flex flex-col gap-2.5">
                  <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />{t("vistaPreviaDeDatos")}</span>
                  <div className="border border-slate-100 rounded-xl overflow-x-auto shadow-sm">
                    <table className="w-full border-collapse text-left text-[11px]">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 whitespace-nowrap">
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("apellidoPaterno")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("apellidoMaterno")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Área</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("puesto")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-center">{t("tarifaPorHora")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("tipoDeUsuario1")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-center">{t("estado")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("empresa")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("usuario")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">Password</th>
                        </tr>
                      </thead>
                      <tbody>
                        {bulkUsersPreview.map((u, idx) => {
                          const isPasswordVisible = !!visiblePasswords[u.id];
                          return (
                            <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors text-[10px] whitespace-nowrap">
                              <td className="p-3 font-semibold text-slate-800">{u.nombre}</td>
                              <td className="p-3 text-slate-800">{u.apellidoPaterno}</td>
                              <td className="p-3 text-slate-800">{u.apellidoMaterno}</td>
                              <td className="p-3 text-slate-600">{u.area}</td>
                              <td className="p-3 text-slate-600">{u.puesto}</td>
                              <td className="p-3 text-center text-slate-700 font-bold">${u.tarifaHora}</td>
                              <td className="p-3">
                                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-blue-50 text-blue-700 border border-blue-100 uppercase">
                                  {u.tipoUsuario}
                                </span>
                              </td>
                              <td className="p-3 text-center">
                                <span className="px-2 py-0.5 rounded text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                                  {u.estado}
                                </span>
                              </td>
                              <td className="p-3 text-slate-600">{u.empresa}</td>
                              <td className="p-3 text-slate-600 font-mono select-all">{u.usuario}</td>
                              <td className="p-3">
                                <div className="flex items-center gap-2">
                                  <span className="font-mono text-slate-600 min-w-[70px]">
                                    {isPasswordVisible ? u.password : "••••••••"}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => setVisiblePasswords(prev => ({ ...prev, [u.id]: !prev[u.id] }))}
                                    className="text-slate-400 hover:text-slate-600 transition-colors p-1"
                                  >
                                    {isPasswordVisible ? (
                                      <EyeOff className="w-3.5 h-3.5" />
                                    ) : (
                                      <Eye className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => {
                setShowBulkUserModal(false);
                setBulkUsersPreview([]);
                setBulkCsvFile(null);
              }}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
            </div>
          </form>
        </div>
      )}

      {/* MODALES DE FORMULARIO - CATÁLOGOS */}

      {showAddEmpresaModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAddEmpresaModal(false)}>
          <form onSubmit={handleAddEmpresa} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />{t("agregarEmpresaAlCatlogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowAddEmpresaModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDeLaEmpresa")}</label>
                  <input
                    type="text"
                    required
                    value={newEmpresa.name}
                    onChange={(e) => setNewEmpresa(prev => ({ ...prev, name: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder={t("ejNov")}
                    value={newEmpresa.code}
                    onChange={(e) => setNewEmpresa(prev => ({ ...prev, code: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinObservaciones")}</label>
                <textarea
                  rows={3}
                  value={newEmpresa.description}
                  onChange={(e) => setNewEmpresa(prev => ({ ...prev, description: e.target.value }))}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAddEmpresaModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
            </div>
          </form>
        </div>
      )}

      {showEditEmpresaModal && editingEmpresa && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditEmpresaModal(false)}>
          <form onSubmit={handleEditEmpresa} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary" />{t("editarEmpresa")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditEmpresaModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              {/* Logo Editor Section */}
              <div className="flex items-center gap-4 border-b border-slate-100 pb-4">
                <div className="w-[60px] h-[60px] rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center p-1.5 shrink-0 overflow-hidden relative shadow-sm bg-white">
                  {editingEmpresa.logoUrl ? (
                    <img src={editingEmpresa.logoUrl} alt="Logo" className="max-w-full max-h-full object-contain" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/20 rounded-lg text-primary font-bold text-lg flex items-center justify-center">
                      {editingEmpresa.name ? editingEmpresa.name.substring(0, 2).toUpperCase() : "EM"}
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  <label className="bg-primary/10 hover:bg-primary/20 text-primary px-3 py-1.5 rounded-lg text-xs font-bold text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs transition-all w-fit">
                    <Camera className="w-3.5 h-3.5" />{t("cambiarLogo")}<input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onload = (event) => {
                            if (event.target?.result) {
                              setEditingEmpresa(prev => prev ? ({ ...prev, logoUrl: event.target!.result as string }) : null);
                            }
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                    />
                  </label>
                  <span className="text-[10px] text-slate-400">{t("recomendadoImagenCuadradaPng")}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDeLaEmpresa")}</label>
                  <input
                    type="text"
                    required
                    value={editingEmpresa.name}
                    onChange={(e) => setEditingEmpresa(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder={t("ejNov")}
                    value={editingEmpresa.code}
                    onChange={(e) => setEditingEmpresa(prev => prev ? ({ ...prev, code: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinObservaciones")}</label>
                <textarea
                  rows={3}
                  value={editingEmpresa.description}
                  onChange={(e) => setEditingEmpresa(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditEmpresaModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {showAddAreaModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAddAreaModal(false)}>
          <form onSubmit={handleAddArea} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />{t("agregarReaAlCatlogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowAddAreaModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDeElRea")}</label>
                  <input
                    type="text"
                    required
                    value={newArea.name}
                    onChange={(e) => setNewArea(prev => ({ ...prev, name: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder={t("ejDev")}
                    value={newArea.code}
                    onChange={(e) => setNewArea(prev => ({ ...prev, code: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinObservaciones")}</label>
                <textarea
                  rows={3}
                  value={newArea.description}
                  onChange={(e) => setNewArea(prev => ({ ...prev, description: e.target.value }))}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAddAreaModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
            </div>
          </form>
        </div>
      )}

      {showEditAreaModal && editingArea && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditAreaModal(false)}>
          <form onSubmit={handleEditArea} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary" />{t("editarRea")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditAreaModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDeElRea")}</label>
                  <input
                    type="text"
                    required
                    value={editingArea.name}
                    onChange={(e) => setEditingArea(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={5}
                    placeholder={t("ejDev")}
                    value={editingArea.code}
                    onChange={(e) => setEditingArea(prev => prev ? ({ ...prev, code: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinObservaciones")}</label>
                <textarea
                  rows={3}
                  value={editingArea.description}
                  onChange={(e) => setEditingArea(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditAreaModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {showAddPuestoModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAddPuestoModal(false)}>
          <form onSubmit={handleAddPuesto} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />{t("agregarPuestoAlCatlogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowAddPuestoModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDelPuesto")}</label>
                  <input
                    type="text"
                    required
                    value={newPuesto.name}
                    onChange={(e) => setNewPuesto(prev => ({ ...prev, name: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder={t("ejDevsr")}
                    value={newPuesto.code}
                    onChange={(e) => setNewPuesto(prev => ({ ...prev, code: e.target.value }))}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinDeFunciones")}</label>
                <textarea
                  rows={3}
                  value={newPuesto.description}
                  onChange={(e) => setNewPuesto(prev => ({ ...prev, description: e.target.value }))}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAddPuestoModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
            </div>
          </form>
        </div>
      )}

      {showEditPuestoModal && editingPuesto && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditPuestoModal(false)}>
          <form onSubmit={handleEditPuesto} className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary" />{t("editarPuesto")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditPuestoModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDelPuesto")}</label>
                  <input
                    type="text"
                    required
                    value={editingPuesto.name}
                    onChange={(e) => setEditingPuesto(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder={t("ejDevsr")}
                    value={editingPuesto.code}
                    onChange={(e) => setEditingPuesto(prev => prev ? ({ ...prev, code: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary uppercase"
                  />
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinDeFunciones")}</label>
                <textarea
                  rows={3}
                  value={editingPuesto.description}
                  onChange={(e) => setEditingPuesto(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditPuestoModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {showAddCatalogActivityModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAddCatalogActivityModal(false)}>
          <div className="modal-card-custom overflow-hidden max-w-[500px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Plus className="w-4 h-4 text-primary" />{t("agregarActividadAlCatlogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowAddCatalogActivityModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* CONTENEDOR CON EFECTO DE DESPLAZAMIENTO (SLIDE/BARRIDO) Y ALTURA DE 360PX */}
            <div className="relative w-full overflow-hidden" style={{ minHeight: "360px" }}>
              <div
                className="flex transition-all duration-500 ease-out w-[200%] h-full"
                style={{ transform: addCatalogActivityStep === 1 ? "translateX(0%)" : "translateX(-50%)" }}
              >
                {/* PASO 1: SELECCIONAR ÁREA */}
                <div className="w-1/2 p-6 flex flex-col justify-between h-[360px]">
                  <div className="flex flex-col gap-4">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">{t("paso1De2")}</span>

                    <div className="flex flex-col gap-1.5 relative w-full">
                      <label className="text-xs font-bold text-slate-600">Área Organizacional</label>
                      {/* Select Personalizado */}
                      <div
                        onClick={() => setShowAreaDropdown(!showAreaDropdown)}
                        className="border border-slate-200 rounded-lg p-3 text-xs text-slate-800 bg-white outline-none cursor-pointer flex justify-between items-center hover:border-primary transition-all shadow-xs"
                      >
                        <span className={selectedCatalogActivityArea ? "font-medium text-slate-800" : "text-slate-400"}>
                          {selectedCatalogActivityArea ? (
                            areas.find(a => a.name === selectedCatalogActivityArea)?.name || selectedCatalogActivityArea
                          ) : "Selecciona un área organizacional..."}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showAreaDropdown ? "rotate-180" : ""}`} />
                      </div>

                      {showAreaDropdown && (
                        <div className="absolute top-[100%] left-0 w-full bg-white border border-slate-100 rounded-lg shadow-lg z-50 mt-1.5 py-1.5 max-h-[160px] overflow-y-auto animate-fade-in">
                          {areas.map((a) => (
                            <div
                              key={a.id}
                              onClick={() => {
                                setSelectedCatalogActivityArea(a.name);
                                setShowAreaDropdown(false);
                                // Avanzar al siguiente paso con un pequeño retraso para una experiencia fluida
                                setTimeout(() => {
                                  setAddCatalogActivityStep(2);
                                }, 250);
                              }}
                              className="px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-primary cursor-pointer transition-colors flex items-center justify-between font-medium"
                            >
                              <span>{a.name}</span>
                              {selectedCatalogActivityArea === a.name && <Check className="w-3.5 h-3.5 text-primary" />}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex justify-end mt-4 border-t border-slate-50 pt-4 bg-white shrink-0">
                    <Button type="button" variant="outline" size="sm" onClick={() => setShowAddCatalogActivityModal(false)}>{t("cancelar")}</Button>
                  </div>
                </div>

                {/* PASO 2: NOMBRE, DESCRIPCIÓN Y CÓDIGO */}
                <form onSubmit={handleAddCatalogActivity} className="w-1/2 p-6 flex flex-col justify-between h-[360px]">
                  <div className="flex flex-col gap-4">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">{t("paso2De2")}</span>

                    <div className="grid grid-cols-3 gap-4">
                      <div className="col-span-2 flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">{t("nombreDeLaActividad")}</label>
                        <input
                          type="text"
                          required
                          value={newCatalogActivity.name}
                          onChange={(e) => setNewCatalogActivity(prev => ({ ...prev, name: e.target.value }))}
                          placeholder={t("ejRediseoDelMdulo")}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary shadow-xs"
                        />
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                        <input
                          type="text"
                          required
                          disabled
                          value={newCatalogActivity.code}
                          className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-400 outline-none bg-slate-50 uppercase font-bold text-center"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">{t("descripcinDeLaActividad")}</label>
                      <textarea
                        rows={3}
                        value={newCatalogActivity.description}
                        onChange={(e) => setNewCatalogActivity(prev => ({ ...prev, description: e.target.value }))}
                        placeholder={t("defineElAlcanceY")}
                        className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary shadow-xs"
                      />
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-8 border-t border-slate-50 pt-4 bg-white">
                    <Button type="button" variant="outline" size="sm" onClick={() => setAddCatalogActivityStep(1)}>{t("regresar")}</Button>
                    <div className="flex gap-3">
                      <Button type="button" variant="outline" size="sm" onClick={() => setShowAddCatalogActivityModal(false)}>{t("cancelar")}</Button>
                      <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardar")}</Button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {showAreaActivitiesModal && selectedAreaForActivities && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowAreaActivitiesModal(false)}>
          <div className="modal-card-custom max-w-[600px] w-full" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <List className="w-4 h-4 text-primary" /> Actividades de {selectedAreaForActivities}
              </Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => setShowAreaActivitiesModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[400px] overflow-y-auto">
              {(() => {
                const activitiesInArea = catalogActividades.filter(act => act.area === selectedAreaForActivities);
                if (activitiesInArea.length === 0) {
                  return (
                    <div className="text-center py-8 text-slate-400 text-xs font-medium">
                      No hay actividades registradas en el catálogo para el área de {selectedAreaForActivities}.
                    </div>
                  );
                }
                return (
                  <div className="bg-white border border-slate-100 rounded-[16px] overflow-hidden shadow-xs">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 whitespace-nowrap">
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("cdigo")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("descripcin")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {activitiesInArea.map((act) => (
                          <tr key={act.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-3">
                              <span className="text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md border border-slate-200/50">
                                {act.code}
                              </span>
                            </td>
                            <td className="p-3 font-semibold text-slate-800">{act.name}</td>
                            <td className="p-3 text-slate-500 max-w-[220px] truncate" title={act.description}>
                              {act.description || "Sin descripción."}
                            </td>
                            <td className="p-3 text-right">
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => {
                                    // Guardamos el área de donde venimos
                                    setSelectedAreaForActivities(act.area);
                                    // Seteamos el elemento a editar
                                    setEditingCatalogActivity({
                                      id: act.id,
                                      name: act.name,
                                      description: act.description || "",
                                      code: act.code,
                                      area: act.area || ""
                                    });
                                    // Cerramos modal actual y abrimos el de edición
                                    setShowAreaActivitiesModal(false);
                                    setShowEditAreaDropdown(false);
                                    setShowEditCatalogActivityModal(true);
                                  }}
                                  className="text-slate-400 hover:text-primary hover:scale-110 transition-all p-1"
                                  title={t("editarActividad")}
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => {
                                    if (confirm(`¿Estás seguro de que deseas eliminar la actividad ${act.code}?`)) {
                                      setCatalogActividades(prev => prev.filter(a => a.id !== act.id));
                                      showToastMessage("Actividad eliminada correctamente", "success");
                                    }
                                  }}
                                  className="text-slate-400 hover:text-red-500 transition-colors p-1"
                                  title={t("eliminarActividad")}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowAreaActivitiesModal(false)}>{t("cerrar")}</Button>
            </div>
          </div>
        </div>
      )}

      {showEditCatalogActivityModal && editingCatalogActivity && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => {
          setShowEditCatalogActivityModal(false);
          setShowAreaActivitiesModal(true); // Regresar al modal anterior al cerrar con overlay
        }}>
          <form onSubmit={handleEditCatalogActivity} className="modal-card-custom max-w-[500px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />{t("editarActividadDelCatlogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => {
                setShowEditCatalogActivityModal(false);
                setShowAreaActivitiesModal(true);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex flex-col gap-4">
              <div className="grid grid-cols-3 gap-4">
                <div className="col-span-2 flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("nombreDeLaActividad")}</label>
                  <input
                    type="text"
                    required
                    value={editingCatalogActivity.name}
                    onChange={(e) => setEditingCatalogActivity(prev => prev ? ({ ...prev, name: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary shadow-xs"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("cdigo")}</label>
                  <input
                    type="text"
                    required
                    disabled
                    value={editingCatalogActivity.code}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-400 outline-none bg-slate-50 uppercase font-bold text-center"
                  />
                </div>
              </div>

              {/* Selector de Área Personalizado en Edición */}
              <div className="flex flex-col gap-1.5 relative">
                <label className="text-xs font-bold text-slate-600">Área Organizacional</label>
                <div
                  onClick={() => setShowEditAreaDropdown(!showEditAreaDropdown)}
                  className="border border-slate-200 rounded-lg p-3 text-xs text-slate-800 bg-white outline-none cursor-pointer flex justify-between items-center hover:border-primary transition-all shadow-xs"
                >
                  <span className="font-medium text-slate-800">
                    {editingCatalogActivity.area || "Selecciona un área..."}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${showEditAreaDropdown ? "rotate-180" : ""}`} />
                </div>

                {showEditAreaDropdown && (
                  <div className="absolute top-[100%] left-0 w-full bg-white border border-slate-100 rounded-lg shadow-lg z-50 mt-1.5 py-1.5 max-h-[160px] overflow-y-auto animate-fade-in">
                    {areas.map((a) => (
                      <div
                        key={a.id}
                        onClick={() => {
                          setEditingCatalogActivity(prev => prev ? ({ ...prev, area: a.name }) : null);
                          setShowEditAreaDropdown(false);
                        }}
                        className="px-4 py-2.5 text-xs text-slate-700 hover:bg-slate-50 hover:text-primary cursor-pointer transition-colors flex items-center justify-between font-medium"
                      >
                        <span>{a.name}</span>
                        {editingCatalogActivity.area === a.name && <Check className="w-3.5 h-3.5 text-primary" />}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("descripcinDeLaActividad")}</label>
                <textarea
                  rows={3}
                  value={editingCatalogActivity.description}
                  onChange={(e) => setEditingCatalogActivity(prev => prev ? ({ ...prev, description: e.target.value }) : null)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary shadow-xs"
                />
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => {
                setShowEditCatalogActivityModal(false);
                setShowAreaActivitiesModal(true);
              }}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: EDITAR MARCA */}

      {showEditBrandModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditBrandModal(false)}>
          <div className="modal-card-custom max-w-[450px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Camera className="w-4 h-4 text-primary" />{t("editarImagenDelLogo")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditBrandModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col items-center justify-center gap-5">
              <div className="w-[120px] h-[120px] rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center overflow-hidden p-2">
                {tempBrandLogoUrl ? (
                  <img src={tempBrandLogoUrl} alt="Logo" className="w-full h-full object-contain" />
                ) : (
                  <span className="text-xs font-bold text-slate-400">{t("sinLogotipo")}</span>
                )}
              </div>

              <div className="flex flex-col gap-2 w-full text-center">
                <label className="bg-primary hover:bg-primary/95 text-white p-2.5 rounded-lg text-xs font-bold text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-sm transition-all">
                  <Upload className="w-4 h-4" />{t("seleccionarImagenDeLogo")}<input type="file" onChange={handleBrandLogoFileChange} accept="image/*" className="hidden" />
                </label>
                <span className="text-[10px] text-slate-400 leading-relaxed">{t("soportaPngJpgDe")}</span>
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditBrandModal(false)}>{t("cancelar")}</Button>
              <Button type="button" variant="default" size="sm" onClick={handleSaveBrandLogo} className="bg-primary hover:bg-primary/95 text-white">{t("guardarLogo")}</Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE RECUPERACIÓN DE CONTRASEÑA */}
      {showForgotPwdModal && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => {
          setShowForgotPwdModal(false);
          setShowSettingsModal(true);
          setNewPassword("");
          setConfirmPassword("");
        }}>
          <div className="modal-card-custom max-w-[400px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <Key className="w-4 h-4 text-primary" /> Restablecer Contraseña
              </Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => {
                setShowForgotPwdModal(false);
                setShowSettingsModal(true);
                setNewPassword("");
                setConfirmPassword("");
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Ingresa tu nueva contraseña y confírmala para guardar los cambios.
              </p>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Nueva Contraseña</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary"
                  placeholder="Escribe tu nueva contraseña"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Confirmar Contraseña</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary"
                  placeholder="Confirma tu nueva contraseña"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => {
                setShowForgotPwdModal(false);
                setShowSettingsModal(true);
                setNewPassword("");
                setConfirmPassword("");
              }}>{t("volver")}</Button>
              <Button type="button" variant="default" size="sm" onClick={() => {
                if (!newPassword || !confirmPassword) {
                  showToastMessage("Por favor, llena ambos campos de contraseña.", "error");
                  return;
                }
                if (newPassword !== confirmPassword) {
                  showToastMessage("Las contraseñas no coinciden. Por favor, verifica.", "error");
                  return;
                }
                
                setPasswordRequests(prev => [
                  ...prev,
                  {
                    id: Date.now(),
                    userName: user.name,
                    userEmail: user.email,
                    requestedPassword: newPassword,
                    status: "Pendiente",
                    date: new Date().toISOString().split('T')[0]
                  }
                ]);
                showToastMessage("Solicitud de restablecimiento enviada al administrador.", "success");
                setNewPassword("");
                setConfirmPassword("");
                setShowForgotPwdModal(false);
                setShowSettingsModal(true);
              }} className="bg-primary hover:bg-primary/95 text-white">Guardar</Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE APROBACIÓN DE CONTRASEÑA */}
      {showApprovalModal && selectedRequest && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => {
          setShowApprovalModal(false);
          setSelectedRequest(null);
        }}>
          <div className="modal-card-custom max-w-[400px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-600" /> Aprobar y Asignar Contraseña
              </Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => {
                setShowApprovalModal(false);
                setSelectedRequest(null);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex flex-col gap-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Usuario:</span>
                  <span className="font-bold text-slate-700">{selectedRequest.userName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Correo:</span>
                  <span className="font-mono text-slate-700">{selectedRequest.userEmail}</span>
                </div>
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Contraseña a Asignar</label>
                <input
                  type="text"
                  value={finalAdminPassword}
                  onChange={(e) => setFinalAdminPassword(e.target.value)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary font-mono font-bold"
                  placeholder="Coloca la nueva contraseña definitiva"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => {
                setShowApprovalModal(false);
                setSelectedRequest(null);
              }}>{t("cancelar")}</Button>
              <Button type="button" variant="default" size="sm" onClick={() => {
                if (!finalAdminPassword) {
                  showToastMessage("Por favor coloca una contraseña válida.", "error");
                  return;
                }
                // Mark request as Aprobada
                setPasswordRequests(prev => prev.map(r => r.id === selectedRequest.id ? { ...r, status: "Aprobada", requestedPassword: finalAdminPassword } : r));
                // Update password in usersList
                setUsersList(prev => prev.map(u => u.email === selectedRequest.userEmail ? { ...u, password: finalAdminPassword } : u));
                showToastMessage(`Contraseña aprobada y asignada con éxito a ${selectedRequest.userName}.`, "success");
                setShowApprovalModal(false);
                setSelectedRequest(null);
              }} className="bg-primary hover:bg-primary/95 text-white">Aprobar y Guardar</Button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE CONFIGURACIÓN DE USUARIO (ORIGINAL) */}
      {showSettingsModal && (

        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowSettingsModal(false)}>
          <div className="modal-card-custom" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <User className="w-4 h-4 text-primary" /> {t("profileSettings")}
              </Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => setShowSettingsModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto max-h-[70vh] flex flex-col gap-5">
              <div className="flex gap-2 border-b border-slate-100 pb-2">
                <button
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeTab === "perfil" ? "bg-blue-50 text-primary" : "text-slate-400 hover:bg-slate-50 hover:text-slate-700"}`}
                  onClick={() => setActiveTab("perfil")}
                >
                  <User className="w-3.5 h-3.5" />{t("datosDePerfil")}</button>
                <button
                  className={`flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition-all ${activeTab === "config" ? "bg-blue-50 text-primary" : "text-slate-400 hover:bg-slate-50 hover:text-slate-700"}`}
                  onClick={() => setActiveTab("config")}
                >
                  <Sliders className="w-3.5 h-3.5" /> Preferencias
                </button>
              </div>

              {/* Tab: Datos de Perfil */}
              {activeTab === "perfil" && (
                <div className="flex flex-col gap-4 animate-fade-in">
                  <div className="flex items-center gap-4">
                    <div
                      className="w-[60px] h-[60px] rounded-full bg-primary flex items-center justify-center text-white font-bold text-lg overflow-hidden bg-cover bg-center border border-slate-200"
                      style={{
                        backgroundImage: avatarImg ? `url(${avatarImg})` : "none",
                        backgroundColor: avatarImg ? bgColor : brandPrimaryColor,
                        backgroundSize: avatarImg ? `${zoom}%` : "auto",
                        backgroundPosition: avatarImg ? `${posX}% ${posY}%` : "center"
                      }}
                    >
                      {!avatarImg && user.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <Button variant="secondary" size="sm" onClick={() => {
                        setShowSettingsModal(false);
                        setTimeout(() => {
                          setShowAvatarModal(true);
                        }, 150);
                      }}>
                        <Camera className="w-3.5 h-3.5 mr-1.5" />{t("cambiarFoto")}</Button>
                      <span className="block text-[11px] text-slate-400 mt-1">{user.name} ({simulatedRole})</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">{t("nombreCompleto")}</label>
                      <input type="text" defaultValue={user.name} className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex justify-between items-center">
                        <label className="text-xs font-bold text-slate-600">{t("correoElectrnico")}</label>
                        <button
                          type="button"
                          onClick={() => {
                            setShowSettingsModal(false);
                            setShowForgotPwdModal(true);
                          }}
                          className="text-[10px] font-bold text-primary hover:text-primary/80 transition-colors cursor-pointer"
                        >
                          ¿Olvidé mi contraseña?
                        </button>
                      </div>
                      <input type="email" value={user.email} readOnly className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-400 bg-slate-50 cursor-not-allowed outline-none" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">{t("puestoRol")}</label>
                      <input type="text" value={simulatedRole} readOnly className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-400 bg-slate-50 cursor-not-allowed outline-none" />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold text-slate-600">{t("empresa")}</label>
                      <input type="text" value={tenant.name} readOnly className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-400 bg-slate-50 cursor-not-allowed outline-none" />
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: Preferencias */}
              {activeTab === "config" && (
                <div className="flex flex-col gap-4 animate-fade-in">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-600">{t("defaultLanguage")}</label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as "es" | "en")}
                      className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary">
                      <option value="es">{t("spanish")}</option>
                      <option value="en">{t("english")}</option>
                    </select>
                  </div>
                  <div className="flex items-start gap-2.5 mt-2">
                    <input type="checkbox" id="notify-email" defaultChecked className="mt-1 cursor-pointer" />
                    <label htmlFor="notify-email" className="text-xs font-semibold text-slate-600 cursor-pointer leading-normal">
                      {t("receiveEmails")}
                    </label>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <input type="checkbox" id="notify-push" defaultChecked className="mt-1 cursor-pointer" />
                    <label htmlFor="notify-push" className="text-xs font-semibold text-slate-600 cursor-pointer leading-normal">
                      {t("pushNotifications")}
                    </label>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-600">{t("zonaHoraria")}</label>
                    <select defaultValue="America/Mexico_City (GMT-6)" className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary">
                      <option>America/Mexico_City (GMT-6)</option>
                      <option>America/Bogota (GMT-5)</option>
                      <option>Europe/Madrid (GMT+1)</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button variant="outline" size="sm" onClick={() => setShowSettingsModal(false)}>{t("cancelar")}</Button>
              <Button variant="default" size="sm" onClick={() => setShowSettingsModal(false)}>{t("guardarCambios")}</Button>
            </div>
          </div>
        </div>
      )}

      {showAvatarModal && (
        <div className="modal-overlay-custom active animate-fade-in" style={{ zIndex: 1100 }} onClick={() => {
          setShowAvatarModal(false);
          setTimeout(() => {
            setShowSettingsModal(true);
          }, 150);
        }}>
          <div className="modal-card-custom max-w-[500px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <Camera className="w-4 h-4 text-primary" />{t("cambiarFotoDePerfil")}</Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => {
                setShowAvatarModal(false);
                setTimeout(() => {
                  setShowSettingsModal(true);
                }, 150);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8 flex gap-6 items-center justify-center flex-wrap">
              {/* Left Side Preview */}
              <div className="flex flex-col items-center gap-2 min-w-[140px]">
                <div
                  ref={previewBoxRef}
                  className="w-[110px] h-[110px] rounded-full border-3 border-slate-100 flex items-center justify-center text-white font-bold text-2xl overflow-hidden bg-cover bg-center select-none cursor-default shadow-md"
                  style={{
                    backgroundImage: tempAvatarImg ? `url(${tempAvatarImg})` : "none",
                    backgroundColor: tempAvatarImg ? bgColor : "#1E3A8A",
                    backgroundSize: `${zoom}%`,
                    backgroundPosition: `${posX}% ${posY}%`
                  }}
                  onMouseDown={handleMouseDown}
                  onTouchStart={handleTouchStart}
                  onTouchMove={handleTouchMove}
                  onTouchEnd={handleTouchEnd}
                >
                  {!tempAvatarImg && user.name.substring(0, 2).toUpperCase()}
                </div>
                <span className="text-[11px] text-slate-400 font-medium">{t("previsualizacin")}</span>
              </div>

              {/* Right Side Controls */}
              <div className="flex flex-col gap-3 flex-1 min-w-[180px]">
                <label className="bg-primary hover:bg-primary/95 text-white p-2.5 rounded-lg text-xs font-bold text-center cursor-pointer flex items-center justify-center gap-1.5 shadow-sm transition-all">
                  <Upload className="w-4 h-4" />{t("seleccionarFoto")}<input type="file" ref={fileInputRef} onChange={handleAvatarFileChange} accept="image/*" className="hidden" />
                </label>
                <span className="text-[11px] text-slate-400 leading-relaxed">{t("formatosPermitidosJpgPng")}</span>

                {/* Adjust Zoom Controls */}
                {tempAvatarImg && (
                  <div className="flex flex-col gap-2 mt-2 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">{t("ajustarImagen")}</span>
                    <div className="flex justify-between items-center gap-3">
                      <label className="text-[10px] text-slate-400 font-semibold">Zoom</label>
                      <input
                        type="range"
                        min="100"
                        max="300"
                        value={zoom}
                        onChange={(e) => setZoom(Number(e.target.value))}
                        className="w-[100px] cursor-pointer"
                      />
                    </div>
                    <span className="text-[9.5px] text-slate-400 text-center font-medium mt-1">{t("arrastraLaFotoEn")}</span>
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button variant="outline" size="sm" onClick={() => {
                setTempAvatarImg(null);
                setShowAvatarModal(false);
                setTimeout(() => {
                  setShowSettingsModal(true);
                }, 150);
              }}>{t("cancelar")}</Button>
              <Button variant="default" size="sm" onClick={() => {
                if (tempAvatarImg) {
                  setAvatarImg(tempAvatarImg);
                }
                setShowAvatarModal(false);
                setTimeout(() => {
                  setShowSettingsModal(true);
                }, 150);
              }}>{t("guardarFoto")}</Button>
            </div>
          </div>
        </div>
      )}
      {showHistoryUsersModal && selectedCompanyForHistory && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowHistoryUsersModal(false)}>
          <div className="modal-card-custom max-w-[500px]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" /> Colaboradores de {selectedCompanyForHistory}
              </Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => setShowHistoryUsersModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[350px] overflow-y-auto">
              {(() => {
                const companyUsers = usersList.filter(u => u.empresa === selectedCompanyForHistory);
                if (companyUsers.length === 0) {
                  return (
                    <div className="text-center py-8 text-slate-400 text-xs font-medium">{t("noHayColaboradoresRegistrados")}</div>
                  );
                }
                return (
                  <div className="bg-white border border-slate-100 rounded-[16px] overflow-hidden shadow-xs">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 whitespace-nowrap">
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("nombre")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("rolpuesto")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("acciones")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {companyUsers.map((usr) => (
                          <tr key={usr.id} className="hover:bg-slate-50/50 transition-colors group">
                            <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                              <div className="w-6 h-6 rounded-full bg-gradient-to-r from-blue-100 to-blue-200/60 text-primary font-bold flex items-center justify-center text-[9px] shadow-2xs group-hover:from-primary group-hover:to-primary/90 group-hover:text-white transition-all duration-300">
                                {usr.name.substring(0, 2).toUpperCase()}
                              </div>
                              {usr.name}
                            </td>
                            <td className="p-3 text-slate-500 font-medium">{usr.role}</td>
                            <td className="p-3 text-right">
                              <button
                                onClick={() => {
                                  setShowHistoryUsersModal(false);
                                  setTimeout(() => {
                                    setSelectedUserForHistory(usr.name);
                                    setShowHistoryActivitiesModal(true);
                                  }, 150);
                                }}
                                className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-white cursor-pointer transition-all duration-300 shadow-sm border border-primary/10"
                              >{t("verHistorial")}</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowHistoryUsersModal(false)}>{t("cancelar")}</Button>
            </div>
          </div>
        </div>
      )}

      {showHistoryActivitiesModal && selectedUserForHistory && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => {
          setShowHistoryActivitiesModal(false);
          setTimeout(() => {
            setShowHistoryUsersModal(true);
          }, 150);
        }}>
          <div className="modal-card-custom max-w-[800px] w-[95%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
              <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                <History className="w-4 h-4 text-primary" /> Historial de {selectedUserForHistory}
              </Heading>
              <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => {
                setShowHistoryActivitiesModal(false);
                setTimeout(() => {
                  setShowHistoryUsersModal(true);
                }, 150);
              }}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 max-h-[400px] overflow-y-auto">
              {(() => {
                const userActs = actividades.filter(a => a.user === selectedUserForHistory && ["Aprobada", "Liberada", "Rechazada"].includes(a.status));
                if (userActs.length === 0) {
                  return (
                    <div className="text-center py-10 text-slate-400 text-xs font-medium">{t("noHayActividadesProcesadas")}</div>
                  );
                }
                return (
                  <div className="bg-white border border-slate-100 rounded-[16px] overflow-hidden shadow-xs">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 whitespace-nowrap">
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("actividad")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-center">{t("horas")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("fecha")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px]">{t("evidencia")}</th>
                          <th className="p-3 font-bold text-slate-500 uppercase tracking-wider text-[10px] text-right">{t("estado")}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {userActs.map((act) => (
                          <tr key={act.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="p-3">
                              <div className="flex flex-col gap-0.5">
                                <span className="font-semibold text-slate-800">{act.activity}</span>
                                <span className="text-[9.5px] text-slate-400 font-medium">{act.area}</span>
                              </div>
                            </td>
                            <td className="p-3 text-center font-bold text-slate-700">{act.hours}h</td>
                            <td className="p-3 text-slate-500 font-medium">{act.date}</td>
                            <td className="p-3">
                              <span className="text-blue-600 font-semibold truncate max-w-[120px] inline-block hover:underline cursor-pointer bg-blue-50/50 border border-blue-100/30 px-2 py-0.5 rounded text-[10px]" title={act.evidence || undefined}>
                                {act.evidence}
                              </span>
                            </td>
                            <td className="p-3 text-right">
                              <span className={`px-2 py-0.5 rounded-full text-[9.5px] font-bold border ${act.status === "Liberada" ? "bg-blue-50 border-blue-100 text-primary" :
                                act.status === "Aprobada" ? "bg-green-50 border-green-100 text-green-700" :
                                  "bg-red-50 border-red-100 text-red-600"
                                }`}>
                                {act.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-between bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => {
                setShowHistoryActivitiesModal(false);
                setTimeout(() => {
                  setShowHistoryUsersModal(true);
                }, 150);
              }}>{t("volver")}</Button>
              <Button type="button" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white" onClick={() => {
                setShowHistoryActivitiesModal(false);
              }}>{t("cerrar")}</Button>
            </div>
          </div>
        </div>
      )}
      {showFacturarModal && selectedFacturacionCompany && (() => {
        const foundCompany = empresas.find(e => e.name === selectedFacturacionCompany);

        const companyActs = actividades.filter(act => {
          if (!act.date) return false;
          const [year, month] = act.date.split("-");
          return act.empresa === selectedFacturacionCompany && year === facturacionYear && month === facturacionMonth;
        });

        // Get user details helper
        const getUserDetails = (userName: string) => {
          const found = usersList.find(u => u.name === userName || u.usuario === userName);
          return {
            puesto: found ? found.role || found.puesto || "Colaborador" : "Colaborador",
            tarifa: found && found.tarifaHora ? found.tarifaHora : 120,
            empresaCode: foundCompany?.code || "COMP"
          };
        };

        // Group by area, and then by collaborator
        const areaGroups: Record<string, Record<string, { hours: number; rate: number; total: number; puesto: string; empresaCode: string }>> = {};

        companyActs.forEach(act => {
          const details = getUserDetails(act.user);
          if (!areaGroups[act.area]) {
            areaGroups[act.area] = {};
          }
          if (!areaGroups[act.area][act.user]) {
            areaGroups[act.area][act.user] = {
              hours: 0,
              rate: details.tarifa,
              total: 0,
              puesto: details.puesto,
              empresaCode: details.empresaCode
            };
          }
          areaGroups[act.area][act.user].hours += act.hours;
          areaGroups[act.area][act.user].total += act.hours * details.tarifa;
        });

        // Calculate grandTotal
        let grandTotal = 0;
        Object.values(areaGroups).forEach(collaborators => {
          Object.values(collaborators).forEach(c => {
            grandTotal += c.total;
          });
        });

        const handleTimbrar = () => {
          // Set all activities for this company and month/year to "Liberada"
          setActividades(prev => prev.map(act => {
            if (!act.date) return act;
            const [year, month] = act.date.split("-");
            if (act.empresa === selectedFacturacionCompany && year === facturacionYear && month === facturacionMonth) {
              return { ...act, status: "Liberada" as const };
            }
            return act;
          }));

          // Calculate total hours
          const totalHours = companyActs.reduce((sum, act) => sum + act.hours, 0);

          // Append to facturas list
          const invoiceFolio = `F-${facturacionYear}-${facturacionMonth}-${foundCompany?.code || "COMP"}`;
          setFacturas(prev => [
            {
              id: invoiceFolio,
              folio: invoiceFolio,
              empresa: selectedFacturacionCompany,
              hours: totalHours,
              amount: grandTotal,
              dateRegistro: new Date().toISOString().split('T')[0],
              dateFacturacion: new Date().toISOString().split('T')[0]
            },
            ...prev.filter(f => f.folio !== invoiceFolio) // Overwrite if it already exists
          ]);

          showToastMessage("Factura generada y timbrada con éxito en el SAT.", "success");
          setShowFacturarModal(false);
        };

        return (
          <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowFacturarModal(false)}>
            <div className="modal-card-custom max-w-[850px] w-[95%]" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
                <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-primary" /> Facturación: {selectedFacturacionCompany}
                </Heading>
                <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => setShowFacturarModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col gap-6 max-h-[75vh] overflow-y-auto no-scrollbar bg-slate-50/50">
                {/* Botones de acción */}
                <div className="flex flex-wrap gap-3 justify-center items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-xs">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-slate-200 text-slate-700 hover:bg-slate-50 font-bold"
                    onClick={() => showToastMessage("Descargando XML de la factura...", "info")}
                  >
                    <Upload className="w-3.5 h-3.5 mr-1.5 rotate-180" />{t("descargarXml")}</Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-slate-200 text-slate-700 hover:bg-slate-50 font-bold"
                    onClick={() => showToastMessage("Descargando representación impresa en PDF...", "info")}
                  >
                    <FileText className="w-3.5 h-3.5 mr-1.5" />{t("descargarPdf")}</Button>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    className="bg-primary hover:bg-primary/95 text-white font-bold"
                    onClick={handleTimbrar}
                  >
                    <CheckCircle className="w-3.5 h-3.5 mr-1.5" />{t("facturar")}</Button>
                </div>

                {/* PDF Document Preview container */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Vista previa de la representación impresa (PDF)</span>

                  <div className="bg-white shadow-md border border-slate-200/60 p-8 rounded-2xl text-slate-800 text-[10px] font-sans flex flex-col gap-6 max-w-[650px] mx-auto w-full aspect-[1/1.3] justify-between">
                    <div className="flex flex-col gap-6">
                      {/* Cabecera del PDF */}
                      <div className="flex justify-between items-start">
                        {/* Datos del emisor y factura */}
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-slate-800">{t("sisregaSaDeCv")}</span>
                          <span className="text-[9px] text-slate-400">RFC: SIS120304AA1</span>
                          <span className="text-[9px] text-slate-400">{t("calleDeLaTecnologa")}</span>
                          <div className="mt-2 flex flex-col">
                            <span className="font-bold text-[10px] text-primary">FACTURA N°: F-{facturacionYear}-{facturacionMonth}{foundCompany?.code || "COMP"}</span>
                            <span className="text-[9px] text-slate-500">Fecha: {new Date().toLocaleDateString('es-MX')}</span>
                          </div>
                        </div>

                        {/* Logo de la empresa receptor en la derecha */}
                        <div className="text-right">
                          {foundCompany?.logoUrl ? (
                            <img src={foundCompany.logoUrl} alt="Logo" className="max-h-[50px] object-contain bg-white border border-slate-100 p-1.5 rounded-lg" />
                          ) : (
                            <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center font-black text-slate-400 uppercase border border-slate-100 text-xs">
                              {selectedFacturacionCompany.substring(0, 3)}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Datos del cliente / receptor */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex flex-col gap-0.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{t("clienteReceptor")}</span>
                        <span className="text-slate-800 font-bold text-[10px]">{selectedFacturacionCompany}</span>
                        <span className="text-[9px] text-slate-500">Periodo de consumo: {facturacionMonth}/{facturacionYear}</span>
                      </div>

                      {/* Tabla de desglose */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{t("desgloseDeActividades")}</span>
                        <div className="border border-slate-100 rounded-lg overflow-hidden">
                          <table className="w-full border-collapse text-[9px]">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-100 text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                                <th className="p-2 text-left">Área / Colaborador</th>
                                <th className="p-2 text-left">{t("puesto")}</th>
                                <th className="p-2 text-center">{t("clave")}</th>
                                <th className="p-2 text-center">{t("horas")}</th>
                                <th className="p-2 text-right">{t("tarifaBo")}</th>
                                <th className="p-2 text-right">{t("totalDelMes")}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 bg-white">
                              {Object.entries(areaGroups).map(([areaName, collaborators]) => (
                                <React.Fragment key={areaName}>
                                  {/* Fila separadora de Área */}
                                  <tr className="bg-slate-50/70 font-bold text-slate-800 text-[8.5px]">
                                    <td colSpan={6} className="p-2 border-y border-slate-105 uppercase tracking-wider text-primary font-black">
                                      {areaName}
                                    </td>
                                  </tr>
                                  {/* Colaboradores de este área */}
                                  {Object.entries(collaborators).map(([colabName, data]) => (
                                    <tr key={colabName} className="text-slate-700 hover:bg-slate-50/30 transition-colors">
                                      <td className="p-2 pl-4 font-semibold text-slate-800">{colabName}</td>
                                      <td className="p-2 text-slate-500 font-medium">{data.puesto}</td>
                                      <td className="p-2 text-center font-mono text-[8px] text-slate-500">{data.empresaCode}</td>
                                      <td className="p-2 text-center font-bold text-slate-800">{data.hours} hrs</td>
                                      <td className="p-2 text-right">${data.rate.toFixed(2)}</td>
                                      <td className="p-2 text-right font-bold text-slate-900">${data.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                                    </tr>
                                  ))}
                                </React.Fragment>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Resumen e importes */}
                    <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
                      <div className="flex flex-col gap-0.5 max-w-[200px]">
                        <span className="text-[7px] text-slate-400 uppercase tracking-wider font-semibold">{t("selloDigitalDelSat")}</span>
                        <span className="text-[6px] font-mono text-slate-400 break-all leading-tight">t5g9w/2m9sD9S/dsk9Ksk29Smdl20Sksw92lsodSlsS=</span>
                      </div>

                      <div className="flex flex-col gap-1 text-right min-w-[150px]">
                        <div className="flex justify-between text-slate-500">
                          <span>{t("subtotal")}</span>
                          <span>${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>IVA (16%):</span>
                          <span>${(grandTotal * 0.16).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-slate-950 border-t border-slate-100 pt-1.5">
                          <span>{t("totalGeneral")}</span>
                          <span>${(grandTotal * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex justify-end bg-slate-50 rounded-b-[24px]">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowFacturarModal(false)}>{t("cerrar")}</Button>
              </div>
            </div>
          </div>
        );
      })()}
      {showVerFacturaModal && selectedVerFactura && (() => {
        const foundCompany = empresas.find(e => e.name === selectedVerFactura.empresa);

        // Parse Year and Month from folio (F-YYYY-MM-CODE)
        const folioParts = selectedVerFactura.folio.split("-");
        const year = folioParts.length > 1 ? folioParts[1] : "2026";
        const month = folioParts.length > 2 ? folioParts[2] : "06";

        // Helper to get user details
        const getUserDetails = (userName: string) => {
          const found = usersList.find(u => u.name === userName || u.usuario === userName);
          return {
            puesto: found ? found.role || found.puesto || "Colaborador" : "Colaborador",
            tarifa: found && found.tarifaHora ? found.tarifaHora : 120,
            empresaCode: foundCompany?.code || "COMP"
          };
        };

        const companyActs = actividades.filter(act => {
          if (!act.date) return false;
          const [actYear, actMonth] = act.date.split("-");
          return act.empresa === selectedVerFactura.empresa && actYear === year && actMonth === month;
        });

        // Group by area, and then by collaborator
        const areaGroups: Record<string, Record<string, { hours: number; rate: number; total: number; puesto: string; empresaCode: string }>> = {};

        companyActs.forEach(act => {
          const details = getUserDetails(act.user);
          if (!areaGroups[act.area]) {
            areaGroups[act.area] = {};
          }
          if (!areaGroups[act.area][act.user]) {
            areaGroups[act.area][act.user] = {
              hours: 0,
              rate: details.tarifa,
              total: 0,
              puesto: details.puesto,
              empresaCode: details.empresaCode
            };
          }
          areaGroups[act.area][act.user].hours += act.hours;
          areaGroups[act.area][act.user].total += act.hours * details.tarifa;
        });

        // Calculate grandTotal
        let grandTotal = 0;
        Object.values(areaGroups).forEach(collaborators => {
          Object.values(collaborators).forEach(c => {
            grandTotal += c.total;
          });
        });

        // Fallback to the invoice amount if grandTotal is 0 (i.e. if activities mock database was modified or doesn't have records)
        if (grandTotal === 0) {
          grandTotal = selectedVerFactura.amount;
        }

        return (
          <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowVerFacturaModal(false)}>
            <div className="modal-card-custom max-w-[850px] w-[95%]" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between items-center p-5 border-b border-slate-100 bg-white">
                <Heading level={4} weight="bold" uppercase={false} className="text-slate-800 text-[16px] flex items-center gap-2">
                  <Eye className="w-4 h-4 text-primary" /> Visualizar Factura: {selectedVerFactura.folio}
                </Heading>
                <button className="text-slate-400 hover:text-slate-600 text-lg cursor-pointer" onClick={() => setShowVerFacturaModal(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 flex flex-col gap-6 max-h-[75vh] overflow-y-auto no-scrollbar bg-slate-50/50">
                {/* Botones de descarga */}
                <div className="flex flex-wrap gap-3 justify-center items-center p-4 bg-white border border-slate-100 rounded-2xl shadow-xs">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-slate-200 text-slate-700 hover:bg-slate-50 font-bold"
                    onClick={() => showToastMessage("Descargando XML de la factura...", "info")}
                  >
                    <Upload className="w-3.5 h-3.5 mr-1.5 rotate-180" />{t("descargarXml")}</Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-slate-200 text-slate-700 hover:bg-slate-50 font-bold"
                    onClick={() => showToastMessage("Descargando representación impresa en PDF...", "info")}
                  >
                    <FileText className="w-3.5 h-3.5 mr-1.5" />{t("descargarPdf")}</Button>
                </div>

                {/* PDF Document Preview container */}
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider pl-1">Vista previa de la representación impresa (PDF)</span>

                  <div className="bg-white shadow-md border border-slate-200/60 p-8 rounded-2xl text-slate-800 text-[10px] font-sans flex flex-col gap-6 max-w-[650px] mx-auto w-full aspect-[1/1.3] justify-between">
                    <div className="flex flex-col gap-6">
                      {/* Cabecera del PDF */}
                      <div className="flex justify-between items-start">
                        {/* Datos del emisor y factura */}
                        <div className="flex flex-col gap-1">
                          <span className="text-xs font-bold text-slate-800">{t("sisregaSaDeCv")}</span>
                          <span className="text-[9px] text-slate-400">RFC: SIS120304AA1</span>
                          <span className="text-[9px] text-slate-400">{t("calleDeLaTecnologa")}</span>
                          <div className="mt-2 flex flex-col">
                            <span className="font-bold text-[10px] text-primary">FACTURA N°: {selectedVerFactura.folio}</span>
                            <span className="text-[9px] text-slate-500">Fecha Facturación: {selectedVerFactura.dateFacturacion}</span>
                            <span className="text-[9px] text-slate-500">Fecha Registro: {selectedVerFactura.dateRegistro}</span>
                          </div>
                        </div>

                        {/* Logo de la empresa receptor en la derecha */}
                        <div className="text-right">
                          {foundCompany?.logoUrl ? (
                            <img src={foundCompany.logoUrl} alt="Logo" className="max-h-[50px] object-contain bg-white border border-slate-100 p-1.5 rounded-lg" />
                          ) : (
                            <div className="w-16 h-16 bg-slate-50 rounded-xl flex items-center justify-center font-black text-slate-400 uppercase border border-slate-100 text-xs">
                              {selectedVerFactura.empresa.substring(0, 3)}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Datos del cliente / receptor */}
                      <div className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex flex-col gap-0.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{t("clienteReceptor")}</span>
                        <span className="text-slate-800 font-bold text-[10px]">{selectedVerFactura.empresa}</span>
                        <span className="text-[9px] text-slate-500">Periodo de consumo: {month}/{year}</span>
                      </div>

                      {/* Tabla de desglose */}
                      <div className="flex flex-col gap-1.5">
                        <span className="text-[8px] font-bold text-slate-400 uppercase tracking-wider">{t("desgloseDeActividades")}</span>
                        <div className="border border-slate-100 rounded-lg overflow-hidden">
                          <table className="w-full border-collapse text-[9px]">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-100 text-[8px] text-slate-500 font-bold uppercase tracking-wider">
                                <th className="p-2 text-left">Área / Colaborador</th>
                                <th className="p-2 text-left">{t("puesto")}</th>
                                <th className="p-2 text-center">{t("clave")}</th>
                                <th className="p-2 text-center">{t("horas")}</th>
                                <th className="p-2 text-right">{t("tarifaBo")}</th>
                                <th className="p-2 text-right">{t("totalDelMes")}</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 bg-white">
                              {Object.keys(areaGroups).length > 0 ? (
                                Object.entries(areaGroups).map(([areaName, collaborators]) => (
                                  <React.Fragment key={areaName}>
                                    <tr className="bg-slate-50/70 font-bold text-slate-800 text-[8.5px]">
                                      <td colSpan={6} className="p-2 border-y border-slate-105 uppercase tracking-wider text-primary font-black">
                                        {areaName}
                                      </td>
                                    </tr>
                                    {Object.entries(collaborators).map(([colabName, data]) => (
                                      <tr key={colabName} className="text-slate-700 hover:bg-slate-50/30 transition-colors">
                                        <td className="p-2 pl-4 font-semibold text-slate-800">{colabName}</td>
                                        <td className="p-2 text-slate-500 font-medium">{data.puesto}</td>
                                        <td className="p-2 text-center font-mono text-[8px] text-slate-500">{data.empresaCode}</td>
                                        <td className="p-2 text-center font-bold text-slate-800">{data.hours} hrs</td>
                                        <td className="p-2 text-right">${data.rate.toFixed(2)}</td>
                                        <td className="p-2 text-right font-bold text-slate-900">${data.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                                      </tr>
                                    ))}
                                  </React.Fragment>
                                ))
                              ) : (
                                <tr>
                                  <td colSpan={6} className="p-4 text-center text-slate-400 font-medium">
                                    Resumen global: {selectedVerFactura.hours} horas registradas en el periodo.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>

                    {/* Resumen e importes */}
                    <div className="border-t border-slate-100 pt-4 flex justify-between items-end">
                      <div className="flex flex-col gap-0.5 max-w-[200px]">
                        <span className="text-[7px] text-slate-400 uppercase tracking-wider font-semibold">{t("selloDigitalDelSat")}</span>
                        <span className="text-[6px] font-mono text-slate-400 break-all leading-tight">t5g9w/2m9sD9S/dsk9Ksk29Smdl20Sksw92lsodSlsS=</span>
                      </div>

                      <div className="flex flex-col gap-1 text-right min-w-[150px]">
                        <div className="flex justify-between text-slate-500">
                          <span>{t("subtotal")}</span>
                          <span>${grandTotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-slate-500">
                          <span>IVA (16%):</span>
                          <span>${(grandTotal * 0.16).toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                        </div>
                        <div className="flex justify-between text-xs font-bold text-slate-950 border-t border-slate-100 pt-1.5">
                          <span>{t("totalGeneral")}</span>
                          <span>${(grandTotal * 1.16).toLocaleString('en-US', { minimumFractionDigits: 2 })} USD</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-100 flex justify-end bg-slate-50 rounded-b-[24px]">
                <Button type="button" variant="outline" size="sm" onClick={() => setShowVerFacturaModal(false)}>{t("cerrar")}</Button>
              </div>
            </div>
          </div>
        );
      })()}

      {showEditUserModal && editingUser && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditUserModal(false)}>
          <form onSubmit={handleEditUser} className="modal-card-custom max-w-[850px] w-[95%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary" />{t("editarUsuario1")}</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditUserModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-5 max-h-[70vh] overflow-y-auto no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Nombre */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("nombre1")}</label>
                  <input
                    type="text"
                    required
                    placeholder={t("ejJuan")}
                    value={editingUser.nombre || ""}
                    onChange={(e) => {
                      const updatedNombre = e.target.value;
                      setEditingUser(prev => {
                        if (!prev) return null;
                        const generatedEmail = generateFormattedEmail(
                          updatedNombre,
                          prev.apellidoPaterno || "",
                          prev.apellidoMaterno || "",
                          prev.empresa || ""
                        );
                        return { ...prev, nombre: updatedNombre, usuario: generatedEmail };
                      });
                    }}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Apellido Paterno */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("apellidoPaterno1")}</label>
                  <input
                    type="text"
                    required
                    placeholder={t("ejPrez")}
                    value={editingUser.apellidoPaterno || ""}
                    onChange={(e) => {
                      const updatedAP = e.target.value;
                      setEditingUser(prev => {
                        if (!prev) return null;
                        const generatedEmail = generateFormattedEmail(
                          prev.nombre || "",
                          updatedAP,
                          prev.apellidoMaterno || "",
                          prev.empresa || ""
                        );
                        return { ...prev, apellidoPaterno: updatedAP, usuario: generatedEmail };
                      });
                    }}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Apellido Materno */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("apellidoMaterno")}</label>
                  <input
                    type="text"
                    placeholder={t("ejGmez")}
                    value={editingUser.apellidoMaterno || ""}
                    onChange={(e) => {
                      const updatedAM = e.target.value;
                      setEditingUser(prev => {
                        if (!prev) return null;
                        const generatedEmail = generateFormattedEmail(
                          prev.nombre || "",
                          prev.apellidoPaterno || "",
                          updatedAM,
                          prev.empresa || ""
                        );
                        return { ...prev, apellidoMaterno: updatedAM, usuario: generatedEmail };
                      });
                    }}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Área */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Área</label>
                  <select
                    value={editingUser.area || ""}
                    onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, area: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {areas.map(a => <option key={a.id} value={a.name}>{a.name}</option>)}
                  </select>
                </div>

                {/* Puesto */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("puesto")}</label>
                  <select
                    value={editingUser.puesto || ""}
                    onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, puesto: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {puestos.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                </div>

                {/* Tarifa por hora */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Tarifa por Hora ($)</label>
                  <input
                    type="number"
                    value={editingUser.tarifaHora || ""}
                    onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, tarifaHora: Number(e.target.value) }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary"
                  />
                </div>

                {/* Tipo de usuario */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("tipoDeUsuario")}</label>
                  <select
                    value={editingUser.tipoUsuario || editingUser.role || "Colaborador"}
                    onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, tipoUsuario: e.target.value, role: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    <option value="Colaborador">{t("colaborador")}</option>
                    <option value="Supervisor">{t("supervisor")}</option>
                    <option value="Gerente">{t("gerente")}</option>
                  </select>
                </div>

                {/* Estado */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("estado")}</label>
                  <select
                    value={editingUser.estado || "Activo"}
                    onChange={(e) => setEditingUser(prev => prev ? ({ ...prev, estado: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    <option value="Activo">{t("activo")}</option>
                    <option value="Inactivo">{t("inactivo")}</option>
                  </select>
                </div>

                {/* Empresa */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("empresa")}</label>
                  <select
                    value={editingUser.empresa || ""}
                    onChange={(e) => {
                      const updatedEmpresa = e.target.value;
                      setEditingUser(prev => {
                        if (!prev) return null;
                        const generatedEmail = generateFormattedEmail(
                          prev.nombre || "",
                          prev.apellidoPaterno || "",
                          prev.apellidoMaterno || "",
                          updatedEmpresa
                        );
                        return { ...prev, empresa: updatedEmpresa, usuario: generatedEmail };
                      });
                    }}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none cursor-pointer focus:border-primary"
                  >
                    {empresas.map(emp => <option key={emp.id} value={emp.name}>{emp.name}</option>)}
                  </select>
                </div>

                {/* Usuario (Email) */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">Usuario (Email)</label>
                  <input
                    type="email"
                    readOnly
                    placeholder={t("seAutogenera")}
                    value={editingUser.usuario || ""}
                    className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 text-xs text-slate-500 outline-none cursor-not-allowed"
                  />
                </div>

                {/* Contraseña */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase text-slate-500 tracking-wider">{t("contrasea")}</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      readOnly
                      value={getMaskedPassword(editingUser.password || "", showPassword)}
                      className="border border-slate-200 bg-slate-50 rounded-lg p-2.5 pr-20 text-xs text-slate-500 outline-none w-full cursor-not-allowed"
                    />
                    <div className="absolute right-2 flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          if (editingUser.password) {
                            navigator.clipboard.writeText(editingUser.password);
                            showToastMessage("¡Contraseña copiada al portapapeles!", "success");
                          }
                        }}
                        className="p-1.5 rounded-md text-slate-400 hover:text-primary hover:bg-slate-100 transition-all cursor-pointer"
                        title={t("copiarContrasea")}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
                        title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
                      >
                        {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditUserModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {showEditActivityModal && editingActivity && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowEditActivityModal(false)}>
          <form onSubmit={handleEditActivity} className="modal-card-custom max-w-[550px] w-[95%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Edit className="w-4 h-4 text-primary" />Editar Registro de Actividad</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowEditActivityModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">{t("ttuloDeActividadTarea")}</label>
                <input
                  type="text"
                  required
                  placeholder={t("ejRediseoDelDashboard")}
                  value={editingActivity.activity}
                  onChange={(e) => setEditingActivity(prev => prev ? ({ ...prev, activity: e.target.value }) : null)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("horasInvertidas")}</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="8"
                    value={editingActivity.hours}
                    onChange={(e) => setEditingActivity(prev => prev ? ({ ...prev, hours: Number(e.target.value) }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("fechaDeRealizacin")}</label>
                  <input
                    type="date"
                    required
                    value={editingActivity.date}
                    onChange={(e) => setEditingActivity(prev => prev ? ({ ...prev, date: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">{t("empresaProyecto")}</label>
                  <select
                    value={editingActivity.empresa}
                    onChange={(e) => setEditingActivity(prev => prev ? ({ ...prev, empresa: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary transition-colors"
                  >
                    {empresas.map(emp => (
                      <option key={emp.id} value={emp.name}>{emp.name}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-600">Área Organizacional</label>
                  <select
                    value={editingActivity.area}
                    onChange={(e) => setEditingActivity(prev => prev ? ({ ...prev, area: e.target.value }) : null)}
                    className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 bg-white outline-none cursor-pointer focus:border-primary transition-colors"
                  >
                    {areas.map(a => (
                      <option key={a.id} value={a.name}>{a.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Evidencia (PDF, Imagen, ZIP)</label>
                {!editingActivity.evidence ? (
                  <div className="border-2 border-dashed border-slate-200 hover:border-primary/40 rounded-xl p-5 flex flex-col items-center justify-center gap-2 hover:bg-primary/5 transition-all cursor-pointer relative bg-slate-50/50">
                    <Upload className="w-6 h-6 text-slate-400" />
                    <span className="text-[11px] font-semibold text-slate-700">{t("arrastraArchivosAquO")}</span>
                    <span className="text-[9px] text-slate-400">{t("tamaoMximoDeArchivo")}</span>
                    <input
                      type="file"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) {
                          setEditingActivity(prev => prev ? ({ ...prev, evidence: f.name }) : null);
                        }
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 p-2 py-1.5 rounded-lg text-emerald-800 text-[11px] font-medium mt-1">
                    <span className="flex items-center gap-1.5 truncate">
                      <Check className="w-3.5 h-3.5 text-emerald-600" /> {editingActivity.evidence}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEditingActivity(prev => prev ? ({ ...prev, evidence: null }) : null)}
                      className="text-emerald-700 hover:text-emerald-900 font-bold cursor-pointer"
                    >
                      &times;
                    </button>
                  </div>
                )}
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowEditActivityModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-primary hover:bg-primary/95 text-white">{t("guardarCambios")}</Button>
            </div>
          </form>
        </div>
      )}

      {showRejectModal && rejectingActivity && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowRejectModal(false)}>
          <form onSubmit={handleConfirmReject} className="modal-card-custom max-w-[450px] w-[95%]" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500" />Rechazar Actividad</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowRejectModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex flex-col gap-4">
              <div className="text-xs text-slate-600 bg-slate-50 border border-slate-100 p-3 rounded-lg leading-relaxed">
                Estás rechazando la actividad <strong>{rejectingActivity.activity}</strong> de <strong>{rejectingActivity.user}</strong>.
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-slate-600">Observaciones / Motivo de Rechazo *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Escribe aquí el motivo por el cual rechazas esta actividad..."
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  className="border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 outline-none focus:border-primary transition-colors resize-none"
                />
              </div>
            </div>
            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
              <Button type="button" variant="outline" size="sm" onClick={() => setShowRejectModal(false)}>{t("cancelar")}</Button>
              <Button type="submit" variant="default" size="sm" className="bg-red-600 hover:bg-red-700 text-white font-bold">{t("rechazar")}</Button>
            </div>
          </form>
        </div>
      )}

      {showActivityDetailsModal && viewingActivityDetails && (
        <div className="modal-overlay-custom active animate-fade-in" onClick={() => setShowActivityDetailsModal(false)}>
          <div className="modal-card-custom max-w-[850px] w-[95%] flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center p-5 border-b border-slate-100">
              <Heading level={4} weight="bold" className="text-slate-800 text-[16px] flex items-center gap-2">
                <Eye className="w-4 h-4 text-primary" />Detalles de la Actividad</Heading>
              <button type="button" className="text-slate-400 hover:text-slate-600 text-lg" onClick={() => setShowActivityDetailsModal(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6 flex flex-col md:flex-row gap-6 max-h-[70vh] overflow-y-auto no-scrollbar">
              {/* Left Side: Activity Data */}
              <div className="flex-1 flex flex-col gap-4">
                <div className="flex flex-col gap-1 pb-3 border-b border-slate-100">
                  <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Título de la Actividad</span>
                  <span className="text-sm font-bold text-slate-800">{viewingActivityDetails.activity}</span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Colaborador</span>
                    <span className="text-xs font-semibold text-slate-700">{viewingActivityDetails.user}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Fecha</span>
                    <span className="text-xs font-semibold text-slate-700">{viewingActivityDetails.date}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Horas Registradas</span>
                    <span className="text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded w-fit">{viewingActivityDetails.hours} h</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Estado Actual</span>
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border w-fit ${
                      viewingActivityDetails.status === "Liberada" ? "bg-blue-50 border-blue-100 text-primary" :
                      viewingActivityDetails.status === "Aprobada" ? "bg-green-50 border-green-100 text-green-700" :
                      viewingActivityDetails.status === "Rechazada" ? "bg-red-50 border-red-100 text-red-600" :
                      "bg-amber-50 border-amber-100 text-amber-700"
                    }`}>{viewingActivityDetails.status}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Empresa / Proyecto</span>
                    <span className="text-xs font-semibold text-slate-700">{viewingActivityDetails.empresa}</span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Área Organizacional</span>
                    <span className="text-xs font-semibold text-slate-700">{viewingActivityDetails.area}</span>
                  </div>
                </div>

                {viewingActivityDetails.description && (
                  <div className="flex flex-col gap-1 pt-2 border-t border-slate-55">
                    <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Descripción / Observaciones</span>
                    <span className="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed">{viewingActivityDetails.description}</span>
                  </div>
                )}

                {viewingActivityDetails.status === "Rechazada" && viewingActivityDetails.reason && (
                  <div className="bg-red-50/50 border border-red-100/50 rounded-xl p-3 text-xs text-red-600 mt-2">
                    <strong className="block mb-1">Motivo de Rechazo:</strong>
                    {viewingActivityDetails.reason}
                  </div>
                )}
              </div>

              {/* Right Side: Evidence Preview */}
              <div className="flex-1 flex flex-col gap-3 min-w-[280px]">
                <span className="text-[10px] font-bold uppercase text-slate-400 tracking-wider">Previsualización de la Evidencia</span>
                {viewingActivityDetails.evidence ? (
                  <div className="border border-slate-200 rounded-2xl overflow-hidden flex flex-col h-full bg-slate-50 min-h-[220px]">
                    <div className="flex items-center justify-between p-3 bg-white border-b border-slate-100 text-xs font-semibold text-slate-700">
                      <span className="flex items-center gap-1.5 truncate max-w-[200px]">
                        <FileText className="w-4 h-4 text-primary shrink-0" />
                        {viewingActivityDetails.evidence}
                      </span>
                      <a
                        href="#"
                        onClick={(e) => {
                          e.preventDefault();
                          showToastMessage("Descargando archivo de evidencia...", "success");
                        }}
                        className="text-primary hover:underline cursor-pointer"
                      >Descargar</a>
                    </div>
                    {/* Simulated document representation / preview */}
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center gap-3">
                      <div className="w-16 h-20 bg-white border border-slate-200 rounded-lg shadow-sm flex items-center justify-center relative">
                        <div className="absolute top-0 left-0 right-0 h-4 bg-primary rounded-t-lg"></div>
                        <FileText className="w-8 h-8 text-slate-400 mt-4" />
                      </div>
                      <span className="text-xs font-bold text-slate-700">{viewingActivityDetails.evidence}</span>
                      <span className="text-[10px] text-slate-400 font-medium">Tipo de Documento: Evidencia Digital Cargada</span>
                    </div>
                  </div>
                ) : (
                  <div className="border border-slate-200 border-dashed rounded-2xl flex flex-col items-center justify-center p-8 text-center gap-2 h-full bg-slate-50/50 min-h-[220px]">
                    <AlertCircle className="w-8 h-8 text-slate-300" />
                    <span className="text-xs font-bold text-slate-600">Sin evidencia registrada</span>
                    <span className="text-[10px] text-slate-400 max-w-[200px] font-medium">Esta actividad fue registrada sin archivos adjuntos.</span>
                  </div>
                )}
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50 rounded-b-[24px]">
              {viewingActivityDetails.status === "Pendiente" && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    onClick={() => {
                      setShowActivityDetailsModal(false);
                      setRejectingActivity(viewingActivityDetails);
                      setRejectReason("");
                      setShowRejectModal(true);
                    }}
                  >{t("rechazar")}</Button>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    className="bg-green-600 hover:bg-green-700 text-white font-bold cursor-pointer"
                    onClick={() => {
                      setActividades(prev => prev.map(a => a.id === viewingActivityDetails.id ? { ...a, status: "Aprobada" } : a));
                      setShowActivityDetailsModal(false);
                      showToastMessage("Actividad aprobada", "success");
                    }}
                  >{t("aprobar")}</Button>
                </>
              )}
              {viewingActivityDetails.status === "Aprobada" && (
                <>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                    onClick={() => {
                      setShowActivityDetailsModal(false);
                      setRejectingActivity(viewingActivityDetails);
                      setRejectReason("");
                      setShowRejectModal(true);
                    }}
                  >{t("rechazar")}</Button>
                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    className="bg-primary hover:bg-primary/95 text-white font-bold cursor-pointer"
                    onClick={() => {
                      setActividades(prev => prev.map(a => a.id === viewingActivityDetails.id ? { ...a, status: "Liberada" } : a));
                      setShowActivityDetailsModal(false);
                      showToastMessage("Actividad liberada", "success");
                    }}
                  >{t("liberar")}</Button>
                </>
              )}
              <Button type="button" variant="outline" size="sm" className="border-slate-200 cursor-pointer" onClick={() => setShowActivityDetailsModal(false)}>{t("cerrar")}</Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Role Switcher Button */}
      <div
        ref={floatingRef}
        style={{
          position: "fixed",
          left: `${floatingPos.x}px`,
          top: `${floatingPos.y}px`,
          zIndex: 9999
        }}
        className="flex flex-col items-end gap-2 pointer-events-auto"
      >
        <button
          type="button"
          onMouseDown={handleFloatingMouseDown}
          onTouchStart={handleFloatingTouchStart}
          onTouchMove={handleFloatingTouchMove}
          onTouchEnd={handleFloatingTouchEnd}
          onClick={() => {
            if (!dragged) {
              setShowFloatingMenu(!showFloatingMenu);
            }
          }}
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-blue-500 text-white flex items-center justify-center shadow-lg hover:shadow-xl cursor-grab active:cursor-grabbing hover:scale-105 transition-all border-2 border-white/20"
        >
          <Sliders className="w-5 h-5" />
        </button>

        {showFloatingMenu && (
          <div className="bg-white border border-slate-100 rounded-2xl p-2.5 shadow-xl flex flex-col gap-1.5 min-w-[130px] animate-fade-in">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider px-2 block mb-1">Simular Rol</span>
            {[
              { id: "superadmin", label: "Super Admin", name: "Super Admin" },
              { id: "admin", label: "Admin", name: "Admin" },
              { id: "gerente", label: "Gerente", name: "Gerente" },
              { id: "usuario", label: "Usuario", name: "Colaborador" }
            ].map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  handleSetSimulatedRole(r.name);
                  showToastMessage(`Rol simulado: ${r.label}`, "success");
                  setShowFloatingMenu(false);
                }}
                className={`text-left text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors hover:bg-slate-50 ${simulatedRole === r.name ? "text-primary bg-blue-50/50" : "text-slate-700"
                  }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Floating Toast Notification matching Login Screen Style */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 animate-toast-slide pointer-events-none">
          <div className={`flex items-center gap-3 p-4 rounded-xl shadow-lg border text-xs font-semibold max-w-sm pointer-events-auto bg-white ${toast.type === "error"
            ? "border-red-100 text-red-700 bg-gradient-to-r from-white to-red-50/20"
            : toast.type === "info"
              ? "border-blue-100 text-primary bg-gradient-to-r from-white to-blue-50/20"
              : "border-emerald-100 text-emerald-800 bg-gradient-to-r from-white to-emerald-50/20"
            }`}>
            <div className={`w-6 h-6 rounded-full flex items-center justify-center ${toast.type === "error" ? "bg-red-100 text-red-600" : toast.type === "info" ? "bg-blue-100 text-primary" : "bg-emerald-100 text-emerald-600"
              }`}>
              {toast.type === "error" ? <AlertCircle className="w-4.5 h-4.5" /> : toast.type === "info" ? <AlertCircle className="w-4.5 h-4.5" /> : <Check className="w-4.5 h-4.5" />}
            </div>
            <div className="flex-1">{toast.message}</div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="text-slate-400 hover:text-slate-600 transition-colors p-1"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { CalendarRange, CheckSquare, Clock } from "lucide-react";
import Logo from "@/components/ui/Logo";

export function BrandPanel() {
  const highlights = [
    {
      icon: Clock,
      title: "Registro rápido",
      description: "Marca tu entrada y salida en un clic.",
    },
    {
      icon: CalendarRange,
      title: "Tus horas al día",
      description: "Historial de tiempo acumulado en tiempo real.",
    },
    {
      icon: CheckSquare,
      title: "Tus actividades",
      description: "Vincula tus horas directas a tus tareas diarias.",
    },
  ];

  return (
    <aside className="relative hidden flex-col overflow-hidden bg-primary rounded-r-xl pt-5 px-10 pb-10 text-white lg:flex h-full min-h-[90vh]">
      {/* Fondo azul completo con destellos verde muy sutiles */}
      <div className="absolute -left-10 -top-10 size-[120%] rounded-full bg-radial from-emerald-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute -right-20 -bottom-20 size-[100%] rounded-full bg-radial from-green-500/10 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute left-1/4 top-1/4 size-[90%] rounded-full bg-radial from-emerald-400/5 to-transparent blur-3xl pointer-events-none" />

      <div className="relative pt-4 pb-6 pl-12">
        <Logo variant="light" className="h-8 lg:h-11" />
      </div>

      <div className="relative flex flex-col gap-8 mt-6 mb-auto pl-12">
        <div className="flex flex-col gap-2">
          <h2 className="text-pretty text-3xl font-semibold leading-tight tracking-tight">
            Tu tiempo, registrado sin esfuerzo.
          </h2>
          <p className="max-w-md text-pretty text-sm leading-relaxed text-white/80">
            Marca asistencia, organiza tus tareas diarias y consulta tus horas acumuladas en segundos.
          </p>
        </div>

        <ul className="flex flex-col gap-5">
          {highlights.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex items-start gap-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                <Icon className="size-4.5" aria-hidden="true" />
              </span>
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold">{title}</span>
                <span className="text-sm leading-relaxed text-white/75">
                  {description}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <p className="relative text-xs text-white/60 mt-auto pt-6 pl-12">
        SISREGA • Sistema de Registro de Asistencia
      </p>
    </aside>
  );
}

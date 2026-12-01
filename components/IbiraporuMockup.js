// Ilustração demonstrativa do Ibiraporu.
// Todos os nomes e números são FICTÍCIOS e servem apenas para representar
// visualmente as funcionalidades, sem expor dados, telas internas ou clientes reais.

const nav = ["Visão geral", "Importações", "Bases de dados", "Indicadores", "Análise com IA", "Empresas e acessos"];

const kpis = [
  { label: "Registros", value: "12.480", delta: "+8%" },
  { label: "Arquivos", value: "34", delta: "+5" },
  { label: "Validados", value: "98,6%", delta: "+1,2 p.p." },
];

const bars = [38, 52, 44, 61, 57, 72, 66, 80, 74, 88, 83, 94];

const files = [
  { name: "vendas.xlsx", status: "Validado", ok: true },
  { name: "clientes.csv", status: "Validado", ok: true },
  { name: "estoque.xlsx", status: "3 alertas", ok: false },
];

export default function IbiraporuMockup() {
  return (
    <div
      role="img"
      aria-label="Ilustração do painel do Ibiraporu com dados fictícios: indicadores, gráfico de evolução, arquivos importados e um resumo gerado por IA."
      className="flex select-none text-[10px] leading-tight text-muted sm:text-[11px]"
    >
      <aside className="hidden w-[132px] shrink-0 flex-col gap-0.5 border-r border-line bg-white/[0.015] p-3 sm:flex">
        <div className="mb-3 flex items-center gap-2 px-1.5">
          <span className="grid size-5 place-items-center rounded-md bg-accent/20 text-[9px] font-semibold text-accent">I</span>
          <span className="font-medium text-fg">Ibiraporu</span>
        </div>
        {nav.map((item, i) => (
          <span
            key={item}
            className={`rounded-md px-2 py-1.5 ${i === 0 ? "bg-white/[0.06] text-fg" : "text-subtle"}`}
          >
            {item}
          </span>
        ))}
      </aside>

      <div className="min-w-0 flex-1 p-3 sm:p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-[9px] uppercase tracking-wider text-subtle">Empresa</p>
            <p className="font-medium text-fg">Empresa Exemplo Ltda. ▾</p>
          </div>
          <span className="rounded-md border border-line px-2 py-1 text-subtle">Últimos 12 meses</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-lg border border-line bg-white/[0.02] p-2 sm:p-2.5">
              <p className="truncate text-subtle">{k.label}</p>
              <p className="mt-1 text-sm font-semibold text-fg sm:text-base">{k.value}</p>
              <p className="mt-0.5 text-ok">{k.delta}</p>
            </div>
          ))}
        </div>

        <div className="mt-2 grid gap-2 sm:grid-cols-5">
          <div className="rounded-lg border border-line bg-white/[0.02] p-2.5 sm:col-span-3">
            <p className="mb-2 text-fg">Evolução de registros</p>
            <div className="flex h-20 items-end gap-[3px] sm:h-24">
              {bars.map((h, i) => (
                <span
                  key={i}
                  className={`flex-1 rounded-t-[2px] ${i === bars.length - 1 ? "bg-accent" : "bg-accent/35"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-line bg-white/[0.02] p-2.5 sm:col-span-2">
            <p className="mb-2 text-fg">Importações recentes</p>
            <ul className="space-y-1.5">
              {files.map((f) => (
                <li key={f.name} className="flex items-center justify-between gap-2">
                  <span className="truncate">{f.name}</span>
                  <span className={`shrink-0 ${f.ok ? "text-ok" : "text-warn"}`}>{f.status}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-2 rounded-lg border border-accent/20 bg-accent/[0.05] p-2.5">
          <p className="mb-1 flex items-center gap-1.5 text-accent">✦ Resumo com IA</p>
          <p className="text-muted">
            O volume de registros cresceu nos últimos meses. A base de estoque possui 3 campos com formato
            inconsistente que podem ser revisados.
          </p>
        </div>
      </div>
    </div>
  );
}

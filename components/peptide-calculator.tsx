"use client";

import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type CalculatorMode = "peptideo" | "retatrutida" | "tirzepatida" | "hormonio";

const RETATRUTIDA_DOSES = [
  { label: "0,5 mg", value: 0.5 },
  { label: "1 mg", value: 1 },
  { label: "1,5 mg", value: 1.5 },
  { label: "2 mg", value: 2 },
  { label: "2,5 mg", value: 2.5 },
  { label: "3 mg", value: 3 },
  { label: "4 mg", value: 4 },
  { label: "5 mg", value: 5 },
];

const TIRZEPATIDA_FRASCO_DOSES = [
  { label: "5 mg", value: 5 },
  { label: "7,5 mg", value: 7.5 },
  { label: "10 mg", value: 10 },
  { label: "12,5 mg", value: 12.5 },
  { label: "15 mg", value: 15 },
];

const TIRZEPATIDA_APLICACAO_DOSES = [
  { label: "2,5 mg", value: 2.5 },
  { label: "5 mg", value: 5 },
  { label: "7,5 mg", value: 7.5 },
  { label: "10 mg", value: 10 },
  { label: "12,5 mg", value: 12.5 },
  { label: "15 mg", value: 15 },
];

export function PeptideCalculator() {
  const [mode, setMode] = useState<CalculatorMode>("peptideo");

  // Peptideo mode states
  const [vialDose, setVialDose] = useState<string>("10");
  const [applicationDose, setApplicationDose] = useState<string>("5");
  const [syringeSize, setSyringeSize] = useState<number>(100);
  const [result, setResult] = useState<number | null>(null);

  // Retatrutida mode states
  const [clicksTo2_5mg, setClicksTo2_5mg] = useState<string>("19");
  const [selectedDose, setSelectedDose] = useState<string>("");
  const [clicksResult, setClicksResult] = useState<number | null>(null);

  // Tirzepatida mode states
  const [tirzeFrascoDose, setTirzeFrascoDose] = useState<string>("");
  const [tirzeSelectedDose, setTirzeSelectedDose] = useState<string>("");
  const [tirzeClicksResult, setTirzeClicksResult] = useState<number | null>(null);

  // Hormonio mode states
  const [mgPerMl, setMgPerMl] = useState<string>("400");
  const [desiredMg, setDesiredMg] = useState<string>("");
  const [mlResult, setMlResult] = useState<number | null>(null);

  // Calculo para peptideo
  useEffect(() => {
    if (mode !== "peptideo") return;

    const vial = parseFloat(vialDose);
    const application = parseFloat(applicationDose);

    if (!isNaN(vial) && !isNaN(application) && vial > 0 && application > 0) {
      const percentage = (application / vial) * 100;
      const uiNeeded = (percentage / 100) * syringeSize;
      setResult(Math.round(uiNeeded));
    } else {
      setResult(null);
    }
  }, [vialDose, applicationDose, syringeSize, mode]);

  // Calculo para Retatrutida
  useEffect(() => {
    if (mode !== "retatrutida") return;

    const clicks = parseFloat(clicksTo2_5mg);
    const dose = parseFloat(selectedDose);

    if (!isNaN(clicks) && !isNaN(dose) && clicks > 0 && dose > 0) {
      // Regra de 3: se X clicks = 2.5mg, quantos clicks para Y mg?
      const clicksNeeded = (clicks * dose) / 2.5;
      setClicksResult(Math.round(clicksNeeded));
    } else {
      setClicksResult(null);
    }
  }, [clicksTo2_5mg, selectedDose, mode]);

  // Calculo para Tirzepatida
  useEffect(() => {
    if (mode !== "tirzepatida") return;

    const frascoDose = parseFloat(tirzeFrascoDose);
    const aplicacaoDose = parseFloat(tirzeSelectedDose);

    if (!isNaN(frascoDose) && !isNaN(aplicacaoDose) && frascoDose > 0 && aplicacaoDose > 0) {
      // Caneta de Tirzepatida tem 37 clicks para dose maxima
      // Regra de 3: se 37 clicks = dose do frasco, quantos clicks para dose desejada?
      const clicksNeeded = (37 * aplicacaoDose) / frascoDose;
      setTirzeClicksResult(Math.round(clicksNeeded));
    } else {
      setTirzeClicksResult(null);
    }
  }, [tirzeFrascoDose, tirzeSelectedDose, mode]);

  // Calculo para Hormonio
  useEffect(() => {
    if (mode !== "hormonio") return;

    const concentration = parseFloat(mgPerMl);
    const desired = parseFloat(desiredMg);

    if (!isNaN(concentration) && !isNaN(desired) && concentration > 0 && desired > 0) {
      // Calculo: ml = mg desejado / concentracao por ml
      const mlNeeded = desired / concentration;
      setMlResult(mlNeeded);
    } else {
      setMlResult(null);
    }
  }, [mgPerMl, desiredMg, mode]);

  const syringeSizes = [30, 50, 100];
  const fillPercentage =
    result !== null ? Math.min((result / syringeSize) * 100, 100) : 0;

  return (
    <div className="w-full max-w-md mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-primary">Calculadora</h1>
        <p className="text-sm text-muted-foreground">
          {mode === "peptideo"
            ? "Calcule suas doses de peptideos"
            : mode === "retatrutida"
              ? "Calcule suas doses de Retatrutida"
              : mode === "tirzepatida"
                ? "Calcule suas doses de Tirzepatida"
                : "Calcule suas doses de Hormonio"}
        </p>

      </div>

      {/* Mode Toggle */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setMode("peptideo")}
          className={`py-3 text-sm font-medium transition-colors rounded-lg border border-border ${
            mode === "peptideo"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-secondary/50"
          }`}
        >
          Peptideo
        </button>
        <button
          type="button"
          onClick={() => setMode("retatrutida")}
          className={`py-3 text-sm font-medium transition-colors rounded-lg border border-border ${
            mode === "retatrutida"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-secondary/50"
          }`}
        >
          Retatrutida
        </button>
        <button
          type="button"
          onClick={() => setMode("tirzepatida")}
          className={`py-3 text-sm font-medium transition-colors rounded-lg border border-border ${
            mode === "tirzepatida"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-secondary/50"
          }`}
        >
          Tirzepatida
        </button>
        <button
          type="button"
          onClick={() => setMode("hormonio")}
          className={`py-3 text-sm font-medium transition-colors rounded-lg border border-border ${
            mode === "hormonio"
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground hover:bg-secondary/50"
          }`}
        >
          Hormonio
        </button>
      </div>

      {/* Peptideo Mode */}
      {mode === "peptideo" && (
        <>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                1. Dose do Frasco
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={vialDose}
                  onChange={(e) => setVialDose(e.target.value)}
                  className="h-12 bg-secondary border-border text-foreground pr-12"
                  placeholder="10"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  mg
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                2. Dose de Aplicacao
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={applicationDose}
                  onChange={(e) => setApplicationDose(e.target.value)}
                  className="h-12 bg-secondary border-border text-foreground pr-12"
                  placeholder="5"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  mg
                </span>
              </div>
            </div>

            <div className="flex rounded-lg overflow-hidden border border-border">
              {syringeSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSyringeSize(size)}
                  className={`flex-1 py-3 text-sm font-medium transition-colors ${
                    syringeSize === size
                      ? "bg-secondary text-foreground"
                      : "bg-card text-muted-foreground hover:bg-secondary/50"
                  }`}
                >
                  {size} UI
                </button>
              ))}
            </div>
          </div>

          {/* Visualizacao da Seringa */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-center text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">
              Visualizacao da Seringa
            </h3>

            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent">
                  {result !== null ? result : "--"}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  Unidades
                </div>
                <div className="text-xs text-accent/70 mt-1">
                  {result !== null ? `${Math.round(fillPercentage)}%` : "0%"}
                </div>
              </div>

              <div className="relative">
                <div className="relative w-12 h-64 bg-muted/30 rounded-lg border-2 border-muted overflow-hidden">
                  <div className="absolute right-0 top-0 h-full w-4 flex flex-col justify-between py-2 pr-1">
                    <span className="text-[10px] text-muted-foreground">0</span>
                    <span className="text-[10px] text-muted-foreground">
                      {Math.round(syringeSize * 0.25)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {Math.round(syringeSize * 0.5)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {Math.round(syringeSize * 0.75)}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {syringeSize}
                    </span>
                  </div>

                  <div className="absolute left-0 top-0 h-full w-2 flex flex-col justify-between py-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-full h-px bg-muted-foreground/30"
                      />
                    ))}
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-accent to-accent/70 transition-all duration-500 ease-out"
                    style={{ height: `${fillPercentage}%` }}
                  />
                </div>

                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-muted to-muted-foreground/50 rounded-b-full" />

                <div
                  className="absolute left-1/2 -translate-x-1/2 w-10 h-2 bg-muted rounded-t transition-all duration-500"
                  style={{ top: `${Math.max(0, 100 - fillPercentage - 2)}%` }}
                />
              </div>
            </div>
          </div>

          {result !== null && (
            <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Resultado (em UI)
              </p>
              <div className="text-5xl font-bold text-foreground">
                {result}UI
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Para realizar uma aplicacao de{" "}
                <span className="text-accent font-medium">
                  {applicationDose} mg
                </span>{" "}
                fracionando um frasco com a dosagem impressa de{" "}
                <span className="text-accent font-medium">{vialDose} mg</span>,
                utilize uma seringa para insulina preenchida ate a marca
                indicada.
              </p>
            </div>
          )}
        </>
      )}

      {/* Retatrutida Mode */}
      {mode === "retatrutida" && (
        <>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                1. Quantos clicks ate a dose 2,5mg?
              </label>
              <Input
                type="number"
                value={clicksTo2_5mg}
                onChange={(e) => setClicksTo2_5mg(e.target.value)}
                className="h-12 bg-secondary border-border text-foreground"
                placeholder="19"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                2. Dose de Aplicacao Desejada
              </label>
              <Select value={selectedDose} onValueChange={setSelectedDose}>
                <SelectTrigger className="h-12 bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {RETATRUTIDA_DOSES.map((dose) => (
                    <SelectItem
                      key={dose.value}
                      value={dose.value.toString()}
                      className="text-foreground"
                    >
                      {dose.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Resultado Retatrutida */}
          <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Resultado (em Clicks)
            </p>
            <div className="text-5xl font-bold text-foreground">
              {clicksResult !== null ? clicksResult : "--"}
            </div>
            {clicksResult !== null && selectedDose && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                Para realizar uma aplicacao de{" "}
                <span className="text-accent font-medium">{selectedDose} mg</span>{" "}
                de Retatrutida, utilize{" "}
                <span className="text-accent font-medium">
                  {clicksResult} clicks
                </span>{" "}
                na sua caneta.
              </p>
            )}
          </div>
        </>
      )}

      {/* Tirzepatida Mode */}
      {mode === "tirzepatida" && (
        <>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                1. Dose do Frasco
              </label>
              <Select value={tirzeFrascoDose} onValueChange={setTirzeFrascoDose}>
                <SelectTrigger className="h-12 bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {TIRZEPATIDA_FRASCO_DOSES.map((dose) => (
                    <SelectItem
                      key={dose.value}
                      value={dose.value.toString()}
                      className="text-foreground"
                    >
                      {dose.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                2. Dose de Aplicacao Desejada
              </label>
              <Select value={tirzeSelectedDose} onValueChange={setTirzeSelectedDose}>
                <SelectTrigger className="h-12 bg-secondary border-border text-foreground">
                  <SelectValue placeholder="Selecione..." />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  {TIRZEPATIDA_APLICACAO_DOSES.map((dose) => (
                    <SelectItem
                      key={dose.value}
                      value={dose.value.toString()}
                      className="text-foreground"
                    >
                      {dose.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Visualizacao da Seringa - Tirzepatida */}
          <div className="bg-card rounded-xl p-6 border border-border">
            <h3 className="text-center text-sm font-semibold text-foreground mb-6 uppercase tracking-wider">
              Visualizacao da Seringa
            </h3>

            <div className="flex items-center justify-center gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent">
                  {tirzeClicksResult !== null ? tirzeClicksResult : "--"}
                </div>
                <div className="text-xs text-muted-foreground uppercase tracking-wider mt-1">
                  Clicks
                </div>
                <div className="text-xs text-accent/70 mt-1">
                  {tirzeClicksResult !== null ? `${Math.round((tirzeClicksResult / 37) * 100)}%` : "0%"}
                </div>
              </div>

              <div className="relative">
                <div className="relative w-12 h-64 bg-muted/30 rounded-lg border-2 border-muted overflow-hidden">
                  <div className="absolute right-0 top-0 h-full w-4 flex flex-col justify-between py-2 pr-1">
                    <span className="text-[10px] text-muted-foreground">0</span>
                    <span className="text-[10px] text-muted-foreground">9</span>
                    <span className="text-[10px] text-muted-foreground">18</span>
                    <span className="text-[10px] text-muted-foreground">27</span>
                    <span className="text-[10px] text-muted-foreground">37</span>
                  </div>

                  <div className="absolute left-0 top-0 h-full w-2 flex flex-col justify-between py-2">
                    {[...Array(5)].map((_, i) => (
                      <div
                        key={i}
                        className="w-full h-px bg-muted-foreground/30"
                      />
                    ))}
                  </div>

                  <div
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-accent to-accent/70 transition-all duration-500 ease-out"
                    style={{ height: `${tirzeClicksResult !== null ? Math.min((tirzeClicksResult / 37) * 100, 100) : 0}%` }}
                  />
                </div>

                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-1 h-8 bg-gradient-to-b from-muted to-muted-foreground/50 rounded-b-full" />

                <div
                  className="absolute left-1/2 -translate-x-1/2 w-10 h-2 bg-muted rounded-t transition-all duration-500"
                  style={{ top: `${Math.max(0, 100 - (tirzeClicksResult !== null ? Math.min((tirzeClicksResult / 37) * 100, 100) : 0) - 2)}%` }}
                />
              </div>
            </div>
          </div>

          {tirzeClicksResult !== null && tirzeSelectedDose && tirzeFrascoDose && (
            <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Resultado (em Clicks)
              </p>
              <div className="text-5xl font-bold text-foreground">
                {tirzeClicksResult} Clicks
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Para realizar uma aplicacao de{" "}
                <span className="text-accent font-medium">{tirzeSelectedDose} mg</span>{" "}
                de Tirzepatida com caneta de{" "}
                <span className="text-accent font-medium">{tirzeFrascoDose} mg</span>, utilize{" "}
                <span className="text-accent font-medium">
                  {tirzeClicksResult} clicks
                </span>{" "}
                na sua caneta.
              </p>
            </div>
          )}
        </>
      )}

      {/* Hormonio Mode */}
      {mode === "hormonio" && (
        <>
          <div className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                1. Concentracao do Frasco (mg por ml)
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={mgPerMl}
                  onChange={(e) => setMgPerMl(e.target.value)}
                  className="h-12 bg-secondary border-border text-foreground pr-16"
                  placeholder="400"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  mg/ml
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm text-muted-foreground">
                2. Dose Desejada
              </label>
              <div className="relative">
                <Input
                  type="number"
                  value={desiredMg}
                  onChange={(e) => setDesiredMg(e.target.value)}
                  className="h-12 bg-secondary border-border text-foreground pr-12"
                  placeholder="200"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
                  mg
                </span>
              </div>
            </div>
          </div>

          {/* Resultado Hormonio */}
          <div className="bg-card rounded-xl p-6 border border-border text-center space-y-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">
              Resultado (em ml)
            </p>
            <div className="text-5xl font-bold text-foreground">
              {mlResult !== null ? mlResult.toFixed(2) : "--"}
              <span className="text-2xl ml-1">ml</span>
            </div>
            {mlResult !== null && desiredMg && (
              <p className="text-sm text-muted-foreground leading-relaxed">
                Para aplicar{" "}
                <span className="text-accent font-medium">{desiredMg} mg</span>{" "}
                de um frasco com concentracao de{" "}
                <span className="text-accent font-medium">{mgPerMl} mg/ml</span>,
                voce precisa aplicar{" "}
                <span className="text-accent font-medium">
                  {mlResult.toFixed(2)} ml
                </span>.
              </p>
            )}
          </div>
        </>
      )}

      {/* Avisos */}
      <div className="space-y-3">
        <div className="bg-primary/10 rounded-lg p-4 border border-primary/30">
          <p className="text-xs text-primary text-center">
            {mode === "retatrutida"
              ? "Medicamento em estudo de fase 3, venda nao autorizada no Brasil."
              : mode === "tirzepatida"
                ? "Tirzepatida (Mounjaro/Zepbound) - uso sob prescricao medica."
                : mode === "hormonio"
                  ? "Uso de hormonios requer acompanhamento medico. Consulte um endocrinologista."
                  : "Medicacao autorizada para importacao de ate 3 caixas por CPF, desde que tenha receita medica."}
          </p>
        </div>
        <div className="bg-card rounded-lg p-3 border border-border">
          <p className="text-xs text-muted-foreground text-center">
            {mode === "peptideo"
              ? `Recomenda-se utilizar uma seringa com ${syringeSize} UI.`
              : mode === "hormonio"
                ? "Use seringas de 1ml ou 3ml para maior precisao na aplicacao."
                : "Consulte sempre um profissional de saude antes de usar."}
          </p>
        </div>
      </div>
    </div>
  );
}

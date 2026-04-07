/**
 * Tipos do renderer (contrato de dados intencionalmente aberto por causa do legado).
 *
 * - Não usamos `any`: seções são `SectionPayload` (objeto somente leitura com chaves string).
 * - `unknown` permanece só na entrada de `SectionRendererRegistry.resolve()`, onde o valor
 *   pode ser inválido antes do runtime (defesa em profundidade).
 */

/** Uma seção JSON: pode conter chaves extras não previstas (forward compatibility). */
export type SectionPayload = Readonly<Record<string, unknown>>;

/** Dados passados ao `ResultView` (default `data` ou entradas de `fixtures`). */
export interface ResultViewPayload {
  readonly title?: string;
  readonly subtitle?: string;
  /** Ausente em alguns fixtures; `null` aparece no desafio (`items: null`). */
  readonly sections?: readonly SectionPayload[] | null;
}

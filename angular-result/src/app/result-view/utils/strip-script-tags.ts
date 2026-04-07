/**
 * Remove blocos `<script>...</script>` (case-insensitive) da string, preservando o restante.
 * Também remove abertura `<script...>` sem `</script>` até o fim da string.
 * Complementa o escape padrão do Angular em `{{ }}` (texto exibido sem trecho script).
 */
export function stripScriptTags(value: string): string {
  if (!value) return '';
  return value
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*$/gi, '');
}

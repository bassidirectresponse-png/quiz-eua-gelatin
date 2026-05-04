

## Problema

O pixel UTMify injeta parâmetros UTM na URL da página (`?utm_source=...&sck=...`) de forma assíncrona após o carregamento. O código atual em `Step32Sales.tsx` lê `window.location.search` no momento em que o componente monta (com `useMemo([], [])`), mas há dois problemas:

1. **Os parâmetros podem ser perdidos durante a navegação**: Como o quiz é uma SPA de página única, algum código ou o próprio React Router pode limpar os query params da URL durante os ~31 passos de navegação.
2. **Captura tardia**: Os parâmetros só são lidos quando o Step32 monta, não quando o usuário chega ao site com os UTMs.

## Solução

Capturar e armazenar os parâmetros da URL **imediatamente quando o app carrega** (antes de qualquer navegação do quiz), e usá-los no link de checkout.

## Alterações

### 1. Capturar parâmetros iniciais no carregamento do app

Criar um módulo utilitário (`src/lib/initialParams.ts`) que salva `window.location.search` no momento da importação (execução do módulo = primeiro carregamento da página):

```ts
// Captura os params da URL no momento do carregamento inicial
export const initialSearchParams = window.location.search;
```

### 2. Atualizar `Step32Sales.tsx`

Importar `initialSearchParams` e usá-lo para construir a URL do checkout, em vez de ler `window.location.search` no momento do mount:

```tsx
import { initialSearchParams } from "@/lib/initialParams";

const ctaUrl = useMemo(() => {
  const base = "https://sun.eduzz.com/7WXG4PRG0A?country=FRA";
  const currentParams = new URLSearchParams(initialSearchParams);
  currentParams.delete("country");
  const extra = currentParams.toString();
  return extra ? `${base}&${extra}` : base;
}, []);
```

Isso garante que mesmo que a URL mude durante o quiz, os parâmetros UTM originais são preservados e passados para o checkout.


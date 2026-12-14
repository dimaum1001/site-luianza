/**
 * Permite apontar fotos nos arquivos .json pelo caminho dentro de src/assets,
 * por exemplo "placeholders/ambiente.jpg". Assim o Astro otimiza a foto (WebP/AVIF, tamanhos).
 */
import type { ImageMetadata } from 'astro';

const arquivos = import.meta.glob<{ default: ImageMetadata }>('../assets/**/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
});

export function imagem(caminho: string): ImageMetadata {
  const chave = `../assets/${caminho.replace(/^\/?(src\/)?assets\//, '')}`;
  const arquivo = arquivos[chave];
  if (!arquivo) {
    throw new Error(`Foto não encontrada: "${caminho}". Coloque o arquivo em src/assets/ e confira o nome.`);
  }
  return arquivo.default;
}

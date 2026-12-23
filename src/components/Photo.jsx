export function Photo({ name, alt, width, height, large = false, sizes = '100vw', ...props }) {
  const widths = large ? [480, 800, 1200, 2000] : [480, 800, 1200];
  const srcSet = widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', ');
  return <img src={`/images/${name}-1200.webp`} srcSet={srcSet} sizes={sizes} width={width} height={height} alt={alt} {...props} />;
}

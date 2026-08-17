// Local GeoJSON assets are typed manually at the import site (cast to
// GeoJSON.FeatureCollection) rather than via `resolveJsonModule`, which would
// otherwise make tsc infer a huge literal type from the full coordinate data.
declare module '*.json' {
  const value: unknown;
  export default value;
}

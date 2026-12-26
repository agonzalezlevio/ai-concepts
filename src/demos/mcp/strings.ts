const es = {
  apps: 'Aplicaciones',
  services: 'Servicios',
  modes: { direct: 'Sin estándar', mcp: 'Con MCP' },
  direct: (a: number, s: number) =>
    `${a} × ${s} = **${a * s}** integraciones distintas, una por cada pareja.`,
  mcp: (a: number, s: number) =>
    `${a} + ${s} = **${a + s}** conexiones: cada pieza aprende el protocolo una vez.`,
};

const en: typeof es = {
  apps: 'Apps',
  services: 'Services',
  modes: { direct: 'No standard', mcp: 'With MCP' },
  direct: (a: number, s: number) =>
    `${a} × ${s} = **${a * s}** different integrations, one per pair.`,
  mcp: (a: number, s: number) =>
    `${a} + ${s} = **${a + s}** connections: each piece learns the protocol once.`,
};

export const strings = { es, en };

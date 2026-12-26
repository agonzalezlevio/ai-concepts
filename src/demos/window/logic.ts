export const systemTokens = 5;
export const summaryTokens = 4;
export const chatTokens = [4, 4, 9, 5, 4, 4, 4];

// Index of the oldest message that still fits.
export function firstVisible(size: number, summarize: boolean): number {
  const fit = (room: number) => {
    let start = chatTokens.length;
    while (start > 0 && chatTokens[start - 1] <= room) room -= chatTokens[--start];
    return start;
  };
  const start = fit(size - systemTokens);
  return start > 0 && summarize ? fit(size - systemTokens - summaryTokens) : start;
}

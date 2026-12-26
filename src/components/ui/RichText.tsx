// Turns **bold** and ==highlight== into elements. Anything else is plain text.
export function RichText({ text }: { text: string }) {
  return text.split(/(\*\*.+?\*\*|==.+?==)/).map((piece, i) => {
    if (piece.startsWith('**')) return <b key={i}>{piece.slice(2, -2)}</b>;
    if (piece.startsWith('==')) return <mark key={i}>{piece.slice(2, -2)}</mark>;
    return piece;
  });
}

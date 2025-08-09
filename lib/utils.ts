export type ClassValue = string | number | null | undefined | false | ClassDictionary | ClassArray;
export interface ClassDictionary { [id: string]: any }
export interface ClassArray extends Array<ClassValue> {}

function toVal(mix: ClassValue): string {
  if (typeof mix === 'string' || typeof mix === 'number') return String(mix);
  if (Array.isArray(mix)) return mix.map(toVal).filter(Boolean).join(' ');
  if (mix && typeof mix === 'object') {
    return Object.keys(mix).filter((k) => (mix as ClassDictionary)[k]).join(' ');
  }
  return '';
}

export function cn(...inputs: ClassValue[]) {
  return inputs.map(toVal).filter(Boolean).join(' ');
}

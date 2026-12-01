export const allowedCvTypes = '.pdf,.doc,.docx,.jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp';
export const cvExtension = /\.(pdf|docx?|jpe?g|png|webp)$/i;
export const maxCvBytes = 3.5 * 1024 * 1024;

export const readCvBase64 = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const base64 = typeof reader.result === 'string' ? reader.result.split(',', 2)[1] : '';
    if (base64) resolve(base64);
    else reject(new Error('Archivo vacío.'));
  };
  reader.onerror = () => reject(reader.error);
  reader.onabort = () => reject(new Error('Lectura cancelada.'));
  reader.readAsDataURL(file);
});

export const formatBytes = (bytes: number) => {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

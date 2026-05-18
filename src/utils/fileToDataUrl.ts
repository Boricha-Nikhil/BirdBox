/**
 * Read a `File` (e.g. from an antd Upload) as a base64 data URL.
 * Resulting string can be stored in Redux and used as an `src` anywhere
 * in the app for the lifetime of the session.
 */
export function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(file)
  })
}

/**
 * Convenience helper for an antd Upload `fileList`. Returns data URLs in
 * the same order. Items without an attached file (already-uploaded) are
 * skipped.
 */
export async function uploadFileListToDataUrls(
  fileList: Array<{ originFileObj?: File }> | undefined,
): Promise<string[]> {
  if (!fileList || fileList.length === 0) return []
  const files = fileList
    .map((it) => it.originFileObj)
    .filter((f): f is File => f instanceof File)
  return Promise.all(files.map(fileToDataUrl))
}

import { useEffect, useState } from 'react'
import { FileUpload } from '@thepadhiar/ui-components'

const sample = new File([new Uint8Array(2_400_000)], 'access-review-q3.pdf', { type: 'application/pdf' })

export default function Example() {
  const [files, setFiles] = useState([sample])
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => setProgress((p) => (p >= 130 ? 0 : p + 4)), 200)
    return () => clearInterval(timer)
  }, [])

  return (
    <FileUpload
      containerClassName="max-w-md"
      label="Report"
      value={files}
      onChange={setFiles}
      getProgress={() => Math.min(progress, 100)}
      variant="compact"
    />
  )
}

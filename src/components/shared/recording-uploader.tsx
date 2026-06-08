'use client'
import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, File, Mic, Video, Loader2, CheckCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

interface UploadFile {
  id: string
  file: File
  progress: number
  status: 'uploading' | 'done' | 'error'
}

export function RecordingUploader() {
  const [files, setFiles] = useState<UploadFile[]>([])

  const onDrop = useCallback((accepted: File[]) => {
    const newFiles: UploadFile[] = accepted.map(file => ({
      id: `${Date.now()}-${Math.random()}`,
      file,
      progress: 0,
      status: 'uploading',
    }))
    setFiles(prev => [...prev, ...newFiles])

    // Simulate upload progress
    newFiles.forEach(uf => {
      let progress = 0
      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5
        if (progress >= 100) {
          progress = 100
          clearInterval(interval)
          setFiles(prev => prev.map(f => f.id === uf.id ? { ...f, progress: 100, status: 'done' } : f))
          // TODO: Upload to Supabase Storage:
          // const supabase = createClient()
          // const { data, error } = await supabase.storage.from('recordings').upload(`${userId}/${uf.file.name}`, uf.file)
        } else {
          setFiles(prev => prev.map(f => f.id === uf.id ? { ...f, progress } : f))
        }
      }, 200)
    })
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'audio/*': [], 'video/*': [] },
    maxSize: 200 * 1024 * 1024, // 200MB
  })

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id))
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  return (
    <div className="space-y-4">
      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={cn(
          'relative border-2 border-dashed rounded-2xl p-8 cursor-pointer transition-all duration-300 text-center',
          isDragActive
            ? 'border-neon-purple bg-neon-purple/10 shadow-lg shadow-neon-purple/20'
            : 'border-white/20 hover:border-neon-purple/40 hover:bg-white/3'
        )}
      >
        <input {...getInputProps()} />
        <motion.div
          animate={isDragActive ? { scale: 1.05 } : { scale: 1 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center gap-3"
        >
          <div className={cn(
            'w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300',
            isDragActive ? 'bg-neon-purple/30' : 'bg-white/5'
          )}>
            <Upload className={cn('w-6 h-6 transition-colors', isDragActive ? 'text-neon-purple' : 'text-white/40')} />
          </div>
          <div>
            <p className="text-sm font-medium text-white">
              {isDragActive ? 'Drop your files here' : 'Drag and drop audio or video files'}
            </p>
            <p className="text-xs text-white/40 mt-1">or <span className="text-neon-purple">browse files</span> — MP3, WAV, MP4, MOV up to 200MB</p>
          </div>
        </motion.div>
      </div>

      {/* File list */}
      <AnimatePresence>
        {files.length > 0 && (
          <div className="space-y-2">
            {files.map((uf) => (
              <motion.div
                key={uf.id}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/8"
              >
                {/* File icon */}
                <div className={cn(
                  'w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0',
                  uf.file.type.startsWith('audio') ? 'bg-neon-purple/15' : 'bg-neon-blue/15'
                )}>
                  {uf.file.type.startsWith('audio') ? (
                    <Mic className="w-4 h-4 text-neon-purple" />
                  ) : (
                    <Video className="w-4 h-4 text-neon-blue" />
                  )}
                </div>

                {/* File info + progress */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="text-xs font-medium text-white truncate">{uf.file.name}</p>
                    <span className="text-[10px] text-white/40 flex-shrink-0">{formatSize(uf.file.size)}</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${uf.progress}%` }}
                      className={cn(
                        'h-full rounded-full',
                        uf.status === 'done' ? 'bg-emerald-500' : 'bg-gradient-to-r from-neon-purple to-neon-cyan'
                      )}
                    />
                  </div>
                </div>

                {/* Status */}
                <div className="flex-shrink-0">
                  {uf.status === 'uploading' && (
                    <Loader2 className="w-4 h-4 text-neon-purple animate-spin" />
                  )}
                  {uf.status === 'done' && (
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(uf.id) }}
                  className="text-white/30 hover:text-white/70 transition-colors flex-shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}

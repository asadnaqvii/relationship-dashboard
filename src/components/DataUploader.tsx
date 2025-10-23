import React, { useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { parseWhatsAppChat, parseInstagramMessages, combineMessages, parsePhotos } from '../utils/parsers';
import { Message, Photo } from '../types';

interface DataUploaderProps {
  onDataLoaded: (messages: Message[], photos: Photo[]) => void;
}

const DataUploader: React.FC<DataUploaderProps> = ({ onDataLoaded }) => {
  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const messages: Message[] = [];
    const photos: Photo[] = [];

    for (const file of acceptedFiles) {
      const text = await file.text();

      if (file.name.endsWith('.txt')) {
        // WhatsApp format
        const whatsappMessages = parseWhatsAppChat(text);
        messages.push(...whatsappMessages);
      } else if (file.name.endsWith('.json')) {
        try {
          const jsonData = JSON.parse(text);

          // Check if it's Instagram messages
          if (jsonData.messages && Array.isArray(jsonData.messages)) {
            const instagramMessages = parseInstagramMessages(jsonData);
            messages.push(...instagramMessages);
          }

          // Check if it's photos data
          if (jsonData.photos && Array.isArray(jsonData.photos)) {
            const parsedPhotos = parsePhotos(jsonData);
            photos.push(...parsedPhotos);
          }
        } catch (error) {
          console.error('Error parsing JSON:', error);
        }
      }
    }

    if (messages.length > 0) {
      const sortedMessages = messages.sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
      onDataLoaded(sortedMessages, photos);
    }
  }, [onDataLoaded]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'application/json': ['.json']
    },
    multiple: true
  });

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-2xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl md:text-4xl font-romantic text-white text-center mb-8"
      >
        Add Your Chat Data
      </motion.h2>

      <div
        {...getRootProps()}
        className={`glass rounded-3xl p-12 text-center cursor-pointer transition-all ${
          isDragActive ? 'scale-105 border-2 border-white' : ''
        }`}
      >
        <input {...getInputProps()} />

        <motion.div
          animate={{ scale: isDragActive ? 1.2 : 1 }}
          className="text-6xl mb-6"
        >
          📁
        </motion.div>

        <p className="text-white text-xl mb-4">
          {isDragActive
            ? 'Drop your files here...'
            : 'Drag & drop your chat exports here'}
        </p>

        <p className="text-white/70 text-sm mb-6">
          Or click to browse files
        </p>

        <div className="space-y-2 text-left max-w-md mx-auto">
          <p className="text-white/80 text-sm">✓ WhatsApp: Export chat → .txt file</p>
          <p className="text-white/80 text-sm">✓ Instagram: Download data → messages.json</p>
          <p className="text-white/80 text-sm">✓ Photos: Add media files</p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <p className="text-white/70 text-sm">
          💡 Your data is processed locally and never sent to any server
        </p>
      </motion.div>
    </motion.div>
  );
};

export default DataUploader;
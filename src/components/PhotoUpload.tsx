import React, { useState, useRef } from 'react';
import { useTelegram } from '../telegram/useTelegram';
import { FaCamera, FaImage, FaTimes, FaUpload } from 'react-icons/fa';

interface PhotoUploadProps {
  onImageReady: (imageFile: File) => void;
}

export const PhotoUpload: React.FC<PhotoUploadProps> = ({ onImageReady }) => {
  const { hapticFeedback } = useTelegram();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTakePhoto = () => {
    hapticFeedback?.impactOccurred('light');
    fileInputRef.current?.click();
  };

  const handleUploadPhoto = () => {
    hapticFeedback?.impactOccurred('light');
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const MAX_WIDTH = 1200;
        let width = img.width;
        let height = img.height;
        if (width > MAX_WIDTH) {
          height = Math.round((height * MAX_WIDTH) / width);
          width = MAX_WIDTH;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, width, height);

        canvas.toBlob((blob) => {
          if (!blob) return;
          const compressedFile = new File([blob], file.name, {
            type: 'image/jpeg',
            lastModified: Date.now(),
          });
          setImageFile(compressedFile);
          setImageUrl(URL.createObjectURL(compressedFile));
          onImageReady(compressedFile);
        }, 'image/jpeg', 0.92);
      };
      img.src = event.target.result as string;
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    hapticFeedback?.impactOccurred('light');
    if (imageUrl) {
      URL.revokeObjectURL(imageUrl);
    }
    setImageUrl(null);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-4">
      {/* Two Win95-style buttons with FontAwesome icons */}
      <div className="flex flex-col sm:flex-row sm:space-x-3">
        {/* Camera button - Win7 style */}
        <button
          onClick={handleTakePhoto}
          className="icon-win7 flex-1 group flex flex-col items-center gap-3 px-6 py-5 rounded-button
            transition-all duration-150 hover-lift active:press-scale"
        >
          <FaCamera className="text-3xl animate-bounce" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }} />
          <span className="text-sm font-bold">Сфотографировать продукты</span>
        </button>

        {/* Gallery button - Win7 style */}
        <button
          onClick={handleUploadPhoto}
          className="icon-win7 flex-1 group flex flex-col items-center gap-3 px-6 py-5 rounded-button
            transition-all duration-150 hover-lift active:press-scale"
        >
          <FaImage className="text-3xl animate-bounce" style={{ animationDuration: '2s', animationIterationCount: 'infinite', animationDelay: '0.3s' }} />
          <span className="text-sm font-bold">Загрузить из галереи</span>
        </button>
      </div>

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/*"
        capture="environment"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />

      {/* Image preview */}
      {imageUrl && (
        <div className="relative rounded-card overflow-hidden glass-elevated animate-slide-up">
          <img
            src={imageUrl}
            alt="Preview"
            className="w-full h-56 object-cover"
          />
          <button
            onClick={handleRemoveImage}
            className="absolute top-3 right-3 icon-win7 flex items-center justify-center transition-all duration-150 hover-lift active:press-scale"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>
      )}

      {/* Placeholder when no image */}
      {!imageUrl && (
        <div className="h-56 glass rounded-card flex flex-col items-center justify-center gap-3 border border-border animate-slide-up">
          <FaCamera className="text-5xl animate-bounce text-white/60" style={{ animationDuration: '2s', animationIterationCount: 'infinite' }} />
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">Нет выбранного фото</p>
          <p className="text-gray-500 dark:text-gray-500 text-xs">Нажми кнопку выше, чтобы добавить фото</p>
        </div>
      )}
    </div>
  );
};

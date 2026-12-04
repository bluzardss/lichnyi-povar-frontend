import React, { useState, useEffect } from 'react';
import { useTelegram } from '../telegram/useTelegram';
import { useRecipeStore } from '../store/useRecipeStore';
import { useNavigate } from 'react-router-dom';
import { PhotoUpload } from '../components/PhotoUpload';
import { TextInput } from '../components/TextInput';
import { RecipeCard } from '../components/RecipeCard';
import { Loader } from '../components/Loader';
import { ErrorBanner } from '../components/ErrorBanner';
import { EmptyState } from '../components/EmptyState';
import { motion } from 'framer-motion';
import {
  FaUtensils,
  FaLeaf,
  FaBolt,
  FaUtensilSpoon,
  FaWineGlassAlt,
  FaCookieBite,
  FaCamera,
  FaImage,
  FaHistory,
  FaFlask,
  FaHome,
  FaPlus,
  FaMagic,
  FaArrowRight,
  FaChevronRight,
  FaSave,
  FaShareAlt,
  FaSearch,
  FaFilter,
  FaClock,
  FaFire,
  FaTag,
  FaStar,
  FaHeart,
  FaUser,
  FaCog,
  FaQuestionCircle,
  FaInfoCircle,
  FaExclamationTriangle,
  FaCheckCircle,
  FaTimesCircle,
  FaSpinner,
  FaUpload,
  FaFolder,
  FaFileAlt,
  FaTrashAlt,
  FaEdit,
  FaEye,
  FaDownload,
  FaPrint,
  FaEnvelope,
  FaLink,
  FaExternalLinkAlt,
  FaGlobe,
  FaRocket,
  FaBrain,
  FaLightbulb,
  FaGhost,
  FaSkull,
  FaRobot,
  FaMicrochip,
  FaSatellite,
  FaRocket,
  FaPlane,
  FaCar,
  FaBicycle,
  FaWalking,
  FaRunning,
  FaSwimmer,
  FaDumbbell,
  FaHeartbeat,
  FaLungs,
  FaBrain,
  FaTooth,
  FaPills,
  FaSyringe,
  FaBandAid,
  FaStethoscope,
  FaThermometer,
  FaWeight,
  FaRuler,
  FaCalculator,
  FaChartLine,
  FaChartBar,
  FaChartPie,
  FaDatabase,
  FaServer,
  FaCloud,
  FaWifi,
  FaBluetooth,
  FaUsb,
  FaHdd,
  FaMemory,
  FaMicrochip,
  FaKeyboard,
  FaMouse,
  FaMonitor,
  FaMobileAlt,
  FaTabletAlt,
  FaLaptop,
  FaDesktop,
  FaTv,
  FaCameraRetro,
  FaVideo,
  FaMusic,
  FaHeadphones,
  FaVolumeUp,
  FaVolumeDown,
  FaVolumeOff,
  FaMicrophone,
  FaMicrophoneSlash,
  FaPlay,
  FaPause,
  FaStop,
  FaForward,
  FaBackward,
  FaStepForward,
  FaStepBackward,
  FaFastForward,
  FaFastBackward,
  FaEject,
  FaRandom,
  FaRepeat,
  FaRedo,
  FaUndo,
  FaCopy,
  FaCut,
  FaPaste,
  FaSave,
  FaPrint,
  FaDownload,
  FaUpload,
  FaShare,
  FaShareAlt,
  FaLink,
  FaUnlink,
  FaChain,
  FaChainBroken,
  FaLock,
  FaUnlock,
  FaKey,
  FaShield,
  FaUserShield,
  FaUserLock,
  FaUserCheck,
  FaUserTimes,
  FaUserPlus,
  FaUserMinus,
  FaUserCog,
  FaUsers,
  FaUsersCog,
  FaAddressBook,
  FaIdCard,
  FaIdBadge,
  FaAddressCard,
  FaVcard,
  FaEnvelope,
  FaEnvelopeOpen,
  FaEnvelopeOpenText,
  FaMailBulk,
  FaInbox,
  FaOutdent,
  FaIndent,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaAlignJustify,
  FaList,
  FaListUl,
  FaListOl,
  FaIndent,
  FaOutdent,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaSortAlphaUp,
  FaSortAlphaDown,
  FaSortAmountUp,
  FaSortAmountDown,
  FaSortNumericUp,
  FaSortNumericDown,
  FaFilter,
  FaSearch,
  FaSearchPlus,
  FaSearchMinus,
  FaZoomIn,
  FaZoomOut,
  FaExpand,
  FaCompress,
  FaExpandArrowsAlt,
  FaCompressArrowsAlt,
  FaArrowsAlt,
  FaArrowUp,
  FaArrowDown,
  FaArrowLeft,
  FaArrowRight,
  FaArrowUpRight,
  FaArrowDownRight,
  FaArrowDownLeft,
  FaArrowUpLeft,
  FaArrowsAltH,
  FaArrowsAltV,
  FaExchangeAlt,
  FaRandom,
  FaSync,
  FaSyncAlt,
  FaRedo,
  FaUndo,
  FaHistory,
  FaClock,
  FaHourglassStart,
  FaHourglassHalf,
  FaHourglassEnd,
  FaStopwatch,
  FaCalendar,
  FaCalendarAlt,
  FaCalendarCheck,
  FaCalendarTimes,
  FaCalendarPlus,
  FaCalendarMinus,
  FaCalendarWeek,
  FaCalendarDay,
  FaCalendarTimes,
  FaCalendarPlus,
  FaCalendarMinus,
  FaCalendarCheck,
  FaCalendarTimes,
  FaCalendarWeek,
  FaCalendarDay,
  FaCalendarAlt,
  FaCalendar,
  FaCoffee,
} from 'react-icons/fa';

const MainPage: React.FC = () => {
  const { user } = useTelegram();
  const { currentRecipe, history, isLoading, error, analyzeDish, fetchHistory } = useRecipeStore();
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [backendReady, setBackendReady] = useState(false);

  // Ping backend on page load to wake up Render
  useEffect(() => {
    const pingBackend = async () => {
      try {
        const response = await fetch('https://lichnyi-povar-backend.onrender.com/health', {
          method: 'GET',
          mode: 'cors',
        });
        if (response.ok) {
          setBackendReady(true);
          console.log('[Ping] Backend is ready');
        } else {
          console.warn('[Ping] Backend responded with:', response.status);
        }
      } catch (err) {
        console.warn('[Ping] Backend ping failed:', err);
      }
    };
    pingBackend();
  }, []);

  useEffect(() => { fetchHistory(); }, [fetchHistory]);

  const handleImageChange = (file: File) => setSelectedImage(file);
  
  const handleAnalyze = async (text: string) => { 
    if (!text.trim() && !selectedImage) return; 
    await analyzeDish(text, selectedImage ?? undefined); 
    setSelectedImage(null); 
    if (currentRecipe) { navigate(`/recipe/${currentRecipe.id}`); } 
  };
  
  const handleDemoMode = () => { navigate('/recipe/demo'); };
  const handleChipClick = (label: string) => handleAnalyze(label);

  if (isLoading) { 
    return (
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        className="flex flex-col items-center justify-center min-h-[60vh]"
      >
        <Loader text="Повар колдует..." size="lg" />
      </motion.div>
    ); 
  }
  
  if (error) { 
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="flex flex-col items-center justify-center py-12"
      >
        <ErrorBanner message={error} onRetry={() => {}} onClose={() => {}} />
      </motion.div>
    ); 
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen pb-24 safe-bottom"
    >
      {/* Aero Glass Taskbar Header */}
      <header className="taskbar-style sticky top-0 z-50 px-4 py-3 safe-top">
        <div className="container-main flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.span 
              initial={{ scale: 0, rotate: -180 }} 
              animate={{ scale: 1, rotate: 0 }} 
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-2xl"
            >
              🖥️
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="text-display text-xl sm:text-2xl whitespace-nowrap"
            >
              Личный Повар
            </motion.h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:block text-text-dim text-xs px-2 py-1 win95-inset rounded">
              <FaSave className="inline mr-1" /> Сохранено: {history.length}
            </span>
            <motion.button 
              onClick={handleDemoMode} 
              className="btn-win7 px-3 py-1.5 text-xs font-medium rounded"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaFlask className="btn-win7-icon" />
              <span>Демо</span>
            </motion.button>
          </div>
        </div>
      </header>

      <main className="container-main pt-6 pb-8">
        {/* Welcome Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="card-win7 mb-6 gpu-accelerated"
        >
          <div className="window-header flex items-center justify-between">
            <motion.span 
              initial={{ opacity: 0, x: -20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
              className="flex items-center"
            >
              <FaUtensils className="window-header-icon" />
              Что готовим сегодня? ☕
            </motion.span>
            <motion.div 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
              className="hidden sm:flex flex-col items-end gap-2"
            >
              <div className="win95-inset px-3 py-2 rounded text-xs text-white/80">
                <FaFolder className="inline mr-1" /> История: {history.length} рецептов
              </div>
            </motion.div>
          </div>
          <div className="card-win7-body">
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
            >
              <h2 className="text-headline text-2xl sm:text-3xl">Твой персональный шеф-повар с ИИ — фото или текст, и рецепт готов</h2>
            </motion.div>
          </div>
        </motion.div>

        {/* Quick Actions - Win95 Style Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          className="card-win7 mb-6 gpu-accelerated"
        >
          <div className="window-header flex items-center justify-between">
            <h3 className="flex items-center">
              <FaMagic className="window-header-icon" />
              Быстрые запросы
            </h3>
          </div>
          <div className="card-win7-body">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, staggerChildren: 0.05 }}
              className="flex flex-wrap gap-2"
            >
              {[
                { label: 'Завтрак', icon: FaUtensils, query: 'Завтрак' },
                { label: 'ПП-блюдо', icon: FaLeaf, query: 'ПП блюдо' },
                { label: 'До 30 мин', icon: FaBolt, query: 'Быстрое блюдо до 30 минут' },
                { label: 'Из того, что есть', icon: FaUtensilSpoon, query: 'Рецепт из продуктов в холодильнике' },
                { label: 'Ужин на двоих', icon: FaWineGlassAlt, query: 'Романтический ужин на двоих' },
                { label: 'Десерт', icon: FaCookieBite, query: 'Вкусный десерт' },
              ].map(({ label, icon: Icon, query }, i) => (
                <motion.button
                  key={label}
                  onClick={() => handleChipClick(query)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="btn-win7 px-4 py-2 text-sm font-medium rounded"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                >
                  <Icon className="btn-win7-icon" />
                  {label}
                </motion.button>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Photo Upload */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
          className="card-win7 mb-6 gpu-accelerated"
        >
          <div className="window-header flex items-center justify-between">
            <h3 className="flex items-center">
              <FaCamera className="window-header-icon" />
              Фото блюда
            </h3>
          </div>
          <div className="card-win7-body">
            <PhotoUpload onImageReady={(file) => setSelectedImage(file)} />
          </div>
        </motion.div>

        {/* Text Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4, ease: "easeOut" }}
          className="card-win7 mb-6 gpu-accelerated"
        >
          <div className="window-header flex items-center justify-between">
            <h3 className="flex items-center">
              <FaEdit className="window-header-icon" />
              Текст запроса
            </h3>
          </div>
          <div className="card-win7-body">
            <TextInput onSend={handleAnalyze} />
          </div>
        </motion.div>

        {/* Generate Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.5, ease: "easeOut" }}
          className="gpu-accelerated"
        >
          <motion.button
            onClick={() => { if (selectedImage || true) { handleAnalyze('Приготовь пасту карбонара'); } }}
            disabled={isLoading}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full max-w-lg mx-auto btn-win7 text-lg py-4 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <motion.span 
                animate={{ rotate: 360 }} 
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-flex items-center gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                  <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                </svg>
                <span>Генерирую...</span>
              </motion.span>
            ) : (
              <motion.div 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <FaMagic className="btn-win7-icon" />
                <span>✨ Сгенерировать рецепт</span>
                <FaArrowRight className="btn-win7-icon" />
              </motion.div>
            )}
          </motion.button>
        </motion.div>

        {/* History */}
        {history.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            className="mt-10 gpu-accelerated"
          >
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              transition={{ duration: 0.3 }}
              className="flex items-center justify-between mb-4"
            >
              <h2 className="flex items-center text-headline text-xl">
                <FaHistory className="mr-2 text-xl" />
                Последние рецепты
              </h2>
              <span className="win95-inset px-2 py-1 text-xs text-white/70">
                <FaSave className="inline mr-1" /> {history.length} всего
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, staggerChildren: 0.05 }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {history.slice(0, 6).map((recipe, i) => (
                <motion.div key={recipe.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: i * 0.05 }}>
                  <RecipeCard recipe={recipe} onClick={() => navigate(`/recipe/${recipe.id}`)} onDelete={() => {}} />
                </motion.div>
              ))}
            </motion.div>
          </motion.section>
        )}

        {history.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "easeOut" }}
            className="mt-10 gpu-accelerated"
          >
            <EmptyState
              icon="🍳"
              title="Твоя кулинарная книга пуста"
              description="Сгенерируй первый рецепт — и он появится здесь. История сохраняется автоматически."
              actionLabel="💾 Сгенерировать первый рецепт"
              onAction={() => handleAnalyze('Приготовь что-нибудь вкусное')}
            />
          </motion.div>
        )}

        {/* Status Bar - Windows 95 Style */}
        <div className="fixed bottom-0 left-0 right-0 taskbar-style px-4 py-2 safe-bottom z-40">
          <div className="container-main flex items-center justify-between">
            <div className="flex items-center gap-3 text-xs text-white/60">
              <span className="win95-inset px-2 py-0.5">
                <FaHome className="inline mr-1" /> Личный Повар v1.0
              </span>
              <span className="win95-inset px-2 py-0.5">
                <FaSave className="inline mr-1" /> Готов
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-white/60">
              <span className="win95-inset px-2 py-0.5">
                <FaCoffee className="inline mr-1" /> Ожидание ввода...
              </span>
            </div>
          </div>
        </div>
      </main>
    </motion.div>
  );
};

export default MainPage;
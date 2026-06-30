import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Award,
  Trophy,
  Star,
  Zap,
  Upload,
  Image as ImageIcon,
  Target,
  Sparkles,
  Gift,
  Percent,
  Crown,
} from 'lucide-react';

interface Badge {
  id: number;
  icon: string;
  name: string;
  description: string;
  type: string;
  maxCount: number;
}

interface Quest {
  id: number;
  icon: string;
  name: string;
  description: string;
  xpAmount: number;
  maxCount: number;
}

interface Reward {
  id: number;
  icon: string;
  type: string;
  title: string;
  description: string;
  value: string;
}

interface BadgeModalProps {
  isEdit?: boolean;
  data: Badge | { icon: string; name: string; description: string; type: string; maxCount: number };
  setData: (update: any) => void;
  handleSubmit: () => void;
  handleClose: () => void;
}

const BadgeModal = ({
  isEdit = false,
  data,
  setData,
  handleSubmit,
  handleClose,
}: BadgeModalProps) => {
  if (!data) return null;

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, icon: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const typeOptions = ['COMMON', 'RARE', 'EPIC', 'LEGENDARY', 'MYTHIC'];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'COMMON': return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
      case 'RARE': return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
      case 'EPIC': return 'text-purple-400 border-purple-500/30 bg-purple-500/10';
      case 'LEGENDARY': return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
      case 'MYTHIC': return 'text-red-400 border-red-500/30 bg-red-500/10';
      default: return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 rounded-2xl p-8 max-w-2xl w-full border border-slate-700 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Award className="w-6 h-6 text-purple-500" />
            {isEdit ? 'Edit Badge' : 'Add New Badge'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Icon Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">
              Badge Icon *
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleIconUpload}
                className="hidden"
                id={isEdit ? 'edit-icon-upload' : 'icon-upload'}
              />
              <label
                htmlFor={isEdit ? 'edit-icon-upload' : 'icon-upload'}
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-700 rounded-xl hover:border-purple-500 transition-all cursor-pointer bg-slate-900/50 hover:bg-slate-900"
              >
                {data.icon ? (
                  <div className="relative w-full h-full p-4">
                    <img
                      src={data.icon}
                      alt="Badge icon preview"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                      <div className="text-white text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm font-semibold">Click to change icon</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                    <p className="text-sm font-semibold text-slate-300 mb-1">Click to upload icon</p>
                    <p className="text-xs text-slate-500">PNG, JPG, SVG up to 5MB</p>
                  </div>
                )}
              </label>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Upload a square icon for best results (recommended: 128x128px)
            </p>
          </div>

          {/* Badge Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Badge Name *
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="e.g., First Course Complete"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Short Description *
            </label>
            <textarea
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Describe what the user needs to do to earn this badge..."
              rows={3}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Type/Rarity */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Badge Type/Rarity *
            </label>
            <div className="grid grid-cols-3 gap-3">
              {typeOptions.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setData({ ...data, type })}
                  className={`px-4 py-3 rounded-xl border-2 transition-all font-semibold text-sm ${
                    data.type === type
                      ? getTypeColor(type) + ' border-current'
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Max Count */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Target Count (Max to Unlock) *
            </label>
            <input
              type="number"
              min="1"
              value={data.maxCount}
              onChange={(e) => setData({ ...data, maxCount: parseInt(e.target.value) || 1 })}
              placeholder="e.g., 10"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <p className="text-xs text-slate-500 mt-2">
              How many times the user needs to perform the action to unlock this badge
            </p>
          </div>

          {/* Preview */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <p className="text-xs font-semibold text-slate-400 mb-3">Preview:</p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                {data.icon ? (
                  <img
                    src={data.icon}
                    alt="Badge icon"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{data.name || 'Badge Name'}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${getTypeColor(data.type || 'COMMON')}`}>
                    {data.type || 'COMMON'}
                  </span>
                </div>
                <p className="text-sm text-slate-400">{data.description || 'Badge description...'}</p>
                <p className="text-xs text-slate-500 mt-2">Target: {data.maxCount || 0}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isEdit ? 'Update Badge' : 'Add Badge'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

interface QuestModalProps {
  isEdit?: boolean;
  data: Quest | { icon: string; name: string; description: string; xpAmount: number; maxCount: number };
  setData: (update: any) => void;
  handleSubmit: () => void;
  handleClose: () => void;
}

const QuestModal = ({
  isEdit = false,
  data,
  setData,
  handleSubmit,
  handleClose,
}: QuestModalProps) => {
  if (!data) return null;

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, icon: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 rounded-2xl p-8 max-w-2xl w-full border border-slate-700 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Target className="w-6 h-6 text-blue-500" />
            {isEdit ? 'Edit Quest' : 'Add New Quest'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Icon Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">
              Quest Icon *
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleIconUpload}
                className="hidden"
                id={isEdit ? 'edit-quest-icon-upload' : 'quest-icon-upload'}
              />
              <label
                htmlFor={isEdit ? 'edit-quest-icon-upload' : 'quest-icon-upload'}
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-700 rounded-xl hover:border-blue-500 transition-all cursor-pointer bg-slate-900/50 hover:bg-slate-900"
              >
                {data.icon ? (
                  <div className="relative w-full h-full p-4">
                    <img
                      src={data.icon}
                      alt="Quest icon preview"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                      <div className="text-white text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm font-semibold">Click to change icon</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                    <p className="text-sm font-semibold text-slate-300 mb-1">Click to upload icon</p>
                    <p className="text-xs text-slate-500">PNG, JPG, SVG up to 5MB</p>
                  </div>
                )}
              </label>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Upload a square icon for best results (recommended: 128x128px)
            </p>
          </div>

          {/* Quest Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Quest Name *
            </label>
            <input
              type="text"
              value={data.name}
              onChange={(e) => setData({ ...data, name: e.target.value })}
              placeholder="e.g., Complete 3 Lessons"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Short Description *
            </label>
            <textarea
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Describe what the user needs to do to complete this quest..."
              rows={3}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* XP Amount & Max Count */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                XP Reward *
              </label>
              <input
                type="number"
                min="1"
                value={data.xpAmount}
                onChange={(e) => setData({ ...data, xpAmount: parseInt(e.target.value) || 1 })}
                placeholder="e.g., 100"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-slate-500 mt-2">
                XP points awarded on completion
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Required Count *
              </label>
              <input
                type="number"
                min="1"
                value={data.maxCount}
                onChange={(e) => setData({ ...data, maxCount: parseInt(e.target.value) || 1 })}
                placeholder="e.g., 3"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <p className="text-xs text-slate-500 mt-2">
                Times to complete
              </p>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <p className="text-xs font-semibold text-slate-400 mb-3">Preview:</p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                {data.icon ? (
                  <img
                    src={data.icon}
                    alt="Quest icon"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-white mb-1">{data.name || 'Quest Name'}</h3>
                <p className="text-sm text-slate-400 mb-2">{data.description || 'Quest description...'}</p>
                <div className="flex items-center gap-3 text-xs">
                  <span className="px-2 py-1 bg-blue-500/20 text-blue-400 rounded-md border border-blue-500/30 font-semibold">
                    +{data.xpAmount || 0} XP
                  </span>
                  <span className="text-slate-500">
                    Complete {data.maxCount || 0}x
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isEdit ? 'Update Quest' : 'Add Quest'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

interface RewardModalProps {
  isEdit?: boolean;
  data: Reward | { icon: string; type: string; title: string; description: string; value: string };
  setData: (update: any) => void;
  handleSubmit: () => void;
  handleClose: () => void;
}

const RewardModal = ({
  isEdit = false,
  data,
  setData,
  handleSubmit,
  handleClose,
}: RewardModalProps) => {
  if (!data) return null;

  const handleIconUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData({ ...data, icon: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const typeOptions = ['Discount', 'Premium', 'Free Course', 'Gift Card', 'Bonus XP', 'Special Access'];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'Discount': return <Percent className="w-4 h-4" />;
      case 'Premium': return <Crown className="w-4 h-4" />;
      case 'Gift Card': return <Gift className="w-4 h-4" />;
      case 'Bonus XP': return <Sparkles className="w-4 h-4" />;
      default: return <Gift className="w-4 h-4" />;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-slate-800 rounded-2xl p-8 max-w-2xl w-full border border-slate-700 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Gift className="w-6 h-6 text-green-500" />
            {isEdit ? 'Edit Reward' : 'Add New Reward'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Icon Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-3">
              Reward Icon *
            </label>
            <div className="relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleIconUpload}
                className="hidden"
                id={isEdit ? 'edit-reward-icon-upload' : 'reward-icon-upload'}
              />
              <label
                htmlFor={isEdit ? 'edit-reward-icon-upload' : 'reward-icon-upload'}
                className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-700 rounded-xl hover:border-green-500 transition-all cursor-pointer bg-slate-900/50 hover:bg-slate-900"
              >
                {data.icon ? (
                  <div className="relative w-full h-full p-4">
                    <img
                      src={data.icon}
                      alt="Reward icon preview"
                      className="w-full h-full object-contain"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                      <div className="text-white text-center">
                        <Upload className="w-8 h-8 mx-auto mb-2" />
                        <p className="text-sm font-semibold">Click to change icon</p>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center p-6">
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                    <p className="text-sm font-semibold text-slate-300 mb-1">Click to upload icon</p>
                    <p className="text-xs text-slate-500">PNG, JPG, SVG up to 5MB</p>
                  </div>
                )}
              </label>
            </div>
            <p className="text-xs text-slate-500 mt-2">
              Upload a square icon for best results (recommended: 128x128px)
            </p>
          </div>

          {/* Reward Type */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Reward Type *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {typeOptions.map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setData({ ...data, type })}
                  className={`px-4 py-3 rounded-xl border-2 transition-all font-semibold text-sm flex items-center justify-center gap-2 ${
                    data.type === type
                      ? 'border-green-500 bg-green-500/20 text-green-400'
                      : 'border-slate-700 bg-slate-900 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  {getTypeIcon(type)}
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Reward Title *
            </label>
            <input
              type="text"
              value={data.title}
              onChange={(e) => setData({ ...data, title: e.target.value })}
              placeholder="e.g., 20% Off Premium"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Short Description *
            </label>
            <textarea
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Describe what this reward includes..."
              rows={3}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Package Value */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Package Value *
            </label>
            <input
              type="text"
              value={data.value}
              onChange={(e) => setData({ ...data, value: e.target.value })}
              placeholder="e.g., $50, 1000 XP, 3 Months"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <p className="text-xs text-slate-500 mt-2">
              Enter the value or duration of this reward package
            </p>
          </div>

          {/* Preview */}
          <div className="bg-slate-900 rounded-xl p-4 border border-slate-700">
            <p className="text-xs font-semibold text-slate-400 mb-3">Preview:</p>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 flex-shrink-0">
                {data.icon ? (
                  <img
                    src={data.icon}
                    alt="Reward icon"
                    className="w-full h-full object-contain"
                  />
                ) : (
                  <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                    <ImageIcon className="w-8 h-8 text-slate-600" />
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-lg font-bold text-white">{data.title || 'Reward Title'}</h3>
                  <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-md border border-green-500/30 text-xs font-semibold flex items-center gap-1">
                    {getTypeIcon(data.type || 'Discount')}
                    {data.type || 'Discount'}
                  </span>
                </div>
                <p className="text-sm text-slate-400 mb-2">{data.description || 'Reward description...'}</p>
                <p className="text-xs font-semibold text-green-400">Value: {data.value || 'N/A'}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-6">
          <button
            onClick={handleClose}
            className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors font-semibold"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {isEdit ? 'Update Reward' : 'Add Reward'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export function ManageAchievementsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'badges' | 'quests' | 'rewards'>('badges');

  const [badges, setBadges] = useState<Badge[]>([
    {
      id: 1,
      icon: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=128',
      name: 'First Steps',
      description: 'Complete your first course',
      type: 'COMMON',
      maxCount: 1,
    },
    {
      id: 2,
      icon: 'https://images.unsplash.com/photo-1618609378039-b572f64c5b42?w=128',
      name: 'On Fire',
      description: 'Complete 5 courses',
      type: 'RARE',
      maxCount: 5,
    },
    {
      id: 3,
      icon: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=128',
      name: 'Diamond Learner',
      description: 'Complete 10 courses',
      type: 'EPIC',
      maxCount: 10,
    },
    {
      id: 4,
      icon: 'https://images.unsplash.com/photo-1592643902238-b5ba1c79e686?w=128',
      name: 'Master Scholar',
      description: 'Complete 50 courses',
      type: 'LEGENDARY',
      maxCount: 50,
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBadge, setEditingBadge] = useState<Badge | null>(null);

  const [newBadge, setNewBadge] = useState({
    icon: '',
    name: '',
    description: '',
    type: 'COMMON',
    maxCount: 1,
  });

  // Quests State
  const [quests, setQuests] = useState<Quest[]>([
    {
      id: 1,
      icon: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=128',
      name: 'First Lesson',
      description: 'Complete your first lesson',
      xpAmount: 50,
      maxCount: 1,
    },
    {
      id: 2,
      icon: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=128',
      name: 'Study Streak',
      description: 'Complete 3 lessons in a row',
      xpAmount: 150,
      maxCount: 3,
    },
    {
      id: 3,
      icon: 'https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=128',
      name: 'Course Master',
      description: 'Finish an entire course',
      xpAmount: 500,
      maxCount: 1,
    },
  ]);

  const [showAddQuestModal, setShowAddQuestModal] = useState(false);
  const [showEditQuestModal, setShowEditQuestModal] = useState(false);
  const [editingQuest, setEditingQuest] = useState<Quest | null>(null);

  const [newQuest, setNewQuest] = useState({
    icon: '',
    name: '',
    description: '',
    xpAmount: 50,
    maxCount: 1,
  });

  // Rewards State
  const [rewards, setRewards] = useState<Reward[]>([
    {
      id: 1,
      icon: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=128',
      type: 'Discount',
      title: '20% Off Premium',
      description: 'Get 20% discount on any premium subscription',
      value: '$50',
    },
    {
      id: 2,
      icon: 'https://images.unsplash.com/photo-1513151233558-d860c5398176?w=128',
      type: 'Premium',
      title: 'Free 3 Months Premium',
      description: 'Enjoy 3 months of premium access absolutely free',
      value: '3 Months',
    },
    {
      id: 3,
      icon: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=128',
      type: 'Gift Card',
      title: 'Amazon Gift Card',
      description: 'Redeem for Amazon shopping',
      value: '$100',
    },
  ]);

  const [showAddRewardModal, setShowAddRewardModal] = useState(false);
  const [showEditRewardModal, setShowEditRewardModal] = useState(false);
  const [editingReward, setEditingReward] = useState<Reward | null>(null);

  const [newReward, setNewReward] = useState({
    icon: '',
    type: 'Discount',
    title: '',
    description: '',
    value: '',
  });

  const handleAddBadge = () => {
    if (!newBadge.icon) {
      alert('Please upload a badge icon');
      return;
    }

    if (!newBadge.name || !newBadge.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (newBadge.maxCount < 1) {
      alert('Target count must be at least 1');
      return;
    }

    const badge: Badge = {
      id: badges.length + 1,
      ...newBadge,
    };

    setBadges([...badges, badge]);
    setNewBadge({ icon: '', name: '', description: '', type: 'COMMON', maxCount: 1 });
    setShowAddModal(false);
    alert('Badge added successfully!');
  };

  const handleUpdateBadge = () => {
    if (!editingBadge) return;

    if (!editingBadge.icon) {
      alert('Please upload a badge icon');
      return;
    }

    if (!editingBadge.name || !editingBadge.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingBadge.maxCount < 1) {
      alert('Target count must be at least 1');
      return;
    }

    setBadges(badges.map(b => b.id === editingBadge.id ? editingBadge : b));
    setShowEditModal(false);
    setEditingBadge(null);
    alert('Badge updated successfully!');
  };

  const handleDeleteBadge = (id: number) => {
    if (confirm('Are you sure you want to delete this badge?')) {
      setBadges(badges.filter(b => b.id !== id));
      alert('Badge deleted successfully!');
    }
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setNewBadge({ icon: '', name: '', description: '', type: 'COMMON', maxCount: 1 });
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingBadge(null);
  };

  // Quest Handlers
  const handleAddQuest = () => {
    if (!newQuest.icon) {
      alert('Please upload a quest icon');
      return;
    }

    if (!newQuest.name || !newQuest.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (newQuest.xpAmount < 1) {
      alert('XP amount must be at least 1');
      return;
    }

    if (newQuest.maxCount < 1) {
      alert('Required count must be at least 1');
      return;
    }

    const quest: Quest = {
      id: quests.length + 1,
      ...newQuest,
    };

    setQuests([...quests, quest]);
    setNewQuest({ icon: '', name: '', description: '', xpAmount: 50, maxCount: 1 });
    setShowAddQuestModal(false);
    alert('Quest added successfully!');
  };

  const handleUpdateQuest = () => {
    if (!editingQuest) return;

    if (!editingQuest.icon) {
      alert('Please upload a quest icon');
      return;
    }

    if (!editingQuest.name || !editingQuest.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingQuest.xpAmount < 1) {
      alert('XP amount must be at least 1');
      return;
    }

    if (editingQuest.maxCount < 1) {
      alert('Required count must be at least 1');
      return;
    }

    setQuests(quests.map(q => q.id === editingQuest.id ? editingQuest : q));
    setShowEditQuestModal(false);
    setEditingQuest(null);
    alert('Quest updated successfully!');
  };

  const handleDeleteQuest = (id: number) => {
    if (confirm('Are you sure you want to delete this quest?')) {
      setQuests(quests.filter(q => q.id !== id));
      alert('Quest deleted successfully!');
    }
  };

  const handleCloseAddQuestModal = () => {
    setShowAddQuestModal(false);
    setNewQuest({ icon: '', name: '', description: '', xpAmount: 50, maxCount: 1 });
  };

  const handleCloseEditQuestModal = () => {
    setShowEditQuestModal(false);
    setEditingQuest(null);
  };

  // Reward Handlers
  const handleAddReward = () => {
    if (!newReward.icon) {
      alert('Please upload a reward icon');
      return;
    }

    if (!newReward.title || !newReward.description || !newReward.value) {
      alert('Please fill in all required fields');
      return;
    }

    const reward: Reward = {
      id: rewards.length + 1,
      ...newReward,
    };

    setRewards([...rewards, reward]);
    setNewReward({ icon: '', type: 'Discount', title: '', description: '', value: '' });
    setShowAddRewardModal(false);
    alert('Reward added successfully!');
  };

  const handleUpdateReward = () => {
    if (!editingReward) return;

    if (!editingReward.icon) {
      alert('Please upload a reward icon');
      return;
    }

    if (!editingReward.title || !editingReward.description || !editingReward.value) {
      alert('Please fill in all required fields');
      return;
    }

    setRewards(rewards.map(r => r.id === editingReward.id ? editingReward : r));
    setShowEditRewardModal(false);
    setEditingReward(null);
    alert('Reward updated successfully!');
  };

  const handleDeleteReward = (id: number) => {
    if (confirm('Are you sure you want to delete this reward?')) {
      setRewards(rewards.filter(r => r.id !== id));
      alert('Reward deleted successfully!');
    }
  };

  const handleCloseAddRewardModal = () => {
    setShowAddRewardModal(false);
    setNewReward({ icon: '', type: 'Discount', title: '', description: '', value: '' });
  };

  const handleCloseEditRewardModal = () => {
    setShowEditRewardModal(false);
    setEditingReward(null);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'COMMON': return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
      case 'RARE': return 'text-blue-400 border-blue-500/30 bg-blue-500/10';
      case 'EPIC': return 'text-purple-400 border-purple-500/30 bg-purple-500/10';
      case 'LEGENDARY': return 'text-orange-400 border-orange-500/30 bg-orange-500/10';
      case 'MYTHIC': return 'text-red-400 border-red-500/30 bg-red-500/10';
      default: return 'text-gray-400 border-gray-500/30 bg-gray-500/10';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950/20 to-slate-950 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/admin/dashboard')}
              className="p-2 hover:bg-slate-800 rounded-lg transition-all border border-slate-700"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-white">Manage Achievements</h1>
              <p className="text-slate-400">Add and manage badges, quests & rewards</p>
            </div>
          </div>
          <button
            onClick={() => {
              if (activeTab === 'badges') setShowAddModal(true);
              else if (activeTab === 'quests') setShowAddQuestModal(true);
              else setShowAddRewardModal(true);
            }}
            className={`flex items-center gap-2 px-6 py-3 bg-gradient-to-r ${
              activeTab === 'badges'
                ? 'from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700'
                : activeTab === 'quests'
                ? 'from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700'
                : 'from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700'
            } text-white rounded-xl hover:shadow-lg transition-all font-semibold`}
          >
            <Plus className="w-5 h-5" />
            {activeTab === 'badges' ? 'Add Badge' : activeTab === 'quests' ? 'Add Quest' : 'Add Reward'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setActiveTab('badges')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold ${
              activeTab === 'badges'
                ? 'bg-purple-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Award className="w-5 h-5" />
            Badges
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === 'badges' ? 'bg-white/20' : 'bg-slate-700'
            }`}>
              {badges?.length || 0}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('quests')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold ${
              activeTab === 'quests'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Target className="w-5 h-5" />
            Quests
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === 'quests' ? 'bg-white/20' : 'bg-slate-700'
            }`}>
              {quests?.length || 0}
            </span>
          </button>
          <button
            onClick={() => setActiveTab('rewards')}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl transition-all font-semibold ${
              activeTab === 'rewards'
                ? 'bg-green-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Gift className="w-5 h-5" />
            Rewards
            <span className={`px-2 py-0.5 rounded-full text-xs ${
              activeTab === 'rewards' ? 'bg-white/20' : 'bg-slate-700'
            }`}>
              {rewards?.length || 0}
            </span>
          </button>
        </div>

        {/* Stats */}
        {activeTab === 'badges' ? (
          /* Badges Stats */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Total Badges</p>
                <Award className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-3xl font-bold text-white">{badges?.length || 0}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Common</p>
                <Star className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-3xl font-bold text-white">{badges?.filter(b => b.type === 'COMMON').length || 0}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Rare & Epic</p>
                <Trophy className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {badges?.filter(b => b.type === 'RARE' || b.type === 'EPIC').length || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Legendary+</p>
                <Zap className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {badges?.filter(b => b.type === 'LEGENDARY' || b.type === 'MYTHIC').length || 0}
              </p>
            </motion.div>
          </div>
        ) : activeTab === 'quests' ? (
          /* Quests Stats */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Total Quests</p>
                <Target className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-3xl font-bold text-white">{quests?.length || 0}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Total XP</p>
                <Sparkles className="w-5 h-5 text-yellow-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {quests?.reduce((sum, q) => sum + q.xpAmount, 0) || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Avg XP</p>
                <Star className="w-5 h-5 text-cyan-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {quests?.length > 0 ? Math.round(quests.reduce((sum, q) => sum + q.xpAmount, 0) / quests.length) : 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Max XP Quest</p>
                <Trophy className="w-5 h-5 text-orange-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {quests?.length > 0 ? Math.max(...quests.map(q => q.xpAmount)) : 0}
              </p>
            </motion.div>
          </div>
        ) : (
          /* Rewards Stats */
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Total Rewards</p>
                <Gift className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-3xl font-bold text-white">{rewards?.length || 0}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Discounts</p>
                <Percent className="w-5 h-5 text-yellow-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {rewards?.filter(r => r.type === 'Discount').length || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Premium Rewards</p>
                <Crown className="w-5 h-5 text-purple-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {rewards?.filter(r => r.type === 'Premium').length || 0}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-400">Gift Cards</p>
                <Gift className="w-5 h-5 text-pink-500" />
              </div>
              <p className="text-3xl font-bold text-white">
                {rewards?.filter(r => r.type === 'Gift Card').length || 0}
              </p>
            </motion.div>
          </div>
        )}

        {/* Content List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
        >
          <h2 className="text-xl font-bold text-white mb-6">
            {activeTab === 'badges' ? 'All Badges' : activeTab === 'quests' ? 'All Quests' : 'All Rewards'}
          </h2>

          {activeTab === 'badges' ? (
            /* Badges Content */
            <>{!badges || badges.length === 0 ? (
              <div className="text-center py-12">
                <Award className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <p className="text-slate-400 mb-4">No badges yet</p>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors font-semibold inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Badge
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {badges?.map((badge, index) => (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-all"
                  >
                    {/* Badge Display */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 flex-shrink-0">
                        {badge.icon ? (
                          <img
                            src={badge.icon}
                            alt={badge.name}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-slate-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-bold text-white truncate">{badge.name}</h3>
                        </div>
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold border ${getTypeColor(badge.type)}`}>
                          {badge.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 mb-3">{badge.description}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 bg-slate-800 rounded-lg px-3 py-2 border border-slate-700">
                        <p className="text-xs text-slate-500">Target Count</p>
                        <p className="text-lg font-bold text-white">{badge.maxCount}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingBadge(badge);
                          setShowEditModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteBadge(badge.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}</>
          ) : activeTab === 'quests' ? (
            /* Quests Content */
            <>{!quests || quests.length === 0 ? (
              <div className="text-center py-12">
                <Target className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <p className="text-slate-400 mb-4">No quests yet</p>
                <button
                  onClick={() => setShowAddQuestModal(true)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-colors font-semibold inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Quest
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {quests?.map((quest, index) => (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-blue-500 transition-all"
                  >
                    {/* Quest Display */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 flex-shrink-0">
                        {quest.icon ? (
                          <img
                            src={quest.icon}
                            alt={quest.name}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-slate-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white mb-2">{quest.name}</h3>
                        <span className="inline-block px-2 py-1 bg-blue-500/20 text-blue-400 rounded-md border border-blue-500/30 text-xs font-semibold">
                          +{quest.xpAmount} XP
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 mb-3">{quest.description}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 bg-slate-800 rounded-lg px-3 py-2 border border-slate-700">
                        <p className="text-xs text-slate-500">Required Count</p>
                        <p className="text-lg font-bold text-white">{quest.maxCount}x</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingQuest(quest);
                          setShowEditQuestModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteQuest(quest.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}</>
          ) : activeTab === 'rewards' ? (
            /* Rewards Content */
            <>{!rewards || rewards.length === 0 ? (
              <div className="text-center py-12">
                <Gift className="w-16 h-16 mx-auto mb-4 text-slate-600" />
                <p className="text-slate-400 mb-4">No rewards yet</p>
                <button
                  onClick={() => setShowAddRewardModal(true)}
                  className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl transition-colors font-semibold inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Reward
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {rewards?.map((reward, index) => (
                  <motion.div
                    key={reward.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-green-500 transition-all"
                  >
                    {/* Reward Display */}
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-16 h-16 flex-shrink-0">
                        {reward.icon ? (
                          <img
                            src={reward.icon}
                            alt={reward.title}
                            className="w-full h-full object-contain rounded-lg"
                          />
                        ) : (
                          <div className="w-full h-full bg-slate-800 rounded-lg flex items-center justify-center">
                            <ImageIcon className="w-8 h-8 text-slate-600" />
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-bold text-white mb-2">{reward.title}</h3>
                        <span className="inline-block px-2 py-1 bg-green-500/20 text-green-400 rounded-md border border-green-500/30 text-xs font-semibold">
                          {reward.type}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-400 mb-3">{reward.description}</p>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex-1 bg-slate-800 rounded-lg px-3 py-2 border border-slate-700">
                        <p className="text-xs text-slate-500">Value</p>
                        <p className="text-lg font-bold text-white">{reward.value}</p>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingReward(reward);
                          setShowEditRewardModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteReward(reward.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}</>
          ) : null}
        </motion.div>
      </div>

      {/* Add Badge Modal */}
      {showAddModal && (
        <BadgeModal
          data={newBadge}
          setData={setNewBadge}
          handleSubmit={handleAddBadge}
          handleClose={handleCloseAddModal}
        />
      )}

      {/* Edit Badge Modal */}
      {showEditModal && editingBadge && (
        <BadgeModal
          isEdit
          data={editingBadge}
          setData={setEditingBadge}
          handleSubmit={handleUpdateBadge}
          handleClose={handleCloseEditModal}
        />
      )}

      {/* Add Quest Modal */}
      {showAddQuestModal && (
        <QuestModal
          data={newQuest}
          setData={setNewQuest}
          handleSubmit={handleAddQuest}
          handleClose={handleCloseAddQuestModal}
        />
      )}

      {/* Edit Quest Modal */}
      {showEditQuestModal && editingQuest && (
        <QuestModal
          isEdit
          data={editingQuest}
          setData={setEditingQuest}
          handleSubmit={handleUpdateQuest}
          handleClose={handleCloseEditQuestModal}
        />
      )}

      {/* Add Reward Modal */}
      {showAddRewardModal && (
        <RewardModal
          data={newReward}
          setData={setNewReward}
          handleSubmit={handleAddReward}
          handleClose={handleCloseAddRewardModal}
        />
      )}

      {/* Edit Reward Modal */}
      {showEditRewardModal && editingReward && (
        <RewardModal
          isEdit
          data={editingReward}
          setData={setEditingReward}
          handleSubmit={handleUpdateReward}
          handleClose={handleCloseEditRewardModal}
        />
      )}
    </div>
  );
}

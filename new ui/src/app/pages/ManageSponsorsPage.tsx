import { motion } from 'motion/react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Upload,
  Image as ImageIcon,
  Save,
  X,
  ExternalLink,
  Building2,
} from 'lucide-react';

interface Sponsor {
  id: number;
  name: string;
  logo: string;
  url: string;
}

export function ManageSponsorsPage() {
  const navigate = useNavigate();

  const [sponsors, setSponsors] = useState<Sponsor[]>([
    {
      id: 1,
      name: 'TechCorp',
      logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200',
      url: 'https://techcorp.com',
    },
    {
      id: 2,
      name: 'Digital Solutions',
      logo: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200',
      url: 'https://digitalsolutions.com',
    },
    {
      id: 3,
      name: 'Innovation Labs',
      logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=200',
      url: 'https://innovationlabs.com',
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingSponsor, setEditingSponsor] = useState<Sponsor | null>(null);

  const [newSponsor, setNewSponsor] = useState({
    name: '',
    logo: '',
    url: '',
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isEdit = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isEdit && editingSponsor) {
          setEditingSponsor({ ...editingSponsor, logo: reader.result as string });
        } else {
          setNewSponsor({ ...newSponsor, logo: reader.result as string });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSponsor = () => {
    if (!newSponsor.name || !newSponsor.logo || !newSponsor.url) {
      alert('Please fill in all fields');
      return;
    }

    const sponsor: Sponsor = {
      id: sponsors.length + 1,
      ...newSponsor,
    };

    setSponsors([...sponsors, sponsor]);
    setNewSponsor({ name: '', logo: '', url: '' });
    setShowAddModal(false);
    alert('Sponsor added successfully!');
  };

  const handleUpdateSponsor = () => {
    if (!editingSponsor) return;

    if (!editingSponsor.name || !editingSponsor.logo || !editingSponsor.url) {
      alert('Please fill in all fields');
      return;
    }

    setSponsors(sponsors.map(s => s.id === editingSponsor.id ? editingSponsor : s));
    setShowEditModal(false);
    setEditingSponsor(null);
    alert('Sponsor updated successfully!');
  };

  const handleDeleteSponsor = (id: number) => {
    if (confirm('Are you sure you want to delete this sponsor?')) {
      setSponsors(sponsors.filter(s => s.id !== id));
      alert('Sponsor deleted successfully!');
    }
  };

  const SponsorModal = ({ isEdit = false }: { isEdit?: boolean }) => {
    const data = isEdit ? editingSponsor : newSponsor;
    const setData = isEdit
      ? (update: any) => setEditingSponsor(update)
      : (update: any) => setNewSponsor(update);
    const handleSubmit = isEdit ? handleUpdateSponsor : handleAddSponsor;
    const handleClose = () => {
      if (isEdit) {
        setShowEditModal(false);
        setEditingSponsor(null);
      } else {
        setShowAddModal(false);
        setNewSponsor({ name: '', logo: '', url: '' });
      }
    };

    if (!data) return null;

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-800 rounded-2xl p-8 max-w-2xl w-full border border-slate-700 max-h-[90vh] overflow-y-auto"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2">
              <Building2 className="w-6 h-6 text-purple-500" />
              {isEdit ? 'Edit Sponsor' : 'Add New Sponsor'}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Logo Upload */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-3">
                Company Logo *
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, isEdit)}
                  className="hidden"
                  id={isEdit ? 'edit-logo-upload' : 'logo-upload'}
                />
                <label
                  htmlFor={isEdit ? 'edit-logo-upload' : 'logo-upload'}
                  className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-700 rounded-xl hover:border-purple-500 transition-all cursor-pointer bg-slate-900/50 hover:bg-slate-900"
                >
                  {data.logo ? (
                    <div className="relative w-full h-full p-4">
                      <img
                        src={data.logo}
                        alt="Sponsor logo preview"
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                        <div className="text-white text-center">
                          <Upload className="w-8 h-8 mx-auto mb-2" />
                          <p className="text-sm font-semibold">Click to change logo</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-6">
                      <ImageIcon className="w-12 h-12 mx-auto mb-4 text-slate-500" />
                      <p className="text-sm font-semibold text-slate-300 mb-1">Click to upload logo</p>
                      <p className="text-xs text-slate-500">PNG, JPG, SVG up to 5MB</p>
                    </div>
                  )}
                </label>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Upload a square logo for best results (recommended: 200x200px)
              </p>
            </div>

            {/* Company Name */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Company Name *
              </label>
              <input
                type="text"
                value={data.name}
                onChange={(e) => setData({ ...data, name: e.target.value })}
                placeholder="e.g., TechCorp Inc."
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            {/* Website URL */}
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Website URL *
              </label>
              <input
                type="url"
                value={data.url}
                onChange={(e) => setData({ ...data, url: e.target.value })}
                placeholder="https://example.com"
                className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-8">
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
              {isEdit ? 'Update Sponsor' : 'Add Sponsor'}
            </button>
          </div>
        </motion.div>
      </div>
    );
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
              <h1 className="text-3xl font-bold text-white">Manage Sponsors</h1>
              <p className="text-slate-400">Add and manage platform sponsors</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
          >
            <Plus className="w-5 h-5" />
            Add Sponsor
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400">Total Sponsors</p>
              <Building2 className="w-5 h-5 text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-white">{sponsors.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400">Active Sponsors</p>
              <Building2 className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-white">{sponsors.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400">This Month</p>
              <Plus className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-white">+2</p>
          </motion.div>
        </div>

        {/* Sponsors Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
        >
          <h2 className="text-xl font-bold text-white mb-6">All Sponsors</h2>

          {sponsors.length === 0 ? (
            <div className="text-center py-12">
              <Building2 className="w-16 h-16 mx-auto mb-4 text-slate-600" />
              <p className="text-slate-400 mb-4">No sponsors yet</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors font-semibold inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Your First Sponsor
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sponsors.map((sponsor, index) => (
                <motion.div
                  key={sponsor.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-all group"
                >
                  {/* Logo */}
                  <div className="w-full h-32 bg-white rounded-lg mb-4 flex items-center justify-center p-4 overflow-hidden">
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>

                  {/* Info */}
                  <h3 className="text-lg font-bold text-white mb-2 truncate">{sponsor.name}</h3>
                  <a
                    href={sponsor.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-400 hover:text-purple-300 flex items-center gap-1 mb-4 truncate"
                  >
                    <span className="truncate">{sponsor.url}</span>
                    <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  </a>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingSponsor(sponsor);
                        setShowEditModal(true);
                      }}
                      className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      <Edit className="w-4 h-4" />
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteSponsor(sponsor.id)}
                      className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Add Sponsor Modal */}
      {showAddModal && <SponsorModal />}

      {/* Edit Sponsor Modal */}
      {showEditModal && editingSponsor && <SponsorModal isEdit />}
    </div>
  );
}

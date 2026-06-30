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
  Briefcase,
  Building2,
  FileText,
  Tag,
} from 'lucide-react';

interface Internship {
  id: number;
  internshipName: string;
  companyName: string;
  description: string;
  skills: string[];
}

interface InternshipModalProps {
  isEdit?: boolean;
  data: Internship | { internshipName: string; companyName: string; description: string; skills: string[] };
  setData: (update: any) => void;
  currentSkill: string;
  setCurrentSkill: (value: string) => void;
  handleAddSkill: (currentValue: string, setCurrentValue: (v: string) => void, data: any, setData: (d: any) => void) => void;
  handleRemoveSkill: (skill: string, data: any, setData: (d: any) => void) => void;
  handleSubmit: () => void;
  handleClose: () => void;
}

const InternshipModal = ({
  isEdit = false,
  data,
  setData,
  currentSkill,
  setCurrentSkill,
  handleAddSkill,
  handleRemoveSkill,
  handleSubmit,
  handleClose,
}: InternshipModalProps) => {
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
            <Briefcase className="w-6 h-6 text-purple-500" />
            {isEdit ? 'Edit Internship' : 'Add New Internship'}
          </h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-slate-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        <div className="space-y-5">
          {/* Internship Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Internship Name *
            </label>
            <input
              type="text"
              value={data.internshipName}
              onChange={(e) => setData({ ...data, internshipName: e.target.value })}
              placeholder="e.g., Frontend Developer Internship"
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Company Name */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Company Name *
            </label>
            <input
              type="text"
              value={data.companyName}
              onChange={(e) => setData({ ...data, companyName: e.target.value })}
              placeholder="e.g., TechCorp Inc."
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Description *
            </label>
            <textarea
              value={data.description}
              onChange={(e) => setData({ ...data, description: e.target.value })}
              placeholder="Describe the internship opportunity, responsibilities, and requirements..."
              rows={4}
              className="w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Skills Tags */}
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">
              Required Skills *
            </label>
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddSkill(currentSkill, setCurrentSkill, data, setData);
                  }
                }}
                placeholder="e.g., React, TypeScript, CSS"
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <button
                type="button"
                onClick={() => handleAddSkill(currentSkill, setCurrentSkill, data, setData)}
                className="px-4 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors"
              >
                <Plus className="w-5 h-5" />
              </button>
            </div>

            {/* Skills Display */}
            {data.skills.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1.5 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-full text-sm font-medium flex items-center gap-2"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => handleRemoveSkill(skill, data, setData)}
                      className="hover:bg-purple-500/20 rounded-full p-0.5 transition-all"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            )}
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
            {isEdit ? 'Update Internship' : 'Add Internship'}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export function ManageInternshipsPage() {
  const navigate = useNavigate();

  const [internships, setInternships] = useState<Internship[]>([
    {
      id: 1,
      internshipName: 'Frontend Developer Internship',
      companyName: 'TechCorp',
      description: 'Join our frontend team to build modern web applications using React and TypeScript.',
      skills: ['React', 'TypeScript', 'CSS', 'JavaScript'],
    },
    {
      id: 2,
      internshipName: 'Data Science Intern',
      companyName: 'DataLabs Inc.',
      description: 'Work on real-world data analysis projects and machine learning models.',
      skills: ['Python', 'Machine Learning', 'SQL', 'Pandas'],
    },
    {
      id: 3,
      internshipName: 'UX/UI Design Internship',
      companyName: 'Creative Studio',
      description: 'Design beautiful user interfaces and improve user experience for our products.',
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingInternship, setEditingInternship] = useState<Internship | null>(null);

  const [newInternship, setNewInternship] = useState({
    internshipName: '',
    companyName: '',
    description: '',
    skills: [] as string[],
  });

  const [currentSkill, setCurrentSkill] = useState('');
  const [editCurrentSkill, setEditCurrentSkill] = useState('');

  const handleAddSkill = (currentValue: string, setCurrentValue: (v: string) => void, data: any, setData: (d: any) => void) => {
    if (!currentValue.trim()) return;

    if (!data.skills.includes(currentValue.trim())) {
      setData({
        ...data,
        skills: [...data.skills, currentValue.trim()],
      });
    }
    setCurrentValue('');
  };

  const handleRemoveSkill = (skillToRemove: string, data: any, setData: (d: any) => void) => {
    setData({
      ...data,
      skills: data.skills.filter((s: string) => s !== skillToRemove),
    });
  };

  const handleAddInternship = () => {
    if (!newInternship.internshipName || !newInternship.companyName || !newInternship.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (newInternship.skills.length === 0) {
      alert('Please add at least one skill');
      return;
    }

    const internship: Internship = {
      id: internships.length + 1,
      ...newInternship,
    };

    setInternships([...internships, internship]);
    setNewInternship({ internshipName: '', companyName: '', description: '', skills: [] });
    setShowAddModal(false);
    alert('Internship added successfully!');
  };

  const handleUpdateInternship = () => {
    if (!editingInternship) return;

    if (!editingInternship.internshipName || !editingInternship.companyName || !editingInternship.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (editingInternship.skills.length === 0) {
      alert('Please add at least one skill');
      return;
    }

    setInternships(internships.map(i => i.id === editingInternship.id ? editingInternship : i));
    setShowEditModal(false);
    setEditingInternship(null);
    alert('Internship updated successfully!');
  };

  const handleDeleteInternship = (id: number) => {
    if (confirm('Are you sure you want to delete this internship?')) {
      setInternships(internships.filter(i => i.id !== id));
      alert('Internship deleted successfully!');
    }
  };

  const handleCloseAddModal = () => {
    setShowAddModal(false);
    setNewInternship({ internshipName: '', companyName: '', description: '', skills: [] });
    setCurrentSkill('');
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setEditingInternship(null);
    setEditCurrentSkill('');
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
              <h1 className="text-3xl font-bold text-white">Manage Internships</h1>
              <p className="text-slate-400">Add and manage internship opportunities</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all font-semibold"
          >
            <Plus className="w-5 h-5" />
            Add Internship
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
              <p className="text-slate-400">Total Internships</p>
              <Briefcase className="w-5 h-5 text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-white">{internships.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400">Active Companies</p>
              <Building2 className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-white">{new Set(internships.map(i => i.companyName)).size}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 border border-slate-700"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-slate-400">Total Skills</p>
              <Tag className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-white">
              {new Set(internships.flatMap(i => i.skills)).size}
            </p>
          </motion.div>
        </div>

        {/* Internships List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700"
        >
          <h2 className="text-xl font-bold text-white mb-6">All Internships</h2>

          {internships.length === 0 ? (
            <div className="text-center py-12">
              <Briefcase className="w-16 h-16 mx-auto mb-4 text-slate-600" />
              <p className="text-slate-400 mb-4">No internships yet</p>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl transition-colors font-semibold inline-flex items-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Add Your First Internship
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {internships.map((internship, index) => (
                <motion.div
                  key={internship.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-slate-900/50 rounded-xl p-6 border border-slate-700 hover:border-purple-500 transition-all"
                >
                  <div className="flex flex-col lg:flex-row gap-6">
                    {/* Info */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-purple-500" />
                            {internship.internshipName}
                          </h3>
                          <p className="text-slate-400 flex items-center gap-2 mb-3">
                            <Building2 className="w-4 h-4" />
                            {internship.companyName}
                          </p>
                          <p className="text-slate-300 text-sm mb-4">{internship.description}</p>

                          {/* Skills */}
                          <div>
                            <p className="text-xs font-semibold text-slate-400 mb-2">Required Skills:</p>
                            <div className="flex flex-wrap gap-2">
                              {internship.skills.map((skill, idx) => (
                                <span
                                  key={idx}
                                  className="px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/30 rounded-full text-xs font-medium"
                                >
                                  {skill}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex lg:flex-col gap-2 lg:w-40">
                      <button
                        onClick={() => {
                          setEditingInternship(internship);
                          setShowEditModal(true);
                        }}
                        className="flex-1 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Edit className="w-4 h-4" />
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteInternship(internship.id)}
                        className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors flex items-center justify-center gap-2 text-sm font-semibold"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Add Internship Modal */}
      {showAddModal && (
        <InternshipModal
          data={newInternship}
          setData={setNewInternship}
          currentSkill={currentSkill}
          setCurrentSkill={setCurrentSkill}
          handleAddSkill={handleAddSkill}
          handleRemoveSkill={handleRemoveSkill}
          handleSubmit={handleAddInternship}
          handleClose={handleCloseAddModal}
        />
      )}

      {/* Edit Internship Modal */}
      {showEditModal && editingInternship && (
        <InternshipModal
          isEdit
          data={editingInternship}
          setData={setEditingInternship}
          currentSkill={editCurrentSkill}
          setCurrentSkill={setEditCurrentSkill}
          handleAddSkill={handleAddSkill}
          handleRemoveSkill={handleRemoveSkill}
          handleSubmit={handleUpdateInternship}
          handleClose={handleCloseEditModal}
        />
      )}
    </div>
  );
}

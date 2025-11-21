import { useState, FormEvent } from 'react';
import { sanctionApi } from '../services/api';
import { SanctionType } from '../types/sanction.types';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

export default function CreateSanctionForm() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    nik: '',
    employeeName: '',
    violationYear: new Date().getFullYear(),
    sanctionType: SanctionType.SP1,
    warningLetterNumber: '',
    violationDescription: '',
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await sanctionApi.createSanction(formData);
      toast.success('Sanksi berhasil dibuat!');
      navigate('/');
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error?.message || 'Gagal membuat sanksi';
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'violationYear' ? parseInt(value) : value,
    }));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Daftarkan Sanksi Karyawan
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* NIK */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIK <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="nik"
              value={formData.nik}
              onChange={handleChange}
              required
              maxLength={50}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan NIK karyawan"
            />
          </div>

          {/* Employee Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Karyawan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="employeeName"
              value={formData.employeeName}
              onChange={handleChange}
              required
              maxLength={200}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Masukkan nama karyawan"
            />
          </div>

          {/* Violation Year */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tahun Pelanggaran <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              name="violationYear"
              value={formData.violationYear}
              onChange={handleChange}
              required
              min={2000}
              max={new Date().getFullYear() + 1}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Sanction Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jenis Sanksi <span className="text-red-500">*</span>
            </label>
            <select
              name="sanctionType"
              value={formData.sanctionType}
              onChange={handleChange}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value={SanctionType.NONE}>Tidak Ada</option>
              <option value={SanctionType.SP1}>SP1 - Surat Peringatan 1</option>
              <option value={SanctionType.SP2}>SP2 - Surat Peringatan 2</option>
              <option value={SanctionType.SP3}>SP3 - Surat Peringatan 3</option>
            </select>
          </div>

          {/* Warning Letter Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nomor Surat Peringatan <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="warningLetterNumber"
              value={formData.warningLetterNumber}
              onChange={handleChange}
              required
              maxLength={100}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Contoh: WL-2024-001"
            />
          </div>

          {/* Violation Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Deskripsi Pelanggaran <span className="text-red-500">*</span>
            </label>
            <textarea
              name="violationDescription"
              value={formData.violationDescription}
              onChange={handleChange}
              required
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Jelaskan detail pelanggaran..."
            />
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isSubmitting ? 'Menyimpan...' : 'Simpan Sanksi'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Batal
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

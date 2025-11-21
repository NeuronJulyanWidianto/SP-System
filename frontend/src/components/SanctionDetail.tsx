import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { sanctionApi } from '../services/api';
import { Sanction, SanctionStatus } from '../types/sanction.types';
import toast from 'react-hot-toast';
import { ArrowLeft, CheckCircle, XCircle, Clock } from 'lucide-react';

export default function SanctionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [sanction, setSanction] = useState<Sanction | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (id) {
      fetchSanction(id);
    }
  }, [id]);

  const fetchSanction = async (sanctionId: string) => {
    setIsLoading(true);
    try {
      const data = await sanctionApi.getSanctionById(sanctionId);
      setSanction(data);
    } catch (error) {
      toast.error('Gagal memuat detail sanksi');
      navigate('/');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: SanctionStatus) => {
    if (!id || !sanction) return;

    setIsUpdating(true);
    try {
      const updated = await sanctionApi.updateSanctionStatus(id, {
        status: newStatus,
      });
      setSanction(updated);
      toast.success(`Status berhasil diubah menjadi ${getStatusLabel(newStatus)}`);
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.error?.message || 'Gagal mengubah status';
      toast.error(errorMessage);
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusLabel = (status: SanctionStatus) => {
    const labels = {
      [SanctionStatus.PENDING]: 'Menunggu',
      [SanctionStatus.APPROVED]: 'Disetujui',
      [SanctionStatus.REJECTED]: 'Ditolak',
    };
    return labels[status];
  };

  const getStatusIcon = (status: SanctionStatus) => {
    switch (status) {
      case SanctionStatus.APPROVED:
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case SanctionStatus.REJECTED:
        return <XCircle className="w-6 h-6 text-red-600" />;
      default:
        return <Clock className="w-6 h-6 text-yellow-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat detail sanksi...</p>
        </div>
      </div>
    );
  }

  if (!sanction) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Daftar
      </Link>

      <div className="bg-white shadow-md rounded-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-1">Detail Sanksi</h1>
              <p className="text-blue-100">
                {sanction.warningLetterNumber}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {getStatusIcon(sanction.status)}
              <span className="text-lg font-semibold">
                {getStatusLabel(sanction.status)}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Employee Info */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                NIK
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {sanction.nik}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Nama Karyawan
              </label>
              <p className="text-lg font-semibold text-gray-900">
                {sanction.employeeName}
              </p>
            </div>
          </div>

          {/* Sanction Info */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Tahun Pelanggaran
              </label>
              <p className="text-lg text-gray-900">{sanction.violationYear}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Jenis Sanksi
              </label>
              <p className="text-lg text-gray-900">
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded font-semibold">
                  {sanction.sanctionType}
                </span>
              </p>
            </div>
          </div>

          {/* Violation Description */}
          <div>
            <label className="block text-sm font-medium text-gray-500 mb-1">
              Deskripsi Pelanggaran
            </label>
            <div className="bg-gray-50 rounded-md p-4 border border-gray-200">
              <p className="text-gray-900 whitespace-pre-wrap">
                {sanction.violationDescription}
              </p>
            </div>
          </div>

          {/* Timestamps */}
          <div className="grid grid-cols-2 gap-6 pt-4 border-t">
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Dibuat Pada
              </label>
              <p className="text-sm text-gray-700">
                {formatDate(sanction.createdAt)}
              </p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-500 mb-1">
                Terakhir Diperbarui
              </label>
              <p className="text-sm text-gray-700">
                {formatDate(sanction.updatedAt)}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          {sanction.status === SanctionStatus.PENDING && (
            <div className="pt-6 border-t">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Ubah Status Sanksi
              </h3>
              <div className="flex gap-3">
                <button
                  onClick={() => handleStatusUpdate(SanctionStatus.APPROVED)}
                  disabled={isUpdating}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  <CheckCircle className="w-5 h-5" />
                  Setujui
                </button>
                <button
                  onClick={() => handleStatusUpdate(SanctionStatus.REJECTED)}
                  disabled={isUpdating}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-3 px-4 rounded-md hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  <XCircle className="w-5 h-5" />
                  Tolak
                </button>
              </div>
            </div>
          )}

          {sanction.status !== SanctionStatus.PENDING && (
            <div className="pt-6 border-t">
              <div
                className={`p-4 rounded-md ${
                  sanction.status === SanctionStatus.APPROVED
                    ? 'bg-green-50 border border-green-200'
                    : 'bg-red-50 border border-red-200'
                }`}
              >
                <p
                  className={`text-sm font-medium ${
                    sanction.status === SanctionStatus.APPROVED
                      ? 'text-green-800'
                      : 'text-red-800'
                  }`}
                >
                  Sanksi ini sudah{' '}
                  {sanction.status === SanctionStatus.APPROVED
                    ? 'disetujui'
                    : 'ditolak'}
                  .
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
